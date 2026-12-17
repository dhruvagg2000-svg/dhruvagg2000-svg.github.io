import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import nodemailer from 'nodemailer'
import { openInbox } from './database.mjs'

const app = express()
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const port = Number(process.env.PORT || 3000)
const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
if (siteUrl && !['https:', 'http:'].includes(siteUrl.protocol)) throw new Error('SITE_URL must use HTTP or HTTPS.')

const noIndex = process.env.NO_INDEX === '1'
const database = openInbox()
const insert = database.prepare('INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)')
const markNotified = database.prepare('UPDATE messages SET notified_at = CURRENT_TIMESTAMP WHERE id = ?')
const contactAddress = process.env.CONTACT_TO_EMAIL
const transport = process.env.SMTP_URL && process.env.CONTACT_FROM_EMAIL && contactAddress
  ? nodemailer.createTransport(process.env.SMTP_URL, { connectionTimeout: 6000, socketTimeout: 6000 })
  : null

const buckets = new Map()
const windowMs = 15 * 60_000
const cleanup = setInterval(() => {
  const now = Date.now()
  for (const [key, bucket] of buckets) if (now >= bucket.resetAt) buckets.delete(key)
}, windowMs)
cleanup.unref()

app.disable('x-powered-by')
if (process.env.TRUST_PROXY_HOPS) app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS))
app.use((_request, response, next) => {
  response.set('X-Content-Type-Options', 'nosniff')
  response.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  if (noIndex) response.set('X-Robots-Tag', 'noindex, nofollow')
  next()
})

app.post('/api/contact', express.json({ limit: '20kb' }), (request, response) => {
  response.set('Cache-Control', 'no-store')
  const now = Date.now()
  const key = request.ip
  const current = buckets.get(key)
  const bucket = current && current.resetAt > now ? current : { count: 0, resetAt: now + windowMs }
  if (bucket.count >= 12) {
    response.set('Retry-After', String(Math.ceil((bucket.resetAt - now) / 1000)))
    return response.status(429).json({ message: 'Too many attempts. Please try again in a few minutes.' })
  }
  bucket.count += 1
  buckets.set(key, bucket)

  const clean = field => typeof request.body?.[field] === 'string' ? request.body[field].trim() : ''
  if (!request.is('application/json') || clean('website')) {
    return response.status(400).json({ message: 'Please submit your message using the contact form.' })
  }

  const name = clean('name')
  const email = clean('email')
  const subject = clean('subject')
  const message = clean('message')
  const emailValid = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!name || name.length > 100 || !subject || subject.length > 140 || !emailValid
      || message.length < 10 || message.length > 4000 || /[\r\n]/.test(name + subject)) {
    return response.status(422).json({ message: 'Check your name, email, subject, and message. Messages need at least 10 characters.' })
  }

  const entry = insert.run(name, email, subject, message)
  if (transport) {
    transport.sendMail({
      from: process.env.CONTACT_FROM_EMAIL,
      to: contactAddress,
      replyTo: email,
      subject: `Portfolio inquiry: ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }).then(() => markNotified.run(entry.lastInsertRowid)).catch(error => {
      console.error('Portfolio email notification failed', entry.lastInsertRowid, error.code ?? 'SMTP_ERROR')
    })
  }
  return response.status(201).json({ message: 'Your message was submitted.' })
})

const host = siteUrl?.origin
const sharing = [
  `<meta property="og:image" content="${host ?? ''}/social-card.jpg" />`,
  '<meta property="og:image:alt" content="Dhruv Aggarwal portfolio, featuring a metallic DA monogram" />',
  `<meta name="twitter:image" content="${host ?? ''}/social-card.jpg" />`,
  host && `<meta property="og:url" content="${host}/" /><link rel="canonical" href="${host}/" />`,
  noIndex && '<meta name="robots" content="noindex, nofollow" />',
].filter(Boolean).join('\n    ')
const index = readFileSync(resolve(dist, 'index.html'), 'utf8').replace('<!-- portfolio-sharing -->', sharing)

app.get('/', (_request, response) => response.type('html').send(index))
app.get('/index.html', (_request, response) => response.redirect(301, '/'))
app.get('/robots.txt', (_request, response) => {
  response.type('text/plain').send(noIndex ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${host ? `Sitemap: ${host}/sitemap.xml\n` : ''}`)
})
app.get('/sitemap.xml', (_request, response) => {
  if (!host || noIndex) return response.sendStatus(404)
  return response.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${host}/</loc></url></urlset>`)
})
app.use('/assets', express.static(resolve(dist, 'assets'), { maxAge: '1y', immutable: true }))
app.use(express.static(dist, { index: false, maxAge: '1h' }))
app.use('/api', (_request, response) => response.status(404).json({ message: 'Endpoint not found.' }))
app.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return response.status(400).json({ message: 'The message could not be read. Please check the form and try again.' })
  }
  console.error('Portfolio request failed', error.code ?? 'SERVER_ERROR')
  return response.status(500).json({ message: 'Your message could not be submitted. Try again or use the email link.' })
})

app.listen(port, '0.0.0.0', () => console.log(`Portfolio listening on port ${port}`))

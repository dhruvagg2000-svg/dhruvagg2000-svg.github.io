import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../.prerender/prerender.js'

const index = new URL('../dist/index.html', import.meta.url)
const html = await readFile(index, 'utf8')
let page = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)

if (process.env.PAGES_SITE_URL) {
  const url = new URL(process.env.PAGES_SITE_URL)
  if (url.protocol !== 'https:') throw new Error('The GitHub Pages URL must use HTTPS.')
  const site = new URL(url.pathname.replace(/\/?$/, '/'), url.origin)
  const image = new URL('social-card.jpg', site)
  const sharing = [
    `<link rel="canonical" href="${site.href}" />`,
    `<meta property="og:url" content="${site.href}" />`,
    `<meta property="og:image" content="${image.href}" />`,
    '<meta property="og:image:alt" content="Dhruv Aggarwal portfolio, featuring a metallic DA monogram" />',
    `<meta name="twitter:image" content="${image.href}" />`,
  ].join('\n    ')
  page = page.replace('<!-- portfolio-sharing -->', () => sharing)
}

await writeFile(index, page)

// Provide direct GitHub Pages URLs for journal entries created in the owner panel.
const warrior = new URL('../dist/warrior-monk/', import.meta.url)
const { mkdir, copyFile } = await import('node:fs/promises')
const snapshot = JSON.parse(await readFile(new URL('content.json', warrior), 'utf8'))
for (const {slug} of snapshot.blog) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid journal slug')
  const folder = new URL('blog/'+slug+'/', warrior)
  await mkdir(folder,{recursive:true})
  await copyFile(new URL('blog/index.html',warrior),new URL('index.html',folder),1).catch(error=>{
    if(error.code!=='EEXIST') throw error
  })
}

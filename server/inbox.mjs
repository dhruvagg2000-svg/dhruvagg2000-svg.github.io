import { openInbox } from './database.mjs'

const database = openInbox()
const messages = database.prepare('SELECT * FROM messages ORDER BY id DESC').all()
process.stdout.write(JSON.stringify(messages, null, 2) + '\n')
database.close()

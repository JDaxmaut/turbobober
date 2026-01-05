import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { FeedbackRequest } from './collections/FeedbackRequest'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const secret = process.env.PAYLOAD_SECRET
if (!secret) {
  console.warn('WARNING: PAYLOAD_SECRET missing')
}

const publicSecret = process.env.PUBLIC_PAYLOAD_SECRET
if (!publicSecret) {
  console.warn('WARNING: PUBLIC_PAYLOAD_SECRET missing')
}

const dbString = process.env.DATABASE_URL
if (!dbString) {
  console.warn('WARNING: DATABASE_URL missing')
}

const publicDbString = process.env.PUBLIC_DATABASE_URL
if (!publicDbString) {
  console.warn('WARNING: PUBLIC_DATABASE_URL missing')
}

console.log(JSON.stringify(process.env));

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  // csrf: ['http://localhost:4321'],
  // cors: ['http://localhost:4321'],
  collections: [Users, Media, FeedbackRequest],
  editor: lexicalEditor(),
  secret: secret ?? publicSecret ?? "",
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: dbString ?? publicDbString ?? "",
    },
  }),
  // db: sqliteAdapter({
  //   client: {
  //     url: process.env.DATABASE_URI || '',
  //   },
  // }),
  sharp,
  plugins: [],
})

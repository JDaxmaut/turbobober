import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { config as loadEnv } from 'dotenv'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { FeedbackRequest } from './collections/FeedbackRequest'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Shared env lives in the repo root; already-set variables (e.g. from Docker) win.
loadEnv({ path: path.resolve(process.cwd(), '../../.env') })

export default buildConfig({
	serverURL: 'https://api.medical-tour-agent.ru',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  csrf: ['https://medical-tour-agent.ru'],
  cors: ['https://medical-tour-agent.ru'],
  collections: [Users, Media, FeedbackRequest],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
})

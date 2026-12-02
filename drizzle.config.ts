import { defineConfig } from 'drizzle-kit'

// Drizzle Kit requires a default-exported configuration.
// eslint-disable-next-line no-restricted-exports
export default defineConfig({
  dbCredentials: {
    url: process.env.DB_FILE_NAME ?? 'artists.sqlite',
  },
  dialect: 'sqlite',
  out: './drizzle',
  schema: './src/server/schema.ts',
})

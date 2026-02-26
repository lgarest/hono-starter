import { env } from '@acme/config'
import { drizzle } from 'drizzle-orm/bun-sql'

export const db = drizzle(env.DATABASE_URL)

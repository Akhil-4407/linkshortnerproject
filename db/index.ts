import { drizzle } from 'drizzle-orm/neon-http';

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to query the database');
  }

  return drizzle(databaseUrl);
}

import 'server-only';
import { drizzle } from 'drizzle-orm/neon-http';

let database: ReturnType<typeof drizzle> | undefined;

export function getDb() {
  if (database) {
    return database;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured.');
  }

  database = drizzle(connectionString);
  return database;
}

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import { env } from '@/env/server';

import * as schema from './schema';

/**
 * Cache the database connection in development. This avoids creating a new connection on every
 * HMR (Hot Module Replacement) update.
 *
 */
const globalForDb = globalThis as unknown as {
   connection: postgres.Sql | undefined;
};

const connection =
   globalForDb.connection ??
   postgres(env.DATABASE_URL, {
      max: env.DB_MIGRATING || env.DB_SEEDING ? 1 : undefined,
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      onnotice: env.DB_SEEDING ? () => {} : undefined,
   });

if (env.NODE_ENV !== 'production') globalForDb.connection = connection;

export const db = drizzle(connection, {
   schema,
   logger: true, // TODO: remove the logger in production
   casing: 'snake_case',
});

export type DB = typeof db;

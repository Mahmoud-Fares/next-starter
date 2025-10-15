import { type Config } from 'drizzle-kit';

import { env } from '@/env/server';

export default {
   schema: './src/server/db/schema',
   out: './src/server/db/migrations',
   dialect: 'postgresql',
   dbCredentials: {
      url: env.DATABASE_URL,
   },
   casing: 'snake_case',
   verbose: true,
   strict: true,
   tablesFilter: ['t3-template_*'],
} satisfies Config;

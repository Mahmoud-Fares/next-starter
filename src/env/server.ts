/* eslint-disable n/no-process-env */
import { createEnv } from '@t3-oss/env-nextjs';
/**
 * @see https://env.t3.gg/docs/nextjs
 * &
 * @see https://env.t3.gg/docs/customization
 *
 * for more information
 */
import { config } from 'dotenv';
import { expand } from 'dotenv-expand';
import { z } from 'zod';

expand(config());

export const env = createEnv({
   server: {
      DB_HOST: z.string(),
      DB_USER: z.string(),
      DB_PASSWORD: z.string(),
      DB_NAME: z.string(),
      DB_PORT: z.coerce.number(),
      DATABASE_URL: z.string().url(),
      DB_MIGRATING: z
         .string()
         .refine((s) => s === 'true' || s === 'false')
         .transform((s) => s === 'true')
         .optional(),
      DB_SEEDING: z
         .string()
         .refine((s) => s === 'true' || s === 'false')
         .transform((s) => s === 'true')
         .optional(),
      NODE_ENV: z
         .enum(['development', 'test', 'production'])
         .default('development'),
      GOOGLE_CLIENT_ID: z.string(),
      GOOGLE_CLIENT_SECRET: z.string(),
      GITHUB_CLIENT_ID: z.string(),
      GITHUB_CLIENT_SECRET: z.string(),
   },
   experimental__runtimeEnv: process.env,
   skipValidation: !!process.env.SKIP_ENV_VALIDATION,
   emptyStringAsUndefined: true,
   onValidationError: (issues) => {
      console.error('❌ Invalid environment variables:', issues);
      process.exit(1);
   },
});

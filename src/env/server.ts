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
      DATABASE_URL: z.string().url(),
      NODE_ENV: z
         .enum(['development', 'test', 'production'])
         .default('development'),
   },
   experimental__runtimeEnv: process.env,
   skipValidation: !!process.env.SKIP_ENV_VALIDATION,
   emptyStringAsUndefined: true,
   onValidationError: (issues) => {
      console.error('❌ Invalid environment variables:', issues);
      process.exit(1);
   },
});

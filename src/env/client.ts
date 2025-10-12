/* eslint-disable n/no-process-env */
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

/**
 * @see https://env.t3.gg/docs/nextjs
 * &
 * @see https://env.t3.gg/docs/customization
 *
 * for more information
 */

export const env = createEnv({
   client: {
      NEXT_PUBLIC_NODE_ENV: z
         .enum(['development', 'test', 'production'])
         .default('development'),
      NEXT_PUBLIC_VERCEL_URL: z.string().optional(),
      NEXT_PUBLIC_PORT: z.string().optional(),
   },
   runtimeEnv: {
      NEXT_PUBLIC_NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_VERCEL_URL: process.env.VERCEL_URL,
      NEXT_PUBLIC_PORT: process.env.PORT,
   },
   skipValidation: !!process.env.SKIP_ENV_VALIDATION,
   emptyStringAsUndefined: true,
   onValidationError: (issues) => {
      console.error('❌ Invalid environment variables:', issues);
      process.exit(1);
   },
});

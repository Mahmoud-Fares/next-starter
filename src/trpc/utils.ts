import { type QueryClient } from '@tanstack/react-query';

import { env } from '@/env/client';

import { createQueryClient } from './query-client';

let clientQueryClientSingleton: QueryClient | undefined = undefined;
export const getQueryClient = () => {
   if (typeof window === 'undefined') {
      // Server: always make a new query client
      return createQueryClient();
   }
   // Browser: use singleton pattern to keep the same query client
   clientQueryClientSingleton ??= createQueryClient();

   return clientQueryClientSingleton;
};

export function getBaseUrl() {
   if (typeof window !== 'undefined') return window.location.origin;
   if (env.NEXT_PUBLIC_VERCEL_URL)
      return `https://${env.NEXT_PUBLIC_VERCEL_URL}`;
   return `http://localhost:${env.NEXT_PUBLIC_PORT ?? 3000}`;
}

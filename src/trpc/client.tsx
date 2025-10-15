'use client';

import { useState } from 'react';

import { QueryClientProvider } from '@tanstack/react-query';
import { httpBatchStreamLink, loggerLink } from '@trpc/client';
import { createTRPCReact } from '@trpc/react-query';
import SuperJSON from 'superjson';

import { type AppRouter } from '@/server/api/root';

import { env } from '@/env/client';

import { getBaseUrl, getQueryClient } from './utils';

// eslint-disable-next-line react-refresh/only-export-components
export const api = createTRPCReact<AppRouter>();

export function TRPCReactProvider(props: { children: React.ReactNode }) {
   const queryClient = getQueryClient();

   const [trpcClient] = useState(() =>
      api.createClient({
         links: [
            loggerLink({
               enabled: (op) =>
                  env.NEXT_PUBLIC_NODE_ENV === 'development' ||
                  (op.direction === 'down' && op.result instanceof Error),
            }),
            httpBatchStreamLink({
               transformer: SuperJSON,
               url: `${getBaseUrl()}/api/trpc`,
               headers: () => {
                  const headers = new Headers();
                  headers.set('x-trpc-source', 'nextjs-react');
                  return headers;
               },
            }),
         ],
      })
   );

   return (
      <QueryClientProvider client={queryClient}>
         <api.Provider client={trpcClient} queryClient={queryClient}>
            {props.children}
         </api.Provider>
      </QueryClientProvider>
   );
}

import type { inferReactQueryProcedureOptions } from '@trpc/react-query';
import type { inferRouterInputs, inferRouterOutputs } from '@trpc/server';

import type { AppRouter } from '@/server/api/root';

/**
 * Inference helper for your router.
 *
 * @example type HelloInput = RouterInputs['example']['hello']
 * @example type HelloOutput = RouterOutputs['example']['hello']
 *
 * @see https://trpc.io/docs/client/react/infer-types
 */

export type ReactQueryOptions = inferReactQueryProcedureOptions<AppRouter>;
export type RouterInputs = inferRouterInputs<AppRouter>;
export type RouterOutputs = inferRouterOutputs<AppRouter>;

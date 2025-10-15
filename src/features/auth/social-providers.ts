import type { ComponentProps, ElementType } from 'react';

import {
   GitHubIcon,
   GoogleIcon,
} from '@/features/auth/components/o-auth-icons';

export const OAUTH_PROVIDERS = ['github', 'google'] as const;
export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number];

export const OAUTH_PROVIDER_DETAILS: Record<
   OAuthProvider,
   { name: string; Icon: ElementType<ComponentProps<'svg'>> }
> = {
   google: { name: 'Google', Icon: GoogleIcon },
   github: { name: 'GitHub', Icon: GitHubIcon },
};

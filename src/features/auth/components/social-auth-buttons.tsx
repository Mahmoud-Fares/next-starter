'use client';

import { authClient } from '@/shared/lib/auth-client';

import { AuthActionButton } from '@/features/auth/components/auth-action-button';
import {
   OAUTH_PROVIDERS,
   OAUTH_PROVIDER_DETAILS,
} from '@/features/auth/social-providers';

export function SocialAuthButtons() {
   return OAUTH_PROVIDERS.map((provider) => {
      const Icon = OAUTH_PROVIDER_DETAILS[provider].Icon;

      return (
         <AuthActionButton
            variant='ghost'
            key={provider}
            action={() => {
               return authClient.signIn.social({
                  provider,
                  callbackURL: '/',
               });
            }}
            className='bg-white/10 hover:bg-white/20 hover:text-white'
         >
            <Icon />
            {OAUTH_PROVIDER_DETAILS[provider].name}
         </AuthActionButton>
      );
   });
}

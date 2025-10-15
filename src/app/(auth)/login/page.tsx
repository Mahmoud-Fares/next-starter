import { SocialAuthButtons } from '@/features/auth/components/social-auth-buttons';

export default function Login() {
   return (
      <div className='grid w-full max-w-md grid-cols-1 gap-3'>
         <SocialAuthButtons />
      </div>
   );
}

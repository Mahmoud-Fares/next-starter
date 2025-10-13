import Link from 'next/link';

import { HydrateClient } from '@/trpc/server';

export default async function Home() {
   return (
      <HydrateClient>
         <main className='flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white'>
            <div className='container flex flex-col items-center justify-center gap-16 px-4 py-16'>
               {/* Hero Section */}
               <div className='flex flex-col items-center gap-6 text-center'>
                  <h1 className='text-5xl font-extrabold tracking-tight sm:text-[5rem]'>
                     My <span className='text-[hsl(280,100%,70%)]'>T3</span> App
                  </h1>
                  <p className='max-w-2xl text-lg text-balance text-white/80 sm:text-xl'>
                     Production-ready Next.js starter with tRPC, Drizzle, and
                     Better-Auth.
                     <br className='hidden sm:block' />
                     Built with feature-based architecture for scalable
                     development.
                  </p>
               </div>

               {/* Quick Start Cards */}
               <div className='grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-8'>
                  <Link
                     className='group flex flex-col gap-4 rounded-xl bg-white/10 p-6 transition-all hover:scale-102 hover:bg-white/20'
                     href='https://create.t3.gg/en/usage/first-steps'
                     target='_blank'
                  >
                     <h3 className='text-2xl font-bold'>
                        First Steps{' '}
                        <span className='inline-block transition-transform group-hover:translate-x-1'>
                           →
                        </span>
                     </h3>
                     <div className='text-base text-white/80'>
                        Everything you need to know to set up your database and
                        authentication.
                     </div>
                  </Link>
                  <Link
                     className='group flex flex-col gap-4 rounded-xl bg-white/10 p-6 transition-all hover:scale-102 hover:bg-white/20'
                     href='https://create.t3.gg/en/introduction'
                     target='_blank'
                  >
                     <h3 className='text-2xl font-bold'>
                        Documentation{' '}
                        <span className='inline-block transition-transform group-hover:translate-x-1'>
                           →
                        </span>
                     </h3>
                     <div className='text-base text-white/80'>
                        Learn more about the libraries used and how to deploy
                        your application.
                     </div>
                  </Link>
               </div>

               {/* Credits Section */}
               <div className='flex flex-col items-center gap-6 text-center'>
                  <h3 className='text-2xl font-semibold'>
                     Inspired By <span className='text-red-400'>❤️</span>
                  </h3>
                  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6'>
                     <Link
                        className='group rounded-xl bg-white/10 px-6 py-4 transition-all hover:scale-102 hover:bg-white/20'
                        href='https://github.com/t3-oss/create-t3-app'
                        target='_blank'
                     >
                        <h4 className='text-lg font-semibold'>
                           Create T3 App{' '}
                           <span className='inline-block transition-transform group-hover:translate-x-1'>
                              →
                           </span>
                        </h4>
                     </Link>
                     <Link
                        className='group rounded-xl bg-white/10 px-6 py-4 transition-all hover:scale-102 hover:bg-white/20'
                        href='https://github.com/w3cj/next-start'
                        target='_blank'
                     >
                        <h4 className='text-lg font-semibold'>
                           CJ Syntax{' '}
                           <span className='inline-block transition-transform group-hover:translate-x-1'>
                              →
                           </span>
                        </h4>
                     </Link>
                  </div>
               </div>
            </div>
         </main>
      </HydrateClient>
   );
}

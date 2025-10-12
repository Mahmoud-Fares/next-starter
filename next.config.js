import createJiti from 'jiti';
import { fileURLToPath } from 'node:url';

const jiti = createJiti(fileURLToPath(import.meta.url));

// Import env here to validate during build. Using jiti@^1 we can import .ts files :)
jiti('./src/env/server.ts');
jiti('./src/env/client.ts');

/** @type {import("next").NextConfig} */
const config = {
   typedRoutes: true,
   experimental: {
      reactCompiler: true,
   },
};

export default config;

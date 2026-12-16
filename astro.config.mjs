import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML at build time. The only script is the
// account deletion form, which talks to the app's own Supabase project.
export default defineConfig({
  site: 'https://moduslabs.co',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});

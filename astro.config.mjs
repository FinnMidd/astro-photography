// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://FinnMidd.github.io',
  base: '/astro-photography',
  image: {
    // Lets Astro download and optimise these remote images at build time
    domains: ['images.unsplash.com']
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';
import { PAGES } from './src/config/pages.ts';

// Sections switched off in src/config/pages.ts are left out of the sitemap.
const SECTION_PATHS = { blog: 'posts' };
const hiddenSections = Object.entries(PAGES)
  .filter(([key, page]) => key !== 'home' && page.isActive === false)
  .map(([key]) => SECTION_PATHS[/** @type {keyof typeof SECTION_PATHS} */ (key)] ?? key);

// https://astro.build/config
export default defineConfig({
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  build: {
    inlineStylesheets: 'always'
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // GitHub Pages user site: https://seanwhite674.github.io/
  // (If the site ever moves to a sub-path, e.g. a repo named my-portfolio, set base to '/my-portfolio'.)
  site: 'https://seanwhite674.github.io',
  base: '/',
  integrations: [
    sitemap({
      filter: (page) =>
        !hiddenSections.some((s) => new URL(page).pathname.includes(`/${s}/`)),
    }),
  ],
});
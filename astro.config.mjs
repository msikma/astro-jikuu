// @ts-check

import {fileURLToPath} from 'node:url';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import {defineConfig} from 'astro/config';
import rehypePrettyCode from 'rehype-pretty-code';
import themeDadaMonokai from './src/styles/syntax/dada-monokai.json' with {type: 'json'};

const rehypeOptions = {
  theme: themeDadaMonokai,
  defaultLang: 'plaintext',
  bypassInlineCode: true,
  grid: true,
};

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@jikuu': fileURLToPath(new URL('./src', import.meta.url)),
        '@mdx': fileURLToPath(new URL('./src/components/Mdx', import.meta.url)),
      }
    }
  },
  markdown: {
    rehypePlugins: [[rehypePrettyCode, rehypeOptions]],
    syntaxHighlight: false,
  },
  redirects: {
    '/post': '/',
    '/posts': '/',
  },
	site: 'https://michielsikma.com',
	integrations: [mdx(), sitemap()],
});

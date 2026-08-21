import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署目标：新建仓库 new-blog -> https://kklt-ai.github.io/new-blog/
export default defineConfig({
  site: 'https://kklt-ai.github.io',
  base: '/new-blog/',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'vitesse-light',
        dark: 'vitesse-dark',
      },
      wrap: true,
    },
  },
});

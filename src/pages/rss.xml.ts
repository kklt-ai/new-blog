import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

const posts = (await getCollection('blog', ({ data }) => !data.draft))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const GET = () =>
  rss({
    title: '卡卡罗特AI · 硬核 AI 教程',
    description: '持续分享通俗易懂的硬核AI教程～',
    site: 'https://kklt-ai.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/new-blog/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>zh-cn</language>',
  });

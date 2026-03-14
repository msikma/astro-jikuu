import {defineCollection, z, type ImageFunction} from 'astro:content';
import {glob} from 'astro/loaders';

function baseArticleSchema(image: ImageFunction) {
  return z.object({
    title: z.string().optional(),
    archiveTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    type: z.string().optional().default('text'),
    updatedDate: z.coerce.date().optional(),
    heroImage: image().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
  });
}

const post = defineCollection({
  loader: glob({base: './src/content/posts', pattern: '**/*.{md,mdx}'}),
  schema: ({image}) => baseArticleSchema(image),
});

const page = defineCollection({
  loader: glob({base: './src/content/pages', pattern: '**/*.{md,mdx}'}),
  schema: ({image}) => baseArticleSchema(image),
});

export const collections = {
  post,
  page,
};

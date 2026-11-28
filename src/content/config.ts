import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['guides', 'knowledge', 'tutorials', 'plans']),
    categoryName: z.string(),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    relatedKeywords: z.array(z.string()).default([]),
    author: z.string().default('机场严选'),
    publishDate: z.string(),
    updatedDate: z.string(),
    sources: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    featuredOrder: z.number().optional(),
    draft: z.boolean().default(false)
  })
});

export const collections = { articles };

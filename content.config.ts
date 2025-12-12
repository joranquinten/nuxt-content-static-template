import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { asSitemapCollection } from '@nuxtjs/sitemap/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: 'sections/**/*.md',
      schema: z.object({
        title: z.array(z.string()),
        description: z.string(),
        order: z.number()
      })
    }),
    services: defineCollection({
      type: 'data',
      source: 'services/**/*.md',
      schema: z.object({
        title: z.array(z.string()),
        description: z.string(),
        order: z.number(),
        icon: z.string(),
        locale: z.string(),
      })
    }),
    pages: defineCollection(
      // adds the robots frontmatter key to the collection
      asSitemapCollection({
        type: 'page',
        source: 'pages/**/*.md',
        schema: z.object({
          title: z.string(),
          description: z.string(),
        }),
      }),
    ),
  },
})
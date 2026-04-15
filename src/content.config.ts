import { defineCollection, z, reference } from 'astro:content';
import { glob } from 'astro/loaders';

const filmsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/films' }),
  schema: z.object({
    // identity
    title: z.string(),
    year: z.number(),
    runtimeSeconds: z.number(),
    language: z.string().default('English'),
    country: z.string().optional(),

    // form & tags
    form: z.enum([
      'short film', 'feature', 'series', 'episode',
      'music video', 'animation', 'documentary',
      'experimental', 'essay film',
    ]),
    aiClassification: z.enum([
      'fully generative',
      'hybrid',
      'ai-assisted',
      'ai-performance',
    ]),
    tags: z.array(z.string()).default([]),

    // people
    makers: z.array(reference('makers')),
    credits: z.record(z.string(), z.string()).default({}),

    // tools
    toolsUsed: z.array(z.string()).default([]),

    // editorial
    logline: z.string(),
    poster: z.string().optional(),
    heroStill: z.string().optional(),
    stills: z.array(z.string()).default([]),

    // awards
    awards: z.array(z.object({
      festival: reference('festivals'),
      award: z.string(),
      year: z.number(),
    })).default([]),

    // discovery metadata
    publishedAt: z.date(),
    staffPick: z.boolean().default(false),
    featuredUntil: z.date().optional(),
    collections: z.array(reference('collections')).default([]),

    // watch links
    watchLinks: z.array(z.object({
      platform: z.string(),
      url: z.string().url(),
    })).default([]),

    // status
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
  }),
});

const makersCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/makers' }),
  schema: z.object({
    name: z.string(),
    bio: z.string(),
    location: z.string().optional(),
    links: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
    })).default([]),
    avatar: z.string().optional(),
  }),
});

const collectionsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collections' }),
  schema: z.object({
    title: z.string(),
    blurb: z.string(),
    coverImage: z.string().optional(),
    filmSlugs: z.array(z.string()),
    order: z.number().default(0),
  }),
});

const festivalsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/festivals' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string(),
    url: z.string().url(),
    location: z.string().optional(),
    iconSvg: z.string().optional(),
  }),
});

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    type: z.enum([
      'festival', 'submission deadline', 'screening',
      'premiere', 'awards ceremony', 'ama', 'online showcase',
    ]),
    startDate: z.date(),
    endDate: z.date().optional(),
    location: z.string(),
    blurb: z.string(),
    url: z.string().url(),
    relatedFestival: reference('festivals').optional(),
    relatedFilms: z.array(reference('films')).default([]),
    status: z.enum(['upcoming', 'live', 'past']).default('upcoming'),
  }),
});

export const collections = {
  films: filmsCollection,
  makers: makersCollection,
  collections: collectionsCollection,
  festivals: festivalsCollection,
  events: eventsCollection,
};

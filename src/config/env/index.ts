import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  GATSBY_BASE_URL: z.string().url(),
  GATSBY_API_BASE_URL: z.string().url(),

  GATSBY_UNIVERCITY_NAME: z.string().optional(),
  GATSBY_UNIVERCITY_EMAIL: z.string().email().optional(),
});

const parsed = schema.safeParse({
  NODE_ENV: process.env.GATSBY_APP_NODE_ENV,

  GATSBY_BASE_URL: process.env.GATSBY_APP_BASE_URL,
  GATSBY_API_BASE_URL: process.env.GATSBY_APP_API_BASE_URL,

  GATSBY_UNIVERCITY_NAME: process.env.GATSBY_APP_UNIVERCITY_NAME,
  GATSBY_UNIVERCITY_EMAIL: process.env.GATSBY_APP_UNIVERCITY_EMAIL,
});

if (!parsed.success) {
  console.error('Invalid environment variables:', z.treeifyError(parsed.error));

  throw new Error('Invalid environment variables');
}

export const clientEnv = parsed.data;

export type TClientEnv = z.infer<typeof schema>;

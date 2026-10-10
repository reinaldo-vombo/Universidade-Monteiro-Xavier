import { clientEnv } from './env';

// src/config/query.ts
const ONE_MINUTE = 1000 * 60;

export const revalidateTime = {
  oneMinute: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 1 : 0,
  twoMinutes: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 2 : 0,
  fiveMinutes: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 5 : 0,
  tenMinutes: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 10 : 0,
  thirtyMinutes: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 30 : 0,
  oneHour: clientEnv.NODE_ENV === 'production' ? ONE_MINUTE * 60 : 0,
} as const;

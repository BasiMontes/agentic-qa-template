export type Environment = 'local' | 'staging' | 'production';

export interface EnvConfig {
  base: string;
  api: string;
  user: {
    email: string;
    password: string;
  };
}

const envDataMap: Record<Environment, EnvConfig> = {
  local: {
    base: process.env.WEB_URL || 'http://localhost:3000',
    api: process.env.API_URL || 'http://localhost:4000',
    user: {
      email: process.env.QA_E2E_USER_EMAIL || 'local@example.com',
      password: process.env.QA_E2E_USER_PASSWORD || 'password123',
    },
  },
  staging: {
    base: process.env.WEB_URL || 'https://staging.example.com',
    api: process.env.API_URL || 'https://api-staging.example.com',
    user: {
      email: process.env.QA_E2E_USER_EMAIL || 'staging@example.com',
      password: process.env.QA_E2E_USER_PASSWORD || 'password123',
    },
  },
  production: {
    base: process.env.WEB_URL || 'https://example.com',
    api: process.env.API_URL || 'https://api.example.com',
    user: {
      email: process.env.QA_E2E_USER_EMAIL || 'prod@example.com',
      password: process.env.QA_E2E_USER_PASSWORD || 'password123',
    },
  },
};

export function getEnvConfig(env?: Environment): EnvConfig {
  const activeEnv: Environment = env || (process.env.NODE_ENV as Environment) || 'local';
  return envDataMap[activeEnv] || envDataMap.local;
}

export const config = getEnvConfig();

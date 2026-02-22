import { z } from 'zod';

/**
 * Environment variable validation schema using Zod
 * Ensures type-safe access to environment variables across the application
 */
export const envSchema = z.object({
  // Application
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  APP_PORT: z.coerce.number().default(3000),
  APP_NAME: z.string().default('NestJS Starter Kit'),
  APP_DESCRIPTION: z.string().default('A production-ready NestJS starter kit'),
  APP_VERSION: z.string().default('1.0.0'),
  API_PREFIX: z.string().default('api'),
  API_VERSION: z.string().default('v1'),

  // Database (MySQL)
  DB_HOST: z.string().default('localhost'),
  DB_PORT: z.coerce.number().default(3306),
  DB_USER: z.string().default('root'),
  DB_PASSWORD: z.string().default('root'),
  DB_NAME: z.string().default('nestjs_starter_dev'),
  DATABASE_URL: z.string().optional(),
  DB_SYNCHRONIZE: z.coerce.boolean().default(false),
  DB_LOGGING: z.coerce.boolean().default(false),

  // JWT (optional, for future use)
  JWT_SECRET: z.string().optional(),
  JWT_EXPIRATION: z.string().default('7d'),

  // Swagger
  SWAGGER_ENABLED: z.coerce.boolean().default(true),
});

export type Environment = z.infer<typeof envSchema>;

/**
 * Validates environment variables at application startup
 * Throws an error if any required variable is missing or invalid
 */
export function validateEnv(): Environment {
  const env = process.env;

  try {
    return envSchema.parse(env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issues = error.errors
        .map((e) => `${e.path.join('.')}: ${e.message}`)
        .join(', ');
      throw new Error(`Environment validation failed: ${issues}`);
    }
    throw error;
  }
}

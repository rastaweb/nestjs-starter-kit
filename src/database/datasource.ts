import { DataSource, DataSourceOptions } from 'typeorm';
import * as process from 'node:process';

// Import naming strategy safely - only if needed
let SnakeNamingStrategy: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const strategies = require('typeorm-naming-strategies');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  SnakeNamingStrategy = strategies.SnakeNamingStrategy;
} catch {
  // Fallback if package not available
  SnakeNamingStrategy = null;
}

/**
 * TypeORM DataSource Configuration
 * Handles both development (ts-node) and production (compiled JS) environments
 * Automatically detects environment and loads appropriate entities and migrations
 *
 * Entity Discovery:
 * - Development: Finds all .entity.ts files anywhere in src/ folder
 * - Production: Finds all .entity.js files anywhere in dist/ folder
 * - This allows developers to organize entities by feature/domain as they prefer
 *
 * Custom paths can be specified via DB_ENTITIES_PATH and DB_MIGRATIONS_PATH env vars
 */

const isProduction = process.env.NODE_ENV === 'production';
const isMigration = process.argv[1]?.includes('typeorm');

// Path resolution for entities and migrations
// Supports flexible entity discovery by using .entity.ts/.entity.js naming convention
// or environment variables for custom paths
const entitiesPath = process.env.DB_ENTITIES_PATH
  ? process.env.DB_ENTITIES_PATH.split(',')
  : isProduction
    ? ['dist/**/*.entity.js']
    : ['src/**/*.entity.ts'];

const migrationsPath = process.env.DB_MIGRATIONS_PATH
  ? process.env.DB_MIGRATIONS_PATH.split(',')
  : isProduction
    ? ['dist/database/migrations/**/*.js']
    : ['src/database/migrations/**/*.ts'];

const dataSourceConfig: DataSourceOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'nestjs_starter_dev',
  entities: [...entitiesPath],
  migrations: [...migrationsPath],
  subscribers: [],
  synchronize: false, // Always use migrations in production
  logging:
    process.env.DB_LOGGING === 'true' || process.env.NODE_ENV === 'development',
  ...(SnakeNamingStrategy && {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    namingStrategy: new SnakeNamingStrategy(),
  }),
  // Use ts-node in development for migrations
  ...(isMigration &&
    !isProduction && {
      cli: {
        entitiesDir: 'src/database/entities',
        migrationsDir: 'src/database/migrations',
        subscribersDir: 'src/database/subscribers',
      },
    }),
} as DataSourceOptions;

export const AppDataSource = new DataSource(dataSourceConfig);

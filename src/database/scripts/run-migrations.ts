import { AppDataSource } from '../datasource';
import * as process from 'node:process';

/**
 * Migration Runner Script
 * Runs pending migrations and handles errors gracefully
 * Works in both development (ts-node) and production (compiled JS)
 */
async function runMigrations(): Promise<void> {
  try {
    console.log('[DB] Initializing database connection...');

    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    console.log('[DB] Running pending migrations...');
    const hasPendingMigrations = await AppDataSource.showMigrations();

    if (!hasPendingMigrations) {
      console.log('[DB] No pending migrations found');
    } else {
      console.log('[DB] Found pending migration(s)');
      await AppDataSource.runMigrations();
      console.log('[DB] ✓ All migrations completed successfully');
    }
  } catch (error) {
    console.error('[DB] ✗ Migration failed:', error);
    process.exit(1);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

runMigrations().catch((error) => {
  console.error('[DB] Unhandled error:', error);
  process.exit(1);
});

import { AppDataSource } from '../datasource';
import * as process from 'node:process';

/**
 * Migration Revert Script
 * Reverts the last executed migration
 * Used for both development and production environments
 */
async function revertMigration(): Promise<void> {
  try {
    console.log('[DB] Initializing database connection...');

    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    console.log('[DB] Reverting last migration...');
    await AppDataSource.undoLastMigration();
    console.log('[DB] ✓ Migration reverted successfully');
  } catch (error) {
    console.error('[DB] ✗ Revert failed:', error);
    process.exit(1);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

revertMigration().catch((error) => {
  console.error('[DB] Unhandled error:', error);
  process.exit(1);
});

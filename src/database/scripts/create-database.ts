/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access */
import * as mysql from 'mysql2/promise';
import * as process from 'node:process';

/**
 * Database Creation Script
 * Creates the database if it doesn't exist
 * Connects with MySQL credentials to create database
 */
async function createDatabase(): Promise<void> {
  const dbHost = process.env.DB_HOST || 'localhost';
  const dbPort = parseInt(process.env.DB_PORT || '3306', 10);
  const dbUser = process.env.DB_USER || 'root';
  const dbPassword = process.env.DB_PASSWORD || 'root';
  const dbName = process.env.DB_NAME || 'nestjs_starter_dev';

  let connection;
  try {
    console.log(
      `[DB] Connecting to MySQL at ${dbHost}:${dbPort} with user ${dbUser}...`,
    );

    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
    });

    console.log(`[DB] Creating database "${dbName}" if not exists...`);
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );

    console.log(`[DB] ✓ Database "${dbName}" is ready`);
  } catch (error) {
    console.error('[DB] ✗ Failed to create database:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

void createDatabase().catch((error) => {
  console.error('[DB] Unhandled error:', error);
  process.exit(1);
});

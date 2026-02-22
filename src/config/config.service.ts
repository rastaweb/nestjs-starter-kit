import { Injectable } from '@nestjs/common';
import { Environment, validateEnv } from './env.validation';

/**
 * Application Configuration Service
 * Provides type-safe access to all environment variables
 * Validates environment on initialization
 */
@Injectable()
export class ConfigService {
  private env: Environment;

  constructor() {
    this.env = validateEnv();
  }

  /**
   * Get a specific environment variable value
   */
  get<K extends keyof Environment>(key: K): Environment[K] {
    return this.env[key];
  }

  /**
   * Get all environment variables
   */
  getAll(): Environment {
    return this.env;
  }

  // Application
  getNodeEnv(): string {
    return this.env.NODE_ENV;
  }

  getPort(): number {
    return this.env.APP_PORT;
  }

  getAppName(): string {
    return this.env.APP_NAME;
  }

  getAppDescription(): string {
    return this.env.APP_DESCRIPTION;
  }

  getAppVersion(): string {
    return this.env.APP_VERSION;
  }

  getApiPrefix(): string {
    return this.env.API_PREFIX;
  }

  getApiVersion(): string {
    return this.env.API_VERSION;
  }

  isProduction(): boolean {
    return this.env.NODE_ENV === 'production';
  }

  isDevelopment(): boolean {
    return this.env.NODE_ENV === 'development';
  }

  isTest(): boolean {
    return this.env.NODE_ENV === 'test';
  }

  // Database
  getDbHost(): string {
    return this.env.DB_HOST;
  }

  getDbPort(): number {
    return this.env.DB_PORT;
  }

  getDbUser(): string {
    return this.env.DB_USER;
  }

  getDbPassword(): string {
    return this.env.DB_PASSWORD;
  }

  getDbName(): string {
    return this.env.DB_NAME;
  }

  getDatabaseUrl(): string | undefined {
    return this.env.DATABASE_URL;
  }

  getDbSynchronize(): boolean {
    return this.env.DB_SYNCHRONIZE;
  }

  getDbLogging(): boolean {
    return this.env.DB_LOGGING;
  }

  // Swagger
  isSwaggerEnabled(): boolean {
    return this.env.SWAGGER_ENABLED;
  }

  // JWT (optional)
  getJwtSecret(): string | undefined {
    return this.env.JWT_SECRET;
  }

  getJwtExpiration(): string {
    return this.env.JWT_EXPIRATION;
  }
}

import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';

/**
 * Configuration Module
 * Provides centralized configuration management for the entire application
 * All environment variables are validated on application startup
 */
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class AppConfigModule {}

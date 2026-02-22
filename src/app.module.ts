import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfigModule } from './config/config.module';
import { ConfigService } from './config/config.service';
import { AppDataSource } from './database/datasource';

@Module({
  imports: [
    AppConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [ConfigService],
      useFactory: async () => {
        // Initialize the DataSource before returning configuration
        if (!AppDataSource.isInitialized) {
          await AppDataSource.initialize();
        }
        return AppDataSource.options;
      },
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';
import { swaggerConfig } from './config/app.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');
  const configService = app.get(ConfigService);

  // Set global prefix for all routes
  const apiPrefix = configService.getApiPrefix();
  app.setGlobalPrefix(apiPrefix);

  // Enable global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Setup Swagger documentation
  swaggerConfig.setup(app, configService);

  // Get port from configuration
  const port = configService.getPort();

  await app.listen(port);

  logger.log(
    `🚀 Application listening on http://localhost:${port}/${apiPrefix}`,
  );
  logger.log(
    `📚 Swagger documentation available at http://localhost:${port}/${apiPrefix}/docs`,
  );
}

void bootstrap();

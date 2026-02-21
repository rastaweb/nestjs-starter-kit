import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'node:process';
import { swaggerConfig } from './config/app.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  swaggerConfig.setup(app);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

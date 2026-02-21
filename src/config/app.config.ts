import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

type App = INestApplication<any>;

interface Config {
  setup(app: App): void;
}

class SwaggerConfig implements Config {
  setup(app: App) {
    const config = new DocumentBuilder()
      .setTitle('Trackly Backend')
      .setVersion('1.0.0')
      .addServer('http://localhost:4444')
      .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('doc', app, documentFactory);
  }
}

export const swaggerConfig = new SwaggerConfig();

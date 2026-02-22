import { INestApplication, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from './config.service';

type App = INestApplication<any>;

/**
 * Swagger Configuration
 * Sets up API documentation with security schemes and basic info
 */
export class SwaggerConfig {
  private logger = new Logger('SwaggerConfig');

  setup(app: App, configService: ConfigService): void {
    if (!configService.isSwaggerEnabled()) {
      this.logger.warn('Swagger is disabled');
      return;
    }

    const config = new DocumentBuilder()
      .setTitle(configService.getAppName())
      .setDescription(configService.getAppDescription())
      .setVersion(configService.getAppVersion())
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'JWT',
          description: 'Enter JWT token',
          in: 'header',
        },
        'bearer',
      )
      .addServer(`http://localhost:${configService.getPort()}`)
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });

    this.logger.log(
      `Swagger documentation available at http://localhost:${configService.getPort()}/api`,
    );
  }
}

export const swaggerConfig = new SwaggerConfig();

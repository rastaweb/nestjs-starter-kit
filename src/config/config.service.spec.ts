import { ConfigService } from './config.service';
import { validateEnv, envSchema } from './env.validation';

describe('ConfigService', () => {
  let configService: ConfigService;

  beforeEach(() => {
    // Store original env
    const originalEnv = process.env;

    // Mock environment variables
    process.env = {
      ...originalEnv,
      NODE_ENV: 'test',
      APP_PORT: '3000',
      APP_NAME: 'Test App',
      APP_DESCRIPTION: 'Test Description',
      APP_VERSION: '1.0.0',
      API_PREFIX: 'api',
      API_VERSION: 'v1',
      DB_HOST: 'localhost',
      DB_PORT: '3306',
      DB_USER: 'root',
      DB_PASSWORD: 'password',
      DB_NAME: 'test_db',
      SWAGGER_ENABLED: 'true',
    };

    configService = new ConfigService();
  });

  describe('getPort', () => {
    it('should return the port from environment', () => {
      expect(configService.getPort()).toBe(3000);
    });
  });

  describe('getAppName', () => {
    it('should return the app name', () => {
      expect(configService.getAppName()).toBe('Test App');
    });
  });

  describe('getAppDescription', () => {
    it('should return the app description', () => {
      expect(configService.getAppDescription()).toBe('Test Description');
    });
  });

  describe('getAppVersion', () => {
    it('should return the app version', () => {
      expect(configService.getAppVersion()).toBe('1.0.0');
    });
  });

  describe('getDbHost', () => {
    it('should return the database host', () => {
      expect(configService.getDbHost()).toBe('localhost');
    });
  });

  describe('getDbPort', () => {
    it('should return the database port', () => {
      expect(configService.getDbPort()).toBe(3306);
    });
  });

  describe('getDbUser', () => {
    it('should return the database user', () => {
      expect(configService.getDbUser()).toBe('root');
    });
  });

  describe('getDbPassword', () => {
    it('should return the database password', () => {
      expect(configService.getDbPassword()).toBe('password');
    });
  });

  describe('getDbName', () => {
    it('should return the database name', () => {
      expect(configService.getDbName()).toBe('test_db');
    });
  });

  describe('isProduction', () => {
    it('should return false when not in production', () => {
      expect(configService.isProduction()).toBe(false);
    });

    it('should return true when in production', () => {
      process.env.NODE_ENV = 'production';
      const testConfigService = new ConfigService();

      expect(testConfigService.isProduction()).toBe(true);
    });
  });

  describe('isDevelopment', () => {
    it('should return false when not in development', () => {
      expect(configService.isDevelopment()).toBe(false);
    });

    it('should return true when in development', () => {
      process.env.NODE_ENV = 'development';
      const testConfigService = new ConfigService();

      expect(testConfigService.isDevelopment()).toBe(true);
    });
  });

  describe('isSwaggerEnabled', () => {
    it('should return true when Swagger is enabled', () => {
      expect(configService.isSwaggerEnabled()).toBe(true);
    });
  });
});

describe('Environment Validation', () => {
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = process.env;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('envSchema', () => {
    it('should validate correct environment variables', () => {
      const validEnv = {
        NODE_ENV: 'development',
        APP_PORT: '3000',
        DB_HOST: 'localhost',
        DB_PORT: '3306',
        DB_USER: 'root',
        DB_PASSWORD: 'root',
        DB_NAME: 'nestjs_starter_dev',
      };

      expect(() => envSchema.parse(validEnv)).not.toThrow();
    });

    it('should use default values for optional env vars', () => {
      const minimalEnv = {
        DB_PASSWORD: 'postgres',
      };

      const result = envSchema.parse(minimalEnv);

      expect(result.NODE_ENV).toBe('development');

      expect(result.APP_PORT).toBe(3000);

      expect(result.DB_HOST).toBe('localhost');
    });

    it('should fail with invalid NODE_ENV value', () => {
      const invalidEnv = {
        NODE_ENV: 'invalid',
        DB_PASSWORD: 'postgres',
      };

      expect(() => envSchema.parse(invalidEnv)).toThrow();
    });

    it('should coerce string port to number', () => {
      const env = {
        APP_PORT: '8000',
        DB_PASSWORD: 'postgres',
      };

      const result = envSchema.parse(env);

      expect(result.APP_PORT).toBe(8000);

      expect(typeof result.APP_PORT).toBe('number');
    });
  });

  describe('validateEnv', () => {
    it('should validate and return environment', () => {
      process.env = {
        NODE_ENV: 'test',
        DB_PASSWORD: 'test_password',
      };

      const result = validateEnv();

      expect(result.NODE_ENV).toBe('test');

      expect(result.DB_PASSWORD).toBe('test_password');
    });

    it('should throw error with descriptive message on validation failure', () => {
      process.env = {
        NODE_ENV: 'invalid_env',
      };

      expect(() => validateEnv()).toThrow('Environment validation failed');
    });
  });
});

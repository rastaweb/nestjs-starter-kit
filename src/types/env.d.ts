declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Application
      NODE_ENV: 'development' | 'production' | 'test';
      PORT: string;
      API_PREFIX: string;
      API_VERSION: string;

      // Database
      DB_HOST: string;
      DB_PORT: string;
      DB_USERNAME: string;
      DB_PASSWORD: string;
      DB_DATABASE: string;
      DB_SYNCHRONIZE: string;
      DB_LOGGING: string;

      // JWT (optional)
      JWT_SECRET?: string;
      JWT_EXPIRATION: string;

      // Swagger
      SWAGGER_ENABLED: string;
    }
  }
}

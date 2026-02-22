# NestJS Starter Kit

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

A production-ready, fully Dockerized NestJS starter kit with TypeORM, MySQL, environment validation, automated migrations, and comprehensive documentation.

## Features

✨ **Core Framework**

- NestJS 10+ with TypeScript
- pnpm package management
- ESLint + Prettier configured
- Full TypeScript support with strict mode

🔧 **Database**

- MySQL 8 with TypeORM
- Flexible entity discovery (entities anywhere in project)
- Type-safe migrations
- Development and production migration support
- Automatic migration running in production Docker

📦 **Configuration**

- Centralized configuration management
- Environment validation with Zod
- Type-safe environment variables
- Support for custom configuration paths

🐳 **Docker**

- Multi-stage production Dockerfile
- Separate development Dockerfile with hot reload
- docker-compose for development (MySQL included)
- docker-compose for production (optimized)
- Non-root user for security
- Health checks configured

📚 **API Documentation**

- Swagger/OpenAPI integration
- Configurable via environment
- Bearer token authentication support
- Global API prefix and versioning

🧪 **Testing**

- Jest unit tests configured
- Test coverage reporting
- Configuration and database tests included
- E2E test setup

## Project Structure

```
.
├── docker/                          # Docker-related files
│   ├── Dockerfile.dev              # Development Docker image
│   └── Dockerfile.prod             # Production Docker image
├── src/
│   ├── config/                     # Configuration module
│   │   ├── config.module.ts        # Config module definition
│   │   ├── config.service.ts       # Configuration service
│   │   ├── app.config.ts           # Swagger setup
│   │   └── env.validation.ts       # Zod environment schema
│   ├── database/                   # Database setup
│   │   ├── datasource.ts           # TypeORM DataSource
│   │   ├── entities/               # Database entities
│   │   ├── migrations/             # Database migrations
│   │   └── scripts/                # Migration scripts
│   ├── app.module.ts               # Root module
│   └── main.ts                     # Application entry point
├── test/                           # E2E tests
├── docker-compose.dev.yml          # Development compose file
├── docker-compose.prod.yml         # Production compose file
├── .env.example                    # Environment variables template
├── package.json
└── tsconfig.json

```

## Prerequisites

- Node.js 20+ (for local development)
- MySQL 8+ (or use Docker)
- pnpm 8+ (package manager)
- Docker & Docker Compose (for containerized development)

## Quick Start

### 1. Installation

Clone the repository:

```bash
git clone https://github.com/rastaweb/nestjs-starter-kit.git
cd nestjs-starter-kit
```

Install dependencies with pnpm:

```bash
pnpm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with your settings. Key variables:

```env
NODE_ENV=development
APP_PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=nestjs_starter_dev
```

### 3. Development Workflow

**Local Development:**

```bash
# Start MySQL (requires local installation)
# Then run the app in watch mode
pnpm start:dev
```

**Docker Development (Recommended):**

```bash
# Start both app and MySQL with hot reload
docker-compose -f docker-compose.dev.yml up

# Run migrations
docker-compose -f docker-compose.dev.yml exec app pnpm migration:run
```

## Development

### Available Scripts

```bash
# Build the application
pnpm build

# Start development server (watch mode)
pnpm start:dev

# Start debug mode (with inspector)
pnpm start:debug

# Start production server
pnpm start:prod

# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:cov

# Run E2E tests
pnpm test:e2e

# Lint code
pnpm lint

# Format code
pnpm format
```

### Database Migrations

Migrations help track schema changes over time.

**Generate a new migration:**

```bash
# Creates a migration from entity changes
pnpm migration:generate
```

**Create a blank migration:**

```bash
# Useful for complex operations
pnpm migration:create
```

**Run migrations (Development):**

```bash
pnpm migration:run
```

**Run migrations (Production - Docker):**

```bash
# Migrations run automatically on startup
docker-compose -f docker-compose.prod.yml up
```

**Revert a migration:**

```bash
pnpm migration:revert
```

## Architecture

### Configuration Management

All configuration is centralized in the `ConfigService` and validated on startup using Zod schemas. This ensures:

- Type-safe environment variables
- Early validation with clear error messages
- Single source of truth for configuration

```typescript
// Access configuration anywhere
constructor(private configService: ConfigService) {}

const dbHost = this.configService.getDbHost();
const apiPort = this.configService.getPort();
const isProduction = this.configService.isProduction();
```

### Database Structure

TypeORM is configured with:

- **Development**: ts-node for running migrations with source TypeScript files
- **Production**: Pre-compiled JavaScript migrations
- **Flexible entity discovery**: Entities can be placed anywhere matching `src/**/*.entity.ts`
- **Automatic initialization**: DataSource initializes on app startup

### Environment Validation

Using Zod for type-safe environment validation:

```typescript
export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  APP_PORT: z.coerce.number().default(3000),
  DB_HOST: z.string().default('localhost'),
  // ... more fields
});
```

## Docker Usage

### Development with Docker

Start development environment:

```bash
docker-compose -f docker-compose.dev.yml up
```

This provides:

- Node.js container with hot reload
- MySQL container
- Debugger access on port 9229
- Volume mounting for live code updates

### Production Deployment

Build production image:

```bash
docker-compose -f docker-compose.prod.yml build
```

Start production environment:

```bash
# Set environment variables first
export DB_PASSWORD="your-secure-password"
docker-compose -f docker-compose.prod.yml up
```

Features:

- Multi-stage build (only runtime dependencies)
- Non-root user for security
- Health checks
- Automatic migrations before app start
- Optimized Alpine Linux base image

### Docker Environment Variables

For production, provide environment variables:

```bash
# Create .env.prod
NODE_ENV=production
APP_PORT=3000
DB_HOST=mysql
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your-secure-password
DB_NAME=nestjs_starter_prod
```

Pass to docker-compose:

```bash
docker-compose -f docker-compose.prod.yml --env-file .env.prod up
```

## Environment Configuration

### Available Variables

| Variable          | Default            | Description         |
| ----------------- | ------------------ | ------------------- |
| `NODE_ENV`        | development        | Runtime environment |
| `APP_PORT`        | 3000               | Application port    |
| `APP_NAME`        | NestJS Starter Kit | Application name    |
| `APP_VERSION`     | 1.0.0              | Application version |
| `DB_HOST`         | localhost          | Database host       |
| `DB_PORT`         | 3306               | Database port       |
| `DB_USER`         | root               | Database user       |
| `DB_PASSWORD`     | root               | Database password   |
| `DB_NAME`         | nestjs_starter_dev | Database name       |
| `API_PREFIX`      | api                | API global prefix   |
| `API_VERSION`     | v1                 | API version         |
| `SWAGGER_ENABLED` | true               | Enable Swagger docs |
| `JWT_SECRET`      | -                  | JWT signing key     |
| `JWT_EXPIRATION`  | 7d                 | JWT expiration      |

### Local Development

1. Copy `.env.example` to `.env`
2. Adjust values for your local setup
3. Run migrations: `pnpm migration:run`
4. Start dev server: `pnpm start:dev`

### Docker Development

1. Same `.env` file is used
2. Docker Compose reads from `.env`
3. Services are configured to use env variables
4. Migrations run automatically on startup

### Production

1. Create `.env.prod` with production secrets
2. Use strong passwords for database
3. Set `NODE_ENV=production`
4. Never commit production secrets to git
5. Use Docker secrets or external secret management

## Swagger API Documentation

Swagger is configured with:

- **Bearer authentication** support
- **Global API prefix** (`/api`)
- **Versioning** support
- **Title and description** from configuration
- **Security schemes** for JWT

Access documentation at: `http://localhost:3000/api/docs`

To disable Swagger in production:

```env
SWAGGER_ENABLED=false
```

## Testing

### Unit Tests

```bash
# Run tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage report
pnpm test:cov
```

Tests are included for:

- Configuration loading and validation
- Database connection setup
- Migration scripts

### E2E Tests

```bash
# Run E2E tests
pnpm test:e2e
```

## Publishing to npm

### Prepare for Publication

1. Update version in `package.json`:

```json
{
  "name": "@rastaweb/nestjs-starter-kit",
  "version": "1.0.0",
  "description": "Production-ready NestJS starter kit",
  "author": "RastaWeb"
}
```

2. Build the project:

```bash
pnpm build
```

3. Create npm account at https://www.npmjs.com/

4. Login to npm:

```bash
npm login
```

5. Publish:

```bash
npm publish --access public
```

### Using in Projects

After publishing, use in other projects:

```bash
npm install @rastaweb/nestjs-starter-kit
```

Or with pnpm:

```bash
pnpm add @rastaweb/nestjs-starter-kit
```

## Performance & Best Practices

### Development

- Hot reload enabled for fast iterations
- Source maps for debugging
- ESLint enforces code quality

### Production

- Compiled JavaScript (no TypeScript overhead)
- Minimal dependencies (no devDependencies)
- Non-root user reduces security risks
- Health checks for orchestrators
- Logging ready for monitoring

### Database

- Migrations tracked in version control
- Schema changes are reproducible
- Support for complex migrations
- Proper error handling

## Troubleshooting

### Port Already in Use

If port 3000 is occupied:

```bash
# Change in .env
APP_PORT=3001
```

### Database Connection Error

Check MySQL is running:

```bash
# Local development
mysql -u root -h localhost

# Docker development
docker-compose -f docker-compose.dev.yml ps
```

### Migration Issues

Clear and restart:

```bash
# Docker
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml up
```

### TypeORM Entity Not Found

Ensure entity file naming:

- Must end with `.entity.ts`
- Example: `user.entity.ts`
- Located anywhere in `src/`

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT Licensed. See [LICENSE](LICENSE) file for details.

## Support

For issues and questions:

- GitHub Issues: https://github.com/rastaweb/nestjs-starter-kit/issues
- Documentation: See docs in the repository

## Changelog

See [CHANGELOG.md](#) for version history and updates.

---

**Made with ❤️ by RastaWeb**

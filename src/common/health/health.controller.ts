import { Controller, Get } from '@nestjs/common';

/**
 * Health Check Controller
 * Provides basic health check endpoint for Docker and load balancers
 */
@Controller('health')
export class HealthController {
  @Get()
  checkHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}

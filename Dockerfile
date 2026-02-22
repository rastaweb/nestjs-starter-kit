# This is a placeholder Dockerfile.
# For development builds, use:     docker build -f docker/Dockerfile.dev .
# For production builds, use:      docker build -f docker/Dockerfile.prod .
#
# Or use docker-compose for easier management:
# Development:    docker-compose -f docker-compose.dev.yml up
# Production:     docker-compose -f docker-compose.prod.yml up

FROM node:20-alpine
WORKDIR /app
RUN echo "Please use docker/Dockerfile.dev or docker/Dockerfile.prod"
CMD ["echo", "This is a placeholder. Use Dockerfiles in the docker/ directory."]

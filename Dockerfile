FROM node:alpine3.23 as Installer
WORKDIR /app
COPY package.json ./
COPY pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

FROM node:alpine3.23 as Builder
WORKDIR /app
COPY --from=Installer /app/node_modules ./node_modules
COPY . .
RUN npm install -g pnpm
RUN pnpm run build

FROM node:alpine3.23 as Runner
WORKDIR /app
COPY --from=Builder /app/dist ./dist
COPY --from=Builder /app/node_modules ./node_modules
COPY --from=Builder /app/package.json ./
EXPOSE 4444
CMD ["node", "dist/index.js"]

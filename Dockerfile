FROM node:alpine3.23 AS installer
WORKDIR /app
COPY package.json ./
COPY pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

FROM node:alpine3.23 AS runner
WORKDIR /app
COPY --from=installer /app/node_modules ./node_modules
COPY . .
RUN npm install -g pnpm
RUN pnpm run build
EXPOSE ${PORT}
CMD ["pnpm", "start:dev"]

#FROM node:alpine3.23 AS runner
#WORKDIR /app
#COPY --from=builder /app/dist ./dist
#COPY --from=builder /app/node_modules ./node_modules
#COPY --from=builder /app/package.json ./
#
#EXPOSE ${PORT}
#CMD ["pnpm start:dev"]

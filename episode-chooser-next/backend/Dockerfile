FROM node:24-bookworm-slim AS builder
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY desktop/package.json desktop/
COPY shared/package.json shared/
RUN npm ci --workspace backend --include-workspace-root --ignore-scripts
COPY tsconfig.base.json ./
COPY shared/src shared/src
COPY backend/src backend/src
COPY backend/tsconfig.json backend/
RUN npm run build:api
FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY desktop/package.json desktop/
COPY shared/package.json shared/
RUN npm ci --workspace backend --omit=dev --ignore-scripts
COPY --from=builder /app/backend/dist backend/dist
USER node
ENV NODE_ENV=production
CMD ["node","backend/dist/backend/src/main.js"]

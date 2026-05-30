# syntax=docker/dockerfile:1

# --- build frontend ---
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public ./public
COPY src ./src
RUN npm run build

# --- production ---
FROM node:22-alpine AS production
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server ./server
COPY media ./media
COPY public ./public
COPY --from=build /app/dist ./dist

RUN mkdir -p server/data

EXPOSE 3000

VOLUME ["/app/server/data"]

CMD ["node", "server/index.js"]

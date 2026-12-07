# syntax=docker/dockerfile:1

# Stage 1: Build stage
FROM node:26.12.1-alpine AS builder

WORKDIR /app

# Install dependencies based on lockfile
COPY package.json package-lock.json ./
RUN npm ci

# Copy project files
COPY . .

ARG NUXT_PUBLIC_API_URL
ARG MIDTRANS_ENVIRONMENT
ENV NUXT_PUBLIC_API_URL=$NUXT_PUBLIC_API_URL
ENV MIDTRANS_ENVIRONMENT=$MIDTRANS_ENVIRONMENT
# Build the Nuxt 4 application for production
RUN npm run build

# Stage 2: Production runner
FROM node:26.12.1-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

# Copy build output from builder stage
COPY --from=builder --chown=node:node /app/.output ./.output

# Run as non-root user
USER node

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]


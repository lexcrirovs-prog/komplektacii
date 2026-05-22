FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:24-alpine AS builder
WORKDIR /app
ARG NEXT_PUBLIC_SITE_BASE_PATH=/komplcld2
ENV NEXT_PUBLIC_SITE_BASE_PATH=$NEXT_PUBLIC_SITE_BASE_PATH
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
ARG NEXT_PUBLIC_SITE_BASE_PATH=/komplcld2
COPY --from=builder /app/out /usr/share/nginx/html${NEXT_PUBLIC_SITE_BASE_PATH}
EXPOSE 80

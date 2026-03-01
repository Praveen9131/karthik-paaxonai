# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --only=production=false

# Build app (uses .env at build time for VITE_* vars)
COPY . .
ARG VITE_WHATSAPP_NUMBER=919962264760
ARG VITE_WEB3FORMS_ACCESS_KEY
ARG VITE_BASE_URL=
ENV VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER
ENV VITE_WEB3FORMS_ACCESS_KEY=$VITE_WEB3FORMS_ACCESS_KEY
ENV VITE_BASE_URL=$VITE_BASE_URL
RUN npm run build

# Stage 2: Production serve
FROM nginx:alpine

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

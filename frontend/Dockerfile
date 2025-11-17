# syntax=docker/dockerfile:1

#############################
# Build stage               #
#############################
FROM node:18-alpine AS build

WORKDIR /app

# Install dependencies based on lockfiles
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .

# Allow overriding the API URL at build time if needed
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build

#############################
# Production stage          #
#############################
FROM nginx:alpine AS production

# Copy compiled assets
COPY --from=build /app/dist /usr/share/nginx/html

# Provide custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]


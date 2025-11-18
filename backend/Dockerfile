# syntax=docker/dockerfile:1

#############################
# Base PHP-FPM image       #
#############################
FROM php:8.2-fpm-bullseye AS base

# Set working directory
WORKDIR /var/www/html

# Install system dependencies and PHP extensions
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        curl \
        libpng-dev \
        libonig-dev \
        libxml2-dev \
        libzip-dev \
        zip \
        unzip \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

#############################
# Development stage        #
#############################
FROM base AS dev

# Optionally install and enable Xdebug
ARG WITH_XDEBUG=false
RUN if [ "$WITH_XDEBUG" = "true" ]; then \
      pecl install xdebug && docker-php-ext-enable xdebug; \
    fi

# Copy Composer manifests first to leverage layer caching
COPY --chown=www-data:www-data composer.json composer.lock ./

# Install composer dependencies (including dev)
RUN composer install --no-interaction --prefer-dist

# Copy application source
COPY --chown=www-data:www-data . /var/www/html

# Ensure storage and cache directories are writable
RUN chmod -R 775 storage bootstrap/cache

EXPOSE 9000

CMD ["php-fpm"]

#############################
# Production stage         #
#############################
FROM base AS prod

# Copy Composer manifests first to leverage layer caching
COPY --chown=www-data:www-data composer.json composer.lock ./

# Install production dependencies only
RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader

# Copy application source
COPY --chown=www-data:www-data . /var/www/html

# Ensure storage and cache directories are writable
RUN chmod -R 775 storage bootstrap/cache

EXPOSE 9000

CMD ["php-fpm"]


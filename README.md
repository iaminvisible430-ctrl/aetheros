# AetherOS

A unified digital workspace for projects, knowledge, files and team collaboration.

## Stack
- Laravel 12 / PHP 8.3
- React + Inertia
- Vite + Tailwind CSS
- PostgreSQL
- FrankenPHP + Docker

## Current implementation
The initial dashboard shell is in place with workspace navigation, KPI cards, recent projects, focus tasks and responsive mobile navigation. The dashboard data currently comes from the Laravel route as sample data.

## Local setup
1. Install PHP 8.3+, Composer, Node.js and PostgreSQL.
2. Run `composer install`.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Configure PostgreSQL and set `APP_KEY` using `php artisan key:generate`.
6. Run `php artisan migrate`.
7. Run `npm run build`.
8. Start Laravel with `php artisan serve`.

## Production notes
This repository is intended for a stateless web runtime. Configure PostgreSQL, shared cache/session storage, object storage for uploads, and separate queue/scheduler workers. Do not store durable user files in the container filesystem.

The Docker and Vercel configuration is an initial deployment adapter and must be validated against the currently available Vercel container runtime before production.

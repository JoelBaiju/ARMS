# ARMS Backend

FastAPI backend for the Artefact Recovery Management System.

## Structure

- `app/api/v1` - versioned REST endpoints
- `app/core` - config, security, logging, constants, exceptions
- `app/database` - DB session / engine
- `app/modules/*` - business modules following shared layout
- `app/workers` - Celery tasks
- `app/shared` - generic shared utilities
- `tests` - integration / API tests
- `alembic` - migrations

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies
3. Run migrations
4. Start dev server

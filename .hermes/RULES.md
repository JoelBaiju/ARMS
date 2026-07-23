# RULES

## Purpose

This document defines the engineering rules that every contributor and AI assistant (Hermes) must follow when working on the ARMS project. These rules ensure consistency, maintainability, and high code quality.

---

# Architecture Rules

- Follow Clean Architecture principles.
- Use a Service Layer for all business logic.
- Keep views/controllers thin.
- Do not place business logic inside serializers or models.
- Repositories (or data access layer) should encapsulate database access where applicable.
- Keep modules loosely coupled.

---

## Backend Rules

- Use FastAPI.
- Use route handlers or dependency injection for request handling.
- Validate all request data through Pydantic schemas.
- Return consistent API responses.
- Never duplicate business logic.

## Database Rules

- Use PostgreSQL as the primary database.
- Use SQLAlchemy 2.x as the ORM.
- Use Alembic for migrations.
- Apply database constraints where appropriate.
- Use transactions for multi-step operations.
- Avoid N+1 queries and missing indexes.

---

# API Rules

- Follow REST conventions.
- Use versioned endpoints (e.g. /api/v1/).
- Secure endpoints with authentication unless explicitly public.
- Use pagination for list endpoints.
- Return meaningful HTTP status codes.

---

# AI Module Rules

- AI recommendations should be explainable.
- Low-confidence predictions must require human review.
- Preserve original inspection data for auditing.
- AI should assist decisions, not silently override critical operations.

---

# Coding Standards

- Write readable, maintainable code.
- Use descriptive variable and function names.
- Add type hints where practical.
- Avoid hard-coded values.
- Keep functions focused on a single responsibility.

---

# Testing Rules

- New features should include tests.
- Bug fixes should include regression tests.
- Validate edge cases where possible.

---

# Documentation Rules

- Update documentation when major architectural changes occur.
- Record important technical decisions in DECISIONS.md.
- Keep PROJECT.md aligned with project goals.

---

# Git Workflow

- Use feature branches.
- Keep commits small and meaningful.
- Open pull requests for review before merging.

---

# Things to Avoid

- Business logic inside views.
- Duplicate code.
- Direct database manipulation outside approved layers.
- Breaking API compatibility without documentation.
- Unreviewed architectural changes.

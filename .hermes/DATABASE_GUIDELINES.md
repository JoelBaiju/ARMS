# DATABASE_GUIDELINES

## Purpose

This document defines the database design standards for the ARMS project. These guidelines ensure that the schema remains scalable, maintainable, performant, and consistent across all modules.

---

# Database Engine

- Primary Database: PostgreSQL
- Use SQLAlchemy 2.x as the ORM.
- Use Alembic for migrations.
- Use UUID primary keys.
- Use UTC timestamps.

---

# Naming Conventions

## Tables

- Use lowercase snake_case.
- Keep names descriptive.

Examples:

- users
- roles
- returns
- inspections
- inventory_items

## Columns

- Use snake_case.
- Foreign keys should end with `_id`.
- Boolean fields should start with `is_`, `has_`, or `can_`.

Examples:

- created_at
- updated_at
- warehouse_id
- is_active

---

# Soft Delete

Use soft deletion for business records that may require auditing or recovery.

Suggested fields:

- is_deleted
- deleted_at
- deleted_by

---

# Auditing

Include common audit fields on business entities:

- created_at
- updated_at
- created_by
- updated_by

---

# Primary Keys

- Use UUIDs as primary keys.
- Keep the approach consistent within the project.

---

# Relationships

- Use SQLAlchemy relationship mapping for one-to-many and many-to-one.
- Use one-to-one relationships only when ownership is exclusive.
- Avoid polymorphic associations unless absolutely necessary.
- Define appropriate backrefs/back_populates values.

---

# Relationships

- Use ForeignKey for one-to-many.
- Use OneToOneField only when ownership is exclusive.
- Use ManyToManyField only when necessary.
- Define appropriate `related_name` values.

---

# Audit Fields

Every business entity should include:

- created_at
- updated_at

Where applicable:

- created_by
- updated_by

---

# Soft Delete

Use soft deletion for business records that may require auditing or recovery.

Suggested fields:

- is_deleted
- deleted_at
- deleted_by

---

# Migrations

- Every schema change requires a migration.
- Never edit an applied migration.
- Review generated migrations before committing.

---

# Indexing

Add indexes for:

- Foreign keys
- Frequently filtered columns
- Frequently sorted columns
- Unique business identifiers

Avoid unnecessary indexes.

---

# Constraints

Apply database constraints where appropriate:

- NOT NULL
- UNIQUE
- CHECK constraints
- Foreign keys

Validate critical rules at both the Pydantic/SQLAlchemy and database levels.

---

# Migrations

- Use Alembic for all schema changes.
- Every schema change requires a migration.
- Never edit an applied migration.
- Review generated migrations before committing.

---

# Transactions

Use database transactions for:

- Multi-step workflows
- Inventory updates
- Inspection completion
- AI recommendation persistence

Avoid partial updates.

---

# Performance

- Avoid N+1 queries.
- Use `select_related()` and `prefetch_related()`.
- Paginate large result sets.
- Optimize slow queries before adding complexity.

---

# Data Integrity

- Never bypass ORM validation without good reason.
- Keep referential integrity intact.
- Validate foreign key references before saving.

---

# Security

- Never build SQL using string concatenation.
- Prefer Django ORM.
- Use parameterized queries for raw SQL.

---

# Backup & Recovery

- Schedule regular backups.
- Test restore procedures.
- Document disaster recovery processes.

---

# Documentation

For every new model, document:

- Purpose
- Relationships
- Important constraints
- Business rules

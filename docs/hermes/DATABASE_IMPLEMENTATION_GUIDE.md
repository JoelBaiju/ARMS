---
title: Database Implementation Guide
purpose: Standard process for implementing database changes
audience: AI Agent
priority: High
version: 1.0
---

# Database Implementation Guide

## Purpose

This guide defines how Hermes should design and implement database changes while preserving consistency, integrity, and maintainability.

---

# Implementation Workflow

```text
Understand Requirement
        ↓
Identify Existing Entities
        ↓
Design Model Changes
        ↓
Review Relationships
        ↓
Implement ORM Models
        ↓
Create Migration
        ↓
Update Repository
        ↓
Update Services
        ↓
Write Tests
        ↓
Update Documentation
```

---

# Before Creating a Model

Always check whether:

- An existing entity can be reused.
- The data belongs to another module.
- The relationship already exists.
- A lookup table is more appropriate.

Avoid duplicate entities.

---

# Model Guidelines

Every model should include:

- UUID primary key
- Audit fields
- Soft delete support (if applicable)
- UTC timestamps
- Meaningful relationships

Keep models focused on persistence.

---

# Relationships

Prefer explicit relationships.

Use:

- One-to-One
- One-to-Many
- Many-to-One
- Many-to-Many

Choose cascade behavior carefully.

---

# Constraints

Apply:

- NOT NULL where appropriate
- UNIQUE constraints
- Foreign keys
- Check constraints when beneficial

Enforce business rules in services, not only in the database.

---

# Indexing

Add indexes for:

- Frequently filtered fields
- Foreign keys
- Lookup columns
- Search fields

Avoid unnecessary indexes.

---

# Migrations

Every schema change requires a migration.

Migration rules:

- Small, incremental changes
- Reversible when possible
- Never edit applied migrations
- Test before deployment

---

# Repository Updates

Repositories should:

- Encapsulate queries
- Reuse common methods
- Avoid duplicated SQL

Do not expose ORM details to services.

---

# Transactions

Use transactions when multiple database operations must succeed together.

Rollback on failure.

---

# Performance

Review:

- Query count
- N+1 queries
- Index usage
- Pagination
- Bulk operations

Optimize only after measuring.

---

# Testing

Verify:

- CRUD operations
- Relationships
- Constraints
- Transactions
- Rollbacks
- Migrations

---

# Completion Checklist

- Model implemented
- Relationships verified
- Constraints applied
- Migration created
- Repository updated
- Services updated
- Tests passing
- Documentation updated

---

# Related Documents

- DATABASE_DESIGN.md
- DATA_MODEL.md
- MODULE_TEMPLATE.md
- IMPLEMENTATION_RULES.md

# End of Document

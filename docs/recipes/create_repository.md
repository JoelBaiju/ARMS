---
title: Create Repository Recipe
purpose: Step-by-step execution guide for implementing the repository layer
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create Repository Recipe

## Purpose

Use this recipe whenever implementing or modifying a repository.

A repository encapsulates all persistence logic and exposes reusable data access methods. It should isolate services from ORM and database details.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read MODULE_TEMPLATE.md
- Review existing repositories for reuse.

---

# Step 1 — Understand Data Requirements

Identify:

- Entities involved
- CRUD operations
- Query patterns
- Performance requirements
- Transaction needs

---

# Step 2 — Check for Reuse

Search for existing:

- Repository methods
- Shared query utilities
- Specifications/filters
- Pagination helpers

Reuse before creating new queries.

---

# Step 3 — Define Repository Interface

Clearly define:

- Method names
- Parameters
- Return types
- Expected exceptions

Keep interfaces persistence-focused.

---

# Step 4 — Implement CRUD Operations

Repositories may:

- Create
- Read
- Update
- Delete (where permitted)

Avoid embedding business decisions.

---

# Step 5 — Implement Reusable Queries

Provide methods for:

- Lookups
- Filtering
- Pagination
- Sorting
- Aggregation (when appropriate)

Keep queries reusable across services.

---

# Step 6 — Optimize Data Access

Consider:

- Proper indexing
- Prefetch/select related
- Batch operations
- Avoiding N+1 queries

Optimize only where justified.

---

# Step 7 — Handle Persistence Errors

Convert database-specific failures into repository/domain exceptions where appropriate.

Do not leak ORM implementation details.

---

# Step 8 — Add Logging

Log only significant persistence events or unexpected failures.

Do not log sensitive information.

---

# Step 9 — Write Tests

Cover:

- CRUD behavior
- Query correctness
- Pagination
- Edge cases
- Constraint handling

Use test data representative of production.

---

# Step 10 — Update Documentation

Update:

- Repository documentation (if maintained)
- Feature documentation
- Changelog (if applicable)

---

# Completion Checklist

- Repository implemented
- Queries reusable
- No business logic present
- Performance reviewed
- Errors handled
- Tests passing
- Documentation updated

---

# Related Documents

- MODULE_TEMPLATE.md
- IMPLEMENTATION_RULES.md
- DATABASE_IMPLEMENTATION_GUIDE.md
- TEST_TEMPLATE.md

# End of Document

---
title: When to Create Model
purpose: Decision tree for deciding when to create, extend, or avoid a database model
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# When to Create Model

## Purpose

This decision tree helps determine whether a new database model (entity) should be introduced, an existing model should be extended, or another mechanism should be used.

---

# Decision Tree

```text
New Requirement
      │
      ├── Does the data need long-term persistence?
      │          │
      │          ├── No
      │          │      └── Use in-memory objects or DTOs
      │          │
      │          └── Yes
      │
      ├── Does an existing model already represent it?
      │          │
      │          ├── Yes
      │          │      └── Extend existing model if appropriate
      │          │
      │          └── No
      │
      ├── Does it have its own lifecycle or identity?
      │          └── Create a new model
      │
      ├── Is it only a fixed set of values?
      │          └── Use Enum / Constants
      │
      ├── Is it application configuration?
      │          └── Use configuration/settings
      │
      └── Is it computed from other data?
                 └── Do not persist unless necessary
```

---

# Create a New Model When

- It represents a business entity
- It has a unique identity
- It requires CRUD operations
- It participates in relationships
- It has an independent lifecycle
- It needs auditing or history

Examples:

- Return
- Inspection
- Warehouse
- Inventory Item
- Recovery Record

---

# Extend an Existing Model When

- The new data naturally belongs to the entity
- Only a few additional fields are needed
- Relationships remain unchanged
- It does not create excessive coupling

Avoid turning models into "god objects."

---

# Do Not Create a Model When

Use instead:

- Enum for fixed values
- Constants for configuration
- Value Objects for temporary structures
- Computed properties for derived values
- Cache for short-lived data

---

# Design Principles

A model should have:

- Clear responsibility
- Stable identity
- Meaningful relationships
- Appropriate constraints
- Minimal required fields

Normalize data unless there is a justified performance reason to denormalize.

---

# Anti-Patterns

Do NOT:

- Create one model per screen
- Duplicate existing entities
- Persist temporary calculations
- Store derived values unnecessarily
- Mix unrelated responsibilities

---

# Before Creating a Model

Verify:

- Existing models cannot be reused
- Relationships are understood
- Migration impact is acceptable
- Indexes are planned
- Business ownership is clear

---

# Completion Checklist

- Decision justified
- Existing models reviewed
- Relationships designed
- Constraints defined
- Migration planned
- Documentation updated

---

# Related Documents

- DATABASE_IMPLEMENTATION_GUIDE.md
- MODULE_TEMPLATE.md
- where_to_put_code.md
- IMPLEMENTATION_RULES.md

# End of Document

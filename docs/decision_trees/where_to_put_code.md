---
title: Where to Put Code
purpose: Decision tree for placing new code in the correct architectural layer
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Where to Put Code

## Purpose

This decision tree helps determine the correct location for new code before implementation. Always follow this guide to maintain a clean, modular architecture.

---

# Decision Tree

```text
New Requirement
      │
      ├── Is it an HTTP endpoint?
      │       └── api/
      │
      ├── Is it business workflow or orchestration?
      │       └── services/
      │
      ├── Is it database access or queries?
      │       └── repositories/
      │
      ├── Is it persistent domain data?
      │       └── models/
      │
      ├── Is it request/response validation?
      │       └── schemas/
      │
      ├── Is it reusable validation?
      │       └── validators/
      │
      ├── Is it constants or enums?
      │       └── constants/
      │
      ├── Is it custom error handling?
      │       └── exceptions/
      │
      ├── Is it background processing?
      │       └── workers/
      │
      └── Is it a cross-cutting utility?
              └── shared/utils/
```

---

# Layer Responsibilities

## API

- Accept requests
- Authenticate
- Authorize
- Validate
- Call services
- Return responses

Never place business logic here.

## Services

- Business rules
- Workflow orchestration
- Transactions
- Coordination between repositories

## Repositories

- CRUD operations
- Queries
- Pagination
- Data persistence only

## Models

- Domain entities
- Relationships
- Constraints

## Schemas

- Request validation
- Response serialization
- API contracts

## Validators

- Reusable validation rules
- Domain-specific checks

## Workers

- Long-running tasks
- Scheduled jobs
- Queue processing

## Shared Utilities

Use only for generic helpers that have no business-specific knowledge.

---

# Anti-Patterns

Do NOT:

- Put SQL inside APIs
- Put business logic in repositories
- Access ORM directly from APIs
- Duplicate validation across layers
- Create circular dependencies

---

# Completion Checklist

- Correct layer selected
- Responsibilities respected
- No duplicated logic
- Dependencies flow inward
- Architecture remains modular

---

# Related Documents

- MODULE_TEMPLATE.md
- FILE_RESPONSIBILITIES.md
- IMPLEMENTATION_RULES.md
- create_module.md
- create_service.md
- create_repository.md

# End of Document

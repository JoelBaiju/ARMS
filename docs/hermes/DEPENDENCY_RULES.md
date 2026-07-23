---
title: Dependency Rules
purpose: Define allowed dependencies between layers and modules
audience: AI Agent
priority: High
version: 1.0
---

# Dependency Rules

## Purpose

This document defines how code is allowed to depend on other code.
Hermes must preserve these rules to avoid tight coupling, circular dependencies,
and architectural drift.

---

# Golden Rule

Dependencies always point inward.

```text
API
  ↓
Service
  ↓
Repository
  ↓
Database
```

Never reverse this direction.

---

# Allowed Layer Dependencies

| Layer | May Depend On | Must NOT Depend On |
|--------|---------------|--------------------|
| API | Services, Schemas | Repositories, Database |
| Service | Repositories, Validators, Constants | API |
| Repository | Models, Database | Services, API |
| Models | ORM/Base Classes | Services, Repositories |
| Schemas | Validation Libraries | Services, Database |
| Validators | Constants | API, Database |
| Tests | Any production layer | Nothing outside test scope |

---

# Cross-Module Rules

Modules communicate through Services only.

Correct

```text
ReturnService
      ↓
InventoryService
```

Incorrect

```text
ReturnRepository
      ↓
InventoryRepository
```

---

# Shared Code

Place reusable code in shared modules only when it is genuinely generic.

Examples

- Logging
- Configuration
- Common utilities
- Base classes

Do not move business logic into shared utilities.

---

# Circular Dependencies

Never create circular imports.

If two services depend on each other:

1. Re-evaluate module ownership.
2. Extract shared logic.
3. Introduce an orchestration service if required.

---

# AI Integration

Business modules interact with AI through an AI service abstraction.

```text
InspectionService
      ↓
AIService
      ↓
OCR / Detection Models
```

Business modules should not call model implementations directly.

---

# Configuration Access

Always obtain configuration through the project's configuration layer.

Never hardcode:

- URLs
- Secrets
- Credentials
- Environment-specific values

---

# Decision Checklist

Before adding a dependency ask:

- Is this dependency pointing inward?
- Can I reuse an existing service?
- Does this create coupling?
- Will this introduce a circular dependency?
- Does this violate module ownership?

If any answer is "yes", redesign before implementing.

---

# Related Documents

- IMPLEMENTATION_RULES.md
- MODULE_TEMPLATE.md
- FILE_RESPONSIBILITIES.md

# End of Document

---
title: Module Template
purpose: Canonical structure for all business modules
audience: AI Agent
priority: Critical
version: 1.0
---

# Module Template

## Purpose

This document defines the standard structure every business module must follow.

Hermes should use this template whenever creating a new module or extending an existing one.

---

# Standard Folder Structure

```text
module_name/
├── api/
├── models/
├── schemas/
├── repositories/
├── services/
├── validators/
├── constants/
├── exceptions/
├── tests/
└── __init__.py
```

Every module should follow this layout unless there is a strong architectural reason not to.

---

# Layer Responsibilities

## API

Responsible for:

- Routes
- Authentication
- Authorization
- Request/response mapping

Must not contain business logic.

---

## Schemas

Responsible for:

- Request validation
- Response serialization

Must not contain business rules.

---

## Models

Responsible for:

- Database entities
- Relationships
- Constraints

Must not contain workflows or business decisions.

---

## Repository

Responsible for:

- CRUD
- Database queries
- Persistence

Must not contain business logic.

---

## Service

Responsible for:

- Business rules
- Workflow orchestration
- Cross-module coordination
- Transaction management

This is the primary owner of business behavior.

---

## Validators

Reusable domain validation that does not belong in schemas.

---

## Constants

Business constants, enums, and configuration values local to the module.

---

## Exceptions

Module-specific exception classes.

---

## Tests

Include:

- Unit tests
- Integration tests
- Permission tests
- Validation tests

---

# Dependency Flow

```text
API
↓
Service
↓
Repository
↓
Database
```

Never reverse this dependency direction.

---

# Creating a New Module

1. Create the module folder.
2. Add the standard subfolders.
3. Define models.
4. Define request/response schemas.
5. Implement repositories.
6. Implement services.
7. Expose API routes.
8. Add permissions if required.
9. Write tests.
10. Update documentation.

---

# Naming Conventions

Examples:

- InspectionService
- InspectionRepository
- CreateInspectionRequest
- InspectionResponse
- InspectionModel

Avoid generic names like Helper, Manager, or Utils.

---

# Cross-Module Communication

Always communicate through services.

Correct:

```text
ReturnService
    ↓
InventoryService
```

Incorrect:

```text
ReturnRepository
    ↓
InventoryRepository
```

---

# Checklist

- Module follows standard layout
- Layer responsibilities respected
- Business logic in services
- Database access through repositories
- Tests added
- Documentation updated

---

# Related Documents

- IMPLEMENTATION_RULES.md
- PROJECT_CONTEXT.md
- FILE_RESPONSIBILITIES.md
- DEPENDENCY_RULES.md

# End of Document

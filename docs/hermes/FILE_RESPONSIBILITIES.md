---
title: File Responsibilities
purpose: Define ownership and responsibilities of every file type
audience: AI Agent
priority: High
version: 1.0
---

# File Responsibilities

## Purpose

This document defines what each file type is responsible for. Hermes should place code in the correct file based on responsibility rather than convenience.

---

# Responsibility Matrix

| File Type | Owns | Must NOT Own |
|------------|------|--------------|
| api | Routes, auth checks, request/response handling | Business logic, SQL |
| service | Business rules, workflows, orchestration | HTTP routing, raw SQL |
| repository | Database queries, persistence | Business rules |
| model | Entity definitions, relationships | Business workflows |
| schema | Validation, serialization | Business decisions |
| validator | Complex domain validation | Persistence |
| constants | Enums, fixed values | Runtime logic |
| exceptions | Custom exception classes | Recovery workflows |
| tests | Verification of behavior | Production code |

---

# API Files

Responsibilities

- Define endpoints
- Parse requests
- Call services
- Return responses

Never:

- Write SQL
- Perform business decisions
- Access repositories directly

---

# Service Files

Responsibilities

- Implement business logic
- Coordinate repositories
- Manage transactions
- Call other services

Never:

- Return HTTP responses
- Depend on API routers

---

# Repository Files

Responsibilities

- CRUD operations
- Query optimization
- Persistence

Never:

- Validate business rules
- Call services

---

# Model Files

Responsibilities

- Database entities
- Relationships
- Constraints

Never:

- Execute workflows
- Query the database directly

---

# Schema Files

Responsibilities

- Input validation
- Output serialization

Never:

- Modify data
- Implement business logic

---

# Validator Files

Use validators when rules are reusable across multiple services.

Examples:

- Barcode format
- SKU format
- Business policy checks

---

# Constants

Store:

- Enums
- Status values
- Configuration constants

Avoid hardcoded magic values throughout the codebase.

---

# Exceptions

Create module-specific exceptions with meaningful names.

Example:

- ReturnNotFoundError
- InvalidInspectionStateError

---

# Tests

Every module should include:

- Unit tests
- Integration tests
- Permission tests
- Validation tests

---

# Decision Guide

If implementing...

- New endpoint → api/
- Business workflow → services/
- Database query → repositories/
- New entity → models/
- Request model → schemas/
- Shared validation → validators/
- Fixed values → constants/
- Error class → exceptions/
- Verification → tests/

---

# Checklist

- Code placed in correct layer
- No responsibility leakage
- No duplicated logic
- Dependencies respected

---

# Related Documents

- MODULE_TEMPLATE.md
- IMPLEMENTATION_RULES.md
- DEPENDENCY_RULES.md

# End of Document

---
title: Feature Template
purpose: Standard blueprint for implementing business features
audience: AI Agent
priority: High
version: 1.0
---

# Feature Template

## Purpose

Use this template whenever implementing a new feature or making significant changes to an existing one.

The goal is to ensure every feature follows the same architectural pattern and implementation process.

---

# Feature Overview

Feature Name:

Business Module:

Business Purpose:

Primary Users:

Related Features:

Dependencies:

---

# Business Requirements

Describe:

- What problem does this feature solve?
- Who uses it?
- What are the expected outcomes?
- What business rules apply?

---

# Data Model

Identify:

- Existing entities reused
- New entities required
- Relationships
- Constraints

Never duplicate existing entities.

---

# API Design

List endpoints.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | | |
| POST | | |
| PUT/PATCH | | |
| DELETE | | |

For each endpoint define:

- Authentication
- Authorization
- Request schema
- Response schema
- Error responses

---

# Implementation Flow

```text
Request
   ↓
API
   ↓
Service
   ↓
Repository
   ↓
Database

(Optional)

Service
   ↓
AI Service
   ↓
Prediction
```

---

# Business Logic

Document:

- Validation rules
- State transitions
- Permission checks
- Side effects
- Notifications
- Audit logging

Business rules belong in services.

---

# Permissions

Specify:

- Required roles
- Required permissions
- Restricted operations

---

# AI Integration (Optional)

If AI is involved:

- Input
- Output
- Confidence threshold
- Human review requirement
- Failure handling

AI should recommend—not make—business decisions.

---

# Error Handling

Define:

- Validation errors
- Permission errors
- Business rule violations
- Resource not found
- Unexpected failures

Return consistent API responses.

---

# Logging

Log:

- Feature creation
- Updates
- Important state changes
- Security events
- Failures

---

# Testing

Include:

- Unit tests
- Integration tests
- Permission tests
- Validation tests
- Edge cases

---

# Documentation Updates

Update:

- Feature documentation
- API documentation
- Architecture docs (if affected)
- Changelog (if used)

---

# Feature Completion Checklist

- Business requirements implemented
- API completed
- Validation complete
- Permissions enforced
- Logging added
- Errors handled
- Tests passing
- Documentation updated

---

# Related Documents

- IMPLEMENTATION_RULES.md
- MODULE_TEMPLATE.md
- API_IMPLEMENTATION_GUIDE.md
- TEST_TEMPLATE.md

# End of Document

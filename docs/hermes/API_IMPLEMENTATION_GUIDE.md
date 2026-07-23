---
title: API Implementation Guide
purpose: Standard process for implementing REST APIs
audience: AI Agent
priority: High
version: 1.0
---

# API Implementation Guide

## Purpose

This guide defines the standard workflow for implementing REST API endpoints.

Hermes should follow these steps for every new endpoint.

---

# Implementation Workflow

```text
Understand Requirement
        ↓
Identify Module
        ↓
Define Request Schema
        ↓
Define Response Schema
        ↓
Implement Service Logic
        ↓
Implement Repository Changes
        ↓
Create API Route
        ↓
Add Authentication
        ↓
Add Authorization
        ↓
Write Tests
        ↓
Update Documentation
```

---

# Endpoint Checklist

Before creating an endpoint:

- Verify feature ownership
- Reuse existing services
- Reuse existing schemas
- Check permissions
- Review existing routes

---

# Standard Responsibilities

## Route

- Receive request
- Validate input
- Authenticate user
- Authorize action
- Call service
- Return response

Never:

- Write SQL
- Implement business rules

---

## Service

Responsible for:

- Business logic
- Validation
- Workflow
- Transactions

---

## Repository

Responsible for:

- Queries
- CRUD
- Persistence

---

# Request Validation

Validate:

- Required fields
- Field types
- Enum values
- Business constraints

Reject invalid requests before reaching persistence.

---

# Authentication

Protected endpoints must verify identity before processing.

Public endpoints should be explicitly documented.

---

# Authorization

Always verify permissions inside the business workflow.

Do not rely solely on frontend restrictions.

---

# Standard Responses

## Success

```json
{
  "success": true,
  "data": {}
}
```

## Failure

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

---

# Logging

Log:

- Resource creation
- Updates
- Deletions
- Permission failures
- Unexpected exceptions

---

# API Versioning

Use the project's versioning strategy.

Avoid breaking existing clients.

---

# Testing

Every endpoint should test:

- Success
- Validation failures
- Authentication failures
- Authorization failures
- Resource not found
- Unexpected errors

---

# Completion Checklist

- Route added
- Schemas implemented
- Service implemented
- Repository updated
- Permissions enforced
- Logging added
- Tests passing
- Documentation updated

---

# Related Documents

- IMPLEMENTATION_RULES.md
- FEATURE_TEMPLATE.md
- ERROR_HANDLING_TEMPLATE.md
- TEST_TEMPLATE.md

# End of Document

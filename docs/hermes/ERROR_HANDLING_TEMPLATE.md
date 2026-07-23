---
title: Error Handling Template
purpose: Standardize exceptions and error handling
audience: AI Agent
priority: High
version: 1.0
---

# Error Handling Template

## Purpose

This document defines how errors should be detected, raised, logged, and returned throughout the application.

The goal is consistent, predictable, and secure error handling.

---

# Error Handling Principles

- Fail early with clear validation.
- Return structured error responses.
- Never expose internal implementation details.
- Log unexpected failures.
- Prefer custom exceptions over generic exceptions.

---

# Error Categories

## Validation Errors (400)

Examples

- Invalid request body
- Missing required fields
- Invalid barcode format

---

## Authentication Errors (401)

Examples

- Invalid token
- Expired token
- Missing credentials

---

## Authorization Errors (403)

Examples

- Missing permission
- Role restriction

---

## Resource Errors (404)

Examples

- Return not found
- Inspection not found
- User not found

---

## Business Rule Errors (409)

Examples

- Invalid state transition
- Duplicate barcode
- Already processed

---

## Unexpected Errors (500)

Examples

- Database failure
- External service failure
- AI inference failure

Never expose stack traces to clients.

---

# Exception Naming

Prefer descriptive names:

- ReturnNotFoundError
- InvalidInspectionStateError
- DuplicateBarcodeError
- PermissionDeniedError

Avoid generic names like CustomError or AppError.

---

# Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "RETURN_NOT_FOUND",
    "message": "Return not found."
  }
}
```

Keep the structure consistent across all APIs.

---

# Logging Rules

Log:

- Unexpected exceptions
- Security events
- Business failures
- Retry exhaustion

Do not log:

- Passwords
- Tokens
- Secrets
- Sensitive personal information

---

# Retry Strategy

Retry only transient failures such as:

- Network timeout
- Temporary AI service outage
- Queue timeout

Do not retry validation or business rule failures.

---

# Recovery Strategy

Whenever possible:

- Roll back transactions
- Preserve data integrity
- Return actionable error messages
- Record audit events

---

# Implementation Checklist

- Custom exception used
- Correct HTTP status
- Structured response
- Secure logging
- No sensitive data leaked
- Transaction handled correctly

---

# Related Documents

- IMPLEMENTATION_RULES.md
- API_IMPLEMENTATION_GUIDE.md
- TEST_TEMPLATE.md

# End of Document

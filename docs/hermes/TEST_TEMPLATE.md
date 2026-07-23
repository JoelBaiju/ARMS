---
title: Test Template
purpose: Standard testing blueprint for all features
audience: AI Agent
priority: High
version: 1.0
---

# Test Template

## Purpose

This document defines how Hermes should design, organize, and implement tests for every feature.

Every production feature should include automated tests.

---

# Testing Philosophy

Tests should be:

- Repeatable
- Independent
- Fast
- Readable
- Deterministic

Avoid tests that depend on execution order.

---

# Test Structure

Every feature should consider:

- Unit Tests
- Integration Tests
- API Tests
- Permission Tests
- Validation Tests
- Edge Case Tests

---

# Folder Structure

```text
tests/
├── unit/
├── integration/
├── api/
├── fixtures/
└── conftest.py
```

---

# Unit Tests

Test individual services, validators, and utilities.

Do not require external services or databases unless explicitly intended.

---

# Integration Tests

Verify interaction between:

- API
- Service
- Repository
- Database

Ensure workflows behave correctly.

---

# API Tests

Validate:

- Status codes
- Response schema
- Authentication
- Authorization
- Validation errors

---

# Permission Tests

Verify:

- Allowed roles
- Denied roles
- Missing permissions

---

# Validation Tests

Cover:

- Missing fields
- Invalid formats
- Boundary values
- Business rule violations

---

# Edge Cases

Always test:

- Empty input
- Large input
- Duplicate requests
- Invalid identifiers
- Concurrent operations (where applicable)

---

# Fixtures

Reuse fixtures for:

- Users
- Roles
- Sample entities
- Authentication tokens

Avoid duplicate setup code.

---

# Mocking

Mock only external dependencies such as:

- AI services
- Email
- SMS
- Third-party APIs

Do not mock business logic under test.

---

# Naming Convention

Examples:

- test_create_return_success
- test_create_return_invalid_barcode
- test_permission_denied_for_operator

Use descriptive names.

---

# Coverage Expectations

Every feature should verify:

- Success path
- Validation failures
- Permission failures
- Business rule failures
- Unexpected exceptions

---

# Completion Checklist

- Unit tests added
- Integration tests added
- API tests added
- Edge cases covered
- Fixtures reused
- External services mocked
- Tests passing

---

# Related Documents

- FEATURE_TEMPLATE.md
- ERROR_HANDLING_TEMPLATE.md
- IMPLEMENTATION_RULES.md

# End of Document

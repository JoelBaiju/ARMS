---
title: Create API Recipe
purpose: Step-by-step execution guide for creating REST API endpoints
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create API Recipe

## Purpose

Use this recipe whenever a new REST API endpoint is required.

This recipe defines the implementation sequence to ensure consistency, security, and maintainability.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read API_IMPLEMENTATION_GUIDE.md
- Verify a similar endpoint does not already exist.

---

# Step 1 — Understand the Requirement

Identify:

- Business purpose
- HTTP method
- Request data
- Response data
- Authentication requirement
- Authorization requirement

---

# Step 2 — Reuse Existing Components

Check for existing:

- Schemas
- Services
- Repositories
- Validators
- Response models

Reuse before creating new code.

---

# Step 3 — Design the Endpoint

Define:

- Route path
- HTTP method
- Request schema
- Response schema
- Status codes
- Error responses

Keep routes resource-oriented.

---

# Step 4 — Create Request Schema

Validate:

- Required fields
- Types
- Formats
- Constraints

Reject invalid input before business logic.

---

# Step 5 — Implement Route

The API layer should:

- Receive request
- Authenticate user
- Authorize action
- Validate input
- Call service
- Return formatted response

Never implement business logic in the route.

---

# Step 6 — Implement Service Call

Services should:

- Execute business workflow
- Enforce business rules
- Coordinate repositories
- Handle transactions

---

# Step 7 — Handle Errors

Return standardized responses for:

- Validation errors
- Authentication failures
- Authorization failures
- Business rule violations
- Unexpected exceptions

Follow ERROR_HANDLING_TEMPLATE.md.

---

# Step 8 — Add Logging

Log:

- Resource creation
- Updates
- Deletions
- Security events
- Unexpected failures

Avoid logging sensitive data.

---

# Step 9 — Write Tests

Cover:

- Success path
- Validation failures
- Authentication failures
- Authorization failures
- Not found
- Unexpected errors

---

# Step 10 — Update Documentation

Update:

- API documentation
- Feature documentation
- Changelog (if applicable)

---

# Completion Checklist

- Route created
- Schema implemented
- Service integrated
- Authentication enforced
- Authorization enforced
- Errors handled
- Logging added
- Tests passing
- Documentation updated

---

# Related Documents

- API_IMPLEMENTATION_GUIDE.md
- IMPLEMENTATION_RULES.md
- FEATURE_TEMPLATE.md
- TEST_TEMPLATE.md
- ERROR_HANDLING_TEMPLATE.md

# End of Document

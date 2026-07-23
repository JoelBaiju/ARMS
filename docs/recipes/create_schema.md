---
title: Create Schema Recipe
purpose: Step-by-step execution guide for implementing request and response schemas
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create Schema Recipe

## Purpose

Use this recipe whenever creating or modifying request/response schemas.

Schemas define the contract between clients and the application by validating input and serializing output consistently.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read API_IMPLEMENTATION_GUIDE.md
- Review existing schemas for reuse.

---

# Step 1 — Understand the Contract

Identify:

- Request fields
- Response fields
- Required vs optional fields
- Validation rules
- Business constraints

---

# Step 2 — Check for Reuse

Search for existing:

- Base schemas
- Shared validators
- Common response models
- Pagination schemas

Reuse before creating new definitions.

---

# Step 3 — Design the Schema

Define:

- Field names
- Data types
- Defaults
- Nested objects
- Enumerations

Use consistent naming across the project.

---

# Step 4 — Add Validation

Validate:

- Required fields
- Length limits
- Value ranges
- Formats (email, phone, date, UUID)
- Enum values
- Cross-field constraints

Reject invalid data before reaching the service layer.

---

# Step 5 — Serialize Responses

Ensure responses:

- Contain only intended fields
- Hide internal implementation details
- Use consistent formatting
- Include metadata where appropriate

---

# Step 6 — Handle Errors

Return clear validation errors with:

- Field name
- Error message
- Validation reason

Avoid exposing internal stack traces.

---

# Step 7 — Maintain Compatibility

When evolving schemas:

- Preserve backward compatibility where possible
- Version breaking changes
- Deprecate fields gradually

---

# Step 8 — Write Tests

Cover:

- Valid payloads
- Missing fields
- Invalid formats
- Boundary values
- Nested validation
- Serialization correctness

---

# Step 9 — Update Documentation

Update:

- API documentation
- Schema reference
- Feature documentation

---

# Completion Checklist

- Schema implemented
- Validation complete
- Serialization verified
- Errors standardized
- Tests passing
- Documentation updated

---

# Related Documents

- API_IMPLEMENTATION_GUIDE.md
- IMPLEMENTATION_RULES.md
- ERROR_HANDLING_TEMPLATE.md
- TEST_TEMPLATE.md

# End of Document

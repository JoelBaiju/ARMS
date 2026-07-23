---
title: Create Module Recipe
purpose: Step-by-step execution guide for creating a new business module
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create Module Recipe

## Purpose

Use this recipe whenever a new business module is requested.

Examples:

- Returns
- Inspection
- Inventory
- Recovery
- Warehouse
- Notifications

This recipe defines the execution order—not architecture theory.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read MODULE_TEMPLATE.md
- Read FEATURE_TEMPLATE.md
- Verify the module does not already exist.

---

# Step 1 — Understand the Requirement

Determine:

- Business objective
- Module owner
- Inputs
- Outputs
- Dependencies
- Related features

Do not begin coding until the scope is clear.

---

# Step 2 — Check for Reuse

Search for:

- Existing models
- Services
- Repositories
- Schemas
- Shared utilities

Reuse before creating new components.

---

# Step 3 — Create Folder Structure

Create the standard module layout:

```text
module/
├── api/
├── services/
├── repositories/
├── models/
├── schemas/
├── validators/
├── constants/
├── exceptions/
└── tests/
```

Follow MODULE_TEMPLATE.md exactly.

---

# Step 4 — Design the Data Model

- Reuse existing entities where possible.
- Define relationships.
- Add constraints.
- Plan migrations.

---

# Step 5 — Implement Repository

Repositories should:

- Encapsulate persistence
- Expose reusable queries
- Avoid business logic

---

# Step 6 — Implement Services

Services should:

- Implement workflows
- Enforce business rules
- Coordinate repositories
- Handle transactions

---

# Step 7 — Implement API

Create endpoints:

- Request validation
- Authentication
- Authorization
- Response formatting
- Error handling

Follow API_IMPLEMENTATION_GUIDE.md.

---

# Step 8 — Add Validation

Validate:

- Required fields
- Business rules
- Permissions
- State transitions

Reject invalid requests early.

---

# Step 9 — Add Tests

Implement:

- Unit tests
- Integration tests
- API tests
- Permission tests
- Validation tests

Follow TEST_TEMPLATE.md.

---

# Step 10 — Update Documentation

Update:

- Feature documentation
- API documentation
- Architecture docs (if affected)
- Changelog (if used)

---

# Completion Checklist

- Module created
- Folder structure correct
- Models implemented
- Repository implemented
- Services implemented
- APIs implemented
- Validation complete
- Tests passing
- Documentation updated

---

# Related Documents

- MODULE_TEMPLATE.md
- FEATURE_TEMPLATE.md
- IMPLEMENTATION_RULES.md
- API_IMPLEMENTATION_GUIDE.md
- DATABASE_IMPLEMENTATION_GUIDE.md
- TEST_TEMPLATE.md

# End of Document

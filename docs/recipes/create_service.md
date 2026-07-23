---
title: Create Service Recipe
purpose: Step-by-step execution guide for implementing business services
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create Service Recipe

## Purpose

Use this recipe whenever implementing or modifying a service layer.

A service coordinates business workflows, enforces business rules, and orchestrates repositories without knowing HTTP or database implementation details.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read MODULE_TEMPLATE.md
- Read FEATURE_TEMPLATE.md
- Identify whether an existing service can be reused.

---

# Step 1 — Understand the Business Workflow

Identify:

- Business objective
- Inputs
- Outputs
- Required business rules
- Related modules
- Transaction boundaries

Do not begin coding until the workflow is understood.

---

# Step 2 — Check for Reuse

Search for existing:

- Services
- Validators
- Repositories
- Shared utilities

Reuse before creating new logic.

---

# Step 3 — Define Service Interface

Clearly define:

- Method names
- Parameters
- Return values
- Exceptions
- Dependencies

Keep interfaces simple and business-oriented.

---

# Step 4 — Implement Business Rules

The service should:

- Validate business conditions
- Enforce permissions (when applicable)
- Coordinate multiple repositories
- Handle state transitions
- Trigger downstream workflows

Business logic belongs here.

---

# Step 5 — Coordinate Repositories

Services may:

- Read data
- Create records
- Update records
- Delete records (when permitted)

Repositories should never call other repositories directly.

---

# Step 6 — Handle Transactions

Wrap related operations in a transaction when they must succeed or fail together.

Rollback on failure.

---

# Step 7 — Raise Domain Exceptions

Raise descriptive exceptions for:

- Validation failures
- Business rule violations
- Missing resources
- Invalid state transitions

Do not expose infrastructure exceptions directly.

---

# Step 8 — Add Logging

Log:

- Important state changes
- Business events
- Security-sensitive actions
- Unexpected failures

Never log passwords, secrets, or tokens.

---

# Step 9 — Write Tests

Cover:

- Success path
- Business rule failures
- Transaction rollback
- Permission checks
- Edge cases

Mock only external services.

---

# Step 10 — Update Documentation

Update:

- Feature documentation
- Service documentation (if maintained)
- Changelog (if applicable)

---

# Completion Checklist

- Service implemented
- Business rules enforced
- Repositories coordinated
- Transactions handled
- Exceptions standardized
- Logging added
- Tests passing
- Documentation updated

---

# Related Documents

- IMPLEMENTATION_RULES.md
- MODULE_TEMPLATE.md
- FEATURE_TEMPLATE.md
- ERROR_HANDLING_TEMPLATE.md
- TEST_TEMPLATE.md

# End of Document

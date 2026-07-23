---
title: New Feature Checklist
purpose: Quality checklist before implementing a new feature
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# New Feature Checklist

## Purpose

Use this checklist before implementing any new feature to ensure consistency with the project architecture, business rules, and quality standards.

---

# Requirement Review

- [ ] Business objective is clearly defined
- [ ] Scope is understood
- [ ] Inputs and outputs identified
- [ ] Acceptance criteria documented
- [ ] Dependencies identified

---

# Architecture Review

- [ ] Existing feature reviewed for reuse
- [ ] Correct module selected
- [ ] Correct architectural layer selected
- [ ] No duplicate functionality introduced
- [ ] Decision trees consulted

---

# Data & Models

- [ ] Existing models reviewed
- [ ] New model justified (if required)
- [ ] Relationships defined
- [ ] Migrations planned
- [ ] Indexes considered

---

# API & Validation

- [ ] API contract defined
- [ ] Schemas created or reused
- [ ] Validation rules documented
- [ ] Error responses standardized
- [ ] Authentication and authorization reviewed

---

# Business Logic

- [ ] Service layer identified
- [ ] Business rules documented
- [ ] Transactions identified
- [ ] Worker required evaluated

---

# Testing

- [ ] Unit tests planned
- [ ] Integration tests planned
- [ ] Edge cases identified
- [ ] Failure scenarios covered

---

# Documentation

- [ ] Feature documentation updated
- [ ] API documentation updated
- [ ] Architecture changes documented
- [ ] Related knowledge files updated

---

# Ready to Implement

All applicable items should be complete before coding begins.

# Related Documents

- PROJECT_CONTEXT.md
- IMPLEMENTATION_RULES.md
- where_to_put_code.md
- when_to_create_model.md
- when_to_use_worker.md

# End of Document

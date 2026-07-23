---
title: Before Commit Checklist
purpose: Quality gate before committing code to version control
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Before Commit Checklist

## Purpose

Use this checklist before every commit to ensure the codebase remains clean, stable, secure, and maintainable.

---

# Code Quality

- [ ] Code follows project architecture
- [ ] No duplicated logic introduced
- [ ] Naming conventions followed
- [ ] Dead code removed
- [ ] TODO/FIXME items reviewed

---

# Business Logic

- [ ] Business rules implemented in services
- [ ] No business logic inside APIs or repositories
- [ ] State transitions validated
- [ ] Transactions handled correctly

---

# Data & Database

- [ ] Migrations created (if required)
- [ ] Migrations tested
- [ ] Queries reviewed for efficiency
- [ ] Indexes considered for new queries

---

# API

- [ ] Request validation complete
- [ ] Response schema verified
- [ ] Authentication enforced
- [ ] Authorization enforced
- [ ] Error responses standardized

---

# Testing

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Regression tests pass
- [ ] Edge cases verified
- [ ] Manual testing completed (if applicable)

---

# Security

- [ ] No secrets or credentials committed
- [ ] Sensitive data not logged
- [ ] Input validation verified
- [ ] Permissions reviewed

---

# Documentation

- [ ] Feature documentation updated
- [ ] API documentation updated
- [ ] Changelog updated (if applicable)

---

# Git Review

- [ ] Commit contains only intended files
- [ ] Commit message is clear and descriptive
- [ ] No temporary/debug files included
- [ ] Formatting/linting completed

---

# Ready to Commit

Commit only after all applicable items have been completed.

# Related Documents

- IMPLEMENTATION_RULES.md
- TEST_TEMPLATE.md
- API_IMPLEMENTATION_GUIDE.md
- new_feature.md

# End of Document

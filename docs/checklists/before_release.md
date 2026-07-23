---
title: Before Release Checklist
purpose: Final quality gate before deploying a release to staging or production
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Before Release Checklist

## Purpose

Use this checklist before every release to ensure the application is stable, secure, observable, and recoverable.

---

# Release Readiness

- [ ] Scope matches the release plan
- [ ] All planned features completed
- [ ] No known blocker defects remain
- [ ] Product owner approval obtained (if applicable)

---

# Testing

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] End-to-end tests pass
- [ ] Regression testing completed
- [ ] Performance testing completed (if required)

---

# Database

- [ ] Migrations reviewed
- [ ] Migration rollback verified
- [ ] Backups completed
- [ ] Seed data validated (if applicable)

---

# Security

- [ ] Secrets managed securely
- [ ] Security review completed
- [ ] Access controls verified
- [ ] Dependency vulnerabilities reviewed

---

# Operations

- [ ] Monitoring configured
- [ ] Alerts configured
- [ ] Logs verified
- [ ] Health checks available
- [ ] Background workers operational

---

# Deployment

- [ ] Environment variables verified
- [ ] Configuration validated
- [ ] CI/CD pipeline green
- [ ] Rollback plan documented
- [ ] Deployment window confirmed

---

# Documentation

- [ ] Release notes prepared
- [ ] API documentation updated
- [ ] User documentation updated (if applicable)
- [ ] Architecture documentation updated

---

# Post-Release Plan

- [ ] Smoke tests identified
- [ ] Success metrics defined
- [ ] Team ownership confirmed
- [ ] Incident contacts available

---

# Release Approval

Deploy only after all applicable checklist items are complete.

# Related Documents

- before_commit.md
- TEST_TEMPLATE.md
- IMPLEMENTATION_RULES.md
- PROJECT_CONTEXT.md

# End of Document

# CODING_STANDARDS

## Purpose

This document defines the coding conventions for the ARMS project. Every contributor and AI assistant should follow these standards to keep the codebase consistent, readable, maintainable, and easy to review.

---

# General Principles

- Write clean, readable code.
- Prefer simplicity over cleverness.
- Follow the Single Responsibility Principle.
- Avoid code duplication (DRY).
- Keep modules loosely coupled.
- Optimize for maintainability before optimization.

---

## Python Standards

- Follow PEP 8.
- Use type hints where practical.
- Use descriptive names for variables, classes, and functions.
- Avoid wildcard imports.
- Keep functions focused on one responsibility.
- Prefer composition over inheritance unless inheritance is clearly beneficial.

Example:

```python
def calculate_recovery_score(defects: list[dict]) -> float:
    ...
```

---

## FastAPI Standards

- Keep route handlers thin.
- Business logic belongs in the service layer.
- Pydantic schemas handle validation only.
- SQLAlchemy models represent data, not business workflows.
- Reuse common dependencies where appropriate.

---

## API Standards

- Use consistent response formats.
- Return appropriate HTTP status codes.
- Validate all inputs.
- Do not expose internal exceptions to clients.
- Version public APIs.
- Prefer Pydantic schemas for request/response validation.

---

# Database Standards

- Use migrations for every schema change.
- Add indexes to frequently queried columns.
- Avoid unnecessary nullable fields.
- Use transactions for multi-step database operations.

---

# AI Module Standards

- AI models must return confidence scores.
- Preserve original inputs for auditing.
- Log inference failures.
- Never silently override human decisions.

---

# Logging

- Log meaningful events.
- Avoid logging sensitive information.
- Use structured logging where possible.

---

# Error Handling

- Raise specific exceptions.
- Handle expected failures gracefully.
- Provide actionable error messages.

---

# Testing

- Write tests for new features.
- Add regression tests for bug fixes.
- Cover edge cases where practical.

---

# Documentation

- Public classes and complex functions should include docstrings.
- Update documentation when architecture changes.
- Record major technical decisions in DECISIONS.md.

---

# Code Review Checklist

Before merging:

- [ ] Code builds successfully
- [ ] Tests pass
- [ ] No duplicated logic
- [ ] Documentation updated
- [ ] Security considerations reviewed
- [ ] Performance impact considered

---

# Things to Avoid

- Large functions
- Circular dependencies
- Hard-coded configuration
- Business logic inside views
- Unused code
- Magic numbers without explanation

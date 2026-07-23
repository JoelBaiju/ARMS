# DECISIONS

## Purpose

This document records the important architectural, technical, and business decisions made during the development of the ARMS project.

Every significant decision should include:
- What was decided
- Why it was chosen
- Alternatives considered
- Expected impact

This helps Hermes and future contributors understand the reasoning behind the project instead of repeating discussions or introducing conflicting approaches.

---

# Decision Log

---

## Decision ID: ADR-001

**Title:** Backend Framework

**Status:** Accepted

**Date:** _(Update when finalized)_

### Decision

Use **FastAPI** as the primary backend framework.

### Reason

- Modern async support
- Native OpenAPI documentation
- Strong type validation with Pydantic
- Excellent performance for API-first services
- Large ecosystem and community adoption

### Alternatives

- Django + Django REST Framework
- Flask
- Node.js

### Impact

Defines future database schema and migration strategy as well as API conventions.

---

## Decision ID: ADR-002

**Title:** Primary Database

**Status:** Accepted

### Decision

Use **PostgreSQL** as the production database.

### Reason

- Strong relational data integrity
- Excellent JSON/advanced-type support
- Compatible with SQLAlchemy and Alembic
- Broad tooling and operational maturity
- Suitable for future scaling and extensions

### Alternatives

- MySQL
- SQLite
- MongoDB

### Impact

Defines future database schema, migration strategy, and ORM layer.

---

## Decision ID: ADR-003

**Title:** AI Inspection Strategy

**Status:** Proposed

### Decision

Use separate AI components for:
- Barcode Recognition
- OCR
- Defect Detection
- Recommendation Engine

### Reason

Independent components can be upgraded without affecting the entire pipeline.

### Alternatives

Single end-to-end AI model.

### Impact

Improves modularity and maintainability.

---

## Decision ID: ADR-004

**Title:** Project Architecture

**Status:** Proposed

### Decision

Adopt Clean Architecture with:
- API Layer
- Service Layer
- Repository/Data Access Layer
- AI Services
- Infrastructure Layer

### Reason

Keeps business logic isolated from framework-specific code.

### Impact

Improves testing, scalability, and maintainability.

---

# Pending Decisions

Record future decisions here.

Examples:
- OCR Engine
- Defect Detection Model
- Deployment Platform
- Cloud Storage
- Message Queue
- Authentication Provider

---

# Decision Template

## Decision ID: ADR-XXX

**Title:**

**Status:** Proposed / Accepted / Rejected / Superseded

**Date:**

### Decision

...

### Reason

...

### Alternatives

...

### Impact

...

### Notes

...

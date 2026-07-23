# PROJECT

## Project Name

ARMS (Apparel Returns Management System)

---

# Purpose

ARMS is an AI-powered garment returns management platform designed to help warehouses inspect returned garments, detect defects, classify their condition, and recommend the most suitable recovery action.

The platform reduces manual inspection effort by combining computer vision, OCR, barcode recognition, and business rules.

---

# Goals

- Digitize garment return inspection
- Automate barcode scanning
- Extract garment information using OCR
- Detect garment defects using AI
- Classify defect severity
- Recommend the best recovery action
- Track inventory throughout the recovery lifecycle
- Provide warehouse visibility and analytics

---

# Core Modules

- Authentication
- Users
- Returns
- Inspection
- Barcode Recognition
- OCR
- Defect Detection
- Recommendation Engine
- Inventory
- Warehouse
- Reports

---

# Technology Stack

## Backend
- Python
- FastAPI
- SQLAlchemy 2.x
- Alembic
- PostgreSQL
- Celery
- Redis

## Frontend
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Query
- Zustand

## AI
- OCR Engine
- Defect Detection Model
- Recommendation Model

## Infrastructure
- Docker
- Nginx
- GitHub

---

# Guiding Principles

- Clean Architecture
- Repository Pattern
- Service Layer
- Modular Design
- API First
- AI Assisted Decisions
- Human Approval for Critical Operations

---

# Project Scope

The system manages the complete lifecycle of returned garments from warehouse intake through inspection, recovery recommendation, inventory update, and final reporting.

---

# Out of Scope

- E-commerce storefront
- Customer ordering
- Payment processing
- Manufacturing management

---

# Success Criteria

The project is considered successful when:

- Inspection workflow is fully digital
- AI can assist inspectors with high confidence
- Inventory remains synchronized
- Warehouse operations are traceable
- Reports provide actionable insights
- System is scalable and maintainable

---

# Related Documents

- README.md
- PROJECT_CONTEXT.md
- RULES.md
- STATUS.md
- DECISIONS.md

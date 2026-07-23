---
title: Inventory Feature Knowledge
purpose: Project-specific knowledge for the Inventory module
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Inventory

## Purpose

The Inventory module manages all garments after inspection. It tracks their current state, location, availability, and lifecycle until recovery, disposal, resale, or other final outcomes.

This document describes business knowledge and integration points, not implementation details.

---

# Objectives

- Register inspected garments
- Track inventory status
- Maintain storage location
- Monitor inventory movements
- Support downstream recovery and warehouse operations
- Preserve complete inventory history

---

# Actors

- Warehouse Staff
- Inventory Manager
- Recovery Team
- Administrator
- AI Services (recommendations only)

---

# Responsibilities

The Inventory module is responsible for:

- Inventory registration
- Item status management
- Storage location assignment
- Stock movement tracking
- Availability tracking
- Inventory history

The Inventory module is NOT responsible for:

- Performing inspections
- User authentication
- Barcode recognition logic
- AI defect detection
- Business reporting calculations

---

# Business Workflow

```text
Completed Inspection
        ↓
Receive Recommendation
        ↓
Create Inventory Record
        ↓
Assign Storage Location
        ↓
Update Inventory Status
        ↓
Warehouse Operations
        ↓
Recovery / Disposal / Resale
```

---

# Inventory Lifecycle

1. Inspection completed.
2. Inventory record created.
3. Storage location assigned.
4. Item moved as required.
5. Status updated through business workflows.
6. Item reaches final disposition.

---

# Inventory States

Typical states include:

- Pending
- Available
- Reserved
- Under Recovery
- Ready for Resale
- Recycled
- Disposed
- Archived

State transitions must follow business rules.

---

# Related Data

- Garment
- Inspection
- Storage Location
- Warehouse
- Recovery
- Audit Log
- Inventory Transactions

---

# Business Rules

- Every inventory item originates from an inspection.
- Each item has one current status.
- Every movement must be recorded.
- Historical records should never be overwritten.
- Status changes must be auditable.

---

# Integration Points

Inventory exchanges data with:

- Inspection
- Warehouse
- Recovery
- Reports
- Authentication
- Users

---

# Common Failure Cases

- Missing inspection
- Invalid status transition
- Unknown storage location
- Duplicate inventory record
- Item not found

---

# Typical APIs

- POST /inventory
- GET /inventory
- GET /inventory/{id}
- PATCH /inventory/{id}
- POST /inventory/{id}/move
- POST /inventory/{id}/status

---

# Testing Focus

Verify:

- Inventory creation
- Status transitions
- Movement tracking
- Location assignment
- Duplicate prevention
- Audit history
- Integration with inspection

---

# Related Documents

- inspection.md
- warehouse.md
- recovery.md
- reports.md
- FEATURE_TEMPLATE.md
- PROJECT_CONTEXT.md

# End of Document

---
title: Returns Feature Knowledge
purpose: Project-specific knowledge for the Returns module
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Returns

## Purpose

The Returns module manages garments entering the ARMS platform after being returned from customers, retail stores, distributors, or logistics partners. It serves as the entry point for the operational lifecycle.

This document describes business knowledge, workflows, and integration points—not implementation details.

---

# Objectives

- Register returned garments
- Capture return metadata
- Validate returned items
- Assign return references
- Route garments for inspection
- Maintain a complete return history

---

# Actors

- Warehouse Staff
- Returns Operator
- Inspector
- Administrator
- Logistics Partner (external)

---

# Responsibilities

The Returns module is responsible for:

- Return registration
- Return source tracking
- Return reason capture
- Return validation
- Return status management
- Routing items to inspection

The Returns module is NOT responsible for:

- Defect detection
- Inventory management
- Recovery decisions
- Authentication
- User management

---

# Business Workflow

```text
Returned Garment
        ↓
Receive Shipment
        ↓
Register Return
        ↓
Validate Return Details
        ↓
Generate Return Reference
        ↓
Assign for Inspection
        ↓
Inspection Begins
```

---

# Return Lifecycle

1. Return received.
2. Return registered.
3. Return validated.
4. Return assigned a tracking/reference number.
5. Garment routed to inspection.
6. Return completed after successful inspection handoff.

---

# Return Sources

Examples include:

- Customer
- Retail Store
- Marketplace
- Distributor
- Warehouse Transfer

---

# Return Reasons

Typical reasons include:

- Size issue
- Damaged product
- Manufacturing defect
- Wrong item delivered
- Customer dissatisfaction
- Other business-defined reasons

---

# Related Data

- Return
- Garment
- Customer (optional)
- Shipment
- Inspection
- Audit Log

---

# Business Rules

- Every returned garment must have a return record.
- A return may contain one or more garments.
- Each return must have a source.
- Returns must be validated before inspection.
- Every status change must be auditable.

---

# Return Status

Typical statuses:

- Received
- Registered
- Awaiting Inspection
- Under Inspection
- Completed
- Cancelled

State transitions should follow business rules.

---

# Integration Points

Returns exchanges data with:

- Inspection
- Inventory
- Warehouse
- Reports
- Authentication
- Users

---

# Common Failure Cases

- Duplicate return reference
- Missing return source
- Invalid return reason
- Unknown garment
- Failed inspection assignment

---

# Typical APIs

- POST /returns
- GET /returns
- GET /returns/{id}
- PATCH /returns/{id}
- POST /returns/{id}/assign-inspection
- GET /returns/{id}/history

---

# Testing Focus

Verify:

- Return registration
- Validation rules
- Status transitions
- Inspection assignment
- Duplicate prevention
- Audit history

---

# Related Documents

- inspection.md
- inventory.md
- warehouse.md
- reports.md
- FEATURE_TEMPLATE.md
- PROJECT_CONTEXT.md

# End of Document

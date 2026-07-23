---
title: Inspection Feature Knowledge
purpose: Project-specific knowledge for the Inspection module
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Inspection

## Purpose

The Inspection module is the heart of the ARMS platform. It evaluates every returned garment, determines its condition, categorizes defects, and produces recommendations that drive downstream inventory and recovery workflows.

This document describes business knowledge, responsibilities, workflows, and integration points—not implementation details.

---

# Objectives

- Register incoming garments
- Identify each garment using barcode/OCR
- Detect visible defects
- Classify garment condition
- Recommend recovery action
- Maintain complete inspection history

---

# Actors

- Inspector
- Warehouse Staff
- Recovery Team
- Administrator
- AI Services

---

# Responsibilities

The Inspection module is responsible for:

- Barcode scanning
- OCR extraction
- Image capture
- Defect detection
- Manual inspection support
- Defect classification
- Quality grading
- Inspection approval
- Recommendation generation

The Inspection module is NOT responsible for:

- Inventory storage
- Shipping
- Sales
- User management
- Authentication

---

# Business Workflow

```text
Returned Garment
        ↓
Barcode Scan
        ↓
OCR (if required)
        ↓
Image Capture
        ↓
AI Defect Detection
        ↓
Inspector Review
        ↓
Condition Classification
        ↓
Recovery Recommendation
        ↓
Inventory Update
        ↓
Warehouse Routing
```

---

# Inspection Lifecycle

1. Receive garment.
2. Identify garment.
3. Capture required images.
4. Detect defects.
5. Review AI findings.
6. Finalize inspection.
7. Generate recommendation.
8. Forward to Inventory and Warehouse.

---

# Inputs

- Barcode
- Garment images
- OCR text
- Inspector observations
- Product metadata

---

# Outputs

- Inspection record
- Defect list
- Quality grade
- Recommendation
- Audit trail

---

# Business Rules

- Every garment must have one inspection.
- Every inspection must reference a garment.
- AI recommendations require human review unless explicitly configured.
- All inspection changes must be auditable.
- Completed inspections should become read-only except through approved correction workflows.

---

# AI Integration

Uses:

- Barcode recognition
- OCR
- Defect detection
- Recommendation engine

AI assists inspectors; it does not replace business approval.

---

# Related Data

- Garment
- Inspection
- Images
- Defects
- Recommendations
- Inventory
- Warehouse
- Audit Log

---

# Integration Points

Inspection exchanges data with:

- Authentication
- Users
- Inventory
- Returns
- Recovery
- Warehouse
- Reports
- AI Pipeline

---

# Common Failure Cases

- Barcode unreadable
- OCR failure
- Missing images
- AI prediction unavailable
- Invalid inspection state
- Duplicate inspection

---

# Typical APIs

- POST /inspections
- GET /inspections
- GET /inspections/{id}
- PATCH /inspections/{id}
- POST /inspections/{id}/approve
- POST /inspections/{id}/images

---

# Testing Focus

Verify:

- Inspection creation
- Barcode workflow
- OCR workflow
- Defect detection integration
- Manual review
- Recommendation generation
- State transitions
- Audit logging

---

# Related Documents

- ai/pipeline.md
- ai/barcode.md
- ai/ocr.md
- ai/defect_detection.md
- inventory.md
- returns.md
- FEATURE_TEMPLATE.md
- PROJECT_CONTEXT.md

# End of Document

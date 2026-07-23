---
title: Inspection Context Map
purpose: High-level context map of the inspection workflow and interactions
audience: AI Agent (Hermes)
priority: High
version: 1.0
---

# Inspection Context Map

## Purpose

This document explains how the Inspection module interacts with the rest of the ARMS platform and how information flows through the inspection lifecycle.

---

# Context Overview

```text
Returned Garment
        │
        ▼
Return Registration
        │
        ▼
Barcode Scan
        │
        ▼
OCR Extraction
        │
        ▼
Image Capture
        │
        ▼
AI Defect Detection
        │
        ▼
Inspector Review
        │
        ▼
Recovery Recommendation
        │
        ▼
Inventory Update
        │
        ▼
Warehouse Routing
```

---

# Upstream Modules

- Returns
- Authentication
- Users

These modules initiate and authorize the inspection process.

---

# Inspection Responsibilities

- Validate incoming item
- Capture barcode
- Extract label information
- Capture garment images
- Detect defects
- Calculate defect severity
- Produce inspection result
- Recommend recovery action

---

# Downstream Modules

- Recovery
- Inventory
- Warehouse
- Reports

Inspection provides the quality assessment consumed by these modules.

---

# Data Produced

- Inspection record
- Barcode data
- OCR results
- Image references
- Defect list
- Severity score
- AI confidence
- Inspector decision
- Recovery recommendation

---

# External Dependencies

- Barcode engine
- OCR engine
- Defect detection model
- File storage
- Notification service (optional)

---

# Failure Paths

If a stage fails:

- Retry when appropriate
- Request manual review
- Record failure reason
- Prevent incomplete inspection completion

---

# Related Documents

- inspection.md
- pipeline.md
- barcode.md
- ocr.md
- defect_detection.md
- recommendation.md

# End of Document

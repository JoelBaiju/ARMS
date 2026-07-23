---
title: Defect Detection Knowledge
purpose: Project-specific knowledge for garment defect detection within the AI pipeline
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Defect Detection

## Purpose

The Defect Detection component analyzes garment images to identify visible defects, classify their type and severity, and assist inspectors in making consistent quality decisions.

This document describes business knowledge and workflow—not model implementation.

---

# Objectives

- Detect visible garment defects
- Classify defect type
- Estimate defect severity
- Assist inspector decisions
- Standardize quality assessment
- Provide explainable AI results

---

# Inputs

- Garment images
- Multiple camera angles
- Inspection context
- Product metadata (optional)

---

# Outputs

- Detected defects
- Bounding boxes or regions
- Defect categories
- Severity level
- Confidence score
- Annotated images (optional)

---

# Workflow

```text
Capture Images
      ↓
Image Validation
      ↓
Preprocessing
      ↓
Defect Detection
      ↓
Defect Classification
      ↓
Severity Assessment
      ↓
Inspector Review
      ↓
Inspection Record Updated
```

---

# Typical Defect Categories

Examples include:

- Tear
- Hole
- Stain
- Loose thread
- Missing button
- Broken zipper
- Fabric damage
- Color fading
- Print damage
- Stitching defect

Business-specific categories may be extended.

---

# Severity Levels

Typical levels:

- Minor
- Moderate
- Major
- Critical

Severity influences downstream recovery recommendations.

---

# Business Rules

- AI provides recommendations, not final decisions.
- Every prediction must include a confidence score.
- Low-confidence detections require manual review.
- Multiple defects may exist on one garment.
- Original inspection images must remain unchanged.

---

# Common Failure Cases

- Blurry images
- Poor lighting
- Occluded garment
- Unknown defect
- Low confidence prediction
- Model unavailable

Fallback to manual inspection when required.

---

# Integration Points

Consumes:

- Inspection image capture
- OCR metadata
- Barcode identification

Publishes:

- Inspection results
- Recommendation Engine
- Reports

---

# Observability

Track:

- Detection time
- Number of defects
- Confidence scores
- Model version
- Failure reasons
- Manual override rate

---

# Testing Focus

Verify:

- Defect detection accuracy
- Category mapping
- Severity classification
- Multiple defect handling
- Confidence thresholds
- Manual review fallback
- Integration with inspection

---

# Related Documents

- pipeline.md
- recommendation.md
- inspection.md
- ocr.md
- barcode.md
- PROJECT_CONTEXT.md

# End of Document

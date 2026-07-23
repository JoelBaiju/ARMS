# AI_SETTINGS

## Purpose

This document defines the AI configuration, operating policies, and quality thresholds for the ARMS (Apparel Returns Management System). It acts as the single source of truth for all AI components used throughout the inspection pipeline.

---

# AI Pipeline

The inspection pipeline consists of the following stages:

1. Barcode Detection
2. Barcode Decoding
3. OCR
4. Image Quality Validation
5. Defect Detection
6. Defect Classification
7. Severity Assessment
8. Recovery Recommendation
9. Human Review (if required)

---

# AI Components

## Barcode Recognition

Purpose:
- Identify returned garment
- Retrieve product information

Status:
- Planned

---

## OCR

Purpose:
- Extract label information
- Read SKU, size, brand, wash instructions

Model:
- TBD

Input:
- Garment label image

Output:
- Structured text

---

## Defect Detection

Purpose:
- Detect visible garment defects.

Model:
- TBD

Examples:
- Tear
- Hole
- Stain
- Loose thread
- Missing button
- Print damage
- Color fading

---

## Defect Classification

Purpose:
Categorize detected defects into standardized business categories.

---

## Recommendation Engine

Purpose:
Recommend the best recovery action.

Possible recommendations:

- Resell
- Repair
- Wash
- Repackage
- Recycle
- Scrap
- Manual Inspection

---

# Confidence Thresholds

| Stage | Threshold |
|--------|-----------|
| OCR | 0.90 |
| Barcode | 0.98 |
| Defect Detection | 0.85 |
| Recommendation | 0.80 |

If confidence is below the threshold, the item should be flagged for manual review.

---

# Human Review Policy

Manual review is required when:

- AI confidence is below threshold
- Multiple conflicting predictions exist
- Barcode cannot be decoded
- OCR extraction fails
- Image quality is insufficient
- Business rules require approval

---

# Image Requirements

Recommended:

- High resolution
- Good lighting
- Neutral background
- Entire garment visible
- Sharp focus

Reject images that are:

- Blurry
- Overexposed
- Underexposed
- Cropped
- Occluded

---

# Logging

Log the following for every inference:

- Model version
- Processing time
- Confidence score
- Prediction
- Input identifier
- Review decision

---

# Model Versioning

Each production model should record:

- Model name
- Version
- Training date
- Dataset version
- Accuracy metrics

---

# Performance Targets

Target latency:

- Barcode: < 300 ms
- OCR: < 2 s
- Defect Detection: < 2 s
- Recommendation: < 500 ms

---

# Future Improvements

- Active learning
- Continuous model retraining
- Better confidence calibration
- Multi-angle inspection
- Explainable AI dashboards

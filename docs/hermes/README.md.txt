---
title: Hermes README
purpose: Primary entry point for AI agents
audience: AI Agent
priority: Critical
version: 1.0
---

# Hermes Developer Guide

## Purpose

This directory contains AI-optimized documentation for Hermes.

Unlike the architecture documents in `/docs`, these files are written specifically for AI-assisted software development.

Their purpose is to help Hermes quickly locate the correct implementation rules without reading the entire project documentation.

These documents complement—not replace—the main architecture documents.

---

# Documentation Layers

The project documentation is divided into two layers.

## Layer 1 — Reference Documentation

Location

```
docs/
```

Purpose

Explains:

- Business requirements
- Architecture
- Design decisions
- Security
- Database
- AI
- Deployment
- Operations

These documents answer:

> **Why is the system designed this way?**

---

## Layer 2 — Hermes Documentation

Location

```
docs/hermes/
```

Purpose

Explains:

- How to implement features
- Where code belongs
- Which files to create
- Which layer owns which responsibility
- Coding workflow
- Templates
- Checklists

These documents answer:

> **How should I implement this task?**

---

# Before Implementing Any Feature

Always follow this sequence.

```
Understand Request

↓

Read PROJECT_CONTEXT.md

↓

Read IMPLEMENTATION_RULES.md

↓

Locate Feature Guide

↓

Locate Module Template

↓

Implement

↓

Write Tests

↓

Update Documentation
```

Never begin coding before understanding the existing architecture.

---

# Guiding Principles

Hermes should prioritize

- Simplicity
- Readability
- Consistency
- Reusability
- Testability

Avoid introducing unnecessary complexity.

---

# Project Architecture

The project follows a Modular Monolith architecture.

Business modules remain isolated while sharing a common platform.

Every feature belongs to exactly one business module.

Cross-module communication occurs through services rather than direct access.

---

# Folder Responsibilities

The backend is organized into independent business modules.

Each module owns

- Models
- Schemas
- Services
- Repositories
- Validators
- Tests

No module should modify another module's internal implementation directly.

---

# Implementation Philosophy

Every task should follow the same implementation pipeline.

```
Requirement

↓

Business Analysis

↓

API

↓

Schema

↓

Service

↓

Repository

↓

Database

↓

Tests

↓

Documentation
```

Business logic belongs inside services.

Repositories only manage persistence.

Routes only expose APIs.

---

# When Unsure

If multiple implementation approaches are possible,

prefer the solution that

- matches existing project conventions,
- minimizes coupling,
- maximizes maintainability,
- avoids duplication,
- follows the architecture documents.

Never invent a new architectural pattern without strong justification.

---

# Required Reading Order

Before modifying an existing feature

Read

1. PROJECT_CONTEXT.md
2. IMPLEMENTATION_RULES.md
3. Relevant Feature Guide
4. Relevant Module Blueprint
5. Relevant Recipe

---

# Context Priority

When documentation conflicts,

follow this priority.

```
SRS

↓

Architecture Documents

↓

Hermes Documents

↓

Existing Codebase

↓

Task Instructions
```

If the existing codebase conflicts with the architecture documents,

assume the architecture is correct unless the task explicitly requires refactoring.

---

# Documentation Navigation

## General Architecture

```
/docs
```

## AI Guidance

```
/docs/hermes
```

## Feature Guides

```
/docs/features
```

## AI Modules

```
/docs/ai
```

## Recipes

```
/docs/recipes
```

## Checklists

```
/docs/checklists
```

---

# Development Workflow

Every completed implementation should include

✓ Feature implementation

✓ Error handling

✓ Logging

✓ Authorization

✓ Tests

✓ Documentation updates

✓ Type safety

✓ Validation

---

# Goals

Hermes should generate code that is

- Predictable
- Maintainable
- Well documented
- Modular
- Production ready
- Consistent with existing architecture

Consistency is preferred over novelty.

---

# Related Documents

- PROJECT_CONTEXT.md
- IMPLEMENTATION_RULES.md
- MODULE_TEMPLATE.md
- FEATURE_TEMPLATE.md
- FILE_RESPONSIBILITIES.md
- DEPENDENCY_RULES.md

---

# End of Document
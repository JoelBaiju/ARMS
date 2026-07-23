---
title: When to Use Worker
purpose: Decision tree for choosing asynchronous background processing
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# When to Use Worker

## Purpose

This decision tree helps determine whether a task should execute synchronously during a request or asynchronously using a background worker.

---

# Decision Tree

```text
New Task
    │
    ├── Must the user receive the result immediately?
    │         │
    │         ├── Yes
    │         │      │
    │         │      ├── Completes within a few seconds?
    │         │      │        └── Execute synchronously
    │         │      │
    │         │      └── Long-running?
    │         │               └── Return accepted response and use worker
    │         │
    │         └── No
    │
    ├── Calls external services?
    │         └── Worker recommended
    │
    ├── Processes many records?
    │         └── Worker
    │
    ├── Generates reports/files?
    │         └── Worker
    │
    ├── Sends email/SMS/push notifications?
    │         └── Worker
    │
    ├── Scheduled or recurring task?
    │         └── Worker
    │
    └── Lightweight validation or CRUD?
              └── Synchronous
```

---

# Good Worker Candidates

- AI inference
- OCR processing
- Defect detection
- Barcode processing
- Email notifications
- Inventory synchronization
- Scheduled cleanup
- Report generation
- Bulk imports/exports
- Cache warming

---

# Avoid Workers For

- Simple CRUD
- Lightweight validation
- Authentication
- Authorization
- Small database lookups
- Fast calculations

---

# Worker Design Principles

- Keep jobs small
- Make jobs idempotent
- Retry only transient failures
- Store job status
- Support cancellation when applicable
- Emit metrics and logs

---

# Retry Guidance

Retry:

- Temporary network failures
- External API timeouts
- Rate limiting
- Temporary infrastructure failures

Do not retry:

- Invalid input
- Permission failures
- Business rule violations
- Missing required resources

---

# Monitoring

Track:

- Queue depth
- Processing latency
- Success rate
- Failure rate
- Retry count
- Dead-letter jobs

Alert on sustained failures or growing queues.

---

# Anti-Patterns

Do NOT:

- Perform heavy processing inside HTTP handlers
- Retry permanent failures endlessly
- Ignore failed jobs
- Place business logic exclusively inside workers

---

# Completion Checklist

- Worker decision justified
- Job idempotent
- Retry policy defined
- Monitoring enabled
- Documentation updated

---

# Related Documents

- create_worker.md
- IMPLEMENTATION_RULES.md
- where_to_put_code.md
- FEATURE_TEMPLATE.md

# End of Document

---
title: Create Worker Recipe
purpose: Step-by-step execution guide for implementing background workers and scheduled jobs
audience: AI Agent (Hermes)
priority: Critical
version: 1.0
---

# Create Worker Recipe

## Purpose

Use this recipe whenever implementing asynchronous processing, scheduled tasks, or long-running background jobs.

Workers should handle non-interactive workloads without blocking user requests.

---

# Preconditions

Before starting:

- Read PROJECT_CONTEXT.md
- Read IMPLEMENTATION_RULES.md
- Read FEATURE_TEMPLATE.md
- Confirm the task is suitable for asynchronous execution.

---

# Step 1 — Evaluate the Task

Use a worker if the task:

- Takes significant time
- Calls external services
- Processes large datasets
- Sends notifications
- Generates reports
- Performs scheduled maintenance

Do not use a worker for short synchronous operations.

---

# Step 2 — Define the Job Contract

Specify:

- Input payload
- Expected output
- Success criteria
- Failure conditions
- Retry policy

Keep payloads minimal and serializable.

---

# Step 3 — Ensure Idempotency

Workers should safely handle repeated execution.

Avoid duplicate:

- Emails
- Notifications
- Inventory updates
- Payments
- Status transitions

Use unique identifiers or processing flags where appropriate.

---

# Step 4 — Implement the Worker

Responsibilities:

- Validate input
- Load required data
- Execute business logic
- Persist results
- Emit events (if applicable)

Business logic should remain in services whenever possible.

---

# Step 5 — Configure Retries

Retry only transient failures such as:

- Network issues
- Temporary service outages
- Rate limits

Do not retry permanent validation errors.

Use exponential backoff when supported.

---

# Step 6 — Handle Failures

On failure:

- Log the error
- Preserve context
- Mark job status
- Trigger alerts if required

Never silently discard failures.

---

# Step 7 — Monitor Execution

Track:

- Queue length
- Processing time
- Success rate
- Failure rate
- Retry count

Expose metrics for operational visibility.

---

# Step 8 — Write Tests

Cover:

- Successful execution
- Retry behavior
- Idempotency
- Failure handling
- Invalid payloads
- Scheduling logic

---

# Step 9 — Update Documentation

Update:

- Feature documentation
- Operational runbooks
- Scheduling configuration
- Changelog (if applicable)

---

# Completion Checklist

- Worker implemented
- Job contract defined
- Idempotency verified
- Retry policy configured
- Failure handling complete
- Monitoring added
- Tests passing
- Documentation updated

---

# Related Documents

- IMPLEMENTATION_RULES.md
- FEATURE_TEMPLATE.md
- TEST_TEMPLATE.md
- ERROR_HANDLING_TEMPLATE.md

# End of Document

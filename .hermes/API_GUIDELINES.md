# API_GUIDELINES

## Purpose

This document defines the API design standards for the ARMS project. All REST APIs should follow these guidelines to ensure consistency, maintainability, security, and a predictable developer experience.

---

# API Style

Use RESTful design with FastAPI.
Version all public APIs (`/api/v1/`).
Use plural resource names.
Keep URLs noun-based rather than verb-based.

Examples:

GET    /api/v1/returns/
GET    /api/v1/returns/{id}/
POST   /api/v1/returns/
PUT    /api/v1/returns/{id}/
DELETE /api/v1/returns/{id}/

---

## Request Validation

- Validate all incoming data using Pydantic schemas.
- Reject invalid payloads with clear validation errors.
- Never trust client input.

---

# Response Format

Successful response:

```json
{
  "success": true,
  "message": "Return created successfully.",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "barcode": ["This field is required."]
  }
}
```

---

# HTTP Status Codes

- 200 OK
- 201 Created
- 204 No Content
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 409 Conflict
- 422 Unprocessable Entity (if applicable)
- 500 Internal Server Error

---

# Authentication

- JWT authentication for protected endpoints.
- Enforce permissions in the service or authorization layer.
- Never expose sensitive data.

---

# Pagination

All list endpoints should support:

- page
- page_size
- ordering
- search (when applicable)

---

# Filtering

Prefer query parameters.

Example:

GET /api/v1/returns/?status=pending&warehouse=3

---

# Sorting

Allow ordering only on approved fields.

Example:

GET /api/v1/returns/?ordering=-created_at

---

# Error Handling

- Return structured error responses.
- Do not expose stack traces.
- Log server-side exceptions.

---

# File Uploads

- Validate file type and size.
- Scan images before AI processing.
- Store uploaded files securely.

---

# AI Endpoints

Responses from AI services should include:

- prediction
- confidence
- processing_time
- model_version
- review_required

---

# Naming Conventions

- snake_case for JSON keys where consistent with the project.
- Descriptive endpoint names.
- Consistent serializer naming.

---

# Performance

- Paginate large datasets.
- Avoid N+1 queries.
- Use joinedload/selectinload where appropriate.
- Cache expensive read operations when beneficial.

---

# Documentation

Every endpoint should document:

- Purpose
- Request format
- Response format
- Authentication requirements
- Possible error responses

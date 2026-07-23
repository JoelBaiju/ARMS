# ARMS — Software Requirements Specification (SRS)

**Artefact Recovery Management System**
*An AI-enabled reverse-logistics micro-hub, specified for agentic AI development with Hermes (Claude, Grok 4.5, Sol)*

| | |
|---|---|
| **Document** | Foundational SRS — **v1.0 (Draft)** |
| **Status** | Approved for build |
| **Date** | 18 July 2026 |
| **Owner** | Mahesh Nair|
| **Source basis** | *ARMS Foundational SRS Specification Brief*; *ARMS Technical Blueprint*; *AI Compliance Blueprint* |
| **Audience** | Engineering, DevSecOps, and Compliance |

> **Requirements language.** This document uses RFC 2119 keywords. **SHALL / MUST** = mandatory; **SHOULD** = recommended; **MAY** = optional. Every mandatory requirement carries a stable ID (e.g. `ARMS-INT-001`) so it can be traced through design, code, tests, and audit.

> **Standards posture (v1.0).** ARMS is **not a mission-critical workflow**. Accordingly, this specification adopts **standard, bare-minimum controls** appropriate to a low-risk reverse-logistics application: sensible-default thresholds, ordinary operational retention, basic role-based access, and simple retry-and-alert failure handling. All defaults are tunable via the Administration Console (§8.3) and may be hardened in later phases without changing requirement IDs. Decisions previously listed as open questions are now resolved as **assumed standard terms** and are recorded inline and in §13.

---

## 1. Introduction

### 1.1 Purpose

This SRS defines the functional, non-functional, data, and compliance requirements for the **Artefact Recovery Management System (ARMS)** — an isolated, AI-enabled reverse-logistics micro-hub for the high-velocity classification and routing of returned artefacts. It is written to be **directly executable by an agentic development pipeline**: each requirement is atomic, testable, and mapped to acceptance criteria so that AI development agents (Hermes-orchestrated Claude, Grok 4.5, and Sol) can scaffold, review, and verify the system against it.

### 1.2 Scope

ARMS receives returned goods at a warehouse edge, uses computer vision to triage them in under a second, computes a net recovery value, routes each artefact to a disposition path, requires a human operator to confirm the decision, executes value-added services, and writes the outcome back to legacy WMS/ERP systems — all while enforcing GDPR data-minimisation and ISO 27001 integrity by design.

**In scope (Phase 1 MVP):** sleepwear, robes, accessories, cosmetic bags, and outlet prep.
**Out of scope (Phase 1):** highly regulated hazardous categories — fragrances, aerosols, and body mist.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| **Artefact** | A returned physical item processed by ARMS. |
| **Disposition** | The final routing decision (Restock, Repack, Repair, Write-off, etc.). |
| **HITL** | Human-in-the-Loop; mandatory operator validation of AI decisions. |
| **VAS** | Value-Added Services (repack, repair, etc.). |
| **Net Recovery Value** | Salvage value minus recovery and repair-time cost; the routing driver. |
| **Intelligence Layer** | Stateless, high-compute AI/decision layer. |
| **Operations Layer** | Stateful, transactional physical-processing layer. |
| **Hermes** | The agentic development/orchestration framework routing tasks across Claude, Grok 4.5, and Sol. |
| **DLQ** | Dead-Letter Queue; holds messages that failed processing after retries. |

---

## 2. System Mandate & Operational Boundary

### 2.1 System definition

`ARMS-SYS-001` — ARMS **SHALL** be architected as an isolated, AI-enabled reverse-logistics micro-hub.

`ARMS-SYS-002` — The system **SHALL** provide sub-second decision latency for high-velocity classification and routing of returned artefacts (see NFRs, §9).

### 2.2 Architectural constraints — Parallel Isolation Model

`ARMS-ARC-001` — To preserve core supply-chain stability and security, ARMS **SHALL** adhere to the **Parallel Isolation Model**: the ARMS Recovery Engine **SHALL** operate entirely in parallel to core fulfilment workflows.

`ARMS-ARC-002` — Isolation **SHALL** be enforced by strict **ISO 27001 network segregation** between ARMS and the primary distribution environment.

`ARMS-ARC-003` — All interactions with the primary distribution environment **SHALL** be executed as **strictly asynchronous API events**. No ARMS operation **SHALL** synchronously block a core fulfilment workflow.

### 2.3 Legacy integration targets

`ARMS-INT-001` — ARMS **SHALL** interface with legacy environments only through the following targets, each using a strictly asynchronous transaction model:

| Integration target | Functionality | Transaction model |
|---|---|---|
| **WMS_API** | Inventory extraction: read-only queries for SKU metadata; write-back updates for inventory state changes. | Strictly asynchronous |
| **ERP_API** | Ledger write-backs: secure ledger updates and transactional write-backs for recovery value. | Strictly asynchronous |

`ARMS-INT-002` — WMS SKU-metadata queries **SHALL** be read-only; ARMS **SHALL NOT** mutate primary WMS records except through the defined asynchronous inventory-state write-back.

### 2.4 Write-back failure handling *(resolves OQ-6)*

`ARMS-INT-010` — On a failed asynchronous WMS/ERP write-back at the Disposition step, ARMS **SHALL** retry with exponential backoff for a maximum of **3 attempts** (default base delay 2 s).

`ARMS-INT-011` — After retries are exhausted, the failed event **SHALL** be moved to a **Dead-Letter Queue (DLQ)** and an operator/admin alert **SHALL** be raised. The artefact **SHALL** remain held at `vas_complete` and **SHALL NOT** advance to `closed_won` until the write-back succeeds.

`ARMS-INT-012` — The system **SHOULD** provide a manual "retry from DLQ" action in the Administration Console. *(Bare-minimum: automated retry + alert is mandatory; manual replay is recommended, not required, for MVP.)*

---

## 3. Multi-Layer Platform Architecture

### 3.1 Intelligence Layer

`ARMS-ARC-010` — ARMS **SHALL** implement a **stateless, high-compute** Intelligence Layer, fully decoupled from application state, responsible for: AI classification of artefacts; execution of the Recovery Decision Rules Engine; and processing of dynamic pricing algorithms.

### 3.2 Operations Layer

`ARMS-ARC-020` — ARMS **SHALL** implement a **stateful, transactional core** Operations Layer that manages the physical processing context, responsible for: returns-routing logic; management of the Inspection Workbench session state; and localised inventory control.

### 3.3 Layer compliance matrix

`ARMS-ARC-030` — The layers **SHALL** conform to the following matrix:

| Dimension | Intelligence Layer | Operations Layer |
|---|---|---|
| Architecture | Stateless, high-compute | Stateful, transactional core |
| Data longevity | Ephemeral (sub-second lifespan) | Session-based (lifespan of disposition workflow) |
| PII risk profile | **High** (processes raw image blobs) | Low (processes structured metadata) |
| Primary compliance mandate | **GDPR Article 5** (data minimisation) | **ISO 27001** (data integrity) |

---

## 4. Core Application State Machine

`ARMS-FSM-001` — ARMS **SHALL** execute a continuous 5-step application loop. Each transition **SHALL** be triggered only by its defined payload and **SHALL** emit its defined status.

| # | Step | Trigger | Status on entry |
|---|---|---|---|
| 1 | **Receiving** | Edge hardware Barcode/RFID payload | `initialized` |
| 2 | **AI Triage** | High-res visual capture + stateless CV assessment | `ai_assessed` |
| 3 | **Human-in-the-Loop** | Operator validation of AI routing via the React edge UI | `operator_confirmed` |
| 4 | **Value-Added Services (VAS)** | Completion of physical execution (e.g. repack, repair) | `vas_complete` |
| 5 | **Disposition** | Successful asynchronous write-back to legacy WMS/ERP | `closed_won` |

`ARMS-FSM-002` — State transitions **SHALL** be strictly ordered; an artefact **SHALL NOT** advance to a later state without recording the prior status.

`ARMS-FSM-003` — The system **SHALL** persist every status transition for audit (see §7.3).

`ARMS-FSM-004` — A write-back failure at step 5 **SHALL** hold the artefact at `vas_complete` per `ARMS-INT-011`; the loop **SHALL** treat DLQ resolution as the trigger to re-attempt the transition to `closed_won`.

---

## 5. Intelligence & Computer-Vision Triage

### 5.1 Performance mandate

`ARMS-CV-001` — The Triage API **SHALL** maintain strict sub-second execution latency (**< 1.0 s**) to prevent edge bottlenecks and minimise the data-exposure window.

### 5.2 Inbound payload — `Inbound_Payload.json`

`ARMS-CV-010` — The inbound JSON structure **SHALL** include:

- `event_id` — unique identifier (e.g. `"req_88492a"`).
- `timestamp` — ISO-formatted string.
- `edge_device` — station identifier (e.g. `"station_04"`).
- `payload` — container for `sku_barcode` and `image_blob_uri`.

```json
{
  "event_id": "req_88492a",
  "timestamp": "2026-07-18T09:30:22Z",
  "edge_device": "station_04",
  "payload": {
    "sku_barcode": "SKU-000-000",
    "image_blob_uri": "s3://arms-temp-vault/req_88492a.jpg"
  }
}
```

### 5.3 Inference output — `Inference_Response.json`

`ARMS-CV-020` — The inference engine **SHALL** return:

- `status` — execution status (e.g. `"success"`).
- `latency_ms` — measured execution time in milliseconds.
- `assessment` — object containing `visible_defect` (Bool), `defect_type` (String), `missing_tag_detected` (Bool), and `confidence_score` (Float).

```json
{
  "status": "success",
  "latency_ms": 742,
  "assessment": {
    "visible_defect": true,
    "defect_type": "seam_tear",
    "missing_tag_detected": false,
    "confidence_score": 0.91
  }
}
```

`ARMS-CV-030` — `latency_ms` **SHALL** be recorded on every inference and monitored against the < 1000 ms threshold.

### 5.4 Auto-routing vs HITL escalation *(resolves OQ-1)*

`ARMS-CV-040` — In **Phases 1 and 2, every artefact SHALL require operator confirmation** (full HITL); no decision **SHALL** be auto-committed regardless of confidence.

`ARMS-CV-041` — In **Phase 3 only**, an artefact **MAY** be auto-routed without operator confirmation when `confidence_score` ≥ the configurable **`auto_route_confidence_threshold` (default 0.85)** *and* the routed path is not `Write_off`. Any artefact below the threshold, or routed to `Write_off`, **SHALL** always escalate to HITL.

`ARMS-CV-042` — The auto-route threshold **SHALL** be configuration-driven (§8.3) and **SHALL** be logged with every decision for audit.

---

## 6. Algorithmic Routing & Rules Engine

### 6.1 Net Recovery formula

`ARMS-RUL-001` — The Rules Engine **SHALL** determine routing from:

```
Net_Recovery_Value = Salvage_Value − (Cost_to_Recover + Repair_Time_Cost)
```

### 6.2 Algorithmic Routing Matrix

`ARMS-RUL-010` — Routing **SHALL** follow this nested logic against configured thresholds:

- **If `Net_Recovery_Value` > Configured Threshold** — *High-Value Path*: `Restock`, `Outlet_Prep`.
- **If `Net_Recovery_Value` ≤ Configured Threshold** — *Mid/Low-Value Path*: `Repack`, `Repair`, `Textile_Recovery`.
- **If `Net_Recovery_Value` < 0** — *Write-off Path*: `Write_off`.

`ARMS-RUL-011` — Thresholds **SHALL** be configuration-driven (see §8.3), not hard-coded.

### 6.3 Default threshold seed values *(resolves OQ-2)*

`ARMS-RUL-012` — The system **SHALL** ship with the following **seed defaults**, all editable in the Administration Console. These are non-binding placeholders for pilot tuning, not fixed business commitments:

| Variable | Seed default | Notes |
|---|---|---|
| `high_value_threshold` | **£20.00** net recovery | Boundary between High-Value and Mid/Low-Value paths. |
| `write_off_threshold` | **£0.00** | `Net_Recovery_Value` < 0 routes to `Write_off`. |
| `base_labor_rate` | **£25.50 / hr** | Feeds `Repair_Time_Cost`. |
| `depreciation_curve` | **Linear** | Alternative: Exponential. |
| `auto_route_confidence_threshold` | **0.85** | Applies in Phase 3 only (§5.4). |

### 6.4 Decision audit trail

`ARMS-RUL-020` — To maintain **"Privacy Cyan" GDPR observability**, the system **SHALL** log every threshold calculation, producing a persistent, auditable path for every automated decision.

---

## 7. Data Architecture & Compliance Security

### 7.1 Entity-relationship model

`ARMS-DAT-001` — The schema **SHALL** implement the following relational model:

| Entity | Primary key | Foreign key(s) | Attributes |
|---|---|---|---|
| **SKU_Master** | `SKU_ID` | — | `Baseline_Cost`, `Category`, `Weight` |
| **Image_Capture_Record** | `Capture_ID` | `SKU_ID` | `Timestamp`, `Blob_URI`, `Camera_Config` |
| **Defect_Log** | `Defect_ID` | `SKU_ID` | `Defect_Type`, `AI_Confidence_Score`, `Operator_Override_Flag` |
| **Recovery_Value_Calculation** | `Calculation_ID` | `Defect_ID`, `SKU_ID` | `Est_Repair_Time`, `Final_Routed_Value` |

### 7.2 Human-in-the-Loop proof (GDPR Art. 22)

`ARMS-CMP-001` — To satisfy **GDPR Article 22**, the system **SHALL** persistently correlate machine confidence (`AI_Confidence_Score`) with manual overrides (`Operator_Override_Flag`) as mathematical proof of human oversight over automated decisions.

### 7.3 Data-transience lifecycle — "Mathematical Purge"

`ARMS-CMP-010` — Image data **SHALL** follow a strict transient lifecycle:

1. **Edge device** — capture and temporary hold.
2. **S3 temporary vault** — secure interim storage.
3. **Inference engine** — stateless processing.
4. **Purge** — captured image data **SHALL** be irreversibly purged immediately post-inference to guarantee zero residual PII.

`ARMS-CMP-011` — No raw image blob **SHALL** persist beyond the inference step; only derived, structured metadata (`Defect_Log`, confidence scores) **SHALL** be retained.

### 7.4 Structured-metadata retention *(resolves OQ-3)*

`ARMS-CMP-020` — Structured operational records (`Defect_Log`, `Recovery_Value_Calculation`, status-transition audit, decision logs) **SHALL** be retained for **24 months**, then **SHALL** be automatically purged or anonymised. *(Bare-minimum standard operational/analytics retention; images are already purged post-inference per §7.3.)*

`ARMS-CMP-021` — Retention duration **SHALL** be a single configurable value (`metadata_retention_months`, default 24) so it can be shortened for stricter jurisdictions without code change. The lawful basis for retention is **legitimate interest** (returns analytics and recovery-value auditing).

### 7.5 Access control (RBAC) *(resolves OQ-4)*

`ARMS-CMP-030` — ARMS **SHALL** enforce **role-based access control with two roles**: **Operator** (edge Inspection Workbench: scan, inspect, confirm/override) and **Admin** (Administration Console: configuration, telemetry, DLQ replay, user management).

`ARMS-CMP-031` — Authentication **SHALL** use email + password with a securely hashed credential store (e.g. bcrypt/argon2), and sessions **SHALL** expire after **30 minutes** of inactivity (configurable).

`ARMS-CMP-032` — SSO and MFA are **out of scope for MVP** and **MAY** be added in a later phase. *(Bare-minimum: basic auth + session timeout + role separation is sufficient for this non-mission-critical, network-segregated system.)*

---

## 8. Human-Machine Interaction & Frontend

### 8.1 Mobile-first Inspection Workbench

`ARMS-UI-001` — The frontend **SHALL** be a React-based mobile component optimised for warehouse environments.

`ARMS-UI-002` — It **SHALL** use minimal DOM re-renders.

`ARMS-UI-003` — AI assessments **SHALL** render over warehouse Wi-Fi in **< 1000 ms**.

`ARMS-UI-004` — It **SHALL** support continuous barcode scanning and integrated camera capture via hardware APIs.

### 8.2 Anti-fatigue mandate

`ARMS-UI-010` — The UI **SHALL** actively prevent "blind rubber-stamping." Validation of AI recommendations **SHALL REQUIRE** intentional, varied physical gestures — specifically **swipes and sustained holds** — rather than simple button taps.

### 8.3 Web Administration Console

`ARMS-UI-020` — **Configuration Module:** the console **SHALL** provide CRUD interfaces for tuning variables, tracking `Variable_Name`, `Current_Value`, and `Target_Threshold` (e.g. `base_labor_rate` 25.50 vs 30.00; `depreciation_curve` Linear vs Exponential), including all seed defaults in §6.3, the retention value (§7.4), and the session-timeout value (§7.5).

`ARMS-UI-021` — **Telemetry Integration:** the console **SHALL** embed Power BI modules directly for real-time observability of Recovery Rates and Top Defect Reasons by SKU.

`ARMS-UI-022` — **Operations:** the console **SHALL** surface DLQ status and the write-back-failure alerts defined in `ARMS-INT-011`.

---

## 9. Non-Functional Requirements (NFRs) & UAT

### 9.1 Technical constraints

| ID | Constraint | Measurable threshold | Architectural mitigation |
|---|---|---|---|
| `ARMS-NFR-001` | Performance / latency | CV payload execution **< 1.0 s** | Edge caching, optimised JSON payloads, minimal DOM re-renders |
| `ARMS-NFR-002` | DevSecOps & security | **Zero residual PII / data** | Secure WMS/ERP write-backs; transient image lifecycle and purge |
| `ARMS-NFR-003` | Environmental UAT | Floor-hardware reliability **> 99%** | Physical UI testing in warehouse-floor conditions |
| `ARMS-NFR-004` | Availability | Best-effort **99.0%** (single-region, business-hours ops) | Standard managed hosting; no HA/DR mandated for non-mission-critical MVP |

### 9.2 Environmental simulation UAT

`ARMS-NFR-010` — UAT **SHALL** simulate actual warehouse conditions, specifically: operators wearing gloves; varied ambient lighting causing screen glare; and variable lighting calibration for camera integration.

---

## 10. Project Scope & Roadmap

### 10.1 Phase 1 — MVP Pilot

- **In-scope categories:** sleepwear, robes, accessories, cosmetic bags, outlet prep.
- **Strict exclusions:** highly regulated hazardous categories — fragrances, aerosols, body mist.
- **Focus:** low-compliance-risk items and warehouse-hardware provisioning.
- **Standards posture:** bare-minimum controls per this v1.0; full HITL on every artefact.

### 10.2 Phase roadmap

| Phase | Focus |
|---|---|
| **Phase 1 — MVP** | Low-compliance-risk items; warehouse-hardware provisioning; full HITL. |
| **Phase 2 — Expansion** | Complex / hazardous product categories; broader ERP/OMS integrations. |
| **Phase 3 — Enterprise Future** | Fully automated high-confidence decisions (§5.4); predictive analytics; direct marketplace syndication. |

---

## 11. Agentic DevSecOps Pipeline (Hermes)

This section specifies **how ARMS is built and maintained by AI development agents** orchestrated through Hermes across Claude, Grok 4.5, and Sol. It is the operational contract for the agentic pipeline; the requirements in §§2–10 are the source of truth those agents build against.

### 11.1 Development gates

`ARMS-DEV-001` — **Implementation.** Agents **SHALL** use multi-file contextual generation to scaffold backend microservices based **strictly** on the provided Prisma/SQL schemas (§7.1). Agents **SHALL NOT** invent schema fields or endpoints not derivable from this SRS.

`ARMS-DEV-002` — **Code-review gates.** The pipeline **SHALL** auto-generate inline documentation for every mathematical formula within the Net Recovery logic tree (§6), and **SHALL REQUIRE** strict human review on all architectural Pull Requests.

`ARMS-DEV-003` — **Automated testing mandate.** The pipeline **SHALL** auto-generate unit-test suites guaranteeing **100% path coverage** for the 5-step routing logic (§4, §6).

`ARMS-DEV-004` — **HITL integrity testing.** Test suites **SHALL** specifically target edge cases that trigger the `Operator_Override_Flag`, ensuring the integrity of the HITL mechanism (§7.2).

### 11.2 Model routing across Hermes

The following routing is a recommended allocation of agent roles to models; it is tunable and **SHOULD** be validated empirically per gate. Roles, not brand loyalty, drive the choice.

| Agent role | Responsibility | Suggested model | Rationale |
|---|---|---|---|
| **Architect agent** | Decompose SRS into services; enforce Parallel Isolation Model and layer boundaries. | Claude (Opus-class) | Long-context reasoning over the full SRS and cross-cutting constraints. |
| **Implementation agent** | Multi-file scaffolding from Prisma/SQL schemas; endpoint stubs. | Grok 4.5 | High-throughput code generation across many files. |
| **Verification / test agent** | Generate path-coverage and HITL-override test suites; adversarially probe edge cases. | Sol | Independent perspective for adversarial verification of another model's output. |
| **Review / compliance agent** | Check every PR against GDPR Art. 5/22, ISO 27001, purge lifecycle, audit logging. | Claude | Careful policy reasoning and traceability to requirement IDs. |
| **Documentation agent** | Inline docs for Net Recovery formulas; requirement-to-code traceability map. | Any | Deterministic, low-risk transformation. |

`ARMS-DEV-010` — No single model **SHALL** both author and be the sole verifier of the same architectural component; verification **SHALL** be performed by an independent agent (cross-model where practical) to avoid self-review bias.

### 11.3 Agent operating rules

`ARMS-DEV-020` — **Source fidelity.** Agents **SHALL** treat this SRS as the single source of truth and **SHALL NOT** fabricate requirements, thresholds, or schema. Anything not specified **SHALL** be raised as an open question, not assumed.

`ARMS-DEV-021` — **Traceability.** Every generated artefact (service, endpoint, test, migration) **SHALL** cite the requirement ID(s) it implements, producing a bidirectional requirement↔code trace.

`ARMS-DEV-022` — **Human gate is non-optional.** Architectural PRs and any change touching compliance (§7) or routing logic (§6) **SHALL** carry mandatory human sign-off; agents **SHALL NOT** self-merge these.

### 11.4 Model hosting & data residency *(resolves OQ-5)*

`ARMS-DEV-030` — Hermes-orchestrated models (Claude, Grok 4.5, Sol) **SHALL** be accessed via **EU-region API endpoints** where offered, to keep inference within GDPR-aligned jurisdictions.

`ARMS-DEV-031` — No captured artefact image or customer data **SHALL** be used for model training or fine-tuning; endpoints **SHALL** be configured with training/data-retention opt-out where the provider supports it.

`ARMS-DEV-032` — Specific model **versions SHALL be pinned at build time** and recorded in the build manifest for reproducibility; version upgrades are a reviewed change (per `ARMS-DEV-022`).

### 11.5 Closing compliance mandate

`ARMS-CMP-100` — **Compliance is a cryptographic prerequisite baked into the genesis of the agentic codebase.** The system **SHALL** be *secure by default* and maintain *privacy by design* through its entire lifecycle. Every gate above **SHALL** fail closed on a compliance violation.

---

## 12. Requirements Traceability Matrix (extract)

| Requirement ID | Source (§) | Verified by | Compliance link |
|---|---|---|---|
| `ARMS-ARC-003` (async, non-blocking) | §2.2 | Integration tests; contract tests | ISO 27001 |
| `ARMS-INT-011` (retry → DLQ + hold) | §2.4 | Failure-injection tests | Data integrity |
| `ARMS-CV-001` (< 1.0 s triage) | §5.1 | Latency test harness; UAT | GDPR Art. 5 (min. exposure window) |
| `ARMS-CV-041` (Phase-3 auto-route gate) | §5.4 | Threshold + escalation unit tests | GDPR Art. 22 (HITL preserved) |
| `ARMS-RUL-020` (log every calc) | §6.4 | Audit-log assertion tests | GDPR observability ("Privacy Cyan") |
| `ARMS-CMP-001` (HITL correlation) | §7.2 | HITL-override test suite | GDPR Art. 22 |
| `ARMS-CMP-010` (image purge) | §7.3 | Purge-lifecycle test; residual-PII scan | GDPR Art. 5; NFR-002 |
| `ARMS-CMP-020` (24-month retention) | §7.4 | Retention-job test | GDPR Art. 5 (storage limitation) |
| `ARMS-CMP-030` (2-role RBAC) | §7.5 | AuthZ tests per role | Access control |
| `ARMS-UI-010` (anti-fatigue gestures) | §8.2 | Environmental UAT (gloves, glare) | HITL integrity |
| `ARMS-DEV-003` (100% path coverage) | §11.1 | Coverage gate in CI | DevSecOps |
| `ARMS-DEV-031` (no-train / opt-out) | §11.4 | Config audit of endpoints | GDPR data minimisation |

---

## 13. Resolved Assumptions

For v1.0 these items are resolved as **standard, bare-minimum terms** suitable for a non-mission-critical application. All are defaults and remain tunable via the Administration Console.

| # | Question | Resolution (v1.0) | Requirement |
|---|---|---|---|
| OQ-1 | Auto vs HITL confidence threshold | Full HITL in Phases 1–2; Phase-3 auto-route only when `confidence_score` ≥ 0.85 and not a write-off. | `ARMS-CV-040/041/042` |
| OQ-2 | Configured Threshold values | Seed defaults: high-value £20; write-off < £0; labor £25.50/hr; linear depreciation — all editable. | `ARMS-RUL-012` |
| OQ-3 | Metadata retention | 24 months for structured records, then purge/anonymise; legitimate-interest basis; configurable. | `ARMS-CMP-020/021` |
| OQ-4 | Auth / RBAC | Two roles (Operator, Admin); email+password, hashed store, 30-min session timeout; SSO/MFA deferred. | `ARMS-CMP-030/031/032` |
| OQ-5 | Model hosting / residency | EU-region endpoints; no training on captured data; versions pinned at build. | `ARMS-DEV-030/031/032` |
| OQ-6 | WMS/ERP write-back failure | 3× exponential-backoff retry → DLQ + alert; artefact held at `vas_complete`. | `ARMS-INT-010/011/012` |

---

*End of v1.0 (Final). Requirement IDs are stable. All resolved assumptions are standard bare-minimum defaults for a non-mission-critical application and are tunable via the Administration Console without changing requirement IDs.*

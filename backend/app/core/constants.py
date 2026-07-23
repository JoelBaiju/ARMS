from enum import Enum


class UserStatus(str, Enum):
    active = "active"
    pending_verification = "pending_verification"
    suspended = "suspended"
    locked = "locked"
    disabled = "disabled"
    soft_deleted = "soft_deleted"


class InspectionStatus(str, Enum):
    initialized = "initialized"
    ai_assessed = "ai_assessed"
    operator_confirmed = "operator_confirmed"
    vas_complete = "vas_complete"
    closed_won = "closed_won"


class RecoveryActionType(str, Enum):
    restock = "restock"
    outlet_prep = "outlet_prep"
    repair = "repair"
    repack = "repack"
    textile_recovery = "textile_recovery"
    write_off = "write_off"


class InventoryStatus(str, Enum):
    pending_inspection = "pending_inspection"
    awaiting_review = "awaiting_review"
    available = "available"
    reserved = "reserved"
    in_recovery = "in_recovery"
    ready_for_sale = "ready_for_sale"
    recycled = "recycled"
    donated = "donated"
    disposed = "disposed"
    archived = "archived"


class DefectSeverity(str, Enum):
    none = "none"
    minor = "minor"
    moderate = "moderate"
    major = "major"
    critical = "critical"


class ReturnStatus(str, Enum):
    received = "received"
    registered = "registered"
    awaiting_inspection = "awaiting_inspection"
    under_inspection = "under_inspection"
    completed = "completed"
    cancelled = "cancelled"

const STATUS_LABELS = {
  initialized: "Received",
  ai_assessed: "AI assessed",
  operator_confirmed: "Operator confirmed",
  vas_complete: "Ready for restock",
  closed_won: "Closed",
  closed_lost: "Closed - not recovered",
  pending: "Pending",
  processing: "Processing",
}

const DISPOSITION_LABELS = {
  restock: "Restock",
  repair: "Repair",
  write_off: "Write-off",
}

export function statusToLabel(status) {
  return STATUS_LABELS[status] || status?.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

export function dispositionToLabel(value) {
  return DISPOSITION_LABELS[value] || value?.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

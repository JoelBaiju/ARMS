import { View, Text, StyleSheet } from "react-native"

const STATUS_COLORS = {
  initialized: { bg: "#E0E7FF", text: "#4338CA" },
  ai_assessed: { bg: "#FEF3C7", text: "#B45309" },
  operator_confirmed: { bg: "#D1FAE5", text: "#047857" },
  vas_complete: { bg: "#DBEAFE", text: "#1D4ED8" },
  closed_won: { bg: "#D1FAE5", text: "#047857" },
  closed_lost: { bg: "#FEE2E2", text: "#B91C1C" },
  pending: { bg: "#F3F4F6", text: "#6B7280" },
  processing: { bg: "#FEF3C7", text: "#B45309" },
  restock: { bg: "#D1FAE5", text: "#047857" },
  repair: { bg: "#FEF3C7", text: "#B45309" },
  write_off: { bg: "#FEE2E2", text: "#B91C1C" },
}

export default function StatusBadge({ label, variant }) {
  const colors = STATUS_COLORS[variant] || STATUS_COLORS.pending
  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  text: { fontSize: 12, fontWeight: "600" },
})

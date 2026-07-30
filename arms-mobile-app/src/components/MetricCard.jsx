import { View, Text, StyleSheet } from "react-native"

export default function MetricCard({ icon: Icon, label, value, sub, color = "#6366F1" }) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={[styles.iconWrap, { backgroundColor: color + "18" }]}>
        {Icon && <Icon size={22} color={color} />}
      </View>
      <Text style={styles.value}>{value ?? "--"}</Text>
      <Text style={styles.label}>{label}</Text>
      {sub && <Text style={styles.sub}>{sub}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  value: { fontSize: 28, fontWeight: "700", color: "#0F172A" },
  label: { fontSize: 13, color: "#64748B", marginTop: 2 },
  sub: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
})

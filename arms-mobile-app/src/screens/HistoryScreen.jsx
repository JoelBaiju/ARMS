import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { useEffect, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react-native"
import api from "../api/client"
import StatusBadge from "../components/StatusBadge"
import { statusToLabel, dispositionToLabel } from "../utils/statusLabels"

export default function HistoryScreen({ navigation }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.getReturns().then((data) => {
      if (active) setItems(Array.isArray(data) ? data : [])
    }).catch(() => {}).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [])

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Returns Audit Log</Text>
        </View>
        <Text style={styles.title}>Garment Triage History</Text>
        <Text style={styles.subtitle}>Review all past garment inspections and outcomes.</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#6366F1" style={{ marginTop: 40 }} />
      ) : items.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No inspection history yet</Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate("Inspect")}
          >
            <Text style={styles.primaryButtonText}>Start First Inspection</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.list}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate("Inspect", { returnId: item.id })}
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardId}>#{String(item.id).slice(0, 8)}</Text>
                <StatusBadge label={statusToLabel(item.status)} variant={item.status} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardText}>Customer: {item.customer_id || "--"}</Text>
                <Text style={styles.cardText}>Order: {item.order_id || "--"}</Text>
                {item.value_estimate && (
                  <Text style={styles.cardValue}>${Number(item.value_estimate).toFixed(2)}</Text>
                )}
              </View>
              <View style={styles.cardBottom}>
                {item.disposition && (
                  <StatusBadge label={dispositionToLabel(item.disposition)} variant={item.disposition} />
                )}
                <View style={styles.inspectLink}>
                  <Text style={styles.inspectText}>Inspect</Text>
                  <ArrowRight size={14} color="#6366F1" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 24 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  title: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 4 },
  emptyState: { alignItems: "center", paddingVertical: 60, gap: 16 },
  emptyTitle: { fontSize: 16, fontWeight: "600", color: "#94A3B8" },
  primaryButton: {
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  list: { gap: 12 },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardId: { fontSize: 13, fontWeight: "700", color: "#6366F1" },
  cardBody: { marginTop: 8, gap: 2 },
  cardText: { fontSize: 13, color: "#64748B" },
  cardValue: { fontSize: 16, fontWeight: "700", color: "#0F172A", marginTop: 2 },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  inspectLink: { flexDirection: "row", alignItems: "center", gap: 4 },
  inspectText: { fontSize: 13, color: "#6366F1", fontWeight: "600" },
})

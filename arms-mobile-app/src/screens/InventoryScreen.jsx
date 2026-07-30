import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { useEffect, useState } from "react"
import { Package, CheckCircle2, RotateCcw, ShieldAlert, ArrowRight, Sparkles, Box } from "lucide-react-native"
import api from "../api/client"
import StatusBadge from "../components/StatusBadge"
import { statusToLabel } from "../utils/statusLabels"

export default function InventoryScreen({ navigation }) {
  const [returnsList, setReturnsList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.getReturns().then((data) => {
      if (active) setReturnsList(Array.isArray(data) ? data : [])
    }).catch(() => {}).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [])

  const restockBin = returnsList.filter((r) => r.disposition === "restock")
  const repairBin = returnsList.filter((r) => r.disposition === "repair")
  const unassigned = returnsList.filter((r) => !r.disposition || r.disposition === "unassigned")

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Warehouse Micro-Hub Bins</Text>
        </View>
        <Text style={styles.title}>Inventory & Disposition Bins</Text>
        <Text style={styles.subtitle}>View sorted items by their disposition routing.</Text>
      </View>

      <View style={styles.binGrid}>
        <View style={styles.binCard}>
          <CheckCircle2 size={24} color="#10B981" />
          <Text style={styles.binValue}>{restockBin.length}</Text>
          <Text style={styles.binLabel}>Restock Bin #A1</Text>
        </View>
        <View style={styles.binCard}>
          <RotateCcw size={24} color="#F59E0B" />
          <Text style={styles.binValue}>{repairBin.length}</Text>
          <Text style={styles.binLabel}>Repair Station #B3</Text>
        </View>
        <View style={styles.binCard}>
          <ShieldAlert size={24} color="#6366F1" />
          <Text style={styles.binValue}>{unassigned.length}</Text>
          <Text style={styles.binLabel}>Intake Queue</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Box size={18} color="#6366F1" />
          <Text style={styles.sectionTitle}>Staged Micro-Hub Garment Items</Text>
          <Text style={styles.sectionCount}>{returnsList.length}</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#6366F1" style={{ marginTop: 20 }} />
        ) : returnsList.length === 0 ? (
          <View style={styles.emptyState}>
            <Package size={40} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No items in inventory</Text>
          </View>
        ) : (
          <View style={styles.list}>
            {returnsList.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.itemCard}
                onPress={() => navigation.navigate("Inspect", { returnId: item.id })}
              >
                <View style={styles.itemLeft}>
                  <View style={styles.binTag}>
                    <Text style={styles.binTagText}>
                      {item.disposition === "restock" ? "BIN A1" : item.disposition === "repair" ? "BIN B3" : "QUEUE"}
                    </Text>
                  </View>
                </View>
                <View style={styles.itemBody}>
                  <Text style={styles.itemText}>Customer: {item.customer_id || "--"}</Text>
                  <Text style={styles.itemText}>Order: {item.order_id || "--"}</Text>
                  {item.value_estimate && (
                    <Text style={styles.itemValue}>${Number(item.value_estimate).toFixed(2)}</Text>
                  )}
                </View>
                <View style={styles.itemRight}>
                  <StatusBadge label={statusToLabel(item.status)} variant={item.status} />
                  <ArrowRight size={14} color="#94A3B8" style={{ marginTop: 8 }} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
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
  binGrid: { flexDirection: "row", gap: 12, marginBottom: 24 },
  binCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  binValue: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  binLabel: { fontSize: 11, color: "#64748B", textAlign: "center" },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A", flex: 1 },
  sectionCount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748B",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
  },
  emptyState: { alignItems: "center", paddingVertical: 40, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: "600", color: "#94A3B8" },
  list: { gap: 8 },
  itemCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  itemLeft: { marginRight: 12 },
  binTag: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  binTagText: { fontSize: 10, fontWeight: "700", color: "#6366F1" },
  itemBody: { flex: 1, gap: 2 },
  itemText: { fontSize: 13, color: "#64748B" },
  itemValue: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  itemRight: { alignItems: "flex-end" },
})

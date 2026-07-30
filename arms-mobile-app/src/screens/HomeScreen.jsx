import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl } from "react-native"
import { useQuery } from "@tanstack/react-query"
import { ScanLine, ShieldCheck, TrendingUp, AlertTriangle, CheckCircle2, Box, Zap, ArrowRight } from "lucide-react-native"
import api from "../api/client"
import MetricCard from "../components/MetricCard"
import StatusBadge from "../components/StatusBadge"
import { statusToLabel } from "../utils/statusLabels"
import { useAuth } from "../providers/AuthProvider"

export default function HomeScreen({ navigation }) {
  const { profile } = useAuth()

  const { data: returns } = useQuery({
    queryKey: ["returns"],
    queryFn: api.getReturns,
    refetchInterval: 15_000,
  })

  const { data: avgTime } = useQuery({
    queryKey: ["avgInspectionTime"],
    queryFn: api.getAvgInspectionTime,
    refetchInterval: 30_000,
  })

  const allReturns = Array.isArray(returns) ? returns : []
  const today = new Date().toISOString().slice(0, 10)
  const returnsToday = allReturns.filter((r) => String(r.received_at).startsWith(today))
  const passedCount = allReturns.filter((r) => ["restock", "outlet_prep", "repack"].includes(r.disposition)).length
  const flaggedCount = allReturns.filter((r) => r.status === "ai_assessed" || ["defect", "write_off"].includes(r.disposition)).length
  const initializedCount = allReturns.filter((r) => r.status === "initialized").length
  const avgTriageTime = avgTime?.average_minutes ?? avgTime?.avg_minutes ?? null

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.badge}>
          <ShieldCheck size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Automated Garment Recovery Micro-Hub</Text>
        </View>
        <Text style={styles.heroTitle}>
          Welcome back{profile?.first_name ? `, ${profile.first_name}` : ""}
        </Text>
        <Text style={styles.heroSub}>Scan, inspect, and recover returned garments</Text>
        <View style={styles.heroActions}>
          <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate("Inspect")}>
            <ScanLine size={18} color="#FFF" />
            <Text style={styles.primaryButtonText}>Start Inspection</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate("Camera")}>
            <ScanLine size={18} color="#6366F1" />
            <Text style={styles.secondaryButtonText}>Open Camera Scan</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.metricsGrid}>
        <MetricCard icon={Box} label="Inspections" value={allReturns.length} color="#6366F1" />
        <MetricCard icon={CheckCircle2} label="Passed / Restocked" value={passedCount} color="#10B981" />
        <MetricCard icon={AlertTriangle} label="Defect Flagged" value={flaggedCount} color="#F59E0B" />
        <MetricCard icon={Zap} label="Avg Triage Time" value={avgTriageTime ? `${avgTriageTime.toFixed(1)}m` : "--"} sub="Target: < 60s" color="#8B5CF6" />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Garment Returns</Text>
          <TouchableOpacity onPress={() => navigation.navigate("History")}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {returnsToday.length === 0 ? (
          <View style={styles.emptyState}>
            <TrendingUp size={40} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No returns today</Text>
            <Text style={styles.emptySub}>Start a new inspection to begin</Text>
          </View>
        ) : (
          returnsToday.slice(0, 5).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.returnCard}
              onPress={() => navigation.navigate("Inspect", { returnId: item.id })}
            >
              <View style={styles.returnCardHeader}>
                <Text style={styles.returnId}>#{String(item.id).slice(0, 8)}</Text>
                <StatusBadge label={statusToLabel(item.status)} variant={item.status} />
              </View>
              <View style={styles.returnCardBody}>
                <Text style={styles.returnLabel}>Customer: {item.customer_id || "--"}</Text>
                <Text style={styles.returnLabel}>Order: {item.order_id || "--"}</Text>
                {item.value_estimate && (
                  <Text style={styles.returnValue}>${Number(item.value_estimate).toFixed(2)}</Text>
                )}
              </View>
              <ArrowRight size={16} color="#94A3B8" />
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16, paddingBottom: 32 },
  hero: { marginBottom: 24 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  heroTitle: { fontSize: 26, fontWeight: "700", color: "#0F172A" },
  heroSub: { fontSize: 14, color: "#64748B", marginTop: 4, marginBottom: 16 },
  heroActions: { flexDirection: "row", gap: 12 },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  secondaryButtonText: { color: "#6366F1", fontSize: 15, fontWeight: "700" },
  metricsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#0F172A" },
  viewAll: { fontSize: 14, color: "#6366F1", fontWeight: "600" },
  emptyState: { alignItems: "center", paddingVertical: 40, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: "600", color: "#94A3B8" },
  emptySub: { fontSize: 13, color: "#CBD5E1" },
  returnCard: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  returnCardHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  returnId: { fontSize: 13, fontWeight: "700", color: "#6366F1" },
  returnCardBody: { flex: 1, marginLeft: 12 },
  returnLabel: { fontSize: 13, color: "#64748B" },
  returnValue: { fontSize: 14, fontWeight: "700", color: "#0F172A" },
})

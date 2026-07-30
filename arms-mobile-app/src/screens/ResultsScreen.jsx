import { useState, useEffect, useCallback } from "react"
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, ActivityIndicator } from "react-native"
import {
  ArrowLeft, CheckCircle2, ShieldAlert, Sparkles, RotateCcw, Home,
  Scan, Layers, Tag, AlertTriangle, CheckSquare, Zap, Loader2, Wrench,
} from "lucide-react-native"
import api from "../api/client"

const STATUS_BADGE = { good: { bg: "#D1FAE5", text: "#047857", label: "Good Condition" }, damaged: { bg: "#FEE2E2", text: "#B91C1C", label: "Damaged" } }

export default function ResultsScreen({ navigation, route }) {
  const { payload: payloadStr } = route?.params || {}
  const [viewAnnotated, setViewAnnotated] = useState(true)
  const [planId, setPlanId] = useState(null)
  const [savedDisposition, setSavedDisposition] = useState(null)
  const [savedOverride, setSavedOverride] = useState(null)
  const [savedValue, setSavedValue] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const [operatorDecision, setOperatorDecision] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [submitSuccess, setSubmitSuccess] = useState(null)

  let data = null
  try {
    data = payloadStr ? JSON.parse(decodeURIComponent(payloadStr)) : null
  } catch {}

  const returnId = data?.return_id
  const images = data?.images || data?.image_urls || []

  useEffect(() => {
    if (!returnId) return
    api.getRecoveryPlanByReturn(returnId).then((plan) => {
      if (plan && plan.id) {
        setPlanId(plan.id)
        setSavedDisposition(plan.recommended_disposition || plan.disposition)
        setSavedValue(plan.recovery_value)
      }
    }).catch(() => {})
  }, [returnId])

  const handleDecision = useCallback(async (disposition) => {
    if (!returnId) return
    setOperatorDecision(disposition)
    setSubmitting(true)
    setSubmitError(null)
    try {
      let pid = planId
      if (!pid) {
        const plan = await api.createRecoveryPlan({ return_id: returnId, recommended_disposition: disposition })
        pid = plan.id
        setPlanId(pid)
      }
      await api.decideRecoveryPlan(pid, { operator_disposition: disposition, notes: "Mobile operator decision" })
      setSavedDisposition(disposition)
      setSavedOverride(disposition !== data?.ai_disposition)
      setSubmitSuccess(true)
    } catch (e) {
      setSubmitError(e.message)
    } finally {
      setSubmitting(false)
    }
  }, [returnId, planId, data])

  const condition = data?.condition || (data?.defects?.length > 0 ? "damaged" : "good")
  const badge = STATUS_BADGE[condition] || STATUS_BADGE.good

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")} style={styles.navLink}>
          <Home size={16} color="#64748B" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <View style={[styles.conditionBadge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.conditionText, { color: badge.text }]}>{badge.label}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>System Inspection</Text>
          <View style={styles.toggleGroup}>
            <TouchableOpacity
              style={[styles.toggle, viewAnnotated && styles.toggleActive]}
              onPress={() => setViewAnnotated(true)}
            >
              <Text style={[styles.toggleText, viewAnnotated && styles.toggleTextActive]}>AI View</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggle, !viewAnnotated && styles.toggleActive]}
              onPress={() => setViewAnnotated(false)}
            >
              <Text style={[styles.toggleText, !viewAnnotated && styles.toggleTextActive]}>Original</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.imageContainer}>
          {images.length > 0 ? (
            images.map((img, i) => (
              <View key={i} style={styles.imageWrap}>
                <Image
                  source={{ uri: typeof img === "string" ? img : img?.url }}
                  style={styles.inspectionImage}
                />
                <View style={styles.imageLabel}>
                  <Text style={styles.imageLabelText}>
                    {img?.label || img?.defect || `View ${i + 1}`}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noImage}>
              <Scan size={40} color="#CBD5E1" />
              <Text style={styles.noImageText}>No inspection images</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>AI Confidence</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.round((data?.confidence || 0) * 100)}%` }]} />
          </View>
          <Text style={styles.metricValue}>{Math.round((data?.confidence || 0) * 100)}%</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Defects Found</Text>
          <View style={styles.defectChips}>
            {(data?.defects || ["Stain", "Tear"]).slice(0, 3).map((d, i) => (
              <View key={i} style={styles.defectChip}>
                <Text style={styles.defectChipText}>{d}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Tag size={18} color="#6366F1" />
          <Text style={styles.cardTitle}>Scanned Barcode & Care Tag OCR</Text>
        </View>
        <View style={styles.ocrRow}>
          <Text style={styles.ocrLabel}>SKU / Barcode:</Text>
          <Text style={styles.ocrValue}>{data?.barcode || data?.sku || "N/A"}</Text>
        </View>
        <View style={styles.ocrRow}>
          <Text style={styles.ocrLabel}>Care Tag:</Text>
          <Text style={styles.ocrValue}>{data?.care_tag || data?.material || "N/A"}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <CheckSquare size={18} color="#6366F1" />
          <Text style={styles.cardTitle}>Operator Final Confirmation</Text>
        </View>
        <Text style={styles.hitlDesc}>
          Confirm the final disposition based on the AI analysis above.
        </Text>

        {loadError && <Text style={styles.errorText}>{loadError}</Text>}
        {submitError && <Text style={styles.errorText}>{submitError}</Text>}
        {savedDisposition && (
          <View style={styles.savedBadge}>
            <CheckCircle2 size={16} color="#10B981" />
            <Text style={styles.savedText}>Saved: {savedDisposition}</Text>
          </View>
        )}

        {submitSuccess ? (
          <View style={styles.successSection}>
            <CheckCircle2 size={40} color="#10B981" />
            <Text style={styles.successTitle}>Decision Committed</Text>
            <Text style={styles.successSub}>Disposition has been recorded</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Vas", { returnId })}
            >
              <Wrench size={18} color="#FFF" />
              <Text style={styles.primaryButtonText}>Proceed to VAS Workflow</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Home size={18} color="#6366F1" />
              <Text style={styles.secondaryButtonText}>Finish & Return Home</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.decisionGrid}>
            <TouchableOpacity
              style={[styles.decisionBtn, { backgroundColor: "#D1FAE5" }]}
              onPress={() => handleDecision("restock")}
              disabled={submitting}
            >
              <CheckCircle2 size={24} color="#047857" />
              <Text style={[styles.decisionText, { color: "#047857" }]}>Confirm Restock</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.decisionBtn, { backgroundColor: "#FEF3C7" }]}
              onPress={() => handleDecision("repair")}
              disabled={submitting}
            >
              <RotateCcw size={24} color="#B45309" />
              <Text style={[styles.decisionText, { color: "#B45309" }]}>Route for Repair</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.decisionBtn, { backgroundColor: "#FEE2E2" }]}
              onPress={() => handleDecision("write_off")}
              disabled={submitting}
            >
              <AlertTriangle size={24} color="#B91C1C" />
              <Text style={[styles.decisionText, { color: "#B91C1C" }]}>Write-off / Recycle</Text>
            </TouchableOpacity>
          </View>
        )}

        {submitting && (
          <View style={styles.submittingRow}>
            <ActivityIndicator size="small" color="#6366F1" />
            <Text style={styles.submittingText}>Saving decision...</Text>
          </View>
        )}
      </View>

      <View style={styles.footerActions}>
        <TouchableOpacity
          style={styles.footerButton}
          onPress={() => navigation.navigate("Camera")}
        >
          <RotateCcw size={16} color="#64748B" />
          <Text style={styles.footerButtonText}>Retake Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.footerButton}
          onPress={() => navigation.navigate("Inspect")}
        >
          <Plus size={16} color="#64748B" />
          <Text style={styles.footerButtonText}>New Inspection</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16, paddingBottom: 32 },
  topNav: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  navLink: { flexDirection: "row", alignItems: "center", gap: 4 },
  navText: { fontSize: 13, color: "#64748B", fontWeight: "500" },
  conditionBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  conditionText: { fontSize: 12, fontWeight: "600" },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A", flex: 1 },
  toggleGroup: { flexDirection: "row", backgroundColor: "#F1F5F9", borderRadius: 8, padding: 2 },
  toggle: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  toggleActive: { backgroundColor: "#FFF", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 1 },
  toggleText: { fontSize: 12, color: "#94A3B8", fontWeight: "600" },
  toggleTextActive: { color: "#6366F1" },
  imageContainer: { gap: 8 },
  imageWrap: { borderRadius: 12, overflow: "hidden", position: "relative" },
  inspectionImage: { width: "100%", height: 200, resizeMode: "cover" },
  imageLabel: { position: "absolute", top: 8, left: 8, backgroundColor: "rgba(0,0,0,0.5)", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: "hidden" },
  imageLabelText: { color: "#FFF", fontSize: 11, fontWeight: "600" },
  noImage: { alignItems: "center", paddingVertical: 40, gap: 8 },
  noImageText: { fontSize: 14, color: "#94A3B8" },
  metricsRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  metricCard: { flex: 1, backgroundColor: "#FFF", borderRadius: 12, padding: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  metricLabel: { fontSize: 12, fontWeight: "600", color: "#64748B", marginBottom: 8 },
  progressBar: { height: 6, backgroundColor: "#E2E8F0", borderRadius: 3, overflow: "hidden", marginBottom: 4 },
  progressFill: { height: "100%", backgroundColor: "#6366F1", borderRadius: 3 },
  metricValue: { fontSize: 14, fontWeight: "700", color: "#0F172A" },
  defectChips: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  defectChip: { backgroundColor: "#FEE2E2", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  defectChipText: { fontSize: 11, color: "#B91C1C", fontWeight: "500" },
  ocrRow: { flexDirection: "row", gap: 8, marginBottom: 4 },
  ocrLabel: { fontSize: 13, fontWeight: "600", color: "#64748B", width: 100 },
  ocrValue: { fontSize: 13, color: "#0F172A", flex: 1 },
  hitlDesc: { fontSize: 13, color: "#64748B", marginBottom: 12 },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center", marginBottom: 8 },
  savedBadge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#D1FAE5", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: "flex-start", marginBottom: 12 },
  savedText: { fontSize: 12, fontWeight: "600", color: "#047857" },
  successSection: { alignItems: "center", gap: 8, paddingVertical: 16 },
  successTitle: { fontSize: 18, fontWeight: "700", color: "#0F172A" },
  successSub: { fontSize: 13, color: "#64748B" },
  primaryButton: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#6366F1", borderRadius: 14, paddingVertical: 14, paddingHorizontal: 24 },
  primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  secondaryButton: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#EEF2FF", borderRadius: 14, paddingVertical: 12, paddingHorizontal: 24 },
  secondaryButtonText: { color: "#6366F1", fontSize: 14, fontWeight: "600" },
  decisionGrid: { flexDirection: "row", gap: 8 },
  decisionBtn: { flex: 1, borderRadius: 12, padding: 12, alignItems: "center", gap: 6 },
  decisionText: { fontSize: 11, fontWeight: "700", textAlign: "center" },
  submittingRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 12 },
  submittingText: { fontSize: 14, color: "#64748B" },
  footerActions: { flexDirection: "row", gap: 12 },
  footerButton: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#FFF", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, flex: 1, justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  footerButtonText: { fontSize: 13, color: "#64748B", fontWeight: "600" },
})

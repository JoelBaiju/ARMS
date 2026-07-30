import { useEffect, useRef, useState } from "react"
import { View, Text, StyleSheet, ActivityIndicator } from "react-native"
import { Cpu, CheckCircle2, Scan, FileSearch, Sparkles, ShieldCheck } from "lucide-react-native"
import api from "../api/client"

const STAGES = [
  { title: "Transmitting photo to micro-hub...", icon: Scan },
  { title: "Running HSV stain & discoloration analysis...", icon: FileSearch },
  { title: "Analyzing Canny edge density for tears & holes...", icon: Cpu },
  { title: "Extracting barcode SKU & care tag OCR...", icon: Sparkles },
  { title: "Determining Disposition & Routing...", icon: ShieldCheck },
]

export default function ProcessingScreen({ navigation, route }) {
  const { payload: payloadStr, jobId, returnId } = route?.params || {}
  const [stageIndex, setStageIndex] = useState(0)
  const [pollError, setPollError] = useState(null)
  const startedRef = useRef(false)

  let data = null
  try {
    data = payloadStr ? JSON.parse(decodeURIComponent(payloadStr)) : null
  } catch {}

  useEffect(() => {
    if (data?.ai_status === "completed") {
      navigation.replace("Results", { payload: payloadStr })
      return
    }

    if (!jobId || startedRef.current) return
    startedRef.current = true

    let attempts = 0
    const maxAttempts = 120
    const interval = setInterval(async () => {
      attempts++
      try {
        const job = await api.getAIJob(jobId)
        if (job?.status === "completed" || job?.ai_status === "completed") {
          clearInterval(interval)
          const merged = { ...data, ...job, ai_status: "completed" }
          navigation.replace("Results", {
            payload: encodeURIComponent(JSON.stringify(merged)),
          })
        }
      } catch (e) {
        setPollError(e.message)
      }
      if (attempts >= maxAttempts) {
        clearInterval(interval)
        setPollError("Analysis timed out")
      }
    }, 1500)

    return () => clearInterval(interval)
  }, [jobId, data, payloadStr, navigation])

  useEffect(() => {
    if (stageIndex < STAGES.length - 1) {
      const t = setTimeout(() => setStageIndex((i) => i + 1), 450)
      return () => clearTimeout(t)
    }
  }, [stageIndex])

  return (
    <View style={styles.container}>
      <View style={styles.radar}>
        <View style={styles.radarRing} />
        <View style={styles.radarRing2} />
        <View style={styles.radarRing3} />
        <Cpu size={48} color="#6366F1" style={styles.radarIcon} />
      </View>

      <View style={styles.textSection}>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Sub-Second AI Triage Engine</Text>
        </View>
        <Text style={styles.title}>
          {stageIndex < STAGES.length - 1 ? "Analyzing Garment" : "Preparing Results"}
        </Text>
        <Text style={styles.stageTitle}>
          {STAGES[Math.min(stageIndex, STAGES.length - 1)].title}
        </Text>
        {pollError && <Text style={styles.errorText}>{pollError}</Text>}
      </View>

      <View style={styles.stageList}>
        {STAGES.map((stage, i) => {
          const isDone = i < stageIndex
          const isActive = i === stageIndex
          return (
            <View key={i} style={[styles.stageItem, isActive && styles.stageItemActive]}>
              <stage.icon
                size={18}
                color={isDone ? "#10B981" : isActive ? "#6366F1" : "#CBD5E1"}
              />
              <Text
                style={[
                  styles.stageText,
                  isDone && styles.stageTextDone,
                  isActive && styles.stageTextActive,
                ]}
              >
                {stage.title}
              </Text>
              {isDone && <CheckCircle2 size={16} color="#10B981" />}
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  radar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  radarRing: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#6366F1",
    opacity: 0.3,
  },
  radarRing2: {
    position: "absolute",
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: "#6366F1",
    opacity: 0.5,
  },
  radarRing3: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: "#6366F1",
    opacity: 0.7,
  },
  radarIcon: {},
  textSection: { alignItems: "center", marginBottom: 32 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A", textAlign: "center" },
  stageTitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
  },
  errorText: { color: "#DC2626", fontSize: 14, marginTop: 8 },
  stageList: { width: "100%", maxWidth: 400, gap: 8 },
  stageItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 12,
  },
  stageItemActive: {
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  stageText: { flex: 1, fontSize: 13, color: "#94A3B8" },
  stageTextDone: { color: "#10B981" },
  stageTextActive: { color: "#6366F1", fontWeight: "600" },
})

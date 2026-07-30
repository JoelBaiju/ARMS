import { useState, useEffect, useCallback } from "react"
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from "react-native"
import {
  ArrowLeft, CheckCircle2, Circle, Loader2, Play, RotateCcw, Sparkles,
  Wrench, Package, Store, Recycle, Search, Camera, Tag, CheckSquare,
  Home, Wind, Droplets, PenTool, ClipboardList, RefreshCw, Palette, Minimize2,
} from "lucide-react-native"
import api from "../api/client"

const TASK_ICONS = {
  inspection: Search,
  steaming: Wind,
  drying: Wind,
  stain_removal: Droplets,
  pressing: PenTool,
  tagging: Tag,
  repack: Package,
  relabel: Tag,
  quality_check: CheckSquare,
  photograph: Camera,
  list_for_sale: Store,
  donate: Recycle,
  recycle: Recycle,
  repair: Wrench,
  cleaning: Droplets,
  sorting: ClipboardList,
  bundling: Package,
}

const TASK_LABELS = {
  inspection: "Inspection",
  steaming: "Steaming",
  drying: "Drying",
  stain_removal: "Stain Removal",
  pressing: "Pressing",
  tagging: "Tagging",
  repack: "Repack",
  relabel: "Relabel",
  quality_check: "Quality Check",
  photograph: "Photograph",
  list_for_sale: "List for Sale",
  donate: "Donate",
  recycle: "Recycle",
  repair: "Repair",
  cleaning: "Cleaning",
  sorting: "Sorting",
  bundling: "Bundling",
}

const STATUS_ORDER = ["pending", "in_progress", "completed", "skipped"]

export default function VasScreen({ navigation, route }) {
  const { returnId } = route?.params || {}
  const [workflow, setWorkflow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completing, setCompleting] = useState(null)
  const [completingAll, setCompletingAll] = useState(false)
  const [completeSuccess, setCompleteSuccess] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!returnId) { setLoading(false); return }
    let active = true
    api.getVasWorkflow(returnId).then((w) => {
      if (active) setWorkflow(w)
    }).catch(() => {
      api.initializeVasTasks(returnId).then((w) => {
        if (active) setWorkflow(w)
      }).catch(() => {})
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [returnId])

  const completeTask = useCallback(async (taskId) => {
    setCompleting(taskId)
    setError(null)
    try {
      await api.completeVasTask(taskId)
      const updated = await api.getVasWorkflow(returnId)
      setWorkflow(updated)
    } catch (e) {
      setError(e.message)
    } finally {
      setCompleting(null)
    }
  }, [returnId])

  const completeAll = useCallback(async () => {
    setCompletingAll(true)
    setError(null)
    try {
      await api.completeVasWorkflow(returnId)
      setCompleteSuccess(true)
    } catch (e) {
      setError(e.message)
    } finally {
      setCompletingAll(false)
    }
  }, [returnId])

  if (!returnId) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Package size={48} color="#CBD5E1" />
          <Text style={styles.emptyTitle}>No return selected</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate("Home")}>
            <Home size={18} color="#FFF" />
            <Text style={styles.primaryButtonText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const tasks = workflow?.tasks || []
  const completed = workflow?.completed || 0
  const total = workflow?.total || tasks.length
  const allDone = workflow?.all_done || (total > 0 && completed === total)

  const sortedTasks = [...tasks].sort(
    (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)
  )

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={20} color="#64748B" />
        </TouchableOpacity>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Value-Added Service Workflow</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>VAS Task Tracking</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{completed} / {total} done</Text>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#6366F1" style={{ marginVertical: 40 }} />
        ) : error && !workflow ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : tasks.length === 0 ? (
          <Text style={styles.emptyText}>No tasks available</Text>
        ) : (
          <View style={styles.taskList}>
            {sortedTasks.map((task) => {
              const Icon = TASK_ICONS[task.task_type] || Package
              const label = TASK_LABELS[task.task_type] || task.task_type
              const done = task.status === "completed"
              const skipped = task.status === "skipped"
              const pending = task.status === "pending"
              const inProgress = task.status === "in_progress"
              const actionable = pending || inProgress

              return (
                <View
                  key={task.id}
                  style={[styles.taskItem, (done || skipped) && styles.taskItemDone]}
                >
                  <View style={[styles.taskIcon, done && styles.taskIconDone]}>
                    <Icon size={20} color={done ? "#10B981" : skipped ? "#94A3B8" : "#6366F1"} />
                  </View>
                  <View style={styles.taskBody}>
                    <Text style={[styles.taskLabel, (done || skipped) && styles.taskLabelDone]}>
                      {label}
                    </Text>
                    <View style={styles.taskStatusRow}>
                      {done && <View style={styles.statusDone}><Text style={styles.statusDoneText}>Done</Text></View>}
                      {skipped && <View style={styles.statusSkipped}><Text style={styles.statusSkippedText}>Skipped</Text></View>}
                      {pending && <View style={styles.statusPending}><Text style={styles.statusPendingText}>Pending</Text></View>}
                      {inProgress && <View style={styles.statusProgress}><Text style={styles.statusProgressText}>In Progress</Text></View>}
                    </View>
                    {task.notes && <Text style={styles.taskNotes}>{task.notes}</Text>}
                    {task.assigned_to && <Text style={styles.taskAssignee}>Assigned: {task.assigned_to}</Text>}
                  </View>
                  {actionable && (
                    <TouchableOpacity
                      style={styles.completeButton}
                      onPress={() => completeTask(task.id)}
                      disabled={completing === task.id}
                    >
                      {completing === task.id ? (
                        <ActivityIndicator size="small" color="#FFF" />
                      ) : (
                        <Text style={styles.completeButtonText}>Complete</Text>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              )
            })}
          </View>
        )}

        {error && workflow && <Text style={styles.errorText}>{error}</Text>}

        {workflow && !completeSuccess && (
          <View>
            {allDone ? (
              <TouchableOpacity
                style={[styles.primaryButton, completingAll && styles.buttonDisabled]}
                onPress={completeAll}
                disabled={completingAll}
              >
                {completingAll ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <>
                    <CheckCircle2 size={18} color="#FFF" />
                    <Text style={styles.primaryButtonText}>Complete VAS & Advance Return</Text>
                  </>
                )}
              </TouchableOpacity>
            ) : (
              <View style={styles.promptBox}>
                <Text style={styles.promptText}>Complete all tasks above to advance the return.</Text>
              </View>
            )}
          </View>
        )}

        {completeSuccess && (
          <View style={styles.successBanner}>
            <CheckCircle2 size={32} color="#10B981" />
            <Text style={styles.successTitle}>VAS Workflow Complete!</Text>
            <Text style={styles.successSub}>All tasks have been finished.</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Home size={18} color="#FFF" />
              <Text style={styles.primaryButtonText}>Return to Dashboard</Text>
            </TouchableOpacity>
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
  backButton: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFF",
    alignItems: "center", justifyContent: "center", marginBottom: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1,
  },
  badge: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#EEF2FF", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: "flex-start",
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  card: {
    backgroundColor: "#FFF", borderRadius: 16, padding: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#0F172A" },
  countBadge: { backgroundColor: "#EEF2FF", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  countText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyTitle: { fontSize: 16, fontWeight: "600", color: "#94A3B8" },
  emptyText: { fontSize: 14, color: "#94A3B8", textAlign: "center", marginVertical: 20 },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center", marginTop: 8 },
  taskList: { gap: 8 },
  taskItem: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#F8FAFC",
    borderRadius: 12, padding: 14, gap: 12,
  },
  taskItemDone: { opacity: 0.7 },
  taskIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center" },
  taskIconDone: { backgroundColor: "#D1FAE5" },
  taskBody: { flex: 1 },
  taskLabel: { fontSize: 14, fontWeight: "600", color: "#0F172A" },
  taskLabelDone: { color: "#64748B", textDecorationLine: "line-through" },
  taskStatusRow: { flexDirection: "row", gap: 4, marginTop: 4 },
  statusDone: { backgroundColor: "#D1FAE5", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusDoneText: { fontSize: 11, color: "#047857", fontWeight: "600" },
  statusSkipped: { backgroundColor: "#F1F5F9", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusSkippedText: { fontSize: 11, color: "#64748B", fontWeight: "600" },
  statusPending: { backgroundColor: "#FEF3C7", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusPendingText: { fontSize: 11, color: "#B45309", fontWeight: "600" },
  statusProgress: { backgroundColor: "#DBEAFE", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusProgressText: { fontSize: 11, color: "#1D4ED8", fontWeight: "600" },
  taskNotes: { fontSize: 12, color: "#94A3B8", marginTop: 2 },
  taskAssignee: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
  completeButton: {
    backgroundColor: "#6366F1", borderRadius: 10, paddingVertical: 8, paddingHorizontal: 14,
  },
  completeButtonText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
  primaryButton: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
    backgroundColor: "#6366F1", borderRadius: 14, paddingVertical: 16, marginTop: 16,
  },
  buttonDisabled: { opacity: 0.6 },
  primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  promptBox: { backgroundColor: "#FEF3C7", borderRadius: 12, padding: 14, marginTop: 16 },
  promptText: { fontSize: 13, color: "#B45309", textAlign: "center" },
  successBanner: { alignItems: "center", gap: 8, paddingVertical: 16 },
  successTitle: { fontSize: 18, fontWeight: "700", color: "#0F172A" },
  successSub: { fontSize: 13, color: "#64748B" },
})

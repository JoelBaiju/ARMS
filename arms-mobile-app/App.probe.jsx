// Diagnostic boot probe. Not part of the real app.
//
// Purpose: the app white-screens and exits with no JS error in the Metro
// terminal, which points at a native crash during module initialisation.
// Native modules run `requireNativeModule(...)` at import time, so importing
// them one at a time -- and painting the result before loading the next --
// makes the failure visible without any device log.
//
// Read it like this:
//   - Every row shows a check mark   -> no import crashes; the fault is in the
//                                       app's own render tree, not the deps.
//   - A row shows a cross + message  -> that module threw a catchable JS error.
//   - The screen freezes on "loading" -> THAT module hard-crashed the process.
//                                       It is the culprit.
//
// Only `react` and `react-native` are imported statically here, so this file
// itself cannot be the thing that fails.

import { useEffect, useState } from "react"
import { ScrollView, Text, View, StyleSheet } from "react-native"

// Literal require strings so Metro can resolve them statically. Each thunk is
// only invoked when its turn comes, so nothing loads ahead of schedule.
const PROBES = [
  ["react-native-safe-area-context", () => require("react-native-safe-area-context")],
  ["react-native-gesture-handler", () => require("react-native-gesture-handler")],
  ["react-native-screens", () => require("react-native-screens")],
  ["@react-navigation/native", () => require("@react-navigation/native")],
  ["@react-navigation/native-stack", () => require("@react-navigation/native-stack")],
  ["@react-native-async-storage/async-storage", () => require("@react-native-async-storage/async-storage")],
  ["react-native-svg", () => require("react-native-svg")],
  ["lucide-react-native", () => require("lucide-react-native")],
  ["react-native-worklets", () => require("react-native-worklets")],
  ["react-native-reanimated", () => require("react-native-reanimated")],
  ["expo-status-bar", () => require("expo-status-bar")],
  ["expo-file-system", () => require("expo-file-system")],
  ["expo-image-picker", () => require("expo-image-picker")],
  ["expo-camera", () => require("expo-camera")],
  ["@tanstack/react-query", () => require("@tanstack/react-query")],
]

// Long enough that React commits the "loading" row to the screen before the
// require runs. Without this gap a hard crash would take the pending row with
// it and we would learn nothing.
const PAINT_DELAY = 400

export default function ProbeApp() {
  const [results, setResults] = useState([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (current >= PROBES.length) return

    const [name, load] = PROBES[current]
    const timer = setTimeout(() => {
      let outcome
      try {
        load()
        outcome = { name, ok: true }
      } catch (e) {
        outcome = { name, ok: false, message: e?.message ?? String(e) }
      }
      setResults((prev) => [...prev, outcome])
      setCurrent((n) => n + 1)
    }, PAINT_DELAY)

    return () => clearTimeout(timer)
  }, [current])

  const done = current >= PROBES.length
  const pending = done ? null : PROBES[current][0]

  return (
    <View style={styles.root}>
      <Text style={styles.title}>ARMS boot probe</Text>
      <Text style={styles.subtitle}>
        {done
          ? `All ${PROBES.length} modules imported without crashing.`
          : `Importing ${current + 1} of ${PROBES.length}...`}
      </Text>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {results.map((r) => (
          <View key={r.name} style={styles.row}>
            <Text style={r.ok ? styles.pass : styles.fail}>{r.ok ? "OK  " : "FAIL"}</Text>
            <View style={styles.rowBody}>
              <Text style={styles.name}>{r.name}</Text>
              {!r.ok && <Text style={styles.message}>{r.message}</Text>}
            </View>
          </View>
        ))}

        {pending && (
          <View style={styles.row}>
            <Text style={styles.loading}>{"->  "}</Text>
            <View style={styles.rowBody}>
              <Text style={styles.pendingName}>loading {pending}</Text>
              <Text style={styles.message}>
                If the app dies here, this module is the cause.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {done && (
        <Text style={styles.verdict}>
          No import crashed. Set USE_PROBE back to false in index.js -- the
          fault is in the app's render tree, not in module loading.
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0F172A", paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24 },
  title: { color: "#FFF", fontSize: 22, fontWeight: "800" },
  subtitle: { color: "#94A3B8", fontSize: 14, marginTop: 6, marginBottom: 18 },
  list: { flex: 1 },
  listContent: { gap: 10 },
  row: { flexDirection: "row", gap: 10 },
  rowBody: { flex: 1 },
  pass: { color: "#34D399", fontSize: 13, fontWeight: "700", fontFamily: "monospace" },
  fail: { color: "#F87171", fontSize: 13, fontWeight: "700", fontFamily: "monospace" },
  loading: { color: "#FBBF24", fontSize: 13, fontWeight: "700", fontFamily: "monospace" },
  name: { color: "#E2E8F0", fontSize: 13 },
  pendingName: { color: "#FBBF24", fontSize: 13, fontWeight: "700" },
  message: { color: "#94A3B8", fontSize: 12, marginTop: 2 },
  verdict: { color: "#34D399", fontSize: 13, marginTop: 16 },
})

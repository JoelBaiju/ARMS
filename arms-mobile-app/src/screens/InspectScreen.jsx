import { useState, useRef, useCallback } from "react"
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from "react-native"
import { CameraView, useCameraPermissions } from "expo-camera"
import { ScanLine, ArrowRight, Sparkles, User, Package, DollarSign, X } from "lucide-react-native"
import api from "../api/client"

export default function InspectScreen({ navigation, route }) {
  const returnId = route?.params?.returnId
  const [form, setForm] = useState({ customer_id: "", order_id: "", value_estimate: "" })
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState(null)
  const [scannerOpen, setScannerOpen] = useState(false)
  const [scanStatus, setScanStatus] = useState("")
  const [lastScanned, setLastScanned] = useState("")
  const cameraRef = useRef(null)
  const [permission, requestPermission] = useCameraPermissions()

  const handleBarCodeScanned = useCallback(({ data }) => {
    setLastScanned(data)
    setScanStatus(`Scanned: ${data}`)

    if (/^\d{8}$/.test(data)) {
      setForm((f) => ({ ...f, customer_id: data }))
    } else if (data.includes("-")) {
      const parts = data.split("-")
      setForm((f) => ({ ...f, customer_id: parts[0]?.trim() || "", order_id: parts[1]?.trim() || "" }))
    } else if (data.length > 5) {
      setForm((f) => ({ ...f, order_id: data }))
    }

    setTimeout(() => setScannerOpen(false), 800)
  }, [])

  const createReturn = useCallback(async () => {
    if (!form.customer_id || !form.order_id) {
      setError("Customer ID and Order ID are required")
      return
    }
    setError(null)
    setCreating(true)
    try {
      const result = await api.createReturn({
        customer_id: form.customer_id,
        order_id: form.order_id,
        value_estimate: form.value_estimate ? Number(form.value_estimate) : undefined,
      })
      navigation.navigate("Review", { returnId: result.id })
    } catch (e) {
      setError(e.message)
    } finally {
      setCreating(false)
    }
  }, [form, navigation])

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Step 1 of 5: Return Registration</Text>
        </View>
        <Text style={styles.title}>Garment Return Setup</Text>
        <Text style={styles.subtitle}>Scan or enter the customer and order details.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <ScanLine size={18} color="#6366F1" />
          <Text style={styles.sectionTitle}>Scan Barcode</Text>
        </View>

        {scannerOpen ? (
          <View style={styles.scannerContainer}>
            <CameraView
              ref={cameraRef}
              style={styles.scanner}
              facing="back"
              onBarcodeScanned={handleBarCodeScanned}
              barcodeScannerSettings={{ barcodeTypes: ["qr", "ean13", "ean8", "code128", "code39"] }}
            />
            <View style={styles.scannerOverlay}>
              <View style={styles.scannerFrame}>
                <View style={[styles.corner, styles.cornerTL]} />
                <View style={[styles.corner, styles.cornerTR]} />
                <View style={[styles.corner, styles.cornerBL]} />
                <View style={[styles.corner, styles.cornerBR]} />
              </View>
            </View>
            {scanStatus ? (
              <Text style={styles.scanStatus}>{scanStatus}</Text>
            ) : (
              <Text style={styles.scanningText}>Scanning...</Text>
            )}
            <TouchableOpacity style={styles.closeButton} onPress={() => setScannerOpen(false)}>
              <X size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.openScannerButton} onPress={async () => {
            if (!permission?.granted) {
              const result = await requestPermission()
              if (!result.granted) return
            }
            setScannerOpen(true)
          }}>
            <ScanLine size={24} color="#6366F1" />
            <Text style={styles.openScannerText}>Open Scanner</Text>
          </TouchableOpacity>
        )}

        {lastScanned ? (
          <Text style={styles.scannedResult}>Last scanned: {lastScanned}</Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Package size={18} color="#6366F1" />
          <Text style={styles.sectionTitle}>Return Details</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Customer ID</Text>
          <View style={styles.inputWrap}>
            <User size={16} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. CUST001"
              value={form.customer_id}
              onChangeText={(v) => setForm((f) => ({ ...f, customer_id: v }))}
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Order / Waybill ID</Text>
          <View style={styles.inputWrap}>
            <Package size={16} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. ORD-12345"
              value={form.order_id}
              onChangeText={(v) => setForm((f) => ({ ...f, order_id: v }))}
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Value Estimate ($)</Text>
          <View style={styles.inputWrap}>
            <DollarSign size={16} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Optional"
              value={form.value_estimate}
              onChangeText={(v) => setForm((f) => ({ ...f, value_estimate: v }))}
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <TouchableOpacity
          style={[styles.primaryButton, creating && styles.buttonDisabled]}
          onPress={createReturn}
          disabled={creating}
        >
          {creating ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <ArrowRight size={18} color="#FFF" />
              <Text style={styles.primaryButtonText}>Proceed to Camera Inspection</Text>
            </>
          )}
        </TouchableOpacity>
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
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  scannerContainer: {
    borderRadius: 12,
    overflow: "hidden",
    height: 250,
    position: "relative",
  },
  scanner: { flex: 1 },
  scannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  scannerFrame: {
    width: 200,
    height: 150,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 24,
    height: 24,
    borderColor: "#6366F1",
  },
  cornerTL: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3 },
  scanStatus: { position: "absolute", bottom: 8, left: 8, color: "#FFF", fontSize: 12, backgroundColor: "rgba(0,0,0,0.5)", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, overflow: "hidden" },
  scanningText: { position: "absolute", bottom: 8, alignSelf: "center", color: "#FFF", fontSize: 12, backgroundColor: "rgba(99,102,241,0.7)", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, overflow: "hidden" },
  closeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 6,
  },
  openScannerButton: {
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 32,
    alignItems: "center",
    gap: 8,
  },
  openScannerText: { fontSize: 14, color: "#6366F1", fontWeight: "600" },
  scannedResult: { fontSize: 12, color: "#10B981", marginTop: 8 },
  formGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#334155", marginBottom: 6 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: "#0F172A" },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center", marginBottom: 12 },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
  },
  buttonDisabled: { opacity: 0.6 },
  primaryButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
})

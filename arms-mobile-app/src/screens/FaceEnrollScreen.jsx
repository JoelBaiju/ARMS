import { useState, useRef, useCallback } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { CameraView, useCameraPermissions } from "expo-camera"
import { useAuth } from "../providers/AuthProvider"
import api from "../api/client"

const REQUIRED_FRAMES = 3
const CAPTURE_DELAY = 500

export default function FaceEnrollScreen({ navigation }) {
  const { token } = useAuth()
  const [step, setStep] = useState("start")
  const [error, setError] = useState(null)
  const cameraRef = useRef(null)
  const [permission, requestPermission] = useCameraPermissions()

  const captureFrame = useCallback(async () => {
    if (!cameraRef.current) return null
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8, base64: false })
      return photo
    } catch {
      return null
    }
  }, [])

  const startEnrollment = useCallback(async () => {
    setStep("capturing")
    setError(null)
    const captured = []

    for (let i = 0; i < REQUIRED_FRAMES; i++) {
      if (i > 0) await new Promise((r) => setTimeout(r, CAPTURE_DELAY))
      const photo = await captureFrame()
      if (photo) captured.push(photo)
    }

    if (captured.length < REQUIRED_FRAMES) {
      setError("Could not capture enough frames")
      setStep("camera")
      return
    }

    setStep("uploading")
    try {
      const files = captured.map((p) => ({
        uri: p.uri,
        type: "image/jpeg",
        name: `enroll_${Date.now()}.jpg`,
      }))
      await api.enrollFace(files)
      setStep("complete")
    } catch (e) {
      setError(e.message)
      setStep("camera")
    }
  }, [captureFrame])

  const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission()
      if (!result.granted) {
        setError("Camera permission denied")
        return
      }
    }
    setStep("camera")
    setError(null)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.badge}>Face Authentication Setup</Text>
        <Text style={styles.title}>Enroll Your Face</Text>
        <Text style={styles.subtitle}>
          Capture 3 photos of your face for biometric authentication during login.
        </Text>
      </View>

      <View style={styles.card}>
        {step === "start" && (
          <View style={styles.centerContent}>
            <Text style={styles.infoText}>
              You'll need good lighting and a clear view of your face.
            </Text>
            <TouchableOpacity style={styles.primaryButton} onPress={openCamera}>
              <Text style={styles.primaryButtonText}>Open Camera</Text>
            </TouchableOpacity>
          </View>
        )}

        {(step === "camera" || step === "capturing" || step === "uploading") && (
          <View style={styles.cameraContainer}>
            <CameraView ref={cameraRef} style={styles.camera} facing="front" />
            {step === "capturing" && (
              <View style={styles.overlay}>
                <ActivityIndicator size="large" color="#6366F1" />
                <Text style={styles.overlayText}>Capturing frame...</Text>
              </View>
            )}
            {step === "uploading" && (
              <View style={styles.overlay}>
                <ActivityIndicator size="large" color="#6366F1" />
                <Text style={styles.overlayText}>Uploading...</Text>
              </View>
            )}
            {step === "camera" && (
              <TouchableOpacity style={styles.captureButton} onPress={startEnrollment}>
                <Text style={styles.captureButtonText}>Capture 3 Photos</Text>
              </TouchableOpacity>
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        )}

        {step === "complete" && (
          <View style={styles.centerContent}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.successTitle}>Enrollment Complete</Text>
            <Text style={styles.infoText}>Your face has been registered for biometric login.</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.primaryButtonText}>Return to Dashboard</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === "error" && (
          <View style={styles.centerContent}>
            <Text style={styles.errorText}>{error || "Enrollment failed"}</Text>
            <TouchableOpacity style={styles.primaryButton} onPress={openCamera}>
              <Text style={styles.primaryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", padding: 16 },
  header: { marginBottom: 24 },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6366F1",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
    overflow: "hidden",
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 4 },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  centerContent: { alignItems: "center", gap: 16 },
  infoText: { fontSize: 14, color: "#64748B", textAlign: "center", lineHeight: 20 },
  primaryButton: {
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
  },
  primaryButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  cameraContainer: { borderRadius: 16, overflow: "hidden" },
  camera: { width: "100%", height: 350 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  overlayText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  captureButton: {
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    margin: 16,
  },
  captureButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center" },
  successIcon: { fontSize: 48 },
  successTitle: { fontSize: 20, fontWeight: "700", color: "#0F172A" },
})

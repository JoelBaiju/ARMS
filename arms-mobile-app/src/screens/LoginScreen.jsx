import { useState, useRef, useCallback, useEffect } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { CameraView, useCameraPermissions } from "expo-camera"
import { useAuth } from "../providers/AuthProvider"
import api from "../api/client"

const CAPTURE_DELAY = 400
const REQUIRED_FRAMES = 3

function FaceVerificationStep({ pendingToken, userId, onComplete, onCancel }) {
  const [step, setStep] = useState("preparing")
  const [error, setError] = useState(null)
  const cameraRef = useRef(null)
  const capturedRef = useRef([])
  const [permission, requestPermission] = useCameraPermissions()

  useEffect(() => {
    async function init() {
      if (!permission?.granted) {
        const result = await requestPermission()
        if (!result.granted) {
          setError("Camera permission denied")
          return
        }
      }
      setStep("ready")
    }
    init()
  }, [])

  const captureFrame = useCallback(async () => {
    if (!cameraRef.current) return null
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8, base64: false })
      return photo
    } catch {
      return null
    }
  }, [])

  const startCapture = useCallback(async () => {
    setStep("capturing")
    setError(null)
    capturedRef.current = []

    for (let i = 0; i < REQUIRED_FRAMES; i++) {
      if (i > 0) await new Promise((r) => setTimeout(r, CAPTURE_DELAY))
      const photo = await captureFrame()
      if (photo) capturedRef.current.push(photo)
    }

    if (capturedRef.current.length < REQUIRED_FRAMES) {
      setError("Could not capture enough frames. Try again.")
      setStep("ready")
      return
    }

    setStep("analyzing")
    try {
      const result = await api.startFaceVerification(pendingToken)
      const challengeId = result.challenge_id

      const files = capturedRef.current.map(
        (p) => ({
          uri: p.uri,
          type: "image/jpeg",
          name: `frame_${Date.now()}.jpg`,
        })
      )

      const verifyResult = await api.verifyFaceFrames(challengeId, files, pendingToken)
      if (!verifyResult.verified) {
        throw new Error("Face does not match")
      }

      const completeResult = await api.completeFaceVerification(challengeId, pendingToken)
      onComplete(completeResult)
    } catch (e) {
      setError(e.message)
      setStep("ready")
    }
  }, [pendingToken, captureFrame, onComplete])

  return (
    <View style={styles.faceVerificationContainer}>
      <Text style={styles.faceTitle}>Face Verification Required</Text>
      <Text style={styles.faceSubtitle}>
        {step === "preparing"
          ? "Starting camera..."
          : step === "ready"
          ? "Position your face and tap Verify"
          : step === "capturing"
          ? "Capturing frames..."
          : "Analyzing..."}
      </Text>

      {step !== "preparing" && (
        <View style={styles.cameraPreview}>
          <CameraView ref={cameraRef} style={styles.camera} facing="front" />
        </View>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}

      {step === "preparing" && <ActivityIndicator size="large" color="#6366F1" />}

      {step === "ready" && (
        <TouchableOpacity style={styles.primaryButton} onPress={startCapture}>
          <Text style={styles.primaryButtonText}>Verify My Face</Text>
        </TouchableOpacity>
      )}

      {(step === "capturing" || step === "analyzing") && (
        <ActivityIndicator size="large" color="#6366F1" />
      )}

      <TouchableOpacity style={styles.linkButton} onPress={onCancel}>
        <Text style={styles.linkText}>Cancel & try password</Text>
      </TouchableOpacity>
    </View>
  )
}

export default function LoginScreen({ navigation }) {
  const { setAccessToken } = useAuth()
  const [form, setForm] = useState({ employee_id: "", password: "" })
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [faceVerification, setFaceVerification] = useState(null)

  const handleLogin = useCallback(async () => {
    setError(null)
    setBusy(true)
    try {
      const result = await api.login(form)
      if (result.face_verification_required) {
        setFaceVerification({ pendingToken: result.pending_token, userId: result.user_id })
      } else {
        await setAccessToken(result.access_token)
        navigation.replace("Home")
      }
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }, [form, setAccessToken, navigation])

  const handleFaceComplete = useCallback(
    async (data) => {
      await setAccessToken(data.access_token)
      navigation.replace("Home")
    },
    [setAccessToken, navigation]
  )

  if (faceVerification) {
    return (
      <FaceVerificationStep
        pendingToken={faceVerification.pendingToken}
        userId={faceVerification.userId}
        onComplete={handleFaceComplete}
        onCancel={() => setFaceVerification(null)}
      />
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.brandPanel}>
        <Text style={styles.brandTitle}>ARMS</Text>
        <Text style={styles.brandSub}>Automated Garment Recovery</Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.welcomeTitle}>Welcome Back</Text>
        <Text style={styles.welcomeSub}>Sign in to your account</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Employee ID</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. EMP001"
            value={form.employee_id}
            onChangeText={(v) => setForm((f) => ({ ...f, employee_id: v }))}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            value={form.password}
            onChangeText={(v) => setForm((f) => ({ ...f, password: v }))}
            secureTextEntry
          />

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={[styles.primaryButton, busy && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={busy}
          >
            {busy ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Login Now</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  brandPanel: {
    backgroundColor: "#6366F1",
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  brandTitle: { fontSize: 36, fontWeight: "800", color: "#FFF", letterSpacing: 1 },
  brandSub: { fontSize: 14, color: "#C7D2FE", marginTop: 4 },
  formSection: { flex: 1, paddingHorizontal: 24, paddingTop: 32 },
  welcomeTitle: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  welcomeSub: { fontSize: 14, color: "#64748B", marginTop: 4, marginBottom: 24 },
  form: { gap: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#334155" },
  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#0F172A",
    backgroundColor: "#F8FAFC",
  },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center" },
  primaryButton: {
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.6 },
  primaryButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  linkButton: { alignItems: "center", marginTop: 16 },
  linkText: { color: "#6366F1", fontSize: 14 },
  faceVerificationContainer: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 24,
    justifyContent: "center",
  },
  faceTitle: { fontSize: 22, fontWeight: "700", color: "#FFF", textAlign: "center" },
  faceSubtitle: { fontSize: 14, color: "#94A3B8", textAlign: "center", marginTop: 8, marginBottom: 24 },
  cameraPreview: {
    width: "100%",
    height: 300,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
  },
  camera: { flex: 1 },
})

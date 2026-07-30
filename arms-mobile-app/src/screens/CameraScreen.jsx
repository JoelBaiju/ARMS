import { useState, useCallback } from "react"
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert, ActivityIndicator } from "react-native"
import { Camera, CameraType } from "expo-camera"
import * as ImagePicker from "expo-image-picker"
import { ArrowLeft, Upload, Sparkles, Check, Camera as CameraIcon, RefreshCw } from "lucide-react-native"
import api from "../api/client"

export default function CameraScreen({ navigation, route }) {
  const returnId = route?.params?.returnId
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isCreatingReturn, setIsCreatingReturn] = useState(false)
  const [error, setError] = useState(null)
  const [cameraOpen, setCameraOpen] = useState(false)
  const cameraRef = useState(null)[0]

  const pickImage = useCallback(async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    })
    if (!result.canceled && result.assets?.[0]) {
      const asset = result.assets[0]
      setSelectedFile({
        uri: asset.uri,
        type: asset.mimeType || "image/jpeg",
        name: asset.fileName || `photo_${Date.now()}.jpg`,
      })
      setPreviewUrl(asset.uri)
    }
  }, [])

  const pickFromGallery = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    })
    if (!result.canceled && result.assets?.[0]) {
      const asset = result.assets[0]
      setSelectedFile({
        uri: asset.uri,
        type: asset.mimeType || "image/jpeg",
        name: asset.fileName || `photo_${Date.now()}.jpg`,
      })
      setPreviewUrl(asset.uri)
    }
  }, [])

  const continueToReview = useCallback(async () => {
    if (!selectedFile) {
      setError("Please capture or select a photo first")
      return
    }
    if (returnId) {
      navigation.navigate("Review", { returnId, pendingImage: selectedFile.uri })
      return
    }
    setIsCreatingReturn(true)
    setError(null)
    try {
      const result = await api.createReturn({
        customer_id: `MOBILE-${Date.now()}`,
        order_id: `ORD-${Date.now()}`,
      })
      navigation.navigate("Review", { returnId: result.id, pendingImage: selectedFile.uri })
    } catch (e) {
      setError(e.message)
    } finally {
      setIsCreatingReturn(false)
    }
  }, [selectedFile, returnId, navigation])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={20} color="#64748B" />
        </TouchableOpacity>
        <View style={styles.badge}>
          <Sparkles size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Step 2 of 5: Camera Triage</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Capture Garment Photo</Text>

        <TouchableOpacity style={styles.viewfinder} onPress={pickImage}>
          {previewUrl ? (
            <Image source={{ uri: previewUrl }} style={styles.preview} />
          ) : (
            <View style={styles.viewfinderPlaceholder}>
              <CameraIcon size={48} color="#CBD5E1" />
              <Text style={styles.viewfinderText}>Tap to take photo</Text>
            </View>
          )}
          <View style={styles.viewfinderCorners}>
            <View style={[styles.vCorner, styles.vTL]} />
            <View style={[styles.vCorner, styles.vTR]} />
            <View style={[styles.vCorner, styles.vBL]} />
            <View style={[styles.vCorner, styles.vBR]} />
          </View>
        </TouchableOpacity>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
            <CameraIcon size={20} color="#6366F1" />
            <Text style={styles.actionText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={pickFromGallery}>
            <Upload size={20} color="#6366F1" />
            <Text style={styles.actionText}>Gallery</Text>
          </TouchableOpacity>
          {previewUrl && (
            <TouchableOpacity style={styles.actionButton} onPress={() => { setSelectedFile(null); setPreviewUrl(null) }}>
              <RefreshCw size={20} color="#DC2626" />
              <Text style={[styles.actionText, { color: "#DC2626" }]}>Retake</Text>
            </TouchableOpacity>
          )}
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        {selectedFile && (
          <TouchableOpacity
            style={[styles.primaryButton, isCreatingReturn && styles.buttonDisabled]}
            onPress={continueToReview}
            disabled={isCreatingReturn}
          >
            {isCreatingReturn ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Upload size={18} color="#FFF" />
                <Text style={styles.primaryButtonText}>Continue to Review & Inspect</Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", padding: 16 },
  header: { marginBottom: 24 },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#6366F1" },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#0F172A", marginBottom: 16 },
  viewfinder: {
    width: "100%",
    height: 280,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    overflow: "hidden",
    position: "relative",
  },
  preview: { width: "100%", height: "100%", resizeMode: "cover" },
  viewfinderPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  viewfinderText: { fontSize: 14, color: "#94A3B8" },
  viewfinderCorners: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  vCorner: {
    position: "absolute",
    width: 24,
    height: 24,
    borderColor: "#6366F1",
  },
  vTL: { top: 12, left: 12, borderTopWidth: 3, borderLeftWidth: 3 },
  vTR: { top: 12, right: 12, borderTopWidth: 3, borderRightWidth: 3 },
  vBL: { bottom: 12, left: 12, borderBottomWidth: 3, borderLeftWidth: 3 },
  vBR: { bottom: 12, right: 12, borderBottomWidth: 3, borderRightWidth: 3 },
  actions: { flexDirection: "row", gap: 12, marginTop: 16, justifyContent: "center" },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  actionText: { fontSize: 13, fontWeight: "600", color: "#6366F1" },
  errorText: { color: "#DC2626", fontSize: 14, textAlign: "center", marginTop: 12 },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 16,
  },
  buttonDisabled: { opacity: 0.6 },
  primaryButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
})

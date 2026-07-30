import { useState, useRef, useCallback, useEffect } from "react"
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, Alert, ActivityIndicator } from "react-native"
import { Camera as CameraType } from "expo-camera"
import * as ImagePicker from "expo-image-picker"
import { ArrowLeft, Trash2, Plus, Upload, Sparkles, Camera as CameraIcon, X } from "lucide-react-native"
import api from "../api/client"

export default function ReviewScreen({ navigation, route }) {
  const { returnId, pendingImage } = route?.params || {}
  const [images, setImages] = useState([])
  const [files, setFiles] = useState([])
  const [error, setError] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (pendingImage) {
      setImages((prev) => [...prev, pendingImage])
      setFiles((prev) => [
        ...prev,
        {
          uri: pendingImage,
          type: "image/jpeg",
          name: `photo_${Date.now()}.jpg`,
        },
      ])
    }
  }, [pendingImage])

  const pickFromCamera = useCallback(async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    })
    if (!result.canceled && result.assets?.[0]) {
      const asset = result.assets[0]
      setImages((prev) => [...prev, asset.uri])
      setFiles((prev) => [
        ...prev,
        {
          uri: asset.uri,
          type: asset.mimeType || "image/jpeg",
          name: asset.fileName || `photo_${Date.now()}.jpg`,
        },
      ])
    }
  }, [])

  const pickFromGallery = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    })
    if (!result.canceled && result.assets?.[0]) {
      const asset = result.assets[0]
      setImages((prev) => [...prev, asset.uri])
      setFiles((prev) => [
        ...prev,
        {
          uri: asset.uri,
          type: asset.mimeType || "image/jpeg",
          name: asset.fileName || `photo_${Date.now()}.jpg`,
        },
      ])
    }
  }, [])

  const removeImage = useCallback((index) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const uploadAndProcess = useCallback(async () => {
    if (files.length === 0) {
      setError("Please add at least one photo")
      return
    }
    setUploading(true)
    setProgress(0)
    setError(null)
    try {
      const fd = new FormData()
      files.forEach((f) => fd.append("files", f))
      const result = await api.uploadInspectionImages(returnId, "mobile-inspector", fd, setProgress)
      const payload = encodeURIComponent(
        JSON.stringify({ return_id: returnId, inspection_id: result?.id, ai_status: result?.ai_status || "pending" })
      )
      navigation.replace("Processing", { payload, jobId: result?.job_id, returnId })
    } catch (e) {
      setError(e.message)
    } finally {
      setUploading(false)
    }
  }, [files, returnId, navigation])

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={20} color="#64748B" />
        </TouchableOpacity>
        <View style={styles.badge}>
          <CameraIcon size={12} color="#6366F1" />
          <Text style={styles.badgeText}>Step 3 of 5: Photo Review ({images.length} Captured)</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Review Garment Photos</Text>

        <View style={styles.photoGrid}>
          {images.map((uri, idx) => (
            <View key={idx} style={styles.photoItem}>
              <Image source={{ uri }} style={styles.photo} />
              <View style={styles.photoOverlay}>
                <Text style={styles.photoLabel}>Photo #{idx + 1}</Text>
                <TouchableOpacity onPress={() => removeImage(idx)} style={styles.removeButton}>
                  <Trash2 size={14} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <View style={styles.addPhotoArea}>
            <TouchableOpacity style={styles.addPhotoButton} onPress={pickFromCamera}>
              <CameraIcon size={24} color="#6366F1" />
              <Text style={styles.addPhotoText}>Capture</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addPhotoButton} onPress={pickFromGallery}>
              <Upload size={24} color="#6366F1" />
              <Text style={styles.addPhotoText}>Upload</Text>
            </TouchableOpacity>
          </View>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <TouchableOpacity
          style={[styles.primaryButton, uploading && styles.buttonDisabled]}
          onPress={uploadAndProcess}
          disabled={uploading || files.length === 0}
        >
          {uploading ? (
            <View style={styles.uploadingContent}>
              <ActivityIndicator color="#FFF" />
              <Text style={styles.primaryButtonText}>
                Uploading... {Math.round(progress * 100)}%
              </Text>
            </View>
          ) : (
            <>
              <Upload size={18} color="#FFF" />
              <Text style={styles.primaryButtonText}>
                Upload & Run AI Triage Inspection
              </Text>
            </>
          )}
        </TouchableOpacity>

        {uploading && (
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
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
  photoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  photoItem: {
    width: "47%",
    aspectRatio: 1,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  photo: { width: "100%", height: "100%", resizeMode: "cover" },
  photoOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  photoLabel: { color: "#FFF", fontSize: 11, fontWeight: "600" },
  removeButton: {
    backgroundColor: "rgba(220,38,38,0.8)",
    borderRadius: 12,
    padding: 4,
  },
  addPhotoArea: {
    width: "47%",
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F8FAFC",
  },
  addPhotoButton: { alignItems: "center", gap: 4 },
  addPhotoText: { fontSize: 12, color: "#6366F1", fontWeight: "600" },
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
  primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  uploadingContent: { flexDirection: "row", alignItems: "center", gap: 8 },
  progressBar: {
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
    marginTop: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#6366F1",
    borderRadius: 2,
  },
})

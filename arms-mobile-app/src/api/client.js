import { Platform } from "react-native"
import { getToken } from "./storage"

const API_PORT = 8000

// Pin the API host here for release builds, or to point at a staging server.
// Leave empty in development so the host is detected automatically below.
const API_BASE_URL_OVERRIDE = ""

// In development, talk to whichever machine served the JS bundle. Metro serves
// a physical device from the dev machine's LAN address, so this resolves to
// e.g. http://192.168.1.121:8000 without anyone editing this file per machine.
//
// This replaced a hardcoded http://10.0.2.2:8000 -- that address is the Android
// *emulator's* alias for the host machine and does not resolve on real
// hardware, so every request failed silently on a device.
//
// Caveat: if you tunnel Metro over USB (`adb reverse tcp:8081 tcp:8081`) the
// detected host is `localhost`, which on the device means the device itself.
// Reverse the API port too: `adb reverse tcp:8000 tcp:8000`.
function devServerHost() {
  if (!__DEV__) return null
  try {
    const mod = require("react-native/Libraries/Core/Devtools/getDevServer")
    const getDevServer = mod.default ?? mod
    const { url, bundleLoadedFromServer } = getDevServer()
    if (!bundleLoadedFromServer) return null
    const match = /^https?:\/\/([^/:]+)/.exec(url)
    return match ? match[1] : null
  } catch {
    return null
  }
}

function resolveApiBaseUrl() {
  if (API_BASE_URL_OVERRIDE) return API_BASE_URL_OVERRIDE

  const host = devServerHost()
  if (host) return `http://${host}:${API_PORT}`

  // No dev server: a release build with the bundle embedded in the APK.
  return Platform.OS === "android"
    ? `http://10.0.2.2:${API_PORT}`
    : `http://localhost:${API_PORT}`
}

const API_BASE_URL = resolveApiBaseUrl()
const API_PREFIX = "/api/v1"

function buildUrl(path) {
  const base = API_BASE_URL.replace(/\/+$/, "")
  const prefix = API_PREFIX.replace(/\/+$/, "")
  const cleanPath = path.replace(/^\/+/, "")
  return `${base}${prefix}/${cleanPath}`
}

async function authHeader() {
  const token = await getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function request(path, options = {}) {
  const { headers, body, method = "GET", ...rest } = options
  const auth = await authHeader()
  const res = await fetch(buildUrl(path), {
    method,
    headers: { "Content-Type": "application/json", ...auth, ...headers },
    body,
    ...rest,
  })
  const json = await res.json()
  if (!res.ok) {
    const msg = json?.errors?.[0]?.message || json?.message || json?.detail?.message || `HTTP ${res.status}`
    throw new Error(msg)
  }
  return json?.data ?? json
}

function buildFormData(files) {
  const fd = new FormData()
  files.forEach((f) => fd.append("files", f))
  return fd
}

function uploadFiles(path, files, token) {
  return new Promise((resolve, reject) => {
    const fd = buildFormData(files)
    const xhr = new XMLHttpRequest()
    xhr.open("POST", buildUrl(path))
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`)
    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText)
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(json?.data ?? json)
        } else {
          reject(new Error(json?.errors?.[0]?.message || json?.message || `Upload failed (${xhr.status})`))
        }
      } catch {
        reject(new Error("Invalid server response"))
      }
    }
    xhr.onerror = () => reject(new Error("Network error"))
    xhr.send(fd)
  })
}

const api = {
  login: (payload) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),

  me: () => request("/auth/me"),

  getEnrollmentStatus: () => request("/auth/face/enrollment-status"),

  enrollFace: (files) =>
    uploadFiles("/auth/face/enroll", files),

  startFaceVerification: (pendingToken) =>
    request("/auth/face/start-verification", {
      method: "POST",
      headers: { Authorization: `Bearer ${pendingToken}` },
    }),

  verifyFaceFrames: (challengeId, files, pendingToken) =>
    new Promise((resolve, reject) => {
      const fd = buildFormData(files)
      const xhr = new XMLHttpRequest()
      const url = buildUrl(`/auth/face/verify?challenge_id=${encodeURIComponent(challengeId)}`)
      xhr.open("POST", url)
      if (pendingToken) xhr.setRequestHeader("Authorization", `Bearer ${pendingToken}`)
      xhr.onload = () => {
        try {
          const json = JSON.parse(xhr.responseText)
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(json?.data ?? json)
          } else {
            reject(new Error(json?.errors?.[0]?.message || json?.message || "Verification failed"))
          }
        } catch {
          reject(new Error("Invalid server response"))
        }
      }
      xhr.onerror = () => reject(new Error("Network error"))
      xhr.send(fd)
    }),

  completeFaceVerification: (challengeId, pendingToken) =>
    request("/auth/complete-verification", {
      method: "POST",
      body: JSON.stringify({ challenge_id: challengeId }),
      headers: { Authorization: `Bearer ${pendingToken}` },
    }),

  getChallengeStatus: (challengeId, pendingToken) =>
    request(`/auth/face/challenge-status?challenge_id=${encodeURIComponent(challengeId)}`, {
      headers: { Authorization: `Bearer ${pendingToken}` },
    }),

  getReturns: () => request("/returns"),

  getReturn: (id) => request(`/returns/${id}`),

  createReturn: (payload) =>
    request("/returns", { method: "POST", body: JSON.stringify(payload) }),

  createInspection: (returnId, payload) =>
    request(`/inspections/returns/${returnId}`, { method: "POST", body: JSON.stringify(payload) }),

  getInspection: (id) => request(`/inspections/${id}`),

  getAvgInspectionTime: () => request("/inspections/avg-time"),

  submitDecision: (inspectionId, payload) =>
    request(`/inspections/${inspectionId}/decision`, { method: "POST", body: JSON.stringify(payload) }),

  getRecoveryPlanByReturn: (returnId) =>
    request(`/recovery/plans/by-return/${returnId}`),

  createRecoveryPlan: (payload) =>
    request("/recovery/plans", { method: "POST", body: JSON.stringify(payload) }),

  decideRecoveryPlan: (planId, payload) =>
    request(`/recovery/plans/${planId}/decision`, { method: "POST", body: JSON.stringify(payload) }),

  getVasWorkflow: (returnId) =>
    request(`/vas/returns/${returnId}/workflow`),

  initializeVasTasks: (returnId) =>
    request(`/vas/returns/${returnId}/initialize`, { method: "POST" }),

  listVasTasks: (returnId) =>
    request(`/vas/returns/${returnId}/tasks`),

  createVasTask: (payload) =>
    request("/vas/tasks", { method: "POST", body: JSON.stringify(payload) }),

  completeVasTask: (taskId) =>
    request(`/vas/tasks/${taskId}/complete`, { method: "POST" }),

  completeVasWorkflow: (returnId) =>
    request(`/vas/returns/${returnId}/complete`, { method: "POST" }),

  getAIJob: (jobId) => request(`/ai/jobs/${jobId}`),

  uploadInspectionImages: (returnId, inspectorId, formData, onProgress) =>
    new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open("POST", buildUrl(`/inspections/returns/${returnId}/upload?inspector_id=${encodeURIComponent(inspectorId)}`))
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total)
      }
      xhr.onload = () => {
        try {
          const json = JSON.parse(xhr.responseText)
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(json?.data ?? json)
          } else {
            reject(new Error(json?.errors?.[0]?.message || json?.message || "Upload failed"))
          }
        } catch {
          reject(new Error("Invalid server response"))
        }
      }
      xhr.onerror = () => reject(new Error("Network error"))
      xhr.send(formData)
    }),
}

export default api

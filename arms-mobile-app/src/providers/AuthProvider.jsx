import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { getToken, setToken } from "../api/storage"
import api from "../api/client"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(null)
  const [profile, setProfile] = useState(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    getToken().then((t) => {
      setTokenState(t ?? null)
      setHydrated(true)
    })
  }, [])

  const setAccessToken = useCallback((nextToken) => {
    setToken(nextToken).then(() => {
      setTokenState(nextToken || null)
      if (!nextToken) setProfile(null)
    })
  }, [])

  useEffect(() => {
    if (!token) {
      setProfile(null)
      return
    }
    api.me().then(setProfile).catch(() => {
      setProfile(null)
    })
  }, [token])

  const signOut = useCallback(() => {
    setAccessToken(null)
  }, [setAccessToken])

  const value = useMemo(
    () => ({ token, profile, isAuthenticated: Boolean(token), hydrated, setAccessToken, signOut }),
    [token, profile, hydrated, setAccessToken, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}

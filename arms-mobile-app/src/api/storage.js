import AsyncStorage from "@react-native-async-storage/async-storage"

const TOKEN_KEY = "arms.access_token"

export async function getToken() {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export async function setToken(token) {
  try {
    if (token) {
      await AsyncStorage.setItem(TOKEN_KEY, token)
    } else {
      await AsyncStorage.removeItem(TOKEN_KEY)
    }
  } catch {}
}

export async function clearToken() {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY)
  } catch {}
}

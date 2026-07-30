import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StatusBar } from "expo-status-bar"
import { View, Text, ActivityIndicator, StyleSheet } from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { GestureHandlerRootView } from "react-native-gesture-handler"

import { AuthProvider, useAuth } from "./src/providers/AuthProvider"
import QueryProvider from "./src/providers/QueryProvider"

import LoginScreen from "./src/screens/LoginScreen"
import FaceEnrollScreen from "./src/screens/FaceEnrollScreen"
import HomeScreen from "./src/screens/HomeScreen"
import InspectScreen from "./src/screens/InspectScreen"
import CameraScreen from "./src/screens/CameraScreen"
import ReviewScreen from "./src/screens/ReviewScreen"
import ProcessingScreen from "./src/screens/ProcessingScreen"
import ResultsScreen from "./src/screens/ResultsScreen"
import HistoryScreen from "./src/screens/HistoryScreen"
import InventoryScreen from "./src/screens/InventoryScreen"
import VasScreen from "./src/screens/VasScreen"

const Stack = createNativeStackNavigator()

function AuthGate({ children }) {
  const { isAuthenticated, hydrated } = useAuth()

  if (!hydrated) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="#6366F1" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    )
  }

  return children
}

function RootNavigator() {
  const { isAuthenticated } = useAuth()

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="FaceEnroll"
            component={FaceEnrollScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen name="Inspect" component={InspectScreen} />
          <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen name="Review" component={ReviewScreen} />
          <Stack.Screen
            name="Processing"
            component={ProcessingScreen}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen name="Results" component={ResultsScreen} />
          <Stack.Screen name="History" component={HistoryScreen} />
          <Stack.Screen name="Inventory" component={InventoryScreen} />
          <Stack.Screen name="Vas" component={VasScreen} />
        </>
      )}
    </Stack.Navigator>
  )
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryProvider>
          <AuthProvider>
            <SafeAreaView style={styles.safeArea}>
              <NavigationContainer style={{ flex: 1 }}>
                <AuthGate>
                  <RootNavigator />
                </AuthGate>
              </NavigationContainer>
              <StatusBar style="dark" />
            </SafeAreaView>
          </AuthProvider>
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FAFC" },
  loadingScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
    gap: 12,
  },
  loadingText: { fontSize: 15, color: "#64748B" },
})

import { useEffect, useState } from "react"
import { useFonts } from "expo-font"
import { Stack, ThemeProvider } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { StatusBar } from "expo-status-bar"
import { QueryClientProvider } from "@tanstack/react-query"

import { useAppStateFocus } from "@/hooks/use-app-state-focus"
import { createQueryClient } from "@/lib/query-client"
import { fontAssets, navigationThemes, useTheme } from "@/theme"

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const theme = useTheme()
  const [queryClient] = useState(createQueryClient)
  const [fontsLoaded, fontError] = useFonts(fontAssets)
  const isReady = fontsLoaded || fontError !== null

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync()
  }, [isReady])

  useAppStateFocus()

  if (!isReady) return null

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationThemes[theme.scheme]}>
        <StatusBar style={theme.scheme === "dark" ? "light" : "dark"} />
        <Stack
          screenOptions={{
            headerTitleStyle: { fontFamily: theme.typography.heading.fontFamily },
            headerShadowVisible: false,
          }}
        />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

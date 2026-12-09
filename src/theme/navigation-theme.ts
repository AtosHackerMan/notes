import { DarkTheme, DefaultTheme, type Theme as NavigationTheme } from "expo-router"

import { type ColorScheme, themes } from "./themes"

const toNavigationTheme = (scheme: ColorScheme): NavigationTheme => {
  const base = scheme === "dark" ? DarkTheme : DefaultTheme
  const { colors } = themes[scheme]

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.favorite,
    },
  }
}

export const navigationThemes: Record<ColorScheme, NavigationTheme> = {
  light: toNavigationTheme("light"),
  dark: toNavigationTheme("dark"),
}

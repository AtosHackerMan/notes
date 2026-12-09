import { useColorScheme } from "react-native"

import { type Theme, themes } from "./themes"

export function useTheme(): Theme {
  const scheme = useColorScheme()
  return scheme === "dark" ? themes.dark : themes.light
}

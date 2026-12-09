import { type ColorTokens, darkColors, lightColors } from "./colors"
import { opacity } from "./opacity"
import { radii } from "./radii"
import { shadows } from "./shadows"
import { iconSizes } from "./sizes"
import { spacing } from "./spacing"
import { typography } from "./typography"

export type ColorScheme = "light" | "dark"

export type Theme = {
  scheme: ColorScheme
  colors: ColorTokens
  spacing: typeof spacing
  radii: typeof radii
  typography: typeof typography
  shadows: typeof shadows
  iconSizes: typeof iconSizes
  opacity: typeof opacity
}

const createTheme = (scheme: ColorScheme): Theme => ({
  scheme,
  colors: scheme === "dark" ? darkColors : lightColors,
  spacing,
  radii,
  typography,
  shadows,
  iconSizes,
  opacity,
})

export const themes: Record<ColorScheme, Theme> = {
  light: createTheme("light"),
  dark: createTheme("dark"),
}

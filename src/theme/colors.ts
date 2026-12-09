const palette = {
  white: "#FFFFFF",
  zinc50: "#FAFAFA",
  zinc200: "#E4E4E7",
  zinc400: "#A1A1AA",
  zinc500: "#71717A",
  zinc600: "#52525B",
  zinc800: "#27272A",
  zinc900: "#18181B",
  zinc950: "#09090B",
  blue500: "#3B82F6",
  blue600: "#2563EB",
  rose400: "#FB7185",
  rose600: "#E11D48",
} as const

export type ColorTokens = {
  background: string
  surface: string
  border: string
  textPrimary: string
  textSecondary: string
  textMuted: string
  primary: string
  primaryMuted: string
  onPrimary: string
  favorite: string
  error: string
  overlay: string
}

export const lightColors: ColorTokens = {
  background: palette.zinc50,
  surface: palette.white,
  border: palette.zinc200,
  textPrimary: palette.zinc900,
  textSecondary: palette.zinc600,
  textMuted: palette.zinc400,
  primary: palette.blue600,
  primaryMuted: "rgba(37, 99, 235, 0.12)",
  onPrimary: palette.white,
  favorite: palette.rose600,
  error: palette.rose600,
  overlay: "rgba(9, 9, 11, 0.4)",
}

export const darkColors: ColorTokens = {
  background: palette.zinc950,
  surface: palette.zinc900,
  border: palette.zinc800,
  textPrimary: palette.zinc50,
  textSecondary: palette.zinc400,
  textMuted: palette.zinc500,
  primary: palette.blue500,
  primaryMuted: "rgba(59, 130, 246, 0.16)",
  onPrimary: palette.white,
  favorite: palette.rose400,
  error: palette.rose400,
  overlay: "rgba(0, 0, 0, 0.6)",
}

import { Text, type TextProps } from "react-native"

import { type ColorTokens, type TypographyVariant, useTheme } from "@/theme"

type AppTextProps = TextProps & {
  variant?: TypographyVariant
  color?: keyof ColorTokens
}

export function AppText({
  variant = "body",
  color = "textPrimary",
  style,
  ...props
}: AppTextProps) {
  const theme = useTheme()

  return (
    <Text
      style={[theme.typography[variant], { color: theme.colors[color] }, style]}
      maxFontSizeMultiplier={1.6}
      {...props}
    />
  )
}

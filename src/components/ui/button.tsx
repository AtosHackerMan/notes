import { Pressable, type PressableProps, StyleSheet } from "react-native"

import { MIN_TOUCH_TARGET, type Theme, useStyles } from "@/theme"

import { AppText } from "./app-text"

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string
  variant?: "primary" | "secondary"
}

export function Button({ label, variant = "primary", disabled, ...props }: ButtonProps) {
  const styles = useStyles(createStyles)
  const isPrimary = variant === "primary"

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      {...props}
    >
      <AppText variant="bodyStrong" color={isPrimary ? "onPrimary" : "textPrimary"}>
        {label}
      </AppText>
    </Pressable>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      minHeight: MIN_TOUCH_TARGET,
      paddingHorizontal: theme.spacing.xl,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radii.md,
    },
    primary: { backgroundColor: theme.colors.primary },
    secondary: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    pressed: { opacity: theme.opacity.pressed },
    disabled: { opacity: theme.opacity.disabled },
  })

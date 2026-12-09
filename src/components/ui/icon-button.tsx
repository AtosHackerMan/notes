import { Pressable, type PressableProps, StyleSheet } from "react-native"

import { type ColorTokens, MIN_TOUCH_TARGET, type Theme, useStyles, useTheme } from "@/theme"

import { Icon, type IconName } from "./icon"

type IconButtonProps = Omit<PressableProps, "children" | "style"> & {
  icon: IconName
  accessibilityLabel: string
  color?: keyof ColorTokens
}

export function IconButton({ icon, color = "textSecondary", disabled, ...props }: IconButtonProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={theme.spacing.xs}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      {...props}
    >
      <Icon name={icon} size={theme.iconSizes.lg} color={theme.colors[color]} />
    </Pressable>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      minWidth: MIN_TOUCH_TARGET,
      minHeight: MIN_TOUCH_TARGET,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radii.full,
    },
    pressed: { opacity: theme.opacity.pressed },
    disabled: { opacity: theme.opacity.disabled },
  })

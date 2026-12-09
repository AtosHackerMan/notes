import { Pressable, type PressableProps, StyleSheet } from "react-native"

import { type Theme, useStyles, useTheme } from "@/theme"

import { AppText } from "./app-text"
import { Icon, type IconName } from "./icon"

type ChipProps = Omit<PressableProps, "children" | "style"> & {
  label: string
  selected: boolean
  icon?: IconName
  trailingIcon?: IconName
}

export function Chip({ label, selected, icon, trailingIcon, ...props }: ChipProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const tint = selected ? theme.colors.primary : theme.colors.textSecondary

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={theme.spacing.xs}
      style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}
      {...props}
    >
      {icon && <Icon name={icon} size={theme.iconSizes.sm} color={tint} />}
      <AppText variant="caption" style={{ color: tint }}>
        {label}
      </AppText>
      {trailingIcon && <Icon name={trailingIcon} size={theme.iconSizes.sm} color={tint} />}
    </Pressable>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.radii.full,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    selected: {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primaryMuted,
    },
    pressed: { opacity: theme.opacity.pressed },
  })

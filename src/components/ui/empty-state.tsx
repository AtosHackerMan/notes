import { StyleSheet, View } from "react-native"
import type { ReactNode } from "react"

import { type Theme, useStyles, useTheme } from "@/theme"

import { AppText } from "./app-text"
import { Icon, type IconName } from "./icon"

type EmptyStateProps = {
  icon: IconName
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)

  return (
    <View style={styles.container} accessibilityRole="summary">
      <Icon name={icon} size={theme.iconSizes.xl} color={theme.colors.textMuted} />
      <View style={styles.text}>
        <AppText variant="heading" style={styles.centered}>
          {title}
        </AppText>
        {description && (
          <AppText color="textSecondary" style={styles.centered}>
            {description}
          </AppText>
        )}
      </View>
      {action}
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.lg,
      padding: theme.spacing.xxl,
    },
    text: { gap: theme.spacing.xs, alignItems: "center" },
    centered: { textAlign: "center" },
  })

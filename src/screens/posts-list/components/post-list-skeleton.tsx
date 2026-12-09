import { StyleSheet, View } from "react-native"

import { Skeleton } from "@/components/ui"
import { type Theme, useStyles } from "@/theme"

const PLACEHOLDER_ROWS = 5

export function PostListSkeleton() {
  const styles = useStyles(createStyles)

  return (
    <View style={styles.list} accessibilityLabel="Loading posts" accessible>
      {Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => (
        <View key={index} style={styles.card}>
          <Skeleton height={20} width="80%" />
          <Skeleton height={14} />
          <Skeleton height={14} width="60%" />
          <Skeleton height={12} width={90} />
        </View>
      ))}
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    list: { gap: theme.spacing.md, padding: theme.spacing.lg },
    card: {
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
  })

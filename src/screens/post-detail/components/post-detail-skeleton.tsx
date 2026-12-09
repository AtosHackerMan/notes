import { StyleSheet, View } from "react-native"

import { Skeleton } from "@/components/ui"
import { type Theme, useStyles } from "@/theme"

const PLACEHOLDER_COMMENTS = 3

type PostDetailSkeletonProps = {
  withPost?: boolean
}

export function PostDetailSkeleton({ withPost = true }: PostDetailSkeletonProps) {
  const styles = useStyles(createStyles)

  return (
    <View
      style={[styles.container, withPost && styles.padded]}
      accessibilityLabel={withPost ? "Loading post" : "Loading comments"}
      accessible
    >
      {withPost && (
        <View style={styles.article}>
          <Skeleton height={28} width="90%" />
          <Skeleton height={28} width="60%" />
          <Skeleton height={16} />
          <Skeleton height={16} />
          <Skeleton height={16} width="75%" />
        </View>
      )}
      {Array.from({ length: PLACEHOLDER_COMMENTS }, (_, index) => (
        <View key={index} style={styles.comment}>
          <Skeleton height={16} width="50%" />
          <Skeleton height={12} width="35%" />
          <Skeleton height={14} />
          <Skeleton height={14} width="80%" />
        </View>
      ))}
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { gap: theme.spacing.md },
    padded: { padding: theme.spacing.lg },
    article: { gap: theme.spacing.md, paddingBottom: theme.spacing.xl },
    comment: {
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
  })

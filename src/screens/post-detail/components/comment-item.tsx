import { memo } from "react"
import { StyleSheet, View } from "react-native"

import { AppText } from "@/components/ui"
import { type Theme, useStyles } from "@/theme"
import type { CommentRow } from "@/types/comment"
import { capitalizeFirst } from "@/utils/text"

const CAPTION_BY_ORIGIN = {
  sending: "Sending…",
  device: "Posted from this device",
} as const

export const CommentItem = memo(function CommentItem({ comment, origin }: CommentRow) {
  const styles = useStyles(createStyles)
  const caption = origin === "server" ? comment.email.toLowerCase() : CAPTION_BY_ORIGIN[origin]

  return (
    <View
      style={[
        styles.card,
        origin !== "server" && styles.own,
        origin === "sending" && styles.sending,
      ]}
      accessibilityState={{ busy: origin === "sending" }}
    >
      <View>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {capitalizeFirst(comment.name)}
        </AppText>
        <AppText variant="caption" color="textMuted" numberOfLines={1}>
          {caption}
        </AppText>
      </View>
      <AppText color="textSecondary">{capitalizeFirst(comment.body)}</AppText>
    </View>
  )
})

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    own: { borderColor: theme.colors.primary },
    sending: { opacity: theme.opacity.disabled },
  })

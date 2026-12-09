import { memo } from "react"
import { Pressable, StyleSheet, View } from "react-native"

import { FavoriteButton } from "@/components/favorite-button"
import { AppText, Icon } from "@/components/ui"
import { MIN_TOUCH_TARGET, type Theme, useStyles, useTheme } from "@/theme"
import type { Post, PostId } from "@/types/post"
import { capitalizeFirst } from "@/utils/text"

type PostCardProps = {
  post: Post
  authorName: string | undefined
  commentCount: number | undefined
  onPress: (id: PostId) => void
}

function formatComments(count: number): string {
  return count === 1 ? "1 comment" : `${count} comments`
}

export const PostCard = memo(function PostCard({
  post,
  authorName,
  commentCount,
  onPress,
}: PostCardProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const title = capitalizeFirst(post.title)

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Opens the post and its comments"
        onPress={() => onPress(post.id)}
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
      >
        <View style={styles.content}>
          <AppText variant="heading" numberOfLines={2}>
            {title}
          </AppText>
          <AppText color="textSecondary" numberOfLines={3}>
            {post.body}
          </AppText>
        </View>
        <View style={styles.meta}>
          {authorName && (
            <AppText
              variant="caption"
              color="textSecondary"
              numberOfLines={1}
              style={styles.author}
            >
              {authorName}
            </AppText>
          )}
          <Icon
            name="chatbubble-outline"
            size={theme.iconSizes.sm}
            color={theme.colors.textMuted}
          />
          <AppText variant="caption" color="textMuted">
            {commentCount === undefined ? "–" : formatComments(commentCount)}
          </AppText>
        </View>
      </Pressable>

      <View style={styles.favorite}>
        <FavoriteButton postId={post.id} title={title} />
      </View>
    </View>
  )
})

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      ...theme.shadows.sm,
    },
    body: {
      gap: theme.spacing.md,
      padding: theme.spacing.lg,
      borderRadius: theme.radii.lg,
    },
    pressed: { opacity: theme.opacity.pressed },
    content: { gap: theme.spacing.xs },
    meta: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      minHeight: MIN_TOUCH_TARGET - theme.spacing.lg,
      paddingRight: MIN_TOUCH_TARGET,
    },
    author: { flexShrink: 1, marginRight: theme.spacing.sm },
    favorite: {
      position: "absolute",
      right: theme.spacing.xs,
      bottom: theme.spacing.xs,
    },
  })

import { StyleSheet, View } from "react-native"

import { AppText } from "@/components/ui"
import { type Theme, useStyles } from "@/theme"
import type { Post } from "@/types/post"
import { capitalizeFirst } from "@/utils/text"

type PostHeaderProps = {
  post: Post
  authorName: string | undefined
  commentCount: number | undefined
}

export function PostHeader({ post, authorName, commentCount }: PostHeaderProps) {
  const styles = useStyles(createStyles)

  return (
    <View style={styles.container}>
      <View style={styles.article}>
        <View style={styles.heading}>
          <AppText variant="title" accessibilityRole="header">
            {capitalizeFirst(post.title)}
          </AppText>
          {authorName && (
            <AppText variant="caption" color="textSecondary">
              By {authorName}
            </AppText>
          )}
        </View>
        <AppText>{capitalizeFirst(post.body)}</AppText>
      </View>
      <View style={styles.divider} />
      <AppText variant="label" color="textMuted" accessibilityRole="header">
        {commentCount === undefined ? "Comments" : `Comments · ${commentCount}`}
      </AppText>
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { gap: theme.spacing.xl, paddingBottom: theme.spacing.md },
    article: { gap: theme.spacing.md },
    heading: { gap: theme.spacing.xs },
    divider: { height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border },
  })

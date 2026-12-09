import { useState } from "react"
import { StyleSheet, TextInput, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { AppText, IconButton } from "@/components/ui"
import { MAX_COMMENT_LENGTH } from "@/constants/comments"
import { MIN_TOUCH_TARGET, type Theme, useStyles, useTheme } from "@/theme"

type CommentComposerProps = {
  onSubmit: (body: string) => Promise<unknown>
  isSending: boolean
  error: string | undefined
}

export function CommentComposer({ onSubmit, isSending, error }: CommentComposerProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const insets = useSafeAreaInsets()
  const [text, setText] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const body = text.trim()
  const canSend = body.length > 0 && !isSending

  const submit = () => {
    if (!canSend) return
    setText("")
    onSubmit(body).catch(() => setText((current) => current || body))
  }

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, theme.spacing.md) }]}>
      {error && (
        <AppText variant="caption" color="error" accessibilityRole="alert">
          {`Couldn't send your comment. ${error}`}
        </AppText>
      )}
      <View style={[styles.field, isFocused && styles.focused]}>
        <TextInput
          value={text}
          onChangeText={setText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Write a comment"
          placeholderTextColor={theme.colors.textMuted}
          selectionColor={theme.colors.primary}
          accessibilityLabel="Comment"
          maxLength={MAX_COMMENT_LENGTH}
          multiline
          style={styles.input}
        />
        <IconButton
          icon="send"
          color={canSend ? "primary" : "textMuted"}
          accessibilityLabel="Send comment"
          disabled={!canSend}
          onPress={submit}
        />
      </View>
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.border,
      backgroundColor: theme.colors.background,
    },
    field: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: theme.spacing.xs,
      minHeight: MIN_TOUCH_TARGET,
      paddingLeft: theme.spacing.md,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    focused: { borderColor: theme.colors.primary },
    input: {
      ...theme.typography.body,
      flex: 1,
      maxHeight: MIN_TOUCH_TARGET * 3,
      paddingVertical: theme.spacing.md,
      color: theme.colors.textPrimary,
    },
  })

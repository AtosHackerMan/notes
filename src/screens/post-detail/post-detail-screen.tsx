import { useCallback, useMemo, useRef } from "react"
import {
  FlatList,
  KeyboardAvoidingView,
  type ListRenderItem,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native"
import { Stack } from "expo-router"
import { useHeaderHeight } from "expo-router/react-navigation"

import { useAddComment, usePost, usePostComments, useUsersById } from "@/api/hooks"
import { FavoriteButton } from "@/components/favorite-button"
import { EmptyState, ErrorState, Screen } from "@/components/ui"
import { COMMENT_AUTHOR } from "@/constants/comments"
import { usePullToRefresh } from "@/hooks/use-pull-to-refresh"
import { useDeviceComments } from "@/stores/device-comments-store"
import { type Theme, useStyles, useTheme } from "@/theme"
import type { CommentRow } from "@/types/comment"
import type { PostId } from "@/types/post"
import { capitalizeFirst } from "@/utils/text"

import { CommentComposer } from "./components/comment-composer"
import { CommentItem } from "./components/comment-item"
import { PostDetailSkeleton } from "./components/post-detail-skeleton"
import { PostHeader } from "./components/post-header"
import { PostNotFound } from "./post-not-found"

type PostDetailScreenProps = {
  postId: PostId
}

const SENDING_COMMENT_ID = 0

const keyExtractor = ({ comment, origin }: CommentRow) => `${origin}-${comment.id}`
const renderComment: ListRenderItem<CommentRow> = ({ item }) => <CommentItem {...item} />

export function PostDetailScreen({ postId }: PostDetailScreenProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const headerHeight = useHeaderHeight()
  const listRef = useRef<FlatList<CommentRow>>(null)
  const followNewComments = useRef(false)

  const post = usePost(postId)
  const comments = usePostComments(postId)
  const deviceComments = useDeviceComments(postId)
  const addComment = useAddComment()
  const { data: authors } = useUsersById()
  const { refetch: refetchPost } = post
  const { refetch: refetchComments } = comments
  const { mutateAsync: sendComment } = addComment

  const rows = useMemo<CommentRow[]>(() => {
    if (!comments.data) return []
    const sending: CommentRow[] =
      addComment.isPending && addComment.variables
        ? [{ comment: { ...addComment.variables, id: SENDING_COMMENT_ID }, origin: "sending" }]
        : []
    return [
      ...comments.data.map((comment): CommentRow => ({ comment, origin: "server" })),
      ...deviceComments.map((comment): CommentRow => ({ comment, origin: "device" })),
      ...sending,
    ]
  }, [comments.data, deviceComments, addComment.isPending, addComment.variables])

  const refetchAll = useCallback(
    () => Promise.all([refetchPost(), refetchComments()]),
    [refetchPost, refetchComments]
  )
  const { isRefreshing, onRefresh } = usePullToRefresh(refetchAll)

  const submitComment = useCallback(
    (body: string) => {
      followNewComments.current = true
      return sendComment({ postId, body, ...COMMENT_AUTHOR })
    },
    [postId, sendComment]
  )

  const title = post.data && capitalizeFirst(post.data.title)
  const headerRight = useCallback(
    () => <FavoriteButton postId={postId} title={title} />,
    [postId, title]
  )

  const renderContent = () => {
    if (post.isPending) return <PostDetailSkeleton />

    if (post.isError) {
      if (post.error.status === 404) {
        return <PostNotFound description="It may have been removed." />
      }
      return (
        <ErrorState
          title="Couldn't load the post"
          message={post.error.message}
          onRetry={() => refetchPost()}
          isRetrying={post.isFetching}
        />
      )
    }

    const renderCommentsFallback = () => {
      if (comments.isPending) return <PostDetailSkeleton withPost={false} />
      if (comments.isError) {
        return (
          <ErrorState
            title="Couldn't load comments"
            message={comments.error.message}
            onRetry={() => refetchComments()}
            isRetrying={comments.isFetching}
          />
        )
      }
      return (
        <EmptyState
          icon="chatbubbles-outline"
          title="No comments yet"
          description="Write the first comment below."
        />
      )
    }

    return (
      <>
        <FlatList
          ref={listRef}
          data={rows}
          keyExtractor={keyExtractor}
          renderItem={renderComment}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={
            <PostHeader
              post={post.data}
              authorName={authors?.[post.data.userId]?.name}
              commentCount={comments.data && comments.data.length + deviceComments.length}
            />
          }
          ListEmptyComponent={renderCommentsFallback()}
          contentContainerStyle={styles.content}
          onContentSizeChange={(_width, height) => {
            if (followNewComments.current) {
              listRef.current?.scrollToOffset({ offset: height, animated: true })
            }
          }}
          onScrollBeginDrag={() => {
            followNewComments.current = false
          }}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.textMuted}
              colors={[theme.colors.primary]}
            />
          }
        />
        <CommentComposer
          onSubmit={submitComment}
          isSending={addComment.isPending}
          error={addComment.error?.message}
        />
      </>
    )
  }

  return (
    <Screen>
      <Stack.Screen options={{ headerRight: post.data ? headerRight : undefined }} />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
        style={styles.keyboard}
      >
        {renderContent()}
      </KeyboardAvoidingView>
    </Screen>
  )
}

function Separator() {
  const styles = useStyles(createStyles)
  return <View style={styles.separator} />
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    keyboard: { flex: 1 },
    content: { flexGrow: 1, padding: theme.spacing.lg, paddingBottom: theme.spacing.xl },
    separator: { height: theme.spacing.md },
  })

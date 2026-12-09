import { useCallback, useMemo, useState } from "react"
import { FlatList, type ListRenderItem, RefreshControl, StyleSheet, View } from "react-native"
import { useRouter } from "expo-router"

import { useCommentCounts, usePosts, useUsersById } from "@/api/hooks"
import { Button, EmptyState, ErrorState, Screen } from "@/components/ui"
import { SEARCH_DEBOUNCE_MS } from "@/constants/search"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { usePullToRefresh } from "@/hooks/use-pull-to-refresh"
import { useDeviceCommentsByPost } from "@/stores/device-comments-store"
import { useFavoriteIds } from "@/stores/favorites-store"
import { type Theme, useStyles, useTheme } from "@/theme"
import type { Post, PostId } from "@/types/post"
import type { UserId } from "@/types/user"

import { PostCard } from "./components/post-card"
import { PostListSkeleton } from "./components/post-list-skeleton"
import { PostsToolbar } from "./components/posts-toolbar"
import { filterPosts } from "./filter-posts"

const keyExtractor = (post: Post) => String(post.id)

export function PostsListScreen() {
  const router = useRouter()
  const theme = useTheme()
  const styles = useStyles(createStyles)

  const [query, setQuery] = useState("")
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [authorId, setAuthorId] = useState<UserId | null>(null)
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS)

  const posts = usePosts()
  const commentCounts = useCommentCounts()
  const { data: authors, isPending: isLoadingAuthors } = useUsersById()
  const deviceComments = useDeviceCommentsByPost()
  const { refetch: refetchPosts } = posts
  const { refetch: refetchCounts } = commentCounts
  const favoriteIds = useFavoriteIds()
  const favoritesCount = Object.keys(favoriteIds).length

  if (onlyFavorites && favoritesCount === 0) setOnlyFavorites(false)

  const visiblePosts = useMemo(
    () =>
      filterPosts(posts.data ?? [], {
        query: debouncedQuery,
        favoriteIds,
        onlyFavorites,
        authorId,
      }),
    [posts.data, debouncedQuery, favoriteIds, onlyFavorites, authorId]
  )

  const openPost = useCallback(
    (id: PostId) => router.push({ pathname: "/posts/[id]", params: { id: String(id) } }),
    [router]
  )

  const refetchAll = useCallback(
    () => Promise.all([refetchPosts(), refetchCounts()]),
    [refetchPosts, refetchCounts]
  )
  const { isRefreshing, onRefresh } = usePullToRefresh(refetchAll)

  const renderItem: ListRenderItem<Post> = useCallback(
    ({ item }) => (
      <PostCard
        post={item}
        authorName={authors?.[item.userId]?.name}
        commentCount={
          commentCounts.data &&
          (commentCounts.data[item.id] ?? 0) + (deviceComments[item.id]?.length ?? 0)
        }
        onPress={openPost}
      />
    ),
    [authors, commentCounts.data, deviceComments, openPost]
  )

  const clearFilters = useCallback(() => {
    setQuery("")
    setOnlyFavorites(false)
    setAuthorId(null)
  }, [])

  const renderContent = () => {
    if (posts.isPending) return <PostListSkeleton />

    if (posts.isError) {
      return (
        <ErrorState
          title="Couldn't load posts"
          message={posts.error.message}
          onRetry={() => refetchPosts()}
          isRetrying={posts.isFetching}
        />
      )
    }

    return (
      <FlatList
        data={visiblePosts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.listContent}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.textMuted}
            colors={[theme.colors.primary]}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No matching posts"
            description="Try a different word or clear the filters."
            action={<Button label="Clear filters" variant="secondary" onPress={clearFilters} />}
          />
        }
      />
    )
  }

  return (
    <Screen>
      <PostsToolbar
        query={query}
        onQueryChange={setQuery}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={() => setOnlyFavorites((current) => !current)}
        favoritesCount={favoritesCount}
        authors={authors}
        isLoadingAuthors={isLoadingAuthors}
        authorId={authorId}
        onAuthorChange={setAuthorId}
      />
      {renderContent()}
    </Screen>
  )
}

function Separator() {
  const styles = useStyles(createStyles)
  return <View style={styles.separator} />
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContent: {
      flexGrow: 1,
      padding: theme.spacing.lg,
    },
    separator: { height: theme.spacing.md },
  })

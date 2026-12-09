import type { FavoriteIds } from "@/stores/favorites-store"
import type { Post } from "@/types/post"
import type { UserId } from "@/types/user"
import { normalizeForSearch } from "@/utils/text"

type PostFilters = {
  query: string
  favoriteIds: FavoriteIds
  onlyFavorites: boolean
  authorId: UserId | null
}

export function filterPosts(posts: readonly Post[], filters: PostFilters): Post[] {
  const query = normalizeForSearch(filters.query)

  return posts.filter((post) => {
    if (filters.onlyFavorites && !filters.favoriteIds[post.id]) return false
    if (filters.authorId !== null && post.userId !== filters.authorId) return false
    if (!query) return true
    return (
      normalizeForSearch(post.title).includes(query) ||
      normalizeForSearch(post.body).includes(query)
    )
  })
}

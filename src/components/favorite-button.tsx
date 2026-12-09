import { IconButton } from "@/components/ui"
import { useIsFavorite, useToggleFavorite } from "@/stores/favorites-store"
import type { PostId } from "@/types/post"

type FavoriteButtonProps = {
  postId: PostId
  title?: string
}

export function FavoriteButton({ postId, title }: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(postId)
  const toggleFavorite = useToggleFavorite()
  const subject = title ? `"${title}"` : "this post"

  return (
    <IconButton
      icon={isFavorite ? "heart" : "heart-outline"}
      color={isFavorite ? "favorite" : "textMuted"}
      accessibilityLabel={
        isFavorite ? `Remove ${subject} from favorites` : `Add ${subject} to favorites`
      }
      accessibilityState={{ selected: isFavorite }}
      onPress={() => toggleFavorite(postId)}
    />
  )
}

import { create } from "zustand"
import { persist } from "zustand/middleware"

import { STORAGE_KEYS } from "@/constants/storage-keys"
import { persistStorage } from "@/lib/storage"
import type { PostId } from "@/types/post"

export type FavoriteIds = Record<PostId, true>

type FavoritesState = {
  ids: FavoriteIds
  toggle: (id: PostId) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: {},
      toggle: (id) =>
        set(({ ids }) => {
          if (!ids[id]) return { ids: { ...ids, [id]: true } }
          const { [id]: _removed, ...rest } = ids
          return { ids: rest }
        }),
    }),
    {
      name: STORAGE_KEYS.favorites,
      storage: persistStorage,
      version: 1,
      partialize: ({ ids }) => ({ ids }),
    }
  )
)

export const useIsFavorite = (id: PostId) => useFavoritesStore((state) => state.ids[id] === true)

export const useFavoriteIds = () => useFavoritesStore((state) => state.ids)

export const useToggleFavorite = () => useFavoritesStore((state) => state.toggle)

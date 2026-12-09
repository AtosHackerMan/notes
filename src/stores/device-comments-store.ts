import { create } from "zustand"
import { persist } from "zustand/middleware"

import { STORAGE_KEYS } from "@/constants/storage-keys"
import { persistStorage } from "@/lib/storage"
import type { Comment, NewComment } from "@/types/comment"
import type { PostId } from "@/types/post"

type DeviceCommentsByPost = Record<PostId, Comment[]>

type DeviceCommentsState = {
  byPost: DeviceCommentsByPost
  nextId: number
  add: (comment: NewComment) => void
}

export const useDeviceCommentsStore = create<DeviceCommentsState>()(
  persist(
    (set) => ({
      byPost: {},
      nextId: -1,
      add: (comment) =>
        set(({ byPost, nextId }) => ({
          byPost: {
            ...byPost,
            [comment.postId]: [...(byPost[comment.postId] ?? []), { ...comment, id: nextId }],
          },
          nextId: nextId - 1,
        })),
    }),
    {
      name: STORAGE_KEYS.deviceComments,
      storage: persistStorage,
      version: 1,
      partialize: ({ byPost, nextId }) => ({ byPost, nextId }),
    }
  )
)

const NO_COMMENTS: Comment[] = []

export const useDeviceComments = (postId: PostId) =>
  useDeviceCommentsStore((state) => state.byPost[postId] ?? NO_COMMENTS)

export const useDeviceCommentsByPost = () => useDeviceCommentsStore((state) => state.byPost)

export const useAddDeviceComment = () => useDeviceCommentsStore((state) => state.add)

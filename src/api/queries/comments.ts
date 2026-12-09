import { createQueryKeys } from "@lukemorales/query-key-factory"

import { api } from "@/api/client"
import type { PostId } from "@/types/post"

export const commentsQueries = createQueryKeys("comments", {
  list: {
    queryKey: null,
    queryFn: ({ signal }) => api.comments.list({ signal }),
  },
  byPost: (postId: PostId) => ({
    queryKey: [postId],
    queryFn: ({ signal }) => api.comments.listByPost(postId, { signal }),
  }),
})

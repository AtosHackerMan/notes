import { createQueryKeys } from "@lukemorales/query-key-factory"

import { api } from "@/api/client"
import type { PostId } from "@/types/post"

export const postsQueries = createQueryKeys("posts", {
  list: {
    queryKey: null,
    queryFn: ({ signal }) => api.posts.list({ signal }),
  },
  detail: (id: PostId) => ({
    queryKey: [id],
    queryFn: ({ signal }) => api.posts.getById(id, { signal }),
  }),
})

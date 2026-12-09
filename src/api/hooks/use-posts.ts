import { useQuery, useQueryClient } from "@tanstack/react-query"

import { queries } from "@/api/queries"
import type { Post, PostId } from "@/types/post"

export function usePosts() {
  return useQuery(queries.posts.list)
}

export function usePost(id: PostId) {
  const queryClient = useQueryClient()

  return useQuery({
    ...queries.posts.detail(id),
    placeholderData: () =>
      queryClient.getQueryData<Post[]>(queries.posts.list.queryKey)?.find((post) => post.id === id),
  })
}

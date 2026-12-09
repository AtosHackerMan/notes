import { useQuery, useQueryClient } from "@tanstack/react-query"

import { queries } from "@/api/queries"
import type { Comment } from "@/types/comment"
import type { PostId } from "@/types/post"
import { countBy } from "@/utils/count-by"

export type CommentCounts = Record<PostId, number>

const selectCountsByPost = (comments: Comment[]): CommentCounts =>
  countBy(comments, (comment) => comment.postId)

export function useCommentCounts() {
  return useQuery({ ...queries.comments.list, select: selectCountsByPost })
}

export function usePostComments(postId: PostId) {
  const queryClient = useQueryClient()

  return useQuery({
    ...queries.comments.byPost(postId),
    placeholderData: () =>
      queryClient
        .getQueryData<Comment[]>(queries.comments.list.queryKey)
        ?.filter((comment) => comment.postId === postId),
  })
}

import { useMutation } from "@tanstack/react-query"

import { api } from "@/api/client"
import { useAddDeviceComment } from "@/stores/device-comments-store"
import type { NewComment } from "@/types/comment"

export function useAddComment() {
  const addDeviceComment = useAddDeviceComment()

  return useMutation({
    mutationFn: (comment: NewComment) => api.comments.create(comment),
    onSuccess: ({ postId, name, email, body }) => addDeviceComment({ postId, name, email, body }),
  })
}

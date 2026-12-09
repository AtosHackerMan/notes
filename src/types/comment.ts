import type { PostId } from "./post"

export type CommentId = number

export type Comment = {
  id: CommentId
  postId: PostId
  name: string
  email: string
  body: string
}

export type NewComment = Omit<Comment, "id">

export type CommentOrigin = "server" | "device" | "sending"

export type CommentRow = {
  comment: Comment
  origin: CommentOrigin
}

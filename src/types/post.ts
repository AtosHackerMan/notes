import type { UserId } from "./user"

export type PostId = number

export type Post = {
  id: PostId
  userId: UserId
  title: string
  body: string
}

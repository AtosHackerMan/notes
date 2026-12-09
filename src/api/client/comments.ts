import type { AxiosInstance } from "axios"

import { ENDPOINTS } from "@/constants/api"
import type { RequestOptions } from "@/types/api"
import type { Comment, NewComment } from "@/types/comment"
import type { PostId } from "@/types/post"

export class CommentsAPI {
  constructor(private readonly http: AxiosInstance) {}

  list = async ({ signal }: RequestOptions = {}): Promise<Comment[]> => {
    const { data } = await this.http.get<Comment[]>(ENDPOINTS.comments, { signal })
    return data
  }

  listByPost = async (postId: PostId, { signal }: RequestOptions = {}): Promise<Comment[]> => {
    const { data } = await this.http.get<Comment[]>(ENDPOINTS.comments, {
      params: { postId },
      signal,
    })
    return data
  }

  create = async (comment: NewComment): Promise<Comment> => {
    const { data } = await this.http.post<Comment>(ENDPOINTS.comments, comment)
    return data
  }
}

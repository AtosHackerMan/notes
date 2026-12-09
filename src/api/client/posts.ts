import type { AxiosInstance } from "axios"

import { ENDPOINTS } from "@/constants/api"
import type { RequestOptions } from "@/types/api"
import type { Post, PostId } from "@/types/post"

export class PostsAPI {
  constructor(private readonly http: AxiosInstance) {}

  list = async ({ signal }: RequestOptions = {}): Promise<Post[]> => {
    const { data } = await this.http.get<Post[]>(ENDPOINTS.posts, { signal })
    return data
  }

  getById = async (id: PostId, { signal }: RequestOptions = {}): Promise<Post> => {
    const { data } = await this.http.get<Post>(`${ENDPOINTS.posts}/${id}`, { signal })
    return data
  }
}

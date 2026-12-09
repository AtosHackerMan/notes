import axios, { type AxiosInstance } from "axios"

import { REQUEST_TIMEOUT_MS } from "@/constants/api"
import { API_URL } from "@/env"
import { toApiError } from "@/utils/api-errors"

import { CommentsAPI } from "./comments"
import { PostsAPI } from "./posts"
import { UsersAPI } from "./users"

class PostsAppAPI {
  readonly posts: PostsAPI
  readonly comments: CommentsAPI
  readonly users: UsersAPI

  constructor(baseURL: string) {
    const http: AxiosInstance = axios.create({
      baseURL,
      timeout: REQUEST_TIMEOUT_MS,
      headers: { Accept: "application/json" },
    })

    http.interceptors.response.use(
      (response) => response,
      (error: unknown) => Promise.reject(toApiError(error))
    )

    this.posts = new PostsAPI(http)
    this.comments = new CommentsAPI(http)
    this.users = new UsersAPI(http)
  }
}

export const api = new PostsAppAPI(API_URL)

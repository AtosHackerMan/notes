import axios from "axios"

import type { ApiErrorKind } from "@/types/api"

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status?: number

  constructor(kind: ApiErrorKind, message: string, status?: number) {
    super(message)
    this.name = "ApiError"
    this.kind = kind
    this.status = status
  }
}

const messageForStatus = (status: number): string => {
  if (status === 404) return "We couldn't find what you were looking for."
  if (status >= 500) return "The server is having trouble. Please try again in a moment."
  return "Something went wrong with the request. Please try again."
}

export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error

  if (axios.isCancel(error)) {
    return new ApiError("cancelled", "The request was cancelled.")
  }

  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return new ApiError("timeout", "The request took too long. Check your connection and retry.")
    }
    if (error.response) {
      const { status } = error.response
      return new ApiError("http", messageForStatus(status), status)
    }
    return new ApiError("network", "You seem to be offline. Check your connection and retry.")
  }

  return new ApiError("unknown", "Something unexpected happened. Please try again.")
}

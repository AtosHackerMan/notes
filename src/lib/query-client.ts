import { QueryClient } from "@tanstack/react-query"

import { QUERY_GC_TIME_MS, QUERY_MAX_RETRIES, QUERY_STALE_TIME_MS } from "@/constants/query"
import { ApiError } from "@/utils/api-errors"

export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= QUERY_MAX_RETRIES) return false
  if (!(error instanceof ApiError)) return true
  if (error.kind === "cancelled") return false
  if (error.kind === "http" && error.status !== undefined && error.status < 500) return false
  return true
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME_MS,
        gcTime: QUERY_GC_TIME_MS,
        retry: shouldRetry,
      },
    },
  })
}

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError
  }
}

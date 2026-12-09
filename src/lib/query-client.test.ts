import { QUERY_MAX_RETRIES } from "@/constants/query"
import { ApiError } from "@/utils/api-errors"

import { shouldRetry } from "./query-client"

describe("shouldRetry", () => {
  it("retries network, timeout and 5xx errors", () => {
    expect(shouldRetry(0, new ApiError("network", "offline"))).toBe(true)
    expect(shouldRetry(0, new ApiError("timeout", "slow"))).toBe(true)
    expect(shouldRetry(0, new ApiError("http", "server", 503))).toBe(true)
  })

  it("does not retry 4xx or cancelled requests", () => {
    expect(shouldRetry(0, new ApiError("http", "missing", 404))).toBe(false)
    expect(shouldRetry(0, new ApiError("cancelled", "cancelled"))).toBe(false)
  })

  it("stops at the retry limit", () => {
    expect(shouldRetry(QUERY_MAX_RETRIES, new ApiError("network", "offline"))).toBe(false)
  })
})

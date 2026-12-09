import { AxiosError, type AxiosResponse, CanceledError } from "axios"

import { ApiError, toApiError } from "./api-errors"

const httpError = (status: number) =>
  new AxiosError("Request failed", "ERR_BAD_RESPONSE", undefined, undefined, {
    status,
  } as AxiosResponse)

describe("toApiError", () => {
  it("returns an ApiError unchanged", () => {
    const error = new ApiError("network", "offline")
    expect(toApiError(error)).toBe(error)
  })

  it("maps a cancelled request", () => {
    expect(toApiError(new CanceledError())).toMatchObject({ kind: "cancelled" })
  })

  it("maps a timeout", () => {
    expect(toApiError(new AxiosError("timeout", "ECONNABORTED"))).toMatchObject({
      kind: "timeout",
    })
  })

  it("maps an HTTP error and keeps the status", () => {
    expect(toApiError(httpError(404))).toMatchObject({
      kind: "http",
      status: 404,
      message: "We couldn't find what you were looking for.",
    })
  })

  it("uses a server message for 5xx", () => {
    expect(toApiError(httpError(503)).message).toMatch(/server is having trouble/)
  })

  it("maps an axios error without a response to network", () => {
    expect(toApiError(new AxiosError("Network Error", "ERR_NETWORK"))).toMatchObject({
      kind: "network",
    })
  })

  it("maps anything else to unknown", () => {
    expect(toApiError(new Error("boom"))).toMatchObject({ kind: "unknown" })
  })
})

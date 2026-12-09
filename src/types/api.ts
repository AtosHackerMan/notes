export type RequestOptions = {
  signal?: AbortSignal
}

export type ApiErrorKind = "network" | "timeout" | "http" | "cancelled" | "unknown"

import type { PostId } from "@/types/post"

export function parsePostId(value: string | string[] | undefined): PostId | null {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null
  const id = Number(value)
  return id > 0 ? id : null
}

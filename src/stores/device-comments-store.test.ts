import { useDeviceCommentsStore } from "./device-comments-store"

const add = (postId: number, body: string) =>
  useDeviceCommentsStore.getState().add({ postId, name: "You", email: "you@posts.app", body })

describe("device comments store", () => {
  it("groups comments by post in the order they were sent", () => {
    add(1, "first")
    add(2, "other post")
    add(1, "second")

    const { byPost } = useDeviceCommentsStore.getState()
    expect(byPost[1]?.map((comment) => comment.body)).toEqual(["first", "second"])
    expect(byPost[2]?.map((comment) => comment.body)).toEqual(["other post"])
  })

  it("gives each comment a unique negative id that can't clash with server ids", () => {
    add(1, "a")
    add(1, "b")

    const ids = useDeviceCommentsStore.getState().byPost[1]?.map((comment) => comment.id)
    expect(ids).toEqual([-1, -2])
  })

  it("persists the comments and the next id, not the actions", () => {
    add(1, "a")
    const { partialize } = useDeviceCommentsStore.persist.getOptions()

    expect(Object.keys(partialize?.(useDeviceCommentsStore.getState()) ?? {})).toEqual([
      "byPost",
      "nextId",
    ])
  })
})

import { countBy } from "./count-by"

describe("countBy", () => {
  it("counts items per key", () => {
    const items = [{ postId: 1 }, { postId: 2 }, { postId: 1 }]
    expect(countBy(items, (item) => item.postId)).toEqual({ 1: 2, 2: 1 })
  })

  it("returns an empty object for an empty list", () => {
    expect(countBy([], () => "key")).toEqual({})
  })
})

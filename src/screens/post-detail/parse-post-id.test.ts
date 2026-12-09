import { parsePostId } from "./parse-post-id"

describe("parsePostId", () => {
  it("parses a positive integer", () => {
    expect(parsePostId("42")).toBe(42)
  })

  it.each([["abc"], ["0"], ["-1"], ["1.5"], [""], [undefined], [["1", "2"]]])(
    "rejects %p",
    (value) => {
      expect(parsePostId(value)).toBeNull()
    }
  )
})

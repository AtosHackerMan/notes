import { capitalizeFirst, normalizeForSearch } from "./text"

describe("normalizeForSearch", () => {
  it("lowercases, trims and strips accents", () => {
    expect(normalizeForSearch("  Café CON Leche ")).toBe("cafe con leche")
  })

  it("keeps characters without accents unchanged", () => {
    expect(normalizeForSearch("qui est esse")).toBe("qui est esse")
  })
})

describe("capitalizeFirst", () => {
  it("uppercases only the first letter", () => {
    expect(capitalizeFirst("sunt aut facere")).toBe("Sunt aut facere")
  })

  it("handles an empty string", () => {
    expect(capitalizeFirst("")).toBe("")
  })
})

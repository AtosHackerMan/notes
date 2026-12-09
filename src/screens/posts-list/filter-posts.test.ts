import { posts } from "@test/fixtures"

import { filterPosts } from "./filter-posts"

const noFilters = { query: "", favoriteIds: {}, onlyFavorites: false, authorId: null }

describe("filterPosts", () => {
  it("returns every post without filters", () => {
    expect(filterPosts(posts, noFilters)).toEqual(posts)
  })

  it("matches the title or the body, ignoring case and accents", () => {
    expect(filterPosts(posts, { ...noFilters, query: "ESSE" }).map((p) => p.id)).toEqual([2])
    expect(filterPosts(posts, { ...noFilters, query: "porro" }).map((p) => p.id)).toEqual([3])
    expect(filterPosts(posts, { ...noFilters, query: "cafe" }).map((p) => p.id)).toEqual([3])
  })

  it("keeps only favorites when the filter is on", () => {
    const result = filterPosts(posts, {
      ...noFilters,
      favoriteIds: { 2: true },
      onlyFavorites: true,
    })
    expect(result.map((p) => p.id)).toEqual([2])
  })

  it("combines the search with the favorites filter", () => {
    const filters = {
      ...noFilters,
      query: "sunt",
      favoriteIds: { 2: true as const },
      onlyFavorites: true,
    }
    expect(filterPosts(posts, filters)).toEqual([])
  })
})

describe("filterPosts by author", () => {
  it("keeps only the selected author's posts", () => {
    const result = filterPosts(posts, { ...noFilters, authorId: 2 })
    expect(result.map((p) => p.id)).toEqual([3])
  })

  it("combines the author with the search", () => {
    expect(
      filterPosts(posts, { ...noFilters, authorId: 1, query: "esse" }).map((p) => p.id)
    ).toEqual([2])
    expect(filterPosts(posts, { ...noFilters, authorId: 2, query: "esse" })).toEqual([])
  })
})

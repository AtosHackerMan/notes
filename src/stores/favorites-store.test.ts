import { useFavoritesStore } from "./favorites-store"

const toggle = (id: number) => useFavoritesStore.getState().toggle(id)
const ids = () => useFavoritesStore.getState().ids

describe("favorites store", () => {
  beforeEach(() => useFavoritesStore.setState({ ids: {} }))

  it("adds a post on the first toggle and removes it on the second", () => {
    toggle(1)
    expect(ids()).toEqual({ 1: true })

    toggle(1)
    expect(ids()).toEqual({})
  })

  it("keeps the other favorites when one is removed", () => {
    toggle(1)
    toggle(2)
    toggle(1)
    expect(ids()).toEqual({ 2: true })
  })

  it("replaces the ids object instead of mutating it", () => {
    const before = ids()
    toggle(1)
    expect(ids()).not.toBe(before)
    expect(before).toEqual({})
  })

  it("persists only the ids", () => {
    const { partialize } = useFavoritesStore.persist.getOptions()
    toggle(3)
    expect(partialize?.(useFavoritesStore.getState())).toEqual({ ids: { 3: true } })
  })
})

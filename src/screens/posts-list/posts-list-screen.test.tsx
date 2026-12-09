import { comments, posts, users } from "@test/fixtures"
import { mockApi, mockRouter } from "@test/mocks"
import { renderWithClient } from "@test/test-utils"
import { act, screen, userEvent, waitFor } from "@testing-library/react-native"

import { useDeviceCommentsStore } from "@/stores/device-comments-store"
import { useFavoritesStore } from "@/stores/favorites-store"
import { ApiError } from "@/utils/api-errors"

import { PostsListScreen } from "./posts-list-screen"

describe("PostsListScreen", () => {
  beforeEach(() => {
    mockApi.posts.list.mockResolvedValue(posts)
    mockApi.users.list.mockResolvedValue(users)
    mockApi.comments.list.mockResolvedValue(comments)
  })

  it("lists the posts with their comment counts from a single comments request", async () => {
    await renderWithClient(<PostsListScreen />)

    expect(await screen.findByText("Sunt aut facere")).toBeOnTheScreen()
    expect(await screen.findByText("2 comments")).toBeOnTheScreen()
    expect(screen.getByText("1 comment")).toBeOnTheScreen()
    expect(screen.getByText("0 comments")).toBeOnTheScreen()
    expect(mockApi.comments.list).toHaveBeenCalledTimes(1)
    expect(mockApi.comments.listByPost).not.toHaveBeenCalled()
  })

  it("filters by search text and shows the empty state with no matches", async () => {
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)
    const search = await screen.findByPlaceholderText("Search posts by title or text")

    await user.type(search, "cafe")
    await waitFor(() => expect(screen.queryByText("Qui est esse")).not.toBeOnTheScreen())
    expect(screen.getByText("Café con leche")).toBeOnTheScreen()

    await user.type(search, "zzz")
    expect(await screen.findByText("No matching posts")).toBeOnTheScreen()

    await user.press(screen.getByRole("button", { name: "Clear filters" }))
    expect(await screen.findByText("Qui est esse")).toBeOnTheScreen()
  })

  it("shows only favorites when the chip is selected", async () => {
    useFavoritesStore.setState({ ids: { 2: true } })
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)
    await screen.findByText("Sunt aut facere")

    await user.press(screen.getByRole("button", { name: /Favorites · 1/ }))

    expect(screen.getByRole("button", { name: /Favorites · 1/ })).toBeSelected()
    expect(screen.getByText("Qui est esse")).toBeOnTheScreen()
    expect(screen.queryByText("Sunt aut facere")).not.toBeOnTheScreen()
  })

  it("opens the detail route when a post is pressed", async () => {
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)

    await user.press(await screen.findByText("Qui est esse"))

    expect(mockRouter.push).toHaveBeenCalledWith({ pathname: "/posts/[id]", params: { id: "2" } })
  })

  it("shows the error and retries", async () => {
    mockApi.posts.list.mockRejectedValueOnce(new ApiError("network", "You seem to be offline."))
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)

    expect(await screen.findByText("You seem to be offline.")).toBeOnTheScreen()
    await user.press(screen.getByRole("button", { name: "Try again" }))

    expect(await screen.findByText("Sunt aut facere")).toBeOnTheScreen()
  })

  it("filters by author from the dropdown and goes back to all authors", async () => {
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)
    await screen.findByText("Sunt aut facere")

    await user.press(screen.getByRole("button", { name: "Filter by author, all authors" }))
    await user.press(await screen.findByRole("button", { name: "Ervin Howell" }))

    expect(screen.getByRole("button", { name: "Filter by author, Ervin Howell" })).toBeSelected()
    expect(screen.getByText("Café con leche")).toBeOnTheScreen()
    expect(screen.queryByText("Sunt aut facere")).not.toBeOnTheScreen()

    await user.press(screen.getByRole("button", { name: "Filter by author, Ervin Howell" }))
    await user.press(await screen.findByRole("button", { name: "All authors" }))

    expect(screen.getByText("Sunt aut facere")).toBeOnTheScreen()
  })

  it("hides the favorites chip until there is a favorite", async () => {
    await renderWithClient(<PostsListScreen />)
    await screen.findByText("Sunt aut facere")

    expect(screen.queryByRole("button", { name: /Favorites/ })).not.toBeOnTheScreen()

    await act(() => useFavoritesStore.getState().toggle(1))

    expect(screen.getByRole("button", { name: /Favorites · 1/ })).toBeOnTheScreen()
  })

  it("turns the favorites filter off when the last favorite is removed", async () => {
    useFavoritesStore.setState({ ids: { 2: true } })
    const user = userEvent.setup()
    await renderWithClient(<PostsListScreen />)
    await user.press(await screen.findByRole("button", { name: /Favorites · 1/ }))
    expect(screen.queryByText("Sunt aut facere")).not.toBeOnTheScreen()

    await act(() => useFavoritesStore.getState().toggle(2))
    expect(screen.getByText("Sunt aut facere")).toBeOnTheScreen()

    await act(() => useFavoritesStore.getState().toggle(1))
    expect(screen.getByRole("button", { name: /Favorites · 1/ })).not.toBeSelected()
    expect(screen.getByText("Qui est esse")).toBeOnTheScreen()
  })

  it("adds comments sent from this device to the count", async () => {
    useDeviceCommentsStore
      .getState()
      .add({ postId: 3, name: "You", email: "you@posts.app", body: "Hi" })
    await renderWithClient(<PostsListScreen />)

    expect(await screen.findAllByText("1 comment")).toHaveLength(2)
    expect(screen.queryByText("0 comments")).not.toBeOnTheScreen()
  })
})

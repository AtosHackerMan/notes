import { posts } from "@test/fixtures"
import { render, screen, userEvent } from "@testing-library/react-native"

import { useFavoritesStore } from "@/stores/favorites-store"

import { PostCard } from "./post-card"

const post = posts[0]!

describe("PostCard", () => {
  it("shows the title, body, author and comment count", async () => {
    await render(
      <PostCard post={post} authorName="Leanne Graham" commentCount={5} onPress={jest.fn()} />
    )

    expect(screen.getByText("Sunt aut facere")).toBeOnTheScreen()
    expect(screen.getByText(post.body)).toBeOnTheScreen()
    expect(screen.getByText("5 comments")).toBeOnTheScreen()
    expect(screen.getByText("Leanne Graham")).toBeOnTheScreen()
  })

  it("uses the singular for one comment and a dash while counts load", async () => {
    const { rerender } = await render(
      <PostCard post={post} authorName="Leanne Graham" commentCount={1} onPress={jest.fn()} />
    )
    expect(screen.getByText("1 comment")).toBeOnTheScreen()

    await rerender(
      <PostCard
        post={post}
        authorName="Leanne Graham"
        commentCount={undefined}
        onPress={jest.fn()}
      />
    )
    expect(screen.getByText("–")).toBeOnTheScreen()
  })

  it("opens the post when pressed", async () => {
    const onPress = jest.fn()
    const user = userEvent.setup()
    await render(
      <PostCard post={post} authorName="Leanne Graham" commentCount={5} onPress={onPress} />
    )

    await user.press(screen.getByText("Sunt aut facere"))

    expect(onPress).toHaveBeenCalledWith(post.id)
  })

  it("toggles the favorite without opening the post", async () => {
    const onPress = jest.fn()
    const user = userEvent.setup()
    await render(
      <PostCard post={post} authorName="Leanne Graham" commentCount={5} onPress={onPress} />
    )

    await user.press(screen.getByRole("button", { name: 'Add "Sunt aut facere" to favorites' }))

    const heart = screen.getByRole("button", { name: 'Remove "Sunt aut facere" from favorites' })
    expect(heart).toBeSelected()
    expect(useFavoritesStore.getState().ids).toEqual({ [post.id]: true })
    expect(onPress).not.toHaveBeenCalled()
  })
})

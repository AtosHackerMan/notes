import { comments, posts, users } from "@test/fixtures"
import { mockApi } from "@test/mocks"
import { createTestQueryClient, renderWithClient } from "@test/test-utils"
import { screen, userEvent } from "@testing-library/react-native"

import { queries } from "@/api/queries"
import { ApiError } from "@/utils/api-errors"

import { PostDetailScreen } from "./post-detail-screen"

const post = posts[0]!
const postComments = comments.filter((comment) => comment.postId === post.id)

describe("PostDetailScreen", () => {
  beforeEach(() => {
    mockApi.posts.getById.mockResolvedValue(post)
    mockApi.comments.listByPost.mockResolvedValue(postComments)
    mockApi.users.list.mockResolvedValue(users)
  })

  it("shows the post and its comments", async () => {
    await renderWithClient(<PostDetailScreen postId={post.id} />)

    expect(await screen.findByRole("header", { name: "Sunt aut facere" })).toBeOnTheScreen()
    expect(await screen.findByText("Comments · 2")).toBeOnTheScreen()
    expect(await screen.findByText("By Leanne Graham")).toBeOnTheScreen()
    expect(screen.getByText("Id labore ex")).toBeOnTheScreen()
    expect(screen.getByText("eliseo@gardner.biz")).toBeOnTheScreen()
    expect(mockApi.posts.getById).toHaveBeenCalledWith(post.id, expect.anything())
  })

  it("renders cached list data before the detail requests resolve", async () => {
    mockApi.posts.getById.mockReturnValue(new Promise(() => {}))
    mockApi.comments.listByPost.mockReturnValue(new Promise(() => {}))
    const client = createTestQueryClient()
    client.setQueryData(queries.posts.list.queryKey, posts)
    client.setQueryData(queries.comments.list.queryKey, comments)

    await renderWithClient(<PostDetailScreen postId={post.id} />, client)

    expect(screen.getByRole("header", { name: "Sunt aut facere" })).toBeOnTheScreen()
    expect(screen.getByText("Comments · 2")).toBeOnTheScreen()
  })

  it("shows the empty state when the post has no comments", async () => {
    mockApi.comments.listByPost.mockResolvedValue([])
    await renderWithClient(<PostDetailScreen postId={post.id} />)

    expect(await screen.findByText("No comments yet")).toBeOnTheScreen()
  })

  it("shows not found for a 404", async () => {
    mockApi.posts.getById.mockRejectedValue(new ApiError("http", "Not found", 404))
    await renderWithClient(<PostDetailScreen postId={999} />)

    expect(await screen.findByText("Post not found")).toBeOnTheScreen()
    expect(screen.getByRole("button", { name: "Back to posts" })).toBeOnTheScreen()
  })

  it("keeps the post visible and offers a retry when only the comments fail", async () => {
    mockApi.comments.listByPost.mockRejectedValueOnce(new ApiError("network", "Offline."))
    const user = userEvent.setup()
    await renderWithClient(<PostDetailScreen postId={post.id} />)

    expect(await screen.findByText("Couldn't load comments")).toBeOnTheScreen()
    expect(screen.getByRole("header", { name: "Sunt aut facere" })).toBeOnTheScreen()

    await user.press(screen.getByRole("button", { name: "Try again" }))
    expect(await screen.findByText("Id labore ex")).toBeOnTheScreen()
  })

  describe("writing a comment", () => {
    const typeAndSend = async (text: string) => {
      const user = userEvent.setup()
      await user.type(await screen.findByLabelText("Comment"), text)
      await user.press(screen.getByRole("button", { name: "Send comment" }))
    }

    it("keeps the send button disabled until there is text", async () => {
      await renderWithClient(<PostDetailScreen postId={post.id} />)

      expect(await screen.findByRole("button", { name: "Send comment" })).toBeDisabled()
    })

    it("posts the comment, shows it as sent from this device and updates the count", async () => {
      mockApi.comments.create.mockImplementation(async (comment) => ({ ...comment, id: 501 }))
      await renderWithClient(<PostDetailScreen postId={post.id} />)
      await screen.findByText("Comments · 2")

      await typeAndSend("  Great post  ")

      expect(mockApi.comments.create).toHaveBeenCalledWith({
        postId: post.id,
        name: "You",
        email: "you@posts.app",
        body: "Great post",
      })
      expect(await screen.findByText("Posted from this device")).toBeOnTheScreen()
      expect(screen.getByText("Great post")).toBeOnTheScreen()
      expect(screen.getByText("Comments · 3")).toBeOnTheScreen()
      expect(screen.getByLabelText("Comment")).toHaveDisplayValue("")
    })

    it("keeps the comment after a refetch, since the API does not store it", async () => {
      mockApi.comments.create.mockImplementation(async (comment) => ({ ...comment, id: 501 }))
      const client = createTestQueryClient()
      await renderWithClient(<PostDetailScreen postId={post.id} />, client)
      await screen.findByText("Comments · 2")

      await typeAndSend("Still here")
      await screen.findByText("Still here")
      await client.refetchQueries()

      expect(screen.getByText("Still here")).toBeOnTheScreen()
    })

    it("restores the text and shows the error when sending fails", async () => {
      mockApi.comments.create.mockRejectedValue(new ApiError("network", "You seem to be offline."))
      await renderWithClient(<PostDetailScreen postId={post.id} />)
      await screen.findByText("Comments · 2")

      await typeAndSend("Lost words")

      expect(
        await screen.findByText("Couldn't send your comment. You seem to be offline.")
      ).toBeOnTheScreen()
      expect(screen.getByLabelText("Comment")).toHaveDisplayValue("Lost words")
      expect(screen.getByText("Comments · 2")).toBeOnTheScreen()
    })
  })
})

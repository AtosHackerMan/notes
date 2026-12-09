import { Stack, useLocalSearchParams } from "expo-router"

import { Screen } from "@/components/ui"
import { parsePostId } from "@/screens/post-detail/parse-post-id"
import { PostDetailScreen } from "@/screens/post-detail/post-detail-screen"
import { PostNotFound } from "@/screens/post-detail/post-not-found"

export default function PostDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const postId = parsePostId(id)

  return (
    <>
      <Stack.Screen options={{ title: "Post" }} />
      {postId === null ? (
        <Screen>
          <PostNotFound description="This link doesn't point to a valid post." />
        </Screen>
      ) : (
        <PostDetailScreen key={postId} postId={postId} />
      )}
    </>
  )
}

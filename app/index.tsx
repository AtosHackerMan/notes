import { Stack } from "expo-router"

import { PostsListScreen } from "@/screens/posts-list/posts-list-screen"

export default function PostsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: "Posts" }} />
      <PostsListScreen />
    </>
  )
}

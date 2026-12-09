import { useRouter } from "expo-router"

import { Button, EmptyState } from "@/components/ui"

type PostNotFoundProps = {
  description: string
}

export function PostNotFound({ description }: PostNotFoundProps) {
  const router = useRouter()

  return (
    <EmptyState
      icon="document-text-outline"
      title="Post not found"
      description={description}
      action={
        <Button label="Back to posts" variant="secondary" onPress={() => router.replace("/")} />
      }
    />
  )
}

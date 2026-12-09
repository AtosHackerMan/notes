import { Button } from "./button"
import { EmptyState } from "./empty-state"

type ErrorStateProps = {
  title?: string
  message: string
  onRetry?: () => void
  isRetrying?: boolean
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <EmptyState
      icon="cloud-offline-outline"
      title={title}
      description={message}
      action={
        onRetry && (
          <Button
            label={isRetrying ? "Retrying…" : "Try again"}
            variant="secondary"
            disabled={isRetrying}
            onPress={onRetry}
          />
        )
      }
    />
  )
}

import { Button } from '@/components/ui/button'

interface ErrorStateProps {
  isFetching: boolean
  onRetry: () => void
}

export function ErrorState({ isFetching, onRetry }: ErrorStateProps) {
  return (
    <div className="border-t border-hairline pt-6">
      <h1 className="font-serif text-3xl leading-tight tracking-section text-ink sm:text-4xl dark:text-stone-50">
        Could not load your profile
      </h1>
      <p className="mt-3 text-foreground">Check your connection and try again.</p>
      <Button className="mt-5" loading={isFetching} onClick={onRetry} variant="outline">
        Try again
      </Button>
    </div>
  )
}

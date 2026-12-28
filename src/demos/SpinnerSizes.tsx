import { Spinner } from '@/components/UI/Spinner'

export function SpinnerSizes() {
  return (
    <div className="flex items-center gap-4">
      <Spinner />
      <Spinner size="large" />
    </div>
  )
}

import { Button } from '@/components/UI/Button'

export function ButtonCompact() {
  return (
    <div data-density="compact" className="flex flex-wrap gap-2">
      <Button>Cancel</Button>
      <Button variant="accent">Save</Button>
    </div>
  )
}

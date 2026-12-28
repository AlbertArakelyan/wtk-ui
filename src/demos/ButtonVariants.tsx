import { Button } from '@/components/UI/Button'

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="flat">Flat</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}

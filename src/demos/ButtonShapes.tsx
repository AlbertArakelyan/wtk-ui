import { Upload } from 'lucide-react'
import { Button } from '@/components/UI/Button'

export function ButtonShapes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="accent" pill>
        Get started
      </Button>
      <Button>
        <Upload aria-hidden /> Upload file
      </Button>
    </div>
  )
}

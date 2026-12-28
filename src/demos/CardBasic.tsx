import { Button } from '@/components/UI/Button'
import { Card } from '@/components/UI/Card'

export function CardBasic() {
  return (
    <Card className="flex max-w-sm flex-col items-start gap-3">
      <h2 className="text-title-4">Backup finished</h2>
      <p className="text-body text-fg-dim">All 248 files were saved to your drive.</p>
      <Button>Show files</Button>
    </Card>
  )
}

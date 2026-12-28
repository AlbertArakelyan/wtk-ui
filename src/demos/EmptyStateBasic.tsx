import { FileText } from 'lucide-react'
import { Button } from '@/components/UI/Button'
import { EmptyState } from '@/components/UI/EmptyState'

export function EmptyStateBasic() {
  return (
    <EmptyState icon={FileText} title="No notes yet" description="Notes you write show up here.">
      <Button variant="accent" pill>
        New note
      </Button>
    </EmptyState>
  )
}

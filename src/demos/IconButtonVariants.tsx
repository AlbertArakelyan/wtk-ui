import { Pencil, Plus, Search } from 'lucide-react'
import { IconButton } from '@/components/UI/IconButton'

export function IconButtonVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <IconButton icon={Search} label="Search" />
      <IconButton icon={Pencil} label="Edit" variant="default" />
      <IconButton icon={Plus} label="Add" variant="accent" circular />
    </div>
  )
}

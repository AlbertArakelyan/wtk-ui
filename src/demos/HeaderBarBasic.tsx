import { Menu, Plus } from 'lucide-react'
import { HeaderBar } from '@/components/UI/HeaderBar'
import { IconButton } from '@/components/UI/IconButton'

export function HeaderBarBasic() {
  return (
    <HeaderBar
      title="Notes"
      subtitle="24 notes"
      start={<IconButton icon={Plus} label="New note" />}
      end={<IconButton icon={Menu} label="Menu" />}
    />
  )
}

import { useState } from 'react'
import { Archive, Inbox, Send } from 'lucide-react'
import { Sidebar, SidebarRow } from '@/components/UI/Sidebar'

const folders = [
  { name: 'Inbox', icon: Inbox, count: 12 },
  { name: 'Sent', icon: Send },
  { name: 'Archive', icon: Archive }
]

export function SidebarBasic() {
  const [selected, setSelected] = useState('Inbox')

  return (
    <Sidebar heading="Mail" aria-label="Mail folders" className="max-w-60">
      {folders.map(({ name, icon, count }) => (
        <SidebarRow
          key={name}
          label={name}
          icon={icon}
          suffix={count}
          selected={name === selected}
          onClick={() => setSelected(name)}
        />
      ))}
    </Sidebar>
  )
}

import { useState } from 'react'
import { Clock, Globe, Timer } from 'lucide-react'
import { Tabs, type TabItem } from '@/components/UI/Tabs'

type View = 'world' | 'alarms' | 'timer'

const items: TabItem<View>[] = [
  { value: 'world', label: 'World', icon: Globe },
  { value: 'alarms', label: 'Alarms', icon: Clock },
  { value: 'timer', label: 'Timer', icon: Timer }
]

export function TabsBasic() {
  const [view, setView] = useState<View>('world')

  return (
    <div className="flex max-w-md flex-col gap-4">
      <Tabs label="Clock views" items={items} value={view} onValueChange={setView} />
      <p className="text-body text-fg-dim">The open view is "{view}".</p>
    </div>
  )
}

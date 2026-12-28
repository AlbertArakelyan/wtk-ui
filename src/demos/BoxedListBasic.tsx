import { useState } from 'react'
import { Bell, Monitor, Trash2 } from 'lucide-react'
import { BoxedList, Row } from '@/components/UI/BoxedList'
import { Toggle } from '@/components/UI/Toggle'

export function BoxedListBasic() {
  const [enabled, setEnabled] = useState(true)
  const [clears, setClears] = useState(0)

  return (
    <BoxedList>
      <Row
        icon={Bell}
        title="Notifications"
        subtitle="Show a message when a task ends"
        suffix={<Toggle label="Notifications" checked={enabled} onCheckedChange={setEnabled} />}
      />
      <Row icon={Monitor} title="Resolution" value="1920x1080" />
      <Row
        icon={Trash2}
        title="Clear cache"
        value={`Cleared ${clears} times`}
        onClick={() => setClears(clears + 1)}
      />
    </BoxedList>
  )
}

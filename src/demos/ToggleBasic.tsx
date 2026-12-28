import { useState } from 'react'
import { Toggle } from '@/components/UI/Toggle'

export function ToggleBasic() {
  const [checked, setChecked] = useState(true)

  return (
    <div className="flex gap-3">
      <Toggle label="Notifications" checked={checked} onCheckedChange={setChecked} />
      <Toggle label="Unavailable setting" checked={false} onCheckedChange={() => {}} disabled />
    </div>
  )
}

import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { IconButton } from '@/components/UI/IconButton'

export function IconButtonPressed() {
  const [muted, setMuted] = useState(true)

  return (
    <IconButton
      icon={muted ? VolumeX : Volume2}
      label="Mute"
      pressed={muted}
      onClick={() => setMuted(!muted)}
    />
  )
}

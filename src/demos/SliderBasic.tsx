import { useState } from 'react'
import { Slider } from '@/components/UI/Slider'

export function SliderBasic() {
  const [volume, setVolume] = useState(40)

  return <Slider label="Volume" value={volume} onValueChange={setVolume} className="max-w-sm" />
}

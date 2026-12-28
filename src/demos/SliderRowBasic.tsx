import { useState } from 'react'
import { BoxedList } from '@/components/UI/BoxedList'
import { SliderRow } from '@/components/UI/SliderRow'

export function SliderRowBasic() {
  const [minutes, setMinutes] = useState(60)

  return (
    <BoxedList>
      <SliderRow
        title="Remind me every"
        valueText={`${minutes} minutes`}
        value={minutes}
        onValueChange={setMinutes}
        min={5}
        max={120}
        step={5}
      />
    </BoxedList>
  )
}

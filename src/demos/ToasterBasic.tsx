import Toaster from '@/components/Toaster'
import { Button } from '@/components/UI/Button'
import { showToast } from '@/lib/toast'

export function ToasterBasic() {
  return (
    <>
      <Button onClick={() => showToast('Settings saved')}>Show a toast</Button>
      {/* Put this once, near the root of your app. */}
      <Toaster />
    </>
  )
}

import { useState } from 'react'
import { Button } from '@/components/UI/Button'
import { ConfirmationModal } from '@/components/UI/ConfirmationModal'

export function ConfirmationModalBasic() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <>
      <Button variant="danger" onClick={() => setIsOpen(true)}>
        Delete file
      </Button>
      <ConfirmationModal
        isOpen={isOpen}
        title="Delete file?"
        message="notes.txt will be deleted. You can't undo this."
        confirmLabel="Delete"
        confirmVariant="danger"
        onConfirm={close}
        onCancel={close}
      />
    </>
  )
}

import { useState } from 'react'
import { Button } from '@/components/UI/Button'
import { Input } from '@/components/UI/Input'
import { Modal } from '@/components/UI/Modal'

export function ModalBasic() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Rename file</Button>
      <Modal
        isOpen={isOpen}
        onClose={close}
        title="Rename file"
        actions={
          <>
            <Button onClick={close}>Cancel</Button>
            <Button variant="accent" onClick={close}>
              Rename
            </Button>
          </>
        }
      >
        <Input label="File name" defaultValue="notes.txt" />
      </Modal>
    </>
  )
}

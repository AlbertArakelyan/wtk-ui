import { Toast } from '@/components/UI/Toast'

export function ToastBasic() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Toast message="Settings saved" />
      <Toast
        message="File deleted"
        action={{ label: 'Undo', onClick: () => {} }}
        onDismiss={() => {}}
      />
    </div>
  )
}

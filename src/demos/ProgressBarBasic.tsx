import { ProgressBar } from '@/components/UI/ProgressBar'

export function ProgressBarBasic() {
  return <ProgressBar label="Copying files" value={0.6} className="max-w-sm" />
}

import { Search } from 'lucide-react'
import { Input } from '@/components/UI/Input'

export function InputBasic() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Input label="Name" placeholder="Ada Lovelace" />
      <Input icon={Search} type="search" aria-label="Search" placeholder="Search" />
      <Input label="Email" type="email" placeholder="Not available" disabled />
    </div>
  )
}

import { useState } from 'react'
import { Bell, Download, Palette, Plus, Volume2 } from 'lucide-react'
import { BoxedList, Row } from '@/components/UI/BoxedList'
import { Button } from '@/components/UI/Button'
import { HeaderBar } from '@/components/UI/HeaderBar'
import { IconButton } from '@/components/UI/IconButton'
import { Input } from '@/components/UI/Input'
import { ProgressBar } from '@/components/UI/ProgressBar'
import { Sidebar, SidebarRow } from '@/components/UI/Sidebar'
import { SliderRow } from '@/components/UI/SliderRow'
import { Tabs, type TabItem } from '@/components/UI/Tabs'
import { Toggle } from '@/components/UI/Toggle'
import { showToast } from '@/lib/toast'

const sections = [
  { name: 'Notifications', icon: Bell },
  { name: 'Sound', icon: Volume2 },
  { name: 'Updates', icon: Download }
] as const

type SectionName = (typeof sections)[number]['name']

const tabs: TabItem<SectionName>[] = sections.map(({ name }) => ({ value: name, label: name }))

/** A small settings window built only from kit components, for the landing page. The page renders the Toaster. */
export function Showcase() {
  const [section, setSection] = useState<SectionName>('Notifications')
  const [banners, setBanners] = useState(true)
  const [lockScreen, setLockScreen] = useState(false)
  const [minutes, setMinutes] = useState(45)
  const [volume, setVolume] = useState(70)
  const [automatic, setAutomatic] = useState(true)

  return (
    <div className="overflow-hidden rounded-card bg-window shadow-lg ring-1 shadow-black/20 ring-border">
      <HeaderBar
        title="Settings"
        start={
          <IconButton icon={Plus} label="Add profile" onClick={() => showToast('Profile added')} />
        }
        end={
          <IconButton icon={Palette} label="Colors" onClick={() => location.assign('/colors/')} />
        }
      />
      <div className="flex min-h-80">
        <div className="hidden w-52 shrink-0 bg-sidebar sm:block">
          <Sidebar aria-label="Settings sections">
            {sections.map(({ name, icon }) => (
              <SidebarRow
                key={name}
                label={name}
                icon={icon}
                selected={name === section}
                onClick={() => setSection(name)}
              />
            ))}
          </Sidebar>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
          <Tabs
            label="Settings sections"
            items={tabs}
            value={section}
            onValueChange={setSection}
            className="sm:hidden"
          />
          {section === 'Notifications' && (
            <>
              <BoxedList>
                <Row
                  title="Banners"
                  subtitle="Show messages on top of other windows"
                  suffix={
                    <Toggle label="Banners" checked={banners} onCheckedChange={setBanners} />
                  }
                />
                <Row
                  title="Lock screen"
                  suffix={
                    <Toggle
                      label="Lock screen"
                      checked={lockScreen}
                      onCheckedChange={setLockScreen}
                    />
                  }
                />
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
              <Input label="Title" defaultValue="Take a break" />
              <div className="flex justify-end">
                <Button variant="accent" onClick={() => showToast('Settings saved')}>
                  Save
                </Button>
              </div>
            </>
          )}
          {section === 'Sound' && (
            <BoxedList>
              <SliderRow
                title="Volume"
                valueText={`${volume}%`}
                value={volume}
                onValueChange={setVolume}
                min={0}
                max={100}
                step={1}
              />
              <Row title="Output" value="Headphones" />
            </BoxedList>
          )}
          {section === 'Updates' && (
            <>
              <BoxedList>
                <Row
                  title="Install automatically"
                  suffix={
                    <Toggle
                      label="Install automatically"
                      checked={automatic}
                      onCheckedChange={setAutomatic}
                    />
                  }
                />
                <Row title="Downloading" value="3 of 5" />
              </BoxedList>
              <ProgressBar label="Downloading updates" value={0.6} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

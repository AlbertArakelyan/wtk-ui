import { showToast } from '@/lib/toast'
import type { ColorToken } from '../../lib/tokens'

function copy(text: string): void {
  navigator.clipboard.writeText(text).then(
    () => showToast(`Copied ${text}`),
    () => showToast('Copying failed')
  )
}

type CopyButtonProps = {
  text: string
  /** Color shown in front of the text, on the window color of its mode. */
  swatch?: { color: string; window: string }
}

function CopyButton({ text, swatch }: CopyButtonProps) {
  return (
    <button
      type="button"
      title="Copy"
      onClick={() => copy(text)}
      className="flex w-full cursor-pointer items-center gap-3 rounded-button px-2 py-1.5 text-left font-mono text-compact transition-colors duration-150 hover:bg-fg/10 active:bg-fg/20 focus-visible:outline-2 focus-visible:outline-accent/50"
    >
      {swatch && (
        <span
          aria-hidden
          className="size-7 shrink-0 overflow-hidden rounded-button ring-1 ring-border"
          style={{ backgroundColor: swatch.window }}
        >
          <span className="block size-full" style={{ backgroundColor: swatch.color }} />
        </span>
      )}
      <span className="whitespace-nowrap">{text}</span>
    </button>
  )
}

type ColorTableProps = {
  tokens: ColorToken[]
  /** Values of --color-window, the backdrop for see-through colors. */
  window: { dark: string; light: string }
}

/** One group of colors. The page renders the Toaster for the messages. */
export function ColorTable({ tokens, window }: ColorTableProps) {
  return (
    <div className="overflow-x-auto rounded-card bg-card ring-1 ring-separator">
      <table className="w-full min-w-2xl table-fixed text-left">
        <thead>
          <tr className="border-b border-separator text-caption text-fg-dim">
            <th className="px-4 py-2">Token</th>
            <th className="px-4 py-2">Dark</th>
            <th className="px-4 py-2">Light</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-separator">
          {tokens.map(({ name, dark, light }) => (
            <tr key={name}>
              <td className="p-2">
                <CopyButton text={`--color-${name}`} />
              </td>
              <td className="p-2">
                <CopyButton text={dark} swatch={{ color: dark, window: window.dark }} />
              </td>
              <td className="p-2">
                <CopyButton text={light} swatch={{ color: light, window: window.light }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

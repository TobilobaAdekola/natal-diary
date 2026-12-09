import type { ReactNode } from 'react'

export function Card({
  title,
  right,
  className = '',
  children,
}: {
  title?: string
  right?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section className={`card ${className}`}>
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title ? (
            <h3 className="font-serif text-[16px] italic text-ink">{title}</h3>
          ) : (
            <span />
          )}
          {right}
        </div>
      )}
      {children}
    </section>
  )
}

export function Chip({
  tone = 'soft',
  className = '',
  children,
}: {
  tone?: 'soft' | 'solid'
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex cursor-pointer items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
        tone === 'solid'
          ? 'bg-brand text-white'
          : 'border border-blush bg-white text-muted hover:bg-blush hover:text-brand-deep'
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function Toggle({ on = false }: { on?: boolean }) {
  return (
    <span
      role="switch"
      aria-checked={on}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
        on ? 'bg-brand' : 'bg-blush'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition ${
          on ? 'translate-x-[18px]' : 'translate-x-[3px]'
        }`}
      />
    </span>
  )
}

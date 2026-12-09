/**
 * Placeholder illustrations.
 * Swap these for the exported Figma assets (into src/assets) when available —
 * every usage is already isolated here and in the auth/journey heroes.
 */

export function PregnantIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 280" className={className} fill="none" aria-hidden>
      <circle cx="160" cy="140" r="120" fill="rgba(255,255,255,0.12)" />
      <circle cx="160" cy="86" r="24" fill="#fff" opacity="0.95" />
      <path
        d="M160 116c-30 0-46 24-46 54 0 20 8 32 8 50h76c0-18 8-30 8-50 0-30-16-54-46-54z"
        fill="#fff"
        opacity="0.95"
      />
      <circle cx="180" cy="172" r="28" fill="#FBE9F1" />
      <path
        d="M188 168c2.4-2.3 4-4 4-6.4a3.6 3.6 0 0 0-6.6-2 3.6 3.6 0 0 0-6.6 2c0 2.4 1.6 4.1 4 6.4l2.6 2.6z"
        fill="#D6226C"
      />
      <circle cx="74" cy="70" r="5" fill="#fff" opacity="0.5" />
      <circle cx="252" cy="96" r="7" fill="#fff" opacity="0.4" />
      <circle cx="240" cy="206" r="4" fill="#fff" opacity="0.5" />
      <path d="M60 190c8 2 12 6 14 14M246 40c6 4 8 8 8 16" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function BabyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden>
      <circle cx="100" cy="100" r="88" fill="#FBE9F1" />
      <circle cx="100" cy="82" r="26" fill="#fff" stroke="#D6226C" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M100 112c-30 0-48 20-48 44 0 10 6 18 16 18h64c10 0 16-8 16-18 0-24-18-44-48-44z" fill="#fff" stroke="#D6226C" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M92 82h.01M108 82h.01" stroke="#33202A" strokeWidth="4" strokeLinecap="round" />
      <path d="M93 94c2 2 4 3 7 3s5-1 7-3" stroke="#33202A" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M146 52c2-1.9 3.3-3.3 3.3-5.3a3 3 0 0 0-5.5-1.7 3 3 0 0 0-5.5 1.7c0 2 1.3 3.4 3.3 5.3l2.2 2.2z"
        fill="#D6226C"
      />
      <circle cx="42" cy="60" r="4" fill="#D6226C" opacity="0.35" />
      <circle cx="160" cy="140" r="5" fill="#D6226C" opacity="0.25" />
    </svg>
  )
}

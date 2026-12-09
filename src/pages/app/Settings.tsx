import type { ReactNode, SVGProps } from 'react'
import { Card, Toggle } from '../../components/ui'
import {
  IconEdit, IconType, IconContrast, IconGlobe, IconBell, IconDrop, IconMoon, IconAlert,
} from '../../components/icons'

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-blush py-2.5 text-[13px] last:border-0">
      <span className="text-muted">{label}</span>
      <span className="font-semibold text-ink">{value}</span>
    </div>
  )
}

function SwitchRow({ Icon, title, text, on }: {
  Icon: (p: SVGProps<SVGSVGElement>) => ReactNode
  title: string; text: string; on?: boolean
}) {
  return (
    <div className="flex items-center justify-between border-b border-blush py-3 last:border-0">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush text-brand">
          <Icon width={14} height={14} />
        </span>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold text-ink">{title}</p>
          <p className="text-[10.5px] text-muted">{text}</p>
        </div>
      </div>
      <Toggle on={on} />
    </div>
  )
}

export default function Settings() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="space-y-5">
        <Card
          title="Personal information"
          right={<button className="text-muted hover:text-brand"><IconEdit width={15} height={15} /></button>}
        >
          <Row label="Full name" value="Amara Diallo" />
          <Row label="Email" value="amara.diallo@email.com" />
          <Row label="Phone" value="+225 07 58 42 16 09" />
          <Row label="Location" value="Abidjan, Côte d'Ivoire" />
        </Card>

        <Card title="Health reminders">
          <SwitchRow Icon={IconDrop} title="Hydration" text="A soft nudge every two hours" on />
          <SwitchRow Icon={IconBell} title="Medication" text="Daily at 8:00 AM" on />
          <SwitchRow Icon={IconAlert} title="Appointments" text="24 hours before each visit" on />
          <SwitchRow Icon={IconMoon} title="Sleep" text="Wind-down reminder at 9:30 PM" />
        </Card>

        <Card title="Your pregnancy">
          <Row label="Estimated due date" value="15 May 2025" />
          <Row label="Currently" value="16 weeks along" />
          <Row label="Baby's sex" value="It's a girl" />
          <Row label="Blood group" value="O+" />
        </Card>
      </div>

      <div className="space-y-5">
        <Card title="Quick navigation">
          {['Nausea & vomiting', 'Bleeding & spotting', 'Reduced fetal movement', 'Itching & rashes'].map((t) => (
            <div key={t} className="flex items-center justify-between border-b border-blush py-2.5 text-[13px] last:border-0">
              <span className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <IconAlert width={13} height={13} />
                </span>
                <span className="font-medium text-ink">{t}</span>
              </span>
              <span className="text-muted">›</span>
            </div>
          ))}
        </Card>

        <Card title="Accessibility">
          <div className="border-b border-blush py-3">
            <div className="mb-2 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush text-brand">
                <IconType width={14} height={14} />
              </span>
              <p className="text-[13px] font-semibold text-ink">Text size</p>
            </div>
            <div className="flex items-center gap-3 pl-11">
              <span className="text-[11px] text-muted">A</span>
              <input type="range" min={1} max={3} defaultValue={2} className="w-full accent-[#D6226C]" />
              <span className="text-[15px] text-muted">A</span>
            </div>
          </div>
          <SwitchRow Icon={IconContrast} title="High contrast" text="Deeper colours, softer light" on />
          <SwitchRow Icon={IconMoon} title="Reduce motion" text="Calm, gentle animations only" />
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush text-brand">
                <IconGlobe width={14} height={14} />
              </span>
              <p className="text-[13px] font-semibold text-ink">Language</p>
            </div>
            <select className="rounded-lg border border-blush bg-white px-3 py-1.5 text-xs text-ink outline-none">
              <option>English</option><option>Français</option>
            </select>
          </div>
        </Card>

        <button className="btn-primary w-full">Save changes</button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Card } from '../../components/ui'
import {
  IconPulse, IconCheck, IconClock, IconChevronR,
} from '../../components/icons'

const SYMPTOMS = [
  { name: 'Back pain', level: 'Common', text: 'A dull, persistent ache across the lower back as your centre of gravity shifts.' },
  { name: 'Leg cramps', level: 'Common', text: 'Sudden tight cramps, often at night — gentle stretching helps ease them.' },
  { name: 'Heartburn', level: 'Mild', text: 'A burning feeling after meals; smaller, slower meals bring real relief.' },
  { name: 'Swollen feet & ankles', level: 'Mild', text: 'Mild puffiness by evening is normal; elevate your feet when you can.' },
  { name: 'Breast tenderness', level: 'Common', text: 'Sensitivity comes and goes as hormones continue their gentle dance.' },
  { name: 'Nausea', level: 'Mild', text: 'Often strongest in the morning; ginger tea and crackers are old friends.' },
]

const MOODS = ['Great', 'Okay', 'Tired', 'Unwell']
const LOGGED = [
  { name: 'Back pain', when: 'Today · 5:30 PM', level: 'Mild' },
  { name: 'Fatigue', when: 'Yesterday · 9:10 PM', level: 'Moderate' },
  { name: 'Heartburn', when: 'Yesterday · 1:15 PM', level: 'Mild' },
]

export default function Symptoms() {
  const [tab, setTab] = useState(0)
  const [mood, setMood] = useState(1)

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <div className="mb-5 flex gap-2">
          {['This week', 'Trimester'].map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                tab === i ? 'bg-brand text-white' : 'bg-white text-muted border border-blush'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {SYMPTOMS.map((s) => (
            <div key={s.name} className="card p-4">
              <div className="mb-3 flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-brand">
                  <IconPulse width={16} height={16} />
                </span>
                <span className="rounded-full bg-blush px-2.5 py-1 text-[10px] font-semibold text-brand-deep">
                  {s.level}
                </span>
              </div>
              <p className="mb-1 text-[13px] font-semibold text-ink">{s.name}</p>
              <p className="mb-3 text-[11px] leading-relaxed text-muted">{s.text}</p>
              <button className="flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline">
                Rate symptom <IconChevronR width={12} height={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <Card title="Log how you feel">
          <p className="label">Overall mood</p>
          <div className="mb-5 grid grid-cols-4 gap-2">
            {MOODS.map((m, i) => (
              <button
                key={m}
                onClick={() => setMood(i)}
                className={`rounded-xl border py-2.5 text-[11px] font-medium transition ${
                  mood === i ? 'border-brand bg-blush text-brand-deep' : 'border-blush text-muted'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <p className="label">Severity</p>
          <input type="range" min={1} max={10} defaultValue={3} className="mb-1 w-full accent-[#D6226C]" />
          <div className="mb-5 flex justify-between text-[10px] text-muted">
            <span>Mild</span><span>Moderate</span><span>Severe</span>
          </div>

          <label className="label" htmlFor="note">A short note (optional)</label>
          <textarea id="note" rows={3} className="input mb-4 resize-none" placeholder="Anything you'd like to remember about today…" />
          <button className="btn-primary w-full"><IconCheck width={15} height={15} /> Log entry</button>
        </Card>

        <Card title="Recently logged">
          <ul className="space-y-3">
            {LOGGED.map((l) => (
              <li key={l.name + l.when} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <IconClock width={14} height={14} className="text-muted" />
                  <div className="leading-tight">
                    <p className="text-[12.5px] font-semibold text-ink">{l.name}</p>
                    <p className="text-[10.5px] text-muted">{l.when}</p>
                  </div>
                </div>
                <span className="rounded-full bg-blush px-2.5 py-1 text-[10px] font-semibold text-brand-deep">{l.level}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

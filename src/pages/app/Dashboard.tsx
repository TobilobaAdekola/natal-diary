import { Link } from 'react-router-dom'
import { Card, Chip } from '../../components/ui'
import {
  IconCalendar, IconClock, IconHeart, IconWeight, IconRuler,
  IconChevronR, IconCheck, IconPill, IconGlassWater, IconFootprints, IconMoon,
  IconSparkles, IconMapPin, IconStethoscope,
} from '../../components/icons'

const STATS = [
  { icon: IconCalendar, label: 'This week', value: '16 of 40', note: 'Second trimester' },
  { icon: IconRuler, label: 'Baby size', value: 'An avocado', note: 'About 11.6 cm' },
  { icon: IconWeight, label: 'Weight gain', value: '+4.2 kg', note: 'On track' },
  { icon: IconStethoscope, label: 'Next visit', value: '11 Dec', note: '9:00 AM · Clinic Agnès' },
]

const ACTIVITIES = [
  { icon: IconPill, title: 'Prenatal vitamins', when: '8:00 AM', done: true },
  { icon: IconGlassWater, title: 'Drink 2.5 L of water', when: 'All day', done: false },
  { icon: IconFootprints, title: 'Gentle 30-min walk', when: '6:00 PM', done: false },
  { icon: IconMoon, title: 'Sleep on your left side', when: 'Tonight', done: false },
]

const TIPS = [
  { title: 'Sleep on your side', text: 'Left-side sleeping boosts blood flow to your little one.' },
  { title: 'Eat iron-rich foods', text: 'Beans, greens and lean meat help keep your energy steady.' },
  { title: 'Stay gently active', text: 'A daily walk keeps aches at bay and lifts your mood.' },
]

const APPOINTMENTS = [
  { day: '11', mon: 'Dec', title: 'Advanced ultrasound & belly check', who: 'Dr. Amina Koné', where: 'Clinic Agnès', time: '9:00 AM', status: 'Confirmed' },
  { day: '13', mon: 'Dec', title: 'Glucose tolerance test', who: 'City Lab Centre', where: 'Plateau', time: '8:30 AM', status: 'Pending' },
  { day: '20', mon: 'Dec', title: 'Growth scan', who: 'Radiology Partners', where: 'Cocody', time: '10:00 AM', status: 'Confirmed' },
]

function ProgressRing() {
  const r = 52
  const c = 2 * Math.PI * r
  const pct = 110 / 280
  return (
    <div className="relative h-[130px] w-[130px] shrink-0">
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="10" />
        <circle
          cx="65" cy="65" r={r} fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 65 65)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="font-serif text-[26px] italic leading-none">110</span>
        <span className="mt-1 text-[9.5px] font-medium uppercase tracking-widest opacity-80">days to go</span>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-deep p-7 text-white shadow-soft lg:p-9">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-white/10" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-[220px]">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-white/70">
              Thursday, 9 December
            </p>
            <h1 className="font-serif text-[30px] italic leading-tight lg:text-[36px]">
              Good morning, Amara.
            </h1>
            <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-white/80">
              You and your little avocado are 16 weeks in. Small steps, soft days —
              you're doing beautifully.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link to="/app/journey" className="btn-primary !bg-white !px-5 !py-2.5 !text-xs !text-brand hover:!bg-blush">
                This week's journey <IconChevronR width={13} height={13} />
              </Link>
              <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/80">
                <IconHeart width={13} height={13} /> 16 weeks of wonder
              </span>
            </div>
          </div>
          <ProgressRing />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="card p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-blush text-brand">
              <s.icon width={16} height={16} />
            </div>
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">{s.label}</p>
            <p className="mt-0.5 font-serif text-[19px] italic text-ink">{s.value}</p>
            <p className="text-[10.5px] text-muted">{s.note}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card title="Today's activities" className="xl:col-span-1">
          <ul className="space-y-3">
            {ACTIVITIES.map((a) => (
              <li key={a.title} className="flex items-center gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  a.done ? 'bg-brand text-white' : 'bg-blush text-brand'
                }`}>
                  {a.done ? <IconCheck width={13} height={13} /> : <a.icon width={14} height={14} />}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className={`text-[12.5px] font-semibold ${a.done ? 'text-muted line-through' : 'text-ink'}`}>
                    {a.title}
                  </p>
                  <p className="text-[10.5px] text-muted">{a.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Trimester 2 tips"
          className="xl:col-span-1"
          right={<span className="chip">Week 16</span>}
        >
          <ul className="space-y-3.5">
            {TIPS.map((t) => (
              <li key={t.title} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush text-brand">
                  <IconSparkles width={13} height={13} />
                </span>
                <div className="leading-snug">
                  <p className="text-[12.5px] font-semibold text-ink">{t.title}</p>
                  <p className="text-[11px] leading-relaxed text-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Upcoming appointments"
          className="xl:col-span-1"
          right={<Link to="/app/appointments" className="text-[11px] font-semibold text-brand hover:underline">View all</Link>}
        >
          <ul className="space-y-3">
            {APPOINTMENTS.slice(0, 2).map((a) => (
              <li key={a.title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-blush text-brand-deep">
                  <span className="text-[13px] font-bold leading-none">{a.day}</span>
                  <span className="text-[7.5px] uppercase opacity-80">{a.mon}</span>
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{a.title}</p>
                  <p className="flex items-center gap-2 text-[10.5px] text-muted">
                    <span className="flex items-center gap-1"><IconClock width={10} height={10} /> {a.time}</span>
                    <span className="flex items-center gap-1"><IconMapPin width={10} height={10} /> {a.where}</span>
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[9.5px] font-semibold ${
                  a.status === 'Confirmed' ? 'bg-blush text-brand-deep' : 'bg-amber-50 text-amber-600'
                }`}>
                  {a.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card
        title="Managing appointments"
        right={<Chip tone="solid">3 scheduled</Chip>}
      >
        <div className="divide-y divide-blush">
          {APPOINTMENTS.map((a) => (
            <div key={a.title} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
              <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-brand text-white">
                <span className="text-[15px] font-bold leading-none">{a.day}</span>
                <span className="text-[8px] uppercase opacity-80">{a.mon}</span>
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-[13px] font-semibold text-ink">{a.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[11px] text-muted">
                  <span>{a.who}</span>
                  <span className="flex items-center gap-1"><IconMapPin width={11} height={11} /> {a.where}</span>
                  <span className="flex items-center gap-1"><IconClock width={11} height={11} /> {a.time}</span>
                </p>
              </div>
              <span className={`hidden rounded-full px-3 py-1 text-[10px] font-semibold sm:inline ${
                a.status === 'Confirmed' ? 'bg-blush text-brand-deep' : 'bg-amber-50 text-amber-600'
              }`}>
                {a.status}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

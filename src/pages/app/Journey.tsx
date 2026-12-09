import { Card, Chip } from '../../components/ui'
import { IconCheck, IconRuler, IconWeight, IconHeart, IconSparkles } from '../../components/icons'
import { BabyIllustration } from '../../components/Illustration'

const WEEK_STRIP = [
  { d: 'Mon', n: 9 }, { d: 'Tue', n: 10 }, { d: 'Wed', n: 11 }, { d: 'Thu', n: 12 },
  { d: 'Fri', n: 13 }, { d: 'Sat', n: 14 }, { d: 'Sun', n: 15 },
]

const DETAILS = [
  { title: 'The size of an avocado', text: 'About 11.6 cm and 100 g of pure miracle — growing a little more every day.' },
  { title: 'Tiny fingernails are forming', text: 'Little hands are busy this week, complete with delicate, paper-thin nails.' },
  { title: 'Baby can hear your voice', text: 'Talk, sing, read aloud — those small ears are beginning to tune in to you.' },
  { title: 'First flutters may be near', text: 'Many mamas feel the first butterfly kicks somewhere between week 16 and 22.' },
]

const CHECKLIST = [
  { title: 'Book your 20-week anatomy scan', text: 'Clinic Agnès has openings the week of 6 January.', done: false },
  { title: 'Try a pregnancy pillow', text: 'Side-sleeping gets comfier with a little support.', done: true },
  { title: 'Add iron-rich meals', text: 'Spinach, lentils and lean meat, three times this week.', done: true },
  { title: 'Start a bedtime wind-down', text: 'Warm shower, soft music, lights low by 9:30 PM.', done: false },
]

const TRIMESTERS = [
  { n: 1, weeks: 'Weeks 1–13', title: 'The quiet beginning', text: 'Nausea, hope and a secret only you know.', state: 'done' },
  { n: 2, weeks: 'Weeks 14–27', title: 'The golden middle', text: 'More energy, first flutters, that telltale glow.', state: 'now' },
  { n: 3, weeks: 'Weeks 28–40', title: 'The home stretch', text: 'Nesting, counting down, almost in your arms.', state: 'next' },
]

export default function Journey() {
  return (
    <div className="space-y-6">
      <section className="card relative overflow-hidden !p-0">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blush" />
        <div className="relative flex flex-wrap items-center gap-6 p-7 lg:p-9">
          <div className="min-w-[240px] flex-1">
            <Chip>Week 16 of 40</Chip>
            <h1 className="mt-3 font-serif text-[30px] italic leading-tight text-ink lg:text-[36px]">
              Hello, little dreamer.
            </h1>
            <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-muted">
              Your baby is listening, growing and practising tiny movements you'll
              feel any day now. Here's your week, gently unfolded.
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <span className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-brand">
                  <IconRuler width={15} height={15} />
                </span>
                <span className="leading-tight">
                  <span className="block font-serif text-[17px] italic text-ink">11.6 cm</span>
                  <span className="text-[10.5px] text-muted">Crown to rump</span>
                </span>
              </span>
              <span className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-brand">
                  <IconWeight width={15} height={15} />
                </span>
                <span className="leading-tight">
                  <span className="block font-serif text-[17px] italic text-ink">100 g</span>
                  <span className="text-[10.5px] text-muted">About a bar of chocolate</span>
                </span>
              </span>
            </div>
          </div>
          <BabyIllustration className="h-44 w-44 shrink-0" />
        </div>
      </section>

      <div className="card">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-[16px] italic text-ink">This week</h3>
          <span className="chip">December 2024</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {WEEK_STRIP.map((d) => (
            <button
              key={d.d}
              className={`flex flex-col items-center rounded-xl py-2.5 transition ${
                d.n === 9 ? 'bg-brand text-white shadow-soft' : 'bg-blush/50 text-muted hover:bg-blush'
              }`}
            >
              <span className={`text-[9px] font-semibold uppercase ${d.n === 9 ? 'text-white/80' : ''}`}>{d.d}</span>
              <span className={`text-[13px] font-bold ${d.n === 9 ? '' : 'text-ink'}`}>{d.n}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card title="This week in detail" className="xl:col-span-2">
          <ul className="space-y-4">
            {DETAILS.map((d, i) => (
              <li key={d.title} className="flex gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush font-serif text-[13px] italic text-brand-deep">
                  {i + 1}
                </span>
                <div className="leading-snug">
                  <p className="text-[13px] font-semibold text-ink">{d.title}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="This week's checklist" right={<span className="chip">2 of 4 done</span>}>
          <ul className="space-y-3">
            {CHECKLIST.map((c) => (
              <li key={c.title} className="flex items-start gap-3">
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  c.done ? 'bg-brand text-white' : 'border border-blush bg-white text-transparent'
                }`}>
                  <IconCheck width={11} height={11} />
                </span>
                <div className="leading-snug">
                  <p className={`text-[12.5px] font-semibold ${c.done ? 'text-muted line-through' : 'text-ink'}`}>
                    {c.title}
                  </p>
                  {!c.done && <p className="mt-0.5 text-[10.5px] text-muted">{c.text}</p>}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-1.5 rounded-xl bg-blush px-3 py-2.5 text-[10.5px] font-medium text-brand-deep">
            <IconHeart width={12} height={12} /> Small steps count. Rest is productive too.
          </p>
        </Card>
      </div>

      <div>
        <h3 className="mb-4 font-serif text-[18px] italic text-ink">Your three trimesters</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {TRIMESTERS.map((t) => (
            <div
              key={t.n}
              className={`rounded-2xl border p-5 transition ${
                t.state === 'now'
                  ? 'border-brand bg-blush/60 shadow-soft'
                  : 'border-blush bg-white'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  t.state === 'now' ? 'bg-brand text-white' : t.state === 'done' ? 'bg-blush text-brand-deep' : 'bg-cream text-muted'
                }`}>
                  {t.state === 'done' ? <IconCheck width={15} height={15} /> : <IconSparkles width={15} height={15} />}
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                  t.state === 'now' ? 'text-brand' : 'text-muted'
                }`}>
                  {t.state === 'done' ? 'Completed' : t.state === 'now' ? 'You are here' : 'Up next'}
                </span>
              </div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">{t.weeks}</p>
              <p className="mt-0.5 font-serif text-[17px] italic text-ink">Trimester {t.n}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{t.title} — {t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

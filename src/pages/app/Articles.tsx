import { Card, Chip } from '../../components/ui'
import { IconChevronR } from '../../components/icons'

function FoodImage({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3D9C6] to-[#E8B4A0] ${className}`}>
      <svg viewBox="0 0 100 100" className="h-3/4 w-3/4">
        <circle cx="50" cy="52" r="30" fill="#fff" />
        <circle cx="50" cy="52" r="23" fill="#7FA35C" />
        <circle cx="44" cy="48" r="6" fill="#5E8242" />
        <circle cx="56" cy="56" r="5" fill="#E8A33D" />
        <circle cx="52" cy="45" r="4" fill="#C94F4F" />
      </svg>
    </div>
  )
}

const ARTICLES = [
  { title: "A belly's best nutrients", tag: 'Nutrition', text: 'Iron, folate, calcium — the quiet heroes of every trimester.' },
  { title: 'Your trimester-wise meal checklist', tag: 'Meal plans', text: 'Simple, nourishing plates you can plan a week at a time.' },
  { title: 'Eating for two, the right way', tag: 'Wellbeing', text: 'What “eating for two” really means — and what it doesn’t.' },
]

export default function Articles() {
  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Chip tone="solid">Featured</Chip>
        <Chip>Nutrition</Chip>
        <Chip>Exercise</Chip>
        <Chip className="hidden sm:inline-flex">Sleep</Chip>
        <Chip className="hidden md:inline-flex">Mental health</Chip>
      </div>

      <section className="card flex flex-col overflow-hidden sm:flex-row">
        <FoodImage className="h-52 w-full sm:h-auto sm:w-64" />
        <div className="flex-1 p-6">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-brand">Nutrition · 6 min read</p>
          <h2 className="mb-2 font-serif text-[24px] italic leading-snug text-ink">
            Nourishing you.<br />Nurturing your little one.
          </h2>
          <p className="mb-4 max-w-lg text-[12.5px] leading-relaxed text-muted">
            Food is a language of care. This week we explore gentle, satisfying
            meals that look after both of you — no fuss, no guilt, just good
            warmth on a plate.
          </p>
          <div className="flex items-center gap-5">
            <button className="btn-primary !py-2.5 text-xs">Read article</button>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-brand-deep">
              Save for later <IconChevronR width={12} height={12} />
            </span>
          </div>
        </div>
      </section>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-[18px] italic text-ink">Explore Health Articles</h3>
          <button className="text-[11px] font-semibold text-brand hover:underline">View all</button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {ARTICLES.map((a) => (
            <Card key={a.title} className="!p-0 overflow-hidden">
              <FoodImage className="h-36 w-full" />
              <div className="p-4">
                <Chip>{a.tag}</Chip>
                <p className="mb-1 mt-2.5 text-[13.5px] font-semibold leading-snug text-ink">{a.title}</p>
                <p className="mb-3 text-[11px] leading-relaxed text-muted">{a.text}</p>
                <button className="flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline">
                  Read more <IconChevronR width={12} height={12} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

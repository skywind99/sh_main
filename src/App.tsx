import { AnimatePresence } from 'framer-motion'
import { SearchX } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Header } from './components/Header'
import { ProgramCard } from './components/ProgramCard'
import { Sidebar } from './components/Sidebar'
import { CATEGORIES, categoryById, STATUS_META } from './data/categories'
import programsJson from './data/programs.json'
import { useFavorites, useRecent } from './lib/storage'
import type { Program, View } from './types'

const PROGRAMS = programsJson as Program[]
const DEFAULT_FAVS = Object.fromEntries(PROGRAMS.map((p) => [p.id, p.favorite]))
const byId = new Map(PROGRAMS.map((p) => [p.id, p]))

function matches(p: Program, q: string) {
  if (!q) return true
  const s = q.toLowerCase()
  return [p.name, p.description, ...p.tags, categoryById(p.category)?.name ?? '']
    .some((t) => t.toLowerCase().includes(s))
}

export default function App() {
  const [view, setView] = useState<View>({ type: 'home' })
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const { isFavorite, toggle } = useFavorites(DEFAULT_FAVS)
  const { recent, push } = useRecent()

  const favorites = PROGRAMS.filter((p) => isFavorite(p.id))
  const recentList = recent.map((id) => byId.get(id)).filter((p): p is Program => !!p)

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROGRAMS.length, favorites: favorites.length, recent: recentList.length }
    for (const p of PROGRAMS) c[p.category] = (c[p.category] ?? 0) + 1
    return c
  }, [favorites.length, recentList.length])

  const title =
    view.type === 'home' ? '홈'
    : view.type === 'all' ? '전체 프로그램'
    : view.type === 'favorites' ? '즐겨찾기'
    : view.type === 'recent' ? '최근 사용'
    : categoryById(view.id)?.name ?? ''

  const grid = (list: Program[], empty: string) =>
    list.length === 0 ? (
      <Empty text={empty} />
    ) : (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        <AnimatePresence>
          {list.map((p) => (
            <ProgramCard key={p.id} program={p} favorite={isFavorite(p.id)} onToggleFavorite={() => toggle(p.id)} onOpen={() => push(p.id)} />
          ))}
        </AnimatePresence>
      </div>
    )

  let content: ReactNode
  if (query) {
    const r = PROGRAMS.filter((p) => matches(p, query))
    content = (
      <Section title={`'${query}' 검색 결과`} count={r.length}>
        {grid(r, '일치하는 프로그램이 없어요.')}
      </Section>
    )
  } else if (view.type === 'home') {
    const active = PROGRAMS.filter((p) => p.status === 'active').length
    const dev = PROGRAMS.filter((p) => ['planning', 'developing', 'testing'].includes(p.status)).length
    content = (
      <div className="space-y-10">
        <div>
          <h2 className="text-[26px] font-bold tracking-tight">안녕하세요, 쌤 👋</h2>
          <p className="mt-1 text-[15px] text-ink-2">오늘은 어떤 작업을 하시겠어요?</p>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
            <Stat label="전체" value={PROGRAMS.length} />
            <Stat label={STATUS_META.active.label} value={active} />
            <Stat label="개발·기획" value={dev} />
          </div>
        </div>
        {favorites.length > 0 && <Section title="즐겨찾기">{grid(favorites, '')}</Section>}
        {recentList.length > 0 && <Section title="최근 사용">{grid(recentList.slice(0, 4), '')}</Section>}
        {CATEGORIES.map((c) => {
          const list = PROGRAMS.filter((p) => p.category === c.id)
          if (!list.length) return null
          return (
            <Section key={c.id} title={c.name} count={list.length} onMore={() => setView({ type: 'category', id: c.id })}>
              {grid(list, '')}
            </Section>
          )
        })}
      </div>
    )
  } else if (view.type === 'all') {
    content = <Section title="전체 프로그램" count={PROGRAMS.length}>{grid(PROGRAMS, '')}</Section>
  } else if (view.type === 'favorites') {
    content = <Section title="즐겨찾기" count={favorites.length}>{grid(favorites, '카드의 ☆을 눌러 즐겨찾기에 추가하세요.')}</Section>
  } else if (view.type === 'recent') {
    content = <Section title="최근 사용" count={recentList.length}>{grid(recentList, '아직 실행한 프로그램이 없어요.')}</Section>
  } else {
    const list = PROGRAMS.filter((p) => p.category === view.id)
    content = <Section title={title} count={list.length}>{grid(list, '이 카테고리에 등록된 프로그램이 없어요.')}</Section>
  }

  return (
    <div className="min-h-dvh">
      <Sidebar
        view={view}
        counts={counts}
        onNavigate={(v) => { setView(v); setQuery(''); window.scrollTo({ top: 0 }) }}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
      <div className="lg:pl-[248px]">
        <Header title={title} query={query} onQuery={setQuery} onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8">{content}</main>
      </div>
    </div>
  )
}

function Section({ title, count, onMore, children }: { title: string; count?: number; onMore?: () => void; children: ReactNode }) {
  return (
    <section>
      <div className="mb-4 flex items-baseline gap-2">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {count !== undefined && <span className="text-[13px] text-ink-3">{count}</span>}
        {onMore && (
          <button type="button" onClick={onMore} className="ml-auto text-[13px] font-medium text-brand-600 hover:text-brand-700">
            모두 보기
          </button>
        )}
      </div>
      {children}
    </section>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-surface px-4 py-3 shadow-[var(--shadow-card)]">
      <div className="text-[12px] text-ink-3">{label}</div>
      <div className="mt-0.5 text-[22px] font-bold tabular-nums">{value}</div>
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line bg-surface py-16 text-center">
      <SearchX className="size-8 text-ink-3" />
      <p className="mt-3 text-[14px] text-ink-2">{text}</p>
    </div>
  )
}

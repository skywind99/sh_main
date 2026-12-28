import { AnimatePresence } from 'framer-motion'
import { MessageSquarePlus, QrCode, SearchX } from 'lucide-react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Header } from './components/Header'
import { ProgramDialog } from './components/ProgramDialog'
import { ShareDialog } from './components/ShareDialog'
import { ProgramCard } from './components/ProgramCard'
import { CATEGORIES, categoryById } from './data/categories'
import programsJson from './data/programs.json'
import { SITE } from './data/site'
import { useFavorites, useRecent } from './lib/storage'
import { track } from './lib/track'
import type { Filter, Program } from './types'

const PROGRAMS = programsJson as Program[]
const DEFAULT_FAVS = Object.fromEntries(PROGRAMS.map((p) => [p.id, p.favorite]))
const byId = new Map(PROGRAMS.map((p) => [p.id, p]))

// 바로 실행할 수 있는 도구 = 운영 중 + URL 있음. 나머지는 "작업 중"
const isTool = (p: Program) => p.status === 'active' && p.url.trim() !== ''
const TOOLS = PROGRAMS.filter(isTool)
const WIP = PROGRAMS.filter((p) => !isTool(p))

function matches(p: Program, q: string) {
  if (!q) return true
  const s = q.toLowerCase()
  return [p.name, p.description, ...p.tags, categoryById(p.category)?.name ?? '']
    .some((t) => t.toLowerCase().includes(s))
}

export default function App() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [shareOpen, setShareOpen] = useState(false)
  // 주소가 /아이디 (예: app.sh.re.kr/pdf-slicer) 또는 ?app=아이디 면 그 소개 창을 바로 연다
  const [selected, setSelected] = useState<Program | null>(() => {
    const id = window.location.pathname.slice(1) || new URLSearchParams(window.location.search).get('app')
    return (id && byId.get(decodeURIComponent(id))) || null
  })

  // 소개 창이 열릴 때마다 열람 기록
  const selectedId = selected?.id
  useEffect(() => {
    if (selectedId) track(selectedId, 'open')
  }, [selectedId])

  const select = (p: Program) => {
    setSelected(p)
    window.history.replaceState(null, '', `/${p.id}`)
  }
  const closeDialog = useCallback(() => {
    setSelected(null)
    window.history.replaceState(null, '', '/')
  }, [])
  const { isFavorite, toggle } = useFavorites(DEFAULT_FAVS)
  const { recent, push } = useRecent()

  const recentList = recent.map((id) => byId.get(id)).filter((p): p is Program => !!p)
  const results = query ? PROGRAMS.filter((p) => matches(p, query)) : []

  const open = (p: Program) => {
    push(p.id)
    track(p.id, 'launch')
    window.open(p.url, '_blank', 'noopener,noreferrer')
  }

  const card = (p: Program, featured = false) => (
    <ProgramCard
      key={p.id}
      program={p}
      featured={featured}
      favorite={isFavorite(p.id)}
      onToggleFavorite={() => toggle(p.id)}
      onSelect={() => select(p)}
    />
  )

  const grid = (children: ReactNode) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <AnimatePresence>{children}</AnimatePresence>
    </div>
  )

  // 칩: 도구가 있는 카테고리만 보여준다
  const chips: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: '전체', count: TOOLS.length },
    ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.name, count: TOOLS.filter((p) => p.category === c.id).length })).filter((c) => c.count > 0),
    ...(recentList.length ? [{ id: 'recent' as Filter, label: '최근 사용', count: recentList.length }] : []),
  ]

  let content: ReactNode
  if (query) {
    content = (
      <Section title={`'${query}' 검색 결과`} count={results.length} hint={results.some((p) => p.url) ? 'Enter로 첫 결과 열기' : undefined}>
        {results.length ? grid(results.map((p) => card(p))) : <Empty text="일치하는 프로그램이 없어요." />}
      </Section>
    )
  } else {
    let tools: ReactNode
    if (filter === 'all') {
      // 즐겨찾기는 두 칸짜리 큰 타일로 먼저, 나머지는 작은 타일
      const favs = TOOLS.filter((p) => isFavorite(p.id))
      const rest = TOOLS.filter((p) => !isFavorite(p.id))
      tools = grid([...favs.map((p) => card(p, true)), ...rest.map((p) => card(p))])
    } else if (filter === 'recent') {
      tools = grid(recentList.map((p) => card(p)))
    } else {
      tools = grid(TOOLS.filter((p) => p.category === filter).map((p) => card(p)))
    }

    content = (
      <div className="space-y-12">
        <div>
          <h2 className="text-[28px] font-bold tracking-tight">안녕하세요, 쌤 👋</h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-ink-2">{SITE.intro}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] bg-brand-500 px-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-400"
            >
              <QrCode className="size-4" /> 공유 · QR
            </button>
            {SITE.requestUrl && (
              <a
                href={SITE.requestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-line-2 px-3.5 text-[13px] text-ink-2 transition hover:text-ink"
              >
                <MessageSquarePlus className="size-4" /> 요청 · 오류 제보
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] transition ${
                  filter === c.id
                    ? 'border-brand-400/60 bg-brand-500/20 font-semibold text-ink'
                    : 'border-line bg-surface/60 text-ink-2 hover:border-line-2 hover:text-ink'
                }`}
              >
                {c.label}
                <span className="tabular-nums text-ink-3">{c.count}</span>
              </button>
            ))}
          </div>
        </div>

        <Section title="도구">{tools}</Section>

        {WIP.length > 0 && filter === 'all' && (
          <Section title="작업 중인 프로젝트" count={WIP.length}>
            {grid(WIP.map((p) => card(p)))}
          </Section>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-dvh">
      <Header
        query={query}
        onQuery={setQuery}
        onSubmit={() => {
          const first = results.find((p) => p.url.trim() !== '')
          if (first) open(first)
        }}
        onHome={() => {
          setQuery('')
          setFilter('all')
          window.scrollTo({ top: 0 })
        }}
      />
      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8">{content}</main>
      <footer className="mx-auto max-w-[1200px] px-4 pb-10 text-[12px] text-ink-3 sm:px-8">
        SSam Studio · {SITE.maker}가 직접 만든 업무·수업 도구 모음 · ☆을 누르면 자주 쓰는 도구가 크게 고정돼요
        {SITE.requestUrl && (
          <>
            {' · '}
            <a href={SITE.requestUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-2">
              요청·오류 제보
            </a>
          </>
        )}
      </footer>
      {selected && <ProgramDialog program={selected} onClose={closeDialog} onLaunch={() => {
            push(selected.id)
            track(selected.id, 'launch')
          }} />}
      {shareOpen && <ShareDialog onClose={() => setShareOpen(false)} />}
    </div>
  )
}

function Section({ title, count, hint, children }: { title: string; count?: number; hint?: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-4 flex items-baseline gap-2">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {count !== undefined && <span className="text-[13px] text-ink-3">{count}</span>}
        {hint && <span className="ml-auto text-[12px] text-ink-3">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line-2 bg-surface/50 py-16 text-center">
      <SearchX className="size-8 text-ink-3" />
      <p className="mt-3 text-[14px] text-ink-2">{text}</p>
    </div>
  )
}

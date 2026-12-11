import { Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface Props {
  query: string
  onQuery: (q: string) => void
  onSubmit: () => void // Enter: 첫 번째 결과 열기
  onHome: () => void
}

type Theme = 'dark' | 'light'

export function Header({ query, onQuery, onSubmit, onHome }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  // index.html의 스크립트가 처음 테마를 정해 둔다 (저장값 → 기기 설정)
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('ssam:theme', next)
    } catch {
      /* 저장 못 해도 이번 화면에는 적용됨 */
    }
    setTheme(next)
  }

  // "/" 키로 검색창 포커스, Esc로 초기화
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault()
        ref.current?.focus()
      }
      if (e.key === 'Escape' && document.activeElement === ref.current) {
        onQuery('')
        ref.current?.blur()
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onQuery])

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-canvas/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4 sm:px-8">
        <button type="button" onClick={onHome} className="flex items-center gap-2.5 rounded-lg text-left" aria-label="처음 화면으로">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 via-violet-500 to-sky-400 text-[13px] font-bold text-white shadow-lg shadow-brand-500/30">
            SS
          </div>
          <div className="hidden leading-tight sm:block">
            <div className="text-[15px] font-bold tracking-tight">SSam Studio</div>
            <div className="text-[11px] text-ink-3">My Digital Workspace</div>
          </div>
        </button>

        <div className="relative ml-auto w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
          <input
            ref={ref}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSubmit()
            }}
            placeholder="프로그램, 태그 검색"
            className="h-10 w-full rounded-[var(--radius-control)] border border-line bg-surface/80 pl-9 pr-10 text-[14px] outline-none transition placeholder:text-ink-3 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/20"
          />
          {query ? (
            <button type="button" onClick={() => onQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-3 hover:text-ink" aria-label="검색어 지우기">
              <X className="size-4" />
            </button>
          ) : (
            <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line-2 px-1.5 text-[11px] text-ink-3 sm:block">/</kbd>
          )}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? '화이트 모드로 바꾸기' : '다크 모드로 바꾸기'}
          title={theme === 'dark' ? '화이트 모드' : '다크 모드'}
          className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-control)] border border-line bg-surface/80 text-ink-2 transition hover:border-line-2 hover:text-ink"
        >
          {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </button>
      </div>
    </header>
  )
}

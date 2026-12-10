import { Menu, Search, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

interface Props {
  title: string
  query: string
  onQuery: (q: string) => void
  onMenu: () => void
}

export function Header({ title, query, onQuery, onMenu }: Props) {
  const ref = useRef<HTMLInputElement>(null)

  // "/" 키로 검색창 포커스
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
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-canvas/80 px-4 backdrop-blur sm:px-8">
      <button type="button" onClick={onMenu} className="rounded-md p-1.5 text-ink-2 hover:bg-gray-100 lg:hidden" aria-label="메뉴 열기">
        <Menu className="size-5" />
      </button>
      <h1 className="hidden text-[15px] font-semibold sm:block">{title}</h1>

      <div className="relative ml-auto w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
        <input
          ref={ref}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="프로그램, 태그 검색"
          className="h-10 w-full rounded-[var(--radius-control)] border border-line bg-surface pl-9 pr-10 text-[14px] outline-none transition placeholder:text-ink-3 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
        />
        {query ? (
          <button type="button" onClick={() => onQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-3 hover:text-ink" aria-label="검색어 지우기">
            <X className="size-4" />
          </button>
        ) : (
          <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-gray-50 px-1.5 text-[11px] text-ink-3 sm:block">/</kbd>
        )}
      </div>
    </header>
  )
}

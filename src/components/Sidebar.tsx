import { Clock, Home, LayoutGrid, Settings, Star, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { CATEGORIES } from '../data/categories'
import { getIcon } from '../lib/icons'
import type { View } from '../types'

interface Props {
  view: View
  counts: Record<string, number>
  onNavigate: (v: View) => void
  open: boolean
  onClose: () => void
}

const same = (a: View, b: View) =>
  a.type === b.type && (a.type !== 'category' || (b.type === 'category' && a.id === b.id))

export function Sidebar({ view, counts, onNavigate, open, onClose }: Props) {
  const Item = ({ to, icon, label, count }: { to: View; icon: ReactNode; label: string; count?: number }) => {
    const active = same(view, to)
    return (
      <button
        type="button"
        onClick={() => {
          onNavigate(to)
          onClose()
        }}
        className={`flex w-full items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-[14px] transition ${
          active ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink-2 hover:bg-gray-100 hover:text-ink'
        }`}
      >
        <span className={active ? 'text-brand-600' : 'text-ink-3'}>{icon}</span>
        <span className="flex-1 text-left">{label}</span>
        {count !== undefined && <span className="text-[12px] tabular-nums text-ink-3">{count}</span>}
      </button>
    )
  }

  return (
    <>
      {/* 모바일 오버레이 */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/30 transition-opacity lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-line bg-surface transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 px-5">
          <div className="grid size-8 place-items-center rounded-lg bg-brand-600 text-[13px] font-bold text-white">SS</div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight">SSam Studio</div>
            <div className="text-[11px] text-ink-3">My Digital Workspace</div>
          </div>
          <button type="button" onClick={onClose} className="ml-auto rounded-md p-1 text-ink-3 hover:bg-gray-100 lg:hidden" aria-label="메뉴 닫기">
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          <div className="space-y-0.5">
            <Item to={{ type: 'home' }} icon={<Home className="size-[18px]" />} label="홈" />
            <Item to={{ type: 'all' }} icon={<LayoutGrid className="size-[18px]" />} label="전체 프로그램" count={counts.all} />
            <Item to={{ type: 'favorites' }} icon={<Star className="size-[18px]" />} label="즐겨찾기" count={counts.favorites} />
            <Item to={{ type: 'recent' }} icon={<Clock className="size-[18px]" />} label="최근 사용" count={counts.recent} />
          </div>

          <div>
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-3">카테고리</div>
            <div className="space-y-0.5">
              {CATEGORIES.map((c) => {
                const Icon = getIcon(c.icon)
                return (
                  <Item
                    key={c.id}
                    to={{ type: 'category', id: c.id }}
                    icon={<Icon className="size-[18px]" />}
                    label={c.name}
                    count={counts[c.id] ?? 0}
                  />
                )
              })}
            </div>
          </div>
        </nav>

        <div className="border-t border-line p-3">
          <div className="flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-[14px] text-ink-3" title="STEP 3 이후 제공">
            <Settings className="size-[18px]" />
            <span className="flex-1">설정</span>
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px]">준비 중</span>
          </div>
        </div>
      </aside>
    </>
  )
}

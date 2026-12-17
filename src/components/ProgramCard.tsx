import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { categoryById } from '../data/categories'
import { getIcon } from '../lib/icons'
import type { Program } from '../types'
import { StatusBadge } from './StatusBadge'

interface Props {
  program: Program
  favorite: boolean
  featured?: boolean // 즐겨찾기: 두 칸짜리 큰 타일
  onToggleFavorite: () => void
  onSelect: () => void // 소개 창 열기
}

export function ProgramCard({ program, favorite, featured = false, onToggleFavorite, onSelect }: Props) {
  const Icon = getIcon(program.icon)
  const cat = categoryById(program.category)
  const hasUrl = program.url.trim() !== ''
  const showStatus = program.status !== 'active' || !hasUrl

  const body = (
    <>
      <div className="flex items-start gap-3 pr-9">
        <div className={`grid shrink-0 place-items-center rounded-xl ${featured ? 'size-12' : 'size-10'} ${cat?.tone ?? 'bg-slate-500/15 text-slate-300'}`}>
          <Icon className={featured ? 'size-6' : 'size-5'} strokeWidth={2} />
        </div>
        {showStatus && (
          <div className="mt-1">
            {program.status !== 'active' ? (
              <StatusBadge status={program.status} />
            ) : (
              <span className="text-[11px] text-ink-3">URL 미등록</span>
            )}
          </div>
        )}
      </div>

      <div className="mt-auto pt-5">
        <h3 className={`flex items-center gap-1 font-semibold text-ink ${featured ? 'text-[19px]' : 'text-[15px]'}`}>
          <span className="truncate">{program.name}</span>
        </h3>
        <p className={`mt-1 text-[13px] leading-5 text-ink-2 line-clamp-2`}>{program.description}</p>
        {program.credit && <p className="mt-1.5 text-[12px] font-medium text-ink-3">{program.credit}</p>}
        {featured && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {program.tags.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full border border-line-2 px-2 py-0.5 text-[11px] text-ink-2">
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  )

  const base = `group relative flex h-full flex-col rounded-[var(--radius-card)] text-left transition ${featured ? 'min-h-[184px] p-6' : 'min-h-[140px] p-4 sm:p-5'}`
  const skin = featured
    ? 'bg-surface-2 light:bg-surface shadow-[var(--shadow-card)]'
    : 'border border-line bg-surface shadow-[var(--shadow-card)]'
  const hover = 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] ' + (featured ? 'hover:bg-surface-3 light:hover:bg-surface-2' : 'hover:border-line-2 hover:bg-surface-2')

  const inner = (
    <button type="button" onClick={onSelect} className={`${base} w-full ${skin} ${hover} ${hasUrl && program.status === 'active' ? '' : 'opacity-70'}`}>
      {body}
    </button>
  )

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`relative ${featured ? 'col-span-2' : ''}`}
    >
      {featured ? (
        // 그라데이션 테두리: 1px 바깥 틀
        <div className={`h-full rounded-[calc(var(--radius-card)+1px)] bg-gradient-to-br to-transparent p-px ${cat?.glow ?? 'from-slate-400/50'}`}>
          {inner}
        </div>
      ) : (
        inner
      )}

      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label={favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        className="absolute right-3 top-3 grid size-8 sm:right-4 sm:top-4 place-items-center rounded-lg text-ink-3 transition hover:bg-white/5 hover:text-amber-300 light:hover:bg-black/5 light:hover:text-amber-500"
      >
        <Star className={`size-4 ${favorite ? 'fill-amber-300 text-amber-300 light:fill-amber-400 light:text-amber-400' : ''}`} />
      </button>

    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { ArrowUpRight, Link2Off, Star } from 'lucide-react'
import { categoryById } from '../data/categories'
import { getIcon } from '../lib/icons'
import type { Program } from '../types'
import { StatusBadge } from './StatusBadge'

interface Props {
  program: Program
  favorite: boolean
  onToggleFavorite: () => void
  onOpen: () => void
}

export function ProgramCard({ program, favorite, onToggleFavorite, onOpen }: Props) {
  const Icon = getIcon(program.icon)
  const cat = categoryById(program.category)
  const hasUrl = program.url.trim() !== ''

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className={`grid size-11 shrink-0 place-items-center rounded-xl ${cat?.tone ?? 'bg-gray-100 text-gray-600'}`}>
          <Icon className="size-5" strokeWidth={2} />
        </div>
        <span className="size-7" />
      </div>

      <div className="mt-4 min-w-0">
        <h3 className="flex items-center gap-1 text-[15px] font-semibold text-ink">
          <span className="truncate">{program.name}</span>
          {hasUrl && (
            <ArrowUpRight className="size-4 shrink-0 text-ink-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600" />
          )}
        </h3>
        <div className="mt-1.5"><StatusBadge status={program.status} /></div>
        <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-ink-2">{program.description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {program.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-md bg-gray-50 px-1.5 py-0.5 text-[11px] text-ink-2 ring-1 ring-line">
            #{t}
          </span>
        ))}
        {!hasUrl && (
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-ink-3">
            <Link2Off className="size-3" /> URL 미등록
          </span>
        )}
      </div>
    </>
  )

  const base =
    'group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5 text-left shadow-[var(--shadow-card)] transition'

  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="relative">
      {hasUrl ? (
        <a
          href={program.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onOpen}
          className={`${base} hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card-hover)]`}
        >
          {body}
        </a>
      ) : (
        <div className={`${base} opacity-80`} aria-disabled>
          {body}
        </div>
      )}

      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label={favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        className="absolute right-4 top-4 grid size-7 place-items-center rounded-lg text-ink-3 transition hover:bg-gray-100 hover:text-amber-500"
      >
        <Star className={`size-4 ${favorite ? 'fill-amber-400 text-amber-400' : ''}`} />
      </button>
    </motion.div>
  )
}

import { ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, Info, Link2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { categoryById } from '../data/categories'
import { SITE } from '../data/site'
import { getIcon } from '../lib/icons'
import type { Program } from '../types'
import { StatusBadge } from './StatusBadge'

interface Props {
  program: Program
  onClose: () => void
  onLaunch: () => void // 최근 사용 기록
}

// 카드를 누르면 먼저 이 소개 창이 뜨고, 여기서 실행한다
export function ProgramDialog({ program, onClose, onLaunch }: Props) {
  const Icon = getIcon(program.icon)
  const cat = categoryById(program.category)
  const hasUrl = program.url.trim() !== ''
  const isGithub = program.url.includes('github.com')
  const guideIsPdf = /\.pdf($|[?#])/i.test(program.guideUrl ?? '')
  const comics = program.comics ?? []
  const manual = program.manual ?? []
  const [page, setPage] = useState(0)
  const [touchX, setTouchX] = useState<number | null>(null)
  const wide = comics.length > 0 || manual.length > 0
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (!manual.length) return
      if (e.key === 'ArrowRight') setPage((p) => Math.min(p + 1, manual.length - 1))
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(p - 1, 0))
    }
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', h)
      document.body.style.overflow = ''
    }
  }, [onClose, manual.length])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${SITE.url}/${program.id}`)
      setCopied(true)
    } catch {
      /* 무시 */
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${program.name} 소개`}
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[88dvh] w-full ${wide ? 'max-w-2xl' : 'max-w-lg'} overflow-y-auto rounded-t-[var(--radius-card)] border border-line-2 bg-surface p-6 shadow-[var(--shadow-card-hover)] sm:rounded-[var(--radius-card)] sm:p-7`}
      >
        <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-lg p-1.5 text-ink-3 hover:bg-white/5 hover:text-ink light:hover:bg-black/5" aria-label="닫기">
          <X className="size-5" />
        </button>

        <div className="flex items-center gap-4 pr-8">
          <div className={`grid size-14 shrink-0 place-items-center rounded-2xl ${cat?.tone ?? 'bg-slate-500/15 text-slate-300'}`}>
            <Icon className="size-7" />
          </div>
          <div className="min-w-0">
            <h2 className="text-[21px] font-bold tracking-tight">{program.name}</h2>
            <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-3">
              {cat?.name}
              <StatusBadge status={program.status} />
            </div>
            {program.credit && <p className="mt-1.5 text-[13px] font-medium text-ink-2">{program.credit}</p>}
          </div>
        </div>

        <p className="mt-5 text-[15px] font-medium text-ink">{program.description}</p>
        {program.about && <p className="mt-2 text-[14px] leading-6 text-ink-2">{program.about}</p>}

        {program.notice && (
          <div className="mt-5 flex gap-2 rounded-xl border border-brand-400/30 bg-brand-500/10 p-3 text-[13px] leading-5 text-brand-300 light:border-brand-300 light:bg-brand-500/5 light:text-brand-600">
            <Info className="mt-0.5 size-4 shrink-0" />
            {program.notice}
          </div>
        )}

        {program.features && program.features.length > 0 && (
          <div className="mt-5">
            <h3 className="text-[13px] font-semibold text-ink-3">이런 걸 할 수 있어요</h3>
            <ul className="mt-2 space-y-1.5">
              {program.features.map((f) => (
                <li key={f} className="flex gap-2 text-[14px] leading-6 text-ink-2">
                  <Check className="mt-1 size-4 shrink-0 text-brand-300 light:text-brand-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {manual.length > 0 && (
          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[13px] font-semibold text-ink-3">사용 설명서</h3>
              <span className="text-[12px] tabular-nums text-ink-3">
                {page + 1} / {manual.length}
              </span>
            </div>
            {/* 쪽마다 높이가 달라 넘기기 버튼은 그림 위 줄에 고정 */}
            <div className="mt-2 flex items-center justify-between gap-2">
              <button type="button" onClick={() => setPage(page - 1)} disabled={page === 0} aria-label="이전 쪽" className="grid size-9 place-items-center rounded-lg border border-line-2 text-ink-2 transition hover:text-ink disabled:opacity-30">
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex flex-wrap justify-center gap-1.5">
                {manual.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-label={`${i + 1}쪽`}
                    className={`h-1.5 rounded-full transition-all ${i === page ? 'w-5 bg-brand-400' : 'w-1.5 bg-line-2 hover:bg-ink-3'}`}
                  />
                ))}
              </div>
              <button type="button" onClick={() => setPage(page + 1)} disabled={page === manual.length - 1} aria-label="다음 쪽" className="grid size-9 place-items-center rounded-lg border border-line-2 text-ink-2 transition hover:text-ink disabled:opacity-30">
                <ChevronRight className="size-5" />
              </button>
            </div>
            <div
              className="relative mt-3"
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                // 휴대폰: 옆으로 밀어서 넘기기
                if (touchX === null) return
                const dx = e.changedTouches[0].clientX - touchX
                if (dx < -40) setPage((p) => Math.min(p + 1, manual.length - 1))
                if (dx > 40) setPage((p) => Math.max(p - 1, 0))
                setTouchX(null)
              }}
            >
              <a href={manual[page]} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-line bg-white" aria-label={`설명서 ${page + 1}쪽 크게 보기`}>
                <img src={manual[page]} alt={`${program.name} 사용 설명서 ${page + 1}쪽`} className="h-auto w-full" />
              </a>
            </div>
            <p className="mt-2 text-center text-[12px] text-ink-3">◀ ▶ 버튼, 화살표 키, 옆으로 밀기로 넘겨요. 그림을 누르면 크게 볼 수 있어요.</p>
            {/* 다음 쪽 미리 받아두기 */}
            {page < manual.length - 1 && <link rel="prefetch" href={manual[page + 1]} />}
          </div>
        )}

        {comics.length > 0 && (
          <div className="mt-6">
            <h3 className="text-[13px] font-semibold text-ink-3">웹툰으로 보기</h3>
            <div className="mt-2 space-y-2">
              {comics.map((src, i) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-line" aria-label={`웹툰 ${i + 1}쪽 크게 보기`}>
                  <img src={src} alt={`${program.name} 웹툰 ${i + 1}쪽`} loading="lazy" className="w-full" />
                </a>
              ))}
            </div>
            <p className="mt-2 text-[12px] text-ink-3">그림을 누르면 크게 볼 수 있어요.</p>
          </div>
        )}

        {program.note && (
          <div className="mt-5 flex gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-[13px] leading-5 text-amber-200 light:border-amber-300 light:bg-amber-50 light:text-amber-900">
            <Info className="mt-0.5 size-4 shrink-0" />
            {program.note}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {program.tags.map((t) => (
            <span key={t} className="rounded-full border border-line-2 px-2 py-0.5 text-[11px] text-ink-2">
              #{t}
            </span>
          ))}
        </div>

        {/* 버튼은 내용이 길어도 아래에 붙어 있게 */}
        <div className="sticky -bottom-6 -mx-6 mt-6 flex flex-wrap gap-2 border-t border-line bg-surface px-6 py-4 sm:-bottom-7 sm:-mx-7 sm:px-7">
          {hasUrl ? (
            <a
              href={program.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onLaunch}
              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-brand-500 px-4 text-[15px] font-semibold text-white transition hover:bg-brand-400"
            >
              {isGithub ? '내려받기' : '실행하기'}
              <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <span className="inline-flex h-11 flex-1 items-center justify-center rounded-[var(--radius-control)] border border-dashed border-line-2 text-[14px] text-ink-3">
              아직 준비 중이에요
            </span>
          )}
          {program.guideUrl && (
            <a
              href={program.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-[var(--radius-control)] border border-line-2 px-4 text-[14px] text-ink-2 transition hover:text-ink"
            >
              <BookOpen className="size-4" /> {guideIsPdf ? '전체 설명서 PDF' : '사용법'}
            </a>
          )}
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex h-11 items-center gap-1.5 rounded-[var(--radius-control)] border border-line-2 px-4 text-[14px] text-ink-2 transition hover:text-ink"
          >
            {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
            {copied ? '복사됨' : '소개 링크'}
          </button>
        </div>
      </div>
    </div>
  )
}

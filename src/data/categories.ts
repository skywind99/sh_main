import type { Category, ProgramStatus } from '../types'

// Tailwind가 클래스를 찾을 수 있도록 전체 문자열로 적는다
export const CATEGORIES: Category[] = [
  { id: 'work', name: '업무', icon: 'Briefcase', tone: 'bg-indigo-500/15 text-indigo-300 light:bg-indigo-500/10 light:text-indigo-600', glow: 'from-indigo-400/70 via-indigo-500/20' },
  { id: 'class', name: '수업', icon: 'Presentation', tone: 'bg-sky-500/15 text-sky-300 light:bg-sky-500/10 light:text-sky-600', glow: 'from-sky-400/70 via-sky-500/20' },
  { id: 'career', name: '진로', icon: 'Compass', tone: 'bg-emerald-500/15 text-emerald-300 light:bg-emerald-500/10 light:text-emerald-600', glow: 'from-emerald-400/70 via-emerald-500/20' },
  { id: 'lab', name: '실험실', icon: 'FlaskRound', tone: 'bg-violet-500/15 text-violet-300 light:bg-violet-500/10 light:text-violet-600', glow: 'from-violet-400/70 via-violet-500/20' },
]

export const STATUS_META: Record<ProgramStatus, { label: string; className: string; dot: string }> = {
  planning: { label: '기획', className: 'bg-slate-500/15 text-slate-300 light:bg-slate-500/10 light:text-slate-600', dot: 'bg-slate-400' },
  developing: { label: '개발 중', className: 'bg-amber-500/15 text-amber-300 light:bg-amber-500/15 light:text-amber-700', dot: 'bg-amber-400' },
  testing: { label: '테스트', className: 'bg-sky-500/15 text-sky-300 light:bg-sky-500/10 light:text-sky-700', dot: 'bg-sky-400' },
  active: { label: '운영 중', className: 'bg-emerald-500/15 text-emerald-300 light:bg-emerald-500/10 light:text-emerald-700', dot: 'bg-emerald-400' },
  archived: { label: '보관', className: 'bg-slate-500/15 text-slate-400 light:bg-slate-500/10 light:text-slate-500', dot: 'bg-slate-500' },
}

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

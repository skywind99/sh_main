import type { Category, ProgramStatus } from '../types'

export const CATEGORIES: Category[] = [
  { id: 'education', name: '교육 업무', icon: 'GraduationCap', tone: 'bg-indigo-50 text-indigo-600' },
  { id: 'class', name: '수업 도구', icon: 'Presentation', tone: 'bg-sky-50 text-sky-600' },
  { id: 'career', name: '진로 교육', icon: 'Compass', tone: 'bg-emerald-50 text-emerald-600' },
  { id: 'productivity', name: '업무 생산성', icon: 'Zap', tone: 'bg-amber-50 text-amber-600' },
  { id: 'school', name: '학교 운영', icon: 'School', tone: 'bg-rose-50 text-rose-600' },
  { id: 'lab', name: '개발 실험실', icon: 'FlaskRound', tone: 'bg-violet-50 text-violet-600' },
]

export const STATUS_META: Record<ProgramStatus, { label: string; className: string; dot: string }> = {
  planning: { label: '기획', className: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
  developing: { label: '개발 중', className: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  testing: { label: '테스트', className: 'bg-sky-50 text-sky-700', dot: 'bg-sky-500' },
  active: { label: '운영 중', className: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  archived: { label: '보관', className: 'bg-gray-100 text-gray-500', dot: 'bg-gray-300' },
}

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

export type ProgramStatus = 'planning' | 'developing' | 'testing' | 'active' | 'archived'

export type CategoryId = 'education' | 'class' | 'career' | 'productivity' | 'school' | 'lab'

export interface Program {
  id: string
  name: string
  description: string
  category: CategoryId
  url: string // 비어 있으면 "URL 미등록"으로 표시
  icon: string // src/lib/icons.ts 의 키
  status: ProgramStatus
  favorite: boolean // 기본 즐겨찾기 (사용자가 바꾸면 localStorage에 저장)
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: CategoryId
  name: string
  icon: string
  tone: string // 아이콘 타일 색상 클래스
}

export type View =
  | { type: 'home' }
  | { type: 'all' }
  | { type: 'favorites' }
  | { type: 'recent' }
  | { type: 'category'; id: CategoryId }

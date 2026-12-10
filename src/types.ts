export type ProgramStatus = 'planning' | 'developing' | 'testing' | 'active' | 'archived'

export type CategoryId = 'work' | 'class' | 'career' | 'lab'

export interface Program {
  id: string
  name: string
  description: string
  category: CategoryId
  url: string // 비어 있으면 "작업 중" 영역에 표시되고 클릭할 수 없다
  guideUrl?: string // 사용법·설명서 링크 (있으면 카드에 📖 버튼)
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
  glow: string // 즐겨찾기(큰 타일) 테두리 그라데이션 클래스
}

// 상단 필터 칩
export type Filter = 'all' | 'recent' | CategoryId

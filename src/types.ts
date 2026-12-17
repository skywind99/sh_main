export type ProgramStatus = 'planning' | 'developing' | 'testing' | 'active' | 'archived'

export type CategoryId = 'work' | 'class' | 'career' | 'lab'

export interface Program {
  id: string
  name: string
  credit?: string // 다른 사람이 만든 도구의 출처 (예: '원작자: ○○중 ○○○'). 카드와 소개 창에 표시
  description: string // 카드에 보이는 '~할 때' 한 줄
  about?: string // 소개 창 본문 (GitHub README의 사용자 소개)
  notice?: string // 소개 창 '이런 걸 할 수 있어요' 위에 보이는 준비 안내 (파란 상자)
  features?: string[] // 소개 창 '이런 걸 할 수 있어요'
  note?: string // 소개 창 주의·안내 (노란 상자)
  comics?: string[] // 소개 창 '웹툰으로 보기' 이미지, 세로로 이어 보기 (public/comics/아이디/)
  manual?: string[] // 소개 창 '사용 설명서' 이미지, 한 장씩 넘겨 보기 (public/manuals/아이디/)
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

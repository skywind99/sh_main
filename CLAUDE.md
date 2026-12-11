# SSam Studio 개발 원칙

## 1. 목적
여러 개의 독립 웹 프로그램을 하나의 대시보드에서 찾고 실행하는 개인용 통합 플랫폼.
기존 프로그램의 소스는 합치지 않는다. 각 프로그램은 독립적으로 두고, 접근 환경만 통합한다.

## 2. 기술 스택
React 19 · Vite · TypeScript · Tailwind CSS v4 · Lucide · Framer Motion · Vercel
(shadcn/ui는 필요해지는 시점에 도입한다)

## 3. 폴더 구조
```
src/
  data/programs.json    ← 프로그램 목록 (여기만 고치면 대시보드에 반영)
  data/categories.ts    ← 카테고리 · 상태 라벨/색
  data/site.ts          ← 소개 문구 · 만든 사람 · 요청 폼 링크
  lib/icons.ts          ← 아이콘 이름 → Lucide 컴포넌트
  lib/storage.ts        ← 즐겨찾기 · 최근 사용 (localStorage)
  components/           ← Header, ProgramCard, ProgramDialog(소개 창), StatusBadge, ShareDialog(QR)
  App.tsx               ← 필터 칩·검색, 섹션 구성 (도구 / 작업 중)
  index.css             ← 디자인 토큰(@theme)
DESIGN.md               ← 디자인 가이드 (UI 수정 전 반드시 확인)
```

## 4. 개발 원칙
- 데이터(JSON)와 UI를 분리한다. 프로그램 추가 시 컴포넌트 코드를 수정하지 않는다.
- 색, 크기, 간격은 DESIGN.md와 `@theme` 토큰을 따른다. 임의의 HEX 값을 쓰지 않는다.
- 반응형(모바일 2열 ~ 데스크톱 4열, 즐겨찾기는 2칸)을 유지한다.
- 수정은 필요한 부분만 고친다. 전체 구조를 임의로 재작성하지 않는다.

## 5. 진행 단계
- [x] STEP 1. 기본 레이아웃 · 대시보드 · 카테고리 · 카드 (+ 간단 검색/즐겨찾기/최근 사용)
- [ ] STEP 2. 프로그램 등록·수정·삭제 화면
- [ ] STEP 3. 검색 고도화 · 정렬/필터 · 설정
- [ ] STEP 4. 프로젝트 개발 관리 (메모, GitHub 링크, 진행 상황)
- [ ] STEP 5. Supabase · 통합 로그인 · 기기 간 동기화
- [ ] STEP 6. 고급 기능 (PWA, 통계, AI 검색)

한 단계씩 구현하고 테스트한다. `npm run build`가 통과해야 다음 단계로 넘어간다.

## 6. 금지 사항
- 기존 프로그램을 iframe으로 억지로 삽입하지 않는다.
- 기존 프로그램의 인증·DB를 변경하지 않는다.
- 초기부터 복잡한 DB 구조를 만들지 않는다.
- 동작하지 않는 기능을 완성된 것처럼 표시하지 않는다(`준비 중` 배지 사용).
- 불필요한 패키지를 추가하지 않는다.

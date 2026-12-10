# SSam Studio

내가 만든 도구들을 한곳에서 — My Digital Workspace

## 실행
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성
```

## 프로그램 추가 / 수정
`src/data/programs.json`에 항목을 추가하면 된다.

```json
{
  "id": "my-app",
  "name": "새 프로그램",
  "description": "한 줄 설명",
  "category": "education",
  "url": "https://my-app.vercel.app",
  "icon": "Code",
  "status": "active",
  "favorite": false,
  "tags": ["태그1", "태그2"],
  "createdAt": "2026-12-10",
  "updatedAt": "2026-12-10"
}
```

- `category`: education · class · career · productivity · school · lab
- `status`: planning · developing · testing · active · archived
- `icon`: `src/lib/icons.ts`에 등록된 Lucide 아이콘 이름
- `url`이 비어 있으면 카드에 "URL 미등록"으로 표시되고 클릭할 수 없다.

## 배포 (Vercel)
1. GitHub에 새 저장소를 만들어 push
2. vercel.com → Add New Project → 저장소 Import
3. Framework: **Vite** (자동 인식) → Deploy

## 단축키
- `/` 검색창으로 이동
- `Esc` 검색 초기화

자세한 디자인 규칙은 `DESIGN.md`, 개발 원칙은 `CLAUDE.md`를 참고한다.

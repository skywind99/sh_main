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
  "category": "work",
  "url": "https://my-app.vercel.app",
  "guideUrl": "",
  "icon": "Code",
  "status": "active",
  "favorite": false,
  "tags": ["태그1", "태그2"],
  "createdAt": "2026-12-10",
  "updatedAt": "2026-12-10"
}
```

- `category`: work(업무) · class(수업) · career(진로) · lab(실험실)
- `status`: planning · developing · testing · active · archived
- `description`: "~할 때"로 끝나는 '이럴 때 쓰세요' 한 줄
- `credit`(선택): 다른 사람이 만든 도구의 출처(예: `원작자: ○○중 ○○○`). 카드와 소개 창에 함께 표시
- `notice`(선택): 소개 창 '이런 걸 할 수 있어요' 위에 보이는 준비 안내(파란 상자)
- `about`·`features`·`note`(선택): 카드를 눌렀을 때 뜨는 소개 창의 본문·기능 목록·안내 상자. 각 프로그램 GitHub README의 사용자 소개에서 가져온다
- `guideUrl`(선택): 사용법·설명서 링크. 소개 창에 `사용법` 버튼이 생긴다 (PDF면 `전체 설명서 PDF`)
- `comics`(선택): 소개 창에 세로로 이어 보여줄 웹툰 이미지 경로. `public/comics/아이디/`에 넣는다
- `manual`(선택): 소개 창에서 한 장씩 넘겨 보는 사용 설명서 이미지 경로. `public/manuals/아이디/01.jpg`… 순서대로 넣는다 (쪽 많은 설명서용)
  - PDF 웹툰은 `pdftoppm -r 108 -jpeg 웹툰.pdf public/comics/아이디/p`로 쪽마다 JPG로 바꿔서 넣는다 (쪽당 300KB 안팎)
- `icon`: `src/lib/icons.ts`에 등록된 Lucide 아이콘 이름
- `status`가 `active`이고 `url`이 있으면 "도구"에, 아니면 "작업 중인 프로젝트"에 표시된다.
- `favorite: true`인 도구는 두 칸짜리 큰 타일로 맨 앞에 나온다.

## 소개 문구 · 요청 폼
`src/data/site.ts`에서 사이트 대표 주소(`url`, QR·소개 링크에 쓰임), 소개 문구, 만든 사람, 요청·오류 제보용 구글 폼 링크(`requestUrl`)를 바꾼다. `requestUrl`이 비어 있으면 제보 버튼은 숨겨진다.

## 배포 (Vercel)
1. GitHub에 새 저장소를 만들어 push
2. vercel.com → Add New Project → 저장소 Import
3. Framework: **Vite** (자동 인식) → Deploy

## 단축키
- `/` 검색창으로 이동
- `Enter` 검색 결과의 첫 도구 바로 실행
- `주소/아이디`(예: `app.sh.re.kr/pdf-slicer`)로 들어오면 그 도구의 소개 창이 열린다 (`?app=아이디`도 동작). `vercel.json`이 모든 경로를 index.html로 보낸다
- `Esc` 검색 초기화

자세한 디자인 규칙은 `DESIGN.md`, 개발 원칙은 `CLAUDE.md`를 참고한다.

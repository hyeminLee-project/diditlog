# diditlog

AI, 엔지니어링, 창작 실험을 기록하는 블로그. Astro 정적 사이트이며 `main`에 푸시하면 GitHub Pages(`https://hyeminly.blog`)로 배포됩니다.

## Git Commit Convention (Gitmoji)

모든 커밋 메시지는 gitmoji를 사용합니다.

### 형식

```
<gitmoji> <type>(<scope>): <한줄 설명> (영문, 50자 이내)

- 변경 내용 1 (한글 OK)
- 변경 내용 2
```

`(<scope>)`는 선택입니다. 변경 범위가 분명할 때만 붙입니다.

### 규칙

- 제목은 영문, 첫 단어는 대문자 동사 원형 (Add, Fix, Update, Remove)
- 제목에 마침표(.) 쓰지 않기
- 본문은 불렛(-) 리스트로 작성, 한글/영문 자유
- 하나의 커밋에는 하나의 기능/수정/글만
- Co-Authored-By 사용하지 않음
- "Update README.md" 같은 규칙 밖 메시지 금지

### Type

| type | 용도 |
|---|---|
| `init` | 프로젝트 초기 설정 |
| `feat` | 새 기능 |
| `fix` | 버그 수정 |
| `post` | 글 추가/수정 (`src/posts/`) |
| `style` | UI/스타일 |
| `refactor` | 리팩토링 |
| `docs` | 문서 (README, CLAUDE.md) |
| `config` | 설정, 배포 워크플로 |
| `chore` | 의존성, 정리 등 그 밖의 작업 |

### Scope

| scope | 대상 |
|---|---|
| `home` | 홈 화면 |
| `post` | 글 페이지 레이아웃 |
| `sync` | 워드프레스 연동 |
| `i18n` | 언어 전환, 번역 문구 |
| `seo` | 메타 태그, canonical |
| `deploy` | GitHub Actions, Pages |

### Gitmoji 가이드

| 이모지 | 코드 | 용도 |
|---|---|---|
| 🎉 | `:tada:` | 프로젝트 초기 설정 |
| ✨ | `:sparkles:` | 새 기능 추가 |
| 🐛 | `:bug:` | 버그 수정 |
| ✏️ | `:pencil2:` | 글 추가/수정, 오탈자 |
| 💄 | `:lipstick:` | UI/스타일 변경 |
| ♻️ | `:recycle:` | 리팩토링 |
| 📝 | `:memo:` | 문서 추가/수정 |
| 🔧 | `:wrench:` | 설정 파일 변경 |
| 🚀 | `:rocket:` | 배포 관련 |
| 🔥 | `:fire:` | 코드/파일 삭제 |
| 🌐 | `:globe_with_meridians:` | 국제화/다국어 |
| 🍱 | `:bento:` | 이미지 등 에셋 추가/수정 |
| 🔒 | `:lock:` | 보안 관련 |
| ⬆️ | `:arrow_up:` | 의존성 업그레이드 |
| 🚚 | `:truck:` | 파일/경로 이동 |

### 예시

```
✏️ post: Add Engineering Log #002

- 특허 문서를 쉬운 말로 다시 쓴 경험 정리
- 한국어판, 영어판 추가

✨ feat(sync): Add WordPress post sync at build time

- 빌드할 때 hyeminly.wordpress.com 공개 글을 가져와 목록에 합침
- 주소와 언어가 같으면 마크다운 글 우선

💄 style(home): Replace mascot with pixel retriever image

🔧 config(deploy): Schedule daily rebuild
```

## 브랜치 전략

- 형식: `<type>/<short-description>` (예: `feat/wordpress-sync`, `post/engineering-log-002`)
- 코드, 디자인, 설정 변경: 브랜치 → 푸시 → PR → Squash and merge
- 글만 추가/수정하는 커밋(`✏️ post:`)은 `main`에 바로 푸시해도 됨
- GitHub 웹에서 직접 수정할 때도 커밋 메시지는 위 형식을 지킴

## 작업 전 확인

```bash
source .venv/bin/activate   # Node가 이 환경 안에 있음
npm run dev                 # http://localhost:4321/
npm run build               # 푸시 전에 빌드가 되는지 확인
```

## 하지 말 것

- 고객사 이름, 내부 시스템 이름, 견적 숫자 등 회사 정보를 글이나 커밋에 쓰지 않기 (공개 저장소라 이력에 남음)
- `.venv/`, `node_modules/`, `dist/` 커밋하지 않기
- 출원 전인 특허 내용을 글로 공개하지 않기

# diditlog

A digital journal of AI, engineering, and creative experiments. Try it. Do it. Log it.

Astro로 만든 정적 사이트이며, `main` 브랜치에 푸시하면 GitHub Actions가 GitHub Pages에 배포합니다.

## 로컬에서 보기

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # dist/ 에 결과물 생성
```

## 글 쓰기

1. `src/posts/ko/` 또는 `src/posts/en/` 에 마크다운 파일을 만듭니다. 파일 이름이 주소가 됩니다.
2. 한국어판과 영어판의 **파일 이름을 같게** 하면 글 페이지의 EN / KO 전환이 서로 연결됩니다.
3. 맨 위에 아래 항목을 적습니다.

```yaml
---
title: 글 제목
subtitle: 한 줄 부제 (없어도 됨)
date: 2026-11-29
series: Engineering Log
number: "001"
category: learn        # try | build | learn | log 중 하나
topic: System Design · Engineering Lessons
---
```

4. 커밋하고 `main`에 푸시하면 몇 분 뒤 사이트에 반영됩니다.

본문에서 쓸 수 있는 꾸밈 요소는 `src/styles/global.css` 아래쪽의 `.view`, `.steps`, `.options`, `.todo`, `.closing` 을 참고하세요. 첫 글에 사용 예가 있습니다.

## 워드프레스에서 쓰기

`hyeminly.wordpress.com`에 **발행한 공개 글**은 빌드할 때 자동으로 가져와 이 사이트 디자인으로 보여 줍니다. 매시 17분에 자동으로 다시 빌드하고, 바로 반영하려면 저장소 **Actions → Deploy to GitHub Pages → Run workflow**를 누릅니다.

워드프레스의 카테고리와 태그로 글 정보를 지정합니다. 카테고리와 태그 어느 쪽에 넣어도 됩니다(시리즈 이름만 카테고리).

| 지정할 것 | 워드프레스에서 | 없으면 |
| --- | --- | --- |
| 언어 | 태그 `ko` (한국어 글일 때) | 영어 글로 처리 |
| 분류 | `try`, `build`, `learn`, `log` 중 하나 | `log` |
| 번호 | 태그 `002` 처럼 숫자 세 자리 | 번호 없이 표시 |
| 시리즈 이름 | 카테고리 `Engineering Log` 등 | 분류 이름(예: LOG) |
| 주제 | 그 밖의 태그들 | 표시 안 함 |

- 한국어판과 영어판을 짝지으려면 한국어 글의 슬러그를 `영어글슬러그-ko` 로 맞춥니다.
- 마크다운 글과 워드프레스 글의 주소(슬러그)와 언어가 같으면 **마크다운 글이 우선**합니다.
- 초안과 비공개 글은 가져오지 않습니다.
- 연동을 끄고 빌드하려면 `WP_SYNC=off npm run build`.
- 저장소에 60일 동안 변경이 없으면 GitHub가 예약 실행을 자동으로 멈춥니다. Actions 탭에서 다시 켤 수 있습니다.

## 처음 배포할 때

1. GitHub 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
2. `main`에 푸시합니다. Actions 탭에서 배포가 끝나면 `https://hyeminly.blog/` 에서 열립니다.

## 도메인

`hyeminly.blog`를 쓰도록 `astro.config.mjs`에 설정돼 있습니다. 도메인은 저장소 **Settings → Pages → Custom domain**에서 지정하며, DNS에는 GitHub Pages용 A 레코드 4개와 `www` CNAME(`hyeminlee-project.github.io`)이 들어 있습니다.

## 구조

```
src/
  posts/en, posts/ko   글 (마크다운)
  pages/               홈, 글, 카테고리 페이지
  components/          홈 화면, 글 목록, 마스코트
  layouts/Base.astro   헤더와 푸터
  lib/posts.js         글 목록, 주소, 문구
  styles/global.css    색, 글꼴, 레이아웃
```

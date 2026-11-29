# diditlog

A digital journal of AI, engineering, and creative experiments. Try it. Do it. Log it.

Astro로 만든 정적 사이트이며, `main` 브랜치에 푸시하면 GitHub Actions가 GitHub Pages에 배포합니다.

## 로컬에서 보기

```bash
npm install
npm run dev      # http://localhost:4321/diditlog/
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

## 처음 배포할 때

1. GitHub 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
2. `main`에 푸시합니다. Actions 탭에서 배포가 끝나면 `https://hyeminlee-project.github.io/diditlog/` 에서 열립니다.

저장소 이름이 `diditlog`가 아니면 `astro.config.mjs`의 `base` 값을 `/저장소이름` 으로 바꾸세요.

## 도메인 연결 (예: hyeminly.blog)

1. `public/CNAME` 파일을 만들고 도메인 한 줄만 적습니다. 예: `hyeminly.blog`
2. `astro.config.mjs`에서 `site`를 `https://hyeminly.blog` 로, `base`를 `/` 로 바꿉니다.
3. 도메인 등록 업체의 DNS에 GitHub Pages가 안내하는 레코드를 추가합니다. 값은 GitHub 문서 "Managing a custom domain for your GitHub Pages site"에서 확인하세요.
4. 저장소 **Settings → Pages → Custom domain** 에 도메인을 입력하고, 인증서가 발급되면 **Enforce HTTPS** 를 켭니다.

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

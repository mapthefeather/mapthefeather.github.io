# Map the Feather

이소영(So-Young Lee)의 개인 포트폴리오 사이트입니다.
GitHub Pages가 이 폴더의 파일로 사이트를 자동으로 만들어 줍니다. (Jekyll 사용)

---

## 1. 무엇을 어디서 고치나요?

대부분의 내용은 `_config.yml` 과 `_data` 폴더의 `.yml` 파일만 고치면 됩니다. 각 파일 맨 위에 쓰는 법이 적혀 있어요.

| 바꾸고 싶은 것 | 고칠 파일 |
|---|---|
| 사이트 이름(Map the Feather), 내 이름, 첫 화면 문구, 이메일, 링크, 사이트 주소 | `_config.yml` |
| 상단 메뉴 | `_data/navigation.yml` |
| 이력 (CV 페이지, 홈 화면의 이력) | `_data/cv.yml` |
| 홈 화면의 관심 분야 | `_data/interests.yml` |
| 연구 성과·참여 과제·도구 (Research 페이지) | `_data/research.yml` |
| 논문 | `_data/publications.yml` |
| 참여 저서 | `_data/books.yml` |
| 학회 발표 | `_data/presentations.yml` |
| 글 (Notes 페이지) | `_posts` 폴더 |
| 버튼, 섹션 제목 같은 짧은 문구 | `_data/ui.yml` |
| 각 페이지 제목 | 영문은 `research.html` 등 맨 위 폴더의 파일, 한국어는 `ko` 폴더의 같은 이름 파일 |
| 색, 글꼴 | `assets/css/style.css` 맨 위 |
| 첫 화면 그림 | `_includes/figure-range.html` (실제 지도나 자료가 아닌 그림입니다) |
| 움직이는 픽토그램 (관심 분야, 상단 이름 앞의 새) | 그림은 `_includes/pict.html`, 움직임은 `assets/css/style.css` 의 "픽토그램" 부분 |
| 한글 글꼴 파일 (Pretendard) | `assets/fonts/pretendard` — 고칠 일은 없습니다. 지우면 한글이 기기 기본 글꼴로 보입니다 |

> **공개하기 전에 채워야 할 것**
> - `_data/research.yml` 의 도구 구역에는 "나의 탐조일지"가 들어 있습니다. 공개하면 `links` 에 주소를 추가하세요.
> - `_data/presentations.yml` 에는 2025·2026년 대한원격탐사학회 포스터 발표가 제목 없이 들어 있습니다. 발표 제목과 학술대회 이름을 채워 주세요.
> - `_data/cv.yml` 에는 알려 주신 내용(경력 두 곳, 석사 학위)만 들어 있습니다. 직책, 학사 학위 등을 채워 주세요.
> - `_config.yml` 의 `email`, `links`, `url` 은 비어 있습니다.

### 영문 페이지와 한국어 페이지
사이트는 영문이 기본이고(`/research/`), 한국어 버전은 주소 앞에 `/ko`가 붙습니다(`/ko/research/`).
화면 오른쪽 위의 **ENG / KOR** 버튼으로 같은 페이지의 다른 언어로 오갑니다.

- 데이터 파일에서 `title`, `summary`, `where` 같은 항목은 영문 페이지에 나오고,
  같은 이름 뒤에 `_ko`가 붙은 항목(`title_ko`, `summary_ko`, `where_ko` …)은 한국어 페이지에 나옵니다.
- `_ko` 항목을 비워 두면 한국어 페이지에도 영문이 그대로 나옵니다.
- 논문 제목, 학회 발표는 두 언어 페이지에 똑같이 나옵니다.

### 글 올리기 (Notes)
`_posts` 폴더에 `2026-12-28-first-note.md` 처럼 `연도-월-일-제목.md` 이름의 파일을 만들면 됩니다. 글이 하나라도 생기면 상단 메뉴에 **Notes / 글**이 나타납니다.
오늘보다 늦은 날짜를 적은 글은 그 날짜가 될 때까지 나오지 않습니다.

```
---
layout: post
title: "글 제목"
---

여기에 본문을 씁니다. 마크다운을 쓸 수 있습니다.
```

### 파일 올리기
- CV PDF: `assets/files` 폴더에 올리고 `_config.yml` 의 `cv_pdf` 에 경로를 적으면 CV 페이지에 내려받기 버튼이 생깁니다. 예: `cv_pdf: /assets/files/cv.pdf`
- 프로젝트 그림: `assets/images` 폴더에 올리고 `_data/research.yml` 의 `image` 에 경로를 적습니다.

### YAML 파일을 고칠 때 주의할 점
- 들여쓰기는 **스페이스 2칸**입니다. 탭(Tab)은 쓰지 마세요.
- 콜론(`:`)이나 `#`이 들어간 문장은 큰따옴표로 감싸세요. 예: `title: "Part 1: Overview"`
- 사이트가 안 바뀌거나 이상하면 대부분 들여쓰기나 따옴표 문제입니다. 아래 "문제가 생겼을 때"를 보세요.

---

## 2. GitHub Pages에 올리기 (웹 브라우저만으로)

### 2-1. 저장소 만들고 파일 올리기
1. github.com 에 로그인 → `mapthefeather` 조직 화면 → **New repository**
2. 이름을 `mapthefeather.github.io` 로 쓰고(조직 이름 + `.github.io`), **Public** 선택 → **Create repository**
3. **uploading an existing file** 링크를 누르고, 이 폴더 **안의 파일과 폴더를 모두** 끌어다 놓습니다.
   (폴더 자체가 아니라 그 안의 내용물. `_config.yml` 이 저장소 맨 위에 있어야 합니다)
4. 아래 **Commit changes** 버튼을 누릅니다.

### 2-2. Pages 켜기
1. 저장소의 **Settings** → 왼쪽 **Pages**
2. **Source: Deploy from a branch**, **Branch: main**, 폴더 **/(root)** → **Save**
3. 1~2분 뒤 `https://mapthefeather.github.io` 로 접속합니다.

> `_config.yml` 의 `url` 에는 사이트 주소(`https://mapthefeather.github.io`)가 이미 적혀 있습니다. 조직 이름을 바꾸면 함께 고쳐 주세요.
> 저장소 이름을 `.github.io` 가 아닌 다른 이름(예: `portfolio`)으로 만들었다면 주소는 `https://내아이디.github.io/portfolio` 가 되고, `_config.yml` 의 `baseurl` 을 `"/portfolio"` 로 바꿔야 그림과 스타일이 제대로 나옵니다.

---

## 3. 내용 고치기

- **웹에서 바로**: 저장소에서 파일을 누르고 연필(✏️) 아이콘 → 고치기 → **Commit changes**. 1~2분 뒤 사이트에 반영됩니다.
- 모든 수정 기록이 **Commits** 에 남아서 언제든 예전 상태로 되돌릴 수 있습니다.

---

## 4. 문제가 생겼을 때

- 저장소의 **Actions** 탭을 보세요. 빨간 ✕ 가 있으면 눌러서 오류 메시지를 확인합니다. 보통 어느 파일 몇 번째 줄인지 알려 줍니다.
- 고친 내용이 안 보이면 1~2분 기다린 뒤 새로고침(Ctrl+Shift+R / Cmd+Shift+R) 해 보세요.

---

## 5. 내 컴퓨터에서 미리 보기 (선택, 개발자용)

Ruby가 설치되어 있다면:

```bash
bundle install
bundle exec jekyll serve
```

브라우저에서 `http://localhost:4000` 으로 확인합니다.

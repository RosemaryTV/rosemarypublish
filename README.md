# 로즈메리 출판사 블로그 (Rosemary Publisher)

로즈메리 출판사의 공개 블로그입니다. GitHub Pages로 `main` 브랜치 루트에서 바로 서비스됩니다.
빌드 도구나 Jekyll은 쓰지 않습니다. 파일을 그대로 올리면 그대로 열립니다(`.nojekyll`).

- 공개 주소: https://rosemarytv.github.io/rosemarypublish/
- 운영: 레지이지랩(RegEasy Lab)

## 공개 메뉴는 2가지뿐입니다 (2026-12-28 최종 정리)

머리글과 꼬리말의 메뉴, 첫 화면의 메뉴 카드 모두 아래 2가지로만 되어 있습니다.

| 메뉴 | 주소 | 내용 |
|---|---|---|
| 1. 상품 소개글 | `products.html` | 책과 생활용품 소개 글 8편 모음 |
| 2. 도서·교재·동영상 마켓 | 외부 링크 | 레지이지와 연결된 도서·교재·동영상 판매 코너 — 지금은 `https://regeasy.app/store/rose#store-books` |

- ②번 메뉴의 주소는 **`assets/site.js`의 `marketUrl`(한국어) · `marketUrlEn`(영어) 한 곳**에서만 바꿉니다.
  모든 페이지의 마켓 링크(`a[data-market-link]`)가 이 값을 따라갑니다.
  (HTML의 `href`는 자바스크립트를 켜지 않은 경우를 위한 기본값입니다.)
- 영어 화면(`en/`)은 한국어 화면과 같은 2가지 메뉴의 영어판입니다. 영어 화면에는 한글 글자가 0개여야 합니다.
- 첫 화면은 로고 + 한 줄 철학 + 2장의 짧은 메뉴 카드(01 상품 소개글 · 02 도서·교재·동영상 마켓)뿐입니다.

## 파일 구조

```
index.html                         첫 화면 — 로고와 2가지 메뉴 카드
products.html                      상품 소개글 모음 (8편)
posts/2026-12-23-brand-story.html  브랜드 스토리 — 이름과 로고에 담긴 뜻 (숨긴 소개 페이지에서만 연결)
posts/2026-12-20-*.html            도서 소개 글 6편 (『마음의 어휘력』 … 『옥스브리지의 철학 수업』)
posts/2026-12-17-household-goods-three.html   생활용품 세 가지 소개
posts/2026-12-16-redemptive-history-series.html  구속사 시리즈 12권 소개
posts/_template.html               새 글을 쓸 때 복사해서 쓰는 틀 (noindex, 사이트맵에 없음)
en/index.html                      영어 첫 화면
en/products.html                   Product Stories (영어)
about/publisher.html               (숨김) 「준비 중」 안내만 — noindex, nofollow
about/operator.html                (숨김) 「준비 중」 안내만 — noindex, nofollow
en/about/publisher.html            (숨김) Coming soon — noindex, nofollow
en/about/operator.html             (숨김) Coming soon — noindex, nofollow
assets/style.css                   공통 디자인 (딥 네이비 #0A1324 + 샴페인 골드 #D4AF6A)
assets/site.js                     사이트 공통 설정 — ②번 마켓 주소가 있는 한 곳
assets/logo-lockup-line.png        로즈메리 출판사 한 줄 락업 (투명, 금색 정본)
assets/logo-emblem.png             엠블럼만 (투명, 금색)
assets/og-image.png                공유 미리보기 그림 (1200×630, 딥 네이비 바탕)
assets/favicon-32/180/512.png      파비콘·애플 터치 아이콘
assets/books/ · assets/goods/ · assets/covers/   글에 쓰는 사진과 표지
ja/                                (숨김) 일본어 K푸드 글 10편과 목록 — 메뉴에서 내림
sitemap.xml                        공개하는 페이지 13장만 (about/, ja/ 없음)
robots.txt                         사이트맵 안내
```

## 숨긴 것 (지우지 않았습니다)

- `about/publisher.html` · `about/operator.html`과 그 영어판(`en/about/`): 2026-12-28부터
  공개 메뉴·첫 화면 카드·꼬리말·`sitemap.xml`에서 모두 빼고, `<meta name="robots" content="noindex, nofollow">`를
  넣고 내용을 비워 「준비 중」 안내만 표시합니다. 다시 공개할 때는 소개 글을 새로 다듬어 넣습니다.
- `ja/`의 일본어 글 10편과 목록(`ja/index.html`): 어느 메뉴에서도 연결하지 않고
  `sitemap.xml`에서도 빼고, 각 페이지에 `<meta name="robots" content="noindex, nofollow">`를 넣었습니다.
  파일은 그대로 남아 있습니다.
- GitHub Pages는 공개 저장소의 정적 파일을 그대로 내보내므로, 링크·검색 노출을 막은 것이지
  주소를 아는 사람이 직접 열지 못하게 막은 것은 아닙니다. 완전히 가리려면 파일을 지우거나
  저장소를 비공개로 바꿔야 합니다(유료 플랜 필요).

## 새 글 올리는 방법

1. `posts/_template.html`을 복사해 `posts/YYYY-MM-DD-영문-주소.html`로 이름을 바꿉니다.
   (예: `posts/2026-12-29-new-book.html`)
2. 파일 안의 제목·날짜·본문을 채웁니다. 머리글·꼬리말의 2개 메뉴와 `../` 링크는 그대로 두면 됩니다.
   상품 카드(`<ul class="goods">`)는 **글 맨 위(제목·날짜 바로 아래)**에 둡니다. 맨 아래로 옮기지 않습니다.
3. `products.html`의 「상품 소개글」 목록 맨 위에 카드를 하나 더 넣습니다. 카드는 제목·한 줄 요약·링크만 적습니다.
4. `sitemap.xml`에 그 글의 주소를 더합니다.
5. 커밋하고 `main`에 올리면 1분 안팎 뒤 주소에 반영됩니다.

## 디자인 규칙

- 딥 네이비(`#0A1324`) + 샴페인 골드(`#D4AF6A`) 톤, 이모지 0. 어두운 화면(`prefers-color-scheme: dark`)도 함께 맞춰 둡니다.
- 넉넉한 여백, 시스템 글꼴, 둥근 카드, 얇은 골드 테두리.
- 휴대폰 세로 화면(390px)을 먼저 봅니다. 가로로 넘치는 요소를 두지 않습니다.
- 단추·메뉴는 최소 44px 높이를 지킵니다. 좁은 화면에서는 머리글 메뉴 2개가 한 줄 2칸으로 나란히 놓입니다.
- 공통 머리글은 **가운데 큰 금색 로고(누르면 첫 화면으로)** → **그 아래 2개 메뉴 단추** 순서입니다. 모서리의 작은 로고는 두지 않고, 첫 화면·글·준비 중 페이지 어디에도 큰 로고는 머리글 한 곳에만 둡니다.
- 외부 폰트·CDN·스크립트를 쓰지 않습니다. 파일만 있으면 오프라인에서도 열립니다.
- 로즈메리 출판사 로고는 로즈메리 출판사의 이름으로만 씁니다. RegEasy 앱 로고와는 섞지 않습니다.

## 쓰지 않는 것

- 전화번호, 집주소, 사업자등록번호 같은 개인정보·사업자 정보 세부
- 다른 사람의 명단이나 내부 운영 정보
- 이름을 빨간색으로 쓰는 것
- 영어 화면에 한글 글자(영어 화면은 `[가-힣]` 0글자)

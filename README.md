# 로즈메리 퍼블리시 (Rosemary Publish)

책 소개와 읽을거리를 올리는 공개 사이트입니다. GitHub Pages로 `main` 브랜치 루트에서 바로 서비스됩니다.
빌드 도구나 Jekyll은 쓰지 않습니다. 파일을 그대로 올리면 그대로 열립니다(`.nojekyll`).

- 공개 주소: https://rosemarytv.github.io/rosemarypublish/
- 운영: 레지이지랩(RegEasy Lab)

## 파일 구조

```
index.html                                 첫 화면(최신 글 목록 + 소개)
posts/2026-12-16-redemptive-history-series.html   첫 글
posts/2026-12-17-household-goods-three.html   생활용품 세 가지 소개(2026-12-17)
posts/2026-12-20-oxbridge-philosophy-class.html   『옥스브리지의 철학 수업』 도서 소개(2026-12-20)
posts/2026-12-20-seoneulhan-daehwa.html   『서늘한 대화』 도서 소개(2026-12-20)
posts/2026-12-20-gaho.html   『가호』 도서 소개(2026-12-20)
posts/2026-12-20-seneca.html   『세네카, 오늘을 빼앗기고 있는 당신에게』 도서 소개(2026-12-20)
posts/2026-12-20-gongbu-ui-jongmal.html   『공부의 종말』 도서 소개(2026-12-20)
posts/2026-12-20-maeum-ui-eohwiryeok.html   『마음의 어휘력』 도서 소개(2026-12-20)
assets/goods/01~03-*.jpg                   생활용품 소개 글 사진(800×800)
assets/books/oxbridge-philosophy-class.jpg  『옥스브리지의 철학 수업』 실제 표지(1000×1480)
assets/books/seoneulhan-daehwa.jpg  『서늘한 대화』 실제 표지(1000×1499)
assets/books/gaho.jpg  『가호』 실제 표지(1000×1445)
assets/books/seneca.jpg  『세네카, 오늘을 빼앗기고 있는 당신에게』 실제 표지(1000×1566)
assets/books/gongbu-ui-jongmal.jpg  『공부의 종말』 실제 표지(1000×1448)
assets/books/maeum-ui-eohwiryeok.jpg  『마음의 어휘력』 실제 표지(1000×1469)
posts/_template.html                       새 글을 쓸 때 복사해서 쓰는 틀
assets/style.css                           공통 디자인(색·글꼴·카드·단추)
assets/logo-lockup-line.png                로즈메리 출판사 한 줄 락업(투명, 정본)
assets/logo-lockup-line-black.png          같은 락업의 검정 바탕 판
assets/og-image.png                        공유 미리보기 그림(1200×630)
assets/favicon-32/180/512.png              파비콘·애플 터치 아이콘(엠블럼만)
ja/index.html                              일본어 글 목록(2026-12-16 개설)
ja/01-… ~ 10-….html                       일본어 글 10편
assets/ja.css                              일본어 섹션 전용 추가 스타일(기존 한국어 페이지는 읽지 않음)
sitemap.xml                                사이트맵(한국어 2장 + 일본어 11장)
robots.txt                                 사이트맵 안내
```

## 일본어 섹션 (/ja/)

- 주소: https://rosemarytv.github.io/rosemarypublish/ja/
- 글 10편 모두 2026-12-16 공개. 목록은 `ja/index.html`, 글은 `ja/` 아래에 바로 둡니다.
- 첫 화면 머리글의 `日本語` 링크로 들어옵니다. 한국어 화면·글은 그대로 두었습니다.
- 각 글 제목 아래에 PR·AI 고지가 있고, 글 끝에 Amazon 어소시에이트 고지가 있습니다.
- 상품 링크는 아소시에이트 ID를 받기 전까지 `https://www.amazon.co.jp/dp/ASIN/` 일반 상품 링크입니다.
  ID를 받으면 각 글의 `ja-product__link` 주소에 `?tag=…`를 붙입니다.
- 새 일본어 글을 올릴 때는 `ja/` 안의 글 하나를 복사해 제목·본문·상품을 바꾸고
  `ja/index.html` 목록과 `sitemap.xml`에 더합니다.

## 새 글 올리는 방법

1. `posts/_template.html`을 복사해 `posts/YYYY-MM-DD-영문-주소.html` 로 이름을 바꿉니다.
   (예: `posts/2026-12-20-new-book.html`)
2. 파일 안의 제목·날짜·본문을 채웁니다. 머리말의 `../` 링크는 그대로 두면 됩니다.
3. `index.html`의 「글」 목록 맨 위에 카드를 하나 더 넣습니다.
   가장 최근 글이 위로 오게 넣습니다.
4. 커밋하고 `main`에 올리면 1분 안팎 뒤 주소에 반영됩니다.

## 디자인 규칙

- 애플풍(쿠퍼티노) 디자인: 넉넉한 여백, 시스템 글꼴, 흰 라운드 카드, 은은한 그림자, 절제된 파랑 포인트.
- 어두운 화면(`prefers-color-scheme: dark`)도 함께 맞춰 둡니다.
- 휴대폰 세로 화면을 먼저 봅니다. 가로로 넘치는 요소를 두지 않습니다.
- 단추는 최소 44px 높이를 지킵니다.
- 외부 폰트·CDN·스크립트를 쓰지 않습니다. 파일만 있으면 오프라인에서도 열립니다.

## 쓰지 않는 것

- 연락처, 주소, 계정, 비밀번호 같은 개인정보
- 다른 사람의 명단이나 내부 운영 정보
- 이름을 빨간색으로 쓰는 것

/* 로즈메리 출판사 블로그 — 사이트 공통 설정
 *
 * ④번 메뉴 「도서·교재·동영상 마켓」의 주소는 아래 marketUrl 한 곳에서만 바꿉니다.
 * 모든 페이지의 마켓 링크(a[data-market-link])가 이 값을 따라갑니다.
 *   1단계(지금): 레지이지 숍 도서 코너 — https://regeasy.app/store/rose#store-books
 *   2단계(⑤ 전용 판매 분리 /learn/<slug> 완성 후): 아래 주소만 /learn/<주소> 로 바꿉니다.
 */
window.RP_SITE = {
  marketUrl: "https://regeasy.app/store/rose#store-books",
  marketUrlEn: "https://regeasy.app/store/rose?lang=en#store-books"
};

(function () {
  var cfg = window.RP_SITE || {};
  var lang = (document.documentElement.getAttribute("lang") || "ko").toLowerCase();
  var url = lang.indexOf("en") === 0 ? (cfg.marketUrlEn || cfg.marketUrl) : cfg.marketUrl;
  if (!url) return;
  var links = document.querySelectorAll("a[data-market-link]");
  for (var i = 0; i < links.length; i++) {
    links[i].setAttribute("href", url);
  }
})();

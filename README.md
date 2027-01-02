# 네잎클로버전구 쇼핑허브 (`ggultipmo.github.io`)

유튜브 `@ggultipmo` · 틱톡 `@cloverbulbs` · 인스타 `@ggultip_mo` 영상에서 소개한 꿀템을
**네이버 스타일 아이콘 카테고리 + 2열 상품 그리드**로 모아 보는 모바일 퍼스트 정적 사이트입니다.
서버·DB·빌드 도구 없이 GitHub Pages에 그대로 올라갑니다.

## 파일 구성

```
index.html            # 헤더 · 검색바 · 아이콘 카테고리 · 상품 그리드 · 푸터(공정위 고지)
styles.css            # 모바일 퍼스트 스타일 (흰 바탕 + 네이버 그린 #03c75a)
app.js                # 검색 · 카테고리 필터 · 카드 렌더 (바닐라 JS, 의존성 0)
data/products.js      # ★ 상품 데이터 전부 (카테고리 · 상품 목록 · 링크 · 가격)
assets/
  avatar.png          # 네잎클로버전구 로고 (downloads/yt-pfp/option2-bulb-green-clover-v3.png)
  favicon.png / apple-touch-icon.png
  og-cover.png        # Open Graph / 트위터 카드 1200×630
  products/           # 실제 상품 사진 47종 + 전자책 표지 (모두 로컬 호스팅)
robots.txt / sitemap.xml / .nojekyll
```

## 카테고리

아이콘 8개가 모바일에서 **가로 스크롤 한 줄**로 놓여 있고, BEST 탭은
`bestOrder`(지정 상품) → `주방 → 청소 → 생활 → 뷰티 → 반려 → 차량` 순으로 노출됩니다(`app.js`의 `BEST_ORDER`).

| 아이콘 | 키 | 내용 |
|---|---|---|
| 🔥 BEST | `best` | `featured: true` 상품만 (현재 37종) |
| 🍳 주방 | `kitchen` | 키친타월 · 종이호일 · 조리도구 · 위생장갑 + 테팔 프라이팬(네이버) 등 8종 |
| 🧹 청소 | `cleaning` | 매직블럭 · 테이프 클리너 · 배수구 거름망 3종 |
| 🏠 생활 | `living` | 무압박 수면양말 5종(쿠팡: 이지하임 · 양과말 / 네이버: 삭피엔스 · 데일리모먼 부츠형 · 올포홈 아기 풋워머) · 르에단 슬리퍼(네이버) · 세탁시트 · 필터 샤워기 · 건전지 + 네이버 7종(허리보호대 · 독서대 · 요가매트 · 핫팩 · 손난로 보조배터리 2종 · 고체 탈취제) 16종 |
| 💄 뷰티 | `beauty` | 리엔 흑모비책 프로폴리스 크림 염색제 · 씨드비 물 염색 2종(프리미엄 물 염색제 3회분 · 프리미엄 시즌2 물 염색 4회분) · 고운발 명품 크림 · 네이버 겨울 보습 크림 3종(센텔리안24 더 마데카크림 · 이니스프리 그린티 수분크림 · 퓨어케이 D판테놀 시카 리페어 크림) + 썸·호감 첫인상템 3종 10종 |
| 🚗 차량 | `car` | 타이어 관리 3종 |
| 🐾 반려 | `pet` | 강아지 간식 3종 + 고양이 간식 3종 + 마이펫닥터 사료(네이버) 7종 |
| 📄 전자책 | `ebook` | PDF 1호 《2027 가계부·고정비·청년혜택 실전 체크리스트》 5,900원 → `https://litt.ly/cloverbulb` |

검색바 아래 **인기 검색어 칩**(수면양말 · 풋크림 · 키친타월 · 에어프라이어 종이호일 · 이염방지 · 필터 샤워기 · 테이프 클리너 · 매직블럭)을 누르면 바로 검색됩니다.

## 새 상품 추가 (10초 수정)

`data/products.js`의 `window.SHOP_PRODUCTS` 맨 위에 객체 하나를 추가하고 커밋·푸시하면 끝입니다.

```js
{
  id: 'tire-cleaner-bullsone',
  title: '불스원 퍼펙션 휠&타이어 크리너 600ml',
  category: 'car',              // 'kitchen' | 'cleaning' | 'living' | 'beauty' | 'car' | 'pet' | 'ebook'
  featured: true,               // true면 BEST 탭에 노출
  bestOrder: 1,                 // (선택) 숫자가 작을수록 BEST 맨 앞에 노출
  platform: 'coupang',          // 'coupang' | 'naver' | 'kakao' | 'pdf'
  badge: '쿠팡',                // '로켓배송'은 상품 페이지에서 직접 확인된 경우에만
  perks: ['sale'],              // (선택, 카드당 최대 2개) 'sale' 할인중! · 'free' 무료배송 · 'rocket' 로켓배송 · 'point' 적립가능
  priceLabel: '약 5,250원',
  wasPrice: '7,500원',          // 선택
  discount: '30%',              // 선택
  image: 'assets/products/p09_wheel_cleaner.jpg',
  url: 'https://link.coupang.com/a/jR63mxtYDA',
  tags: ['타이어', '휠', '크리너', '차량'],  // 검색 키워드
  updated: '2026-12-29'
}
```

- 검색은 **제목 · 카테고리 · 태그 · 플랫폼(쿠팡/네이버/카카오) · 배지 · 혜택 배지**를 대상으로 즉시 필터링합니다.
- 카드 사진 아래 혜택 배지(`perks`)는 **확인된 것만**: 할인율 기록이 있는 상품 `할인중!`, 배송비 무료가 확인된 상품 `무료배송`, 네이버 상품 `적립가능`(네이버페이 기본 적립 안내). 카드당 최대 2개까지만 보이고, `로켓배송`은 쿠팡 상품 페이지 직접 확인 전까지 넣지 않습니다.
- 상품 사진은 외부 핫링크 대신 `assets/products/`에 내려받아 로컬 호스팅합니다(깨진 이미지 방지).
- 상품 링크는 `target="_blank" rel="sponsored noopener noreferrer"`로 열립니다(쿠팡·네이버 상품).

## 가격·링크 출처

- 2027-01-02 혜택 배지: 외부 페이지 추가 조회 없이 기존 기록만 대조 — `products.js`의 `discount`(할인율) 기록 → `할인중!`, 각 추가 기록의 `무료배송`/`배송비` 확인(삭피엔스·동국제약 센텔리안24·이니스프리·퓨어케이) → `무료배송`, 네이버 상품 → `적립가능`. `로켓배송`은 0종.

- 2026-12-29: 강아지 간식 3종 · 고양이 간식 3종 · 타이어 관리 3종 (`work/리틀리-쿠파스-링크/links_20261229.md`)
- 2026-12-30: 썸·호감 첫인상템 3종 (`work/리틀리-쿠파스-링크/links_20261230.md`)
- 2027-01-01: 주방 조리도구 3종 (`work/리틀리-쿠파스-링크/links_20270101.md`), 주방·청소·생활 10종 (`work/리틀리-쿠파스-링크/links_20270101_expand.md`), 네이버 쇼핑 커넥트 1호 르에단 아치 실내 슬리퍼 (`https://naver.me/GAruU3eV`, 스크린샷 `attachments/2027-01-01/3050-65a188e345684135b511e5c5c34108d2.jpg`), 네이버 쇼핑 커넥트 9종 (`https://naver.me/5If8BaAc` · `FP84Kk38` · `GJZ2t4lH` · `FhuWxSd9` · `xF4iF5Ej` · `xRgexJw8` · `GzdykSUr` · `GfrlH7XQ` · `FvTp2de1`, 각 링크 1회 열어 상품명·가격·리뷰·대표사진 확인)
- 2027-01-02: 수면양말 2종 · 고운발 명품 크림 (`work/리틀리-쿠파스-링크/links_20270102.md`), 네이버 쇼핑 커넥트 6종 (`https://naver.me/GArfO0iW` · `5UVqHvzA` · `GqfyIDoq` · `Grg2dfXj` · `FiPmMTLW` · `GWWCVR08`, 각 링크 1회 열어 상품명·가격·리뷰·대표사진 확인), 쿠팡 파트너스 새치 염색 3종 — 리엔 흑모비책 프로폴리스 크림 염색제 12회분(`https://link.coupang.com/a/jY5d2ZRE2C`) · 씨드비 프리미엄 물 염색제 3회분(`https://link.coupang.com/a/jY43zrT1l6`) · 씨드비 프리미엄 시즌2 물 염색 4회분(`https://link.coupang.com/a/jY45z40zFA`) — 사용자가 보낸 쿠팡 앱 캡처(`attachments/2027-01-02/3104-...jpg` · `3105-...jpg`)의 가격·할인·리뷰·배송 표기 기준, 세 링크 모두 `curl` 302로 `ctag`·`itemId`·`vendorItemId`·`lptag=AF7588538` 일치 확인
- 가격·재고: 2027-01-01 `timing.im` 상품 페이지 + `rankingbox.kr` 쿠팡 베스트(주방용품·생활용품) 1월 1일 기준 / 2027-01-02 `timing.im` + `rankingbox.kr` 쿠팡 베스트(패션잡화·뷰티) 1월 2일 기준, 네이버 6종은 각 상품 페이지(브랜드·스마트스토어) 1월 2일 표시가 기준
- 상품 사진 12종: 2027-01-01 `https://litt.ly/cloverbulb` 공개 페이지에 실제 표시되는 이미지
- 전자책 표지: `work/디지털상품/PDF-01-2027-생활돈관리-체크리스트/thumb_kmong.png`

## 고지

이 사이트의 쿠팡 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
네이버 링크는 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.
표시 가격은 참고용이며 구매 시점에 따라 변동될 수 있습니다.

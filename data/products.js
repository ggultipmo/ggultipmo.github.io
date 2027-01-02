/* ============================================================
   네잎클로버전구 쇼핑허브 — 상품 데이터
   ------------------------------------------------------------
   새 상품 추가는 이 파일만 고치면 끝입니다.
   SHOP_PRODUCTS 배열 맨 위(또는 카테고리 안 원하는 순서)에
   객체 하나를 추가하고 커밋·푸시하면 사이트에 바로 반영돼요.

   필드
   - id         : 고유 문자열 (영문·숫자·하이픈)
   - title      : 상품명 (카드에 2줄까지 표시)
   - category   : 'kitchen' | 'cleaning' | 'living' | 'beauty' | 'car' | 'pet' | 'ebook'
   - featured   : true면 BEST 탭에 노출
   - bestOrder  : (선택) 숫자가 작을수록 BEST 탭 맨 앞에 노출 (없으면 카테고리 순서대로)
   - platform   : 'coupang' | 'naver' | 'kakao' | 'pdf'
   - badge      : 사진 위에 붙는 짧은 배지 (예: '쿠팡', 'PDF 전자책')
                  ※ '로켓배송'은 상품 페이지에서 직접 확인된 경우에만 쓸 것
   - perks      : (선택) 사진 아래쪽 혜택 알약 배지, 최대 2개까지 표시
                  'sale'(할인중!) · 'free'(무료배송) · 'rocket'(로켓배송) · 'point'(적립가능)
                  ※ 실제로 확인된 혜택만: 할인율 기록(sale) · 배송비 무료 확인(free) ·
                    로켓배송은 쿠팡 상품 페이지 직접 확인 시에만(rocket) ·
                    point는 네이버페이 기본 적립 안내(네이버 상품)
   - priceLabel : '약 5,250원' 형태 (확인 시점 가격)
   - wasPrice   : (선택) 정가 '7,500원'
   - discount   : (선택) 할인율 '30%'
   - image      : assets/products/... 경로 (실제 상품 사진, 직접 호스팅)
   - url        : 실제 제휴 단축 링크 (쿠팡 파트너스 등)
   - tags       : 검색용 키워드 배열
   - note       : (선택) 카드 하단 한 줄 안내
   - fit        : (선택) 'contain'이면 사진을 잘라내지 않고 전체 표시
   - updated    : 가격 확인일 'YYYY-MM-DD'

   BEST 탭 순서는 app.js의 BEST_ORDER
   (kitchen → cleaning → living → beauty → pet → car) 로 정해집니다.
   ============================================================ */

window.SHOP_CATEGORIES = [
  { key: 'best',     label: 'BEST',  emoji: '🔥', tint: '#fff1e6', title: 'BEST 인기 꿀템' },
  { key: 'kitchen',  label: '주방',  emoji: '🍳', tint: '#fff3e0', title: '주방 · 살림 인기템' },
  { key: 'cleaning', label: '청소',  emoji: '🧹', tint: '#e6f4fd', title: '청소 · 세척 인기템' },
  { key: 'living',   label: '생활',  emoji: '🏠', tint: '#e9f9ef', title: '생활 · 리빙 인기템' },
  { key: 'beauty',   label: '뷰티',  emoji: '💄', tint: '#ffeef4', title: '뷰티 · 썸·호감 첫인상템' },
  { key: 'car',      label: '차량',  emoji: '🚗', tint: '#edf0f7', title: '차량 · 타이어 관리' },
  { key: 'pet',      label: '반려',  emoji: '🐾', tint: '#fff5dc', title: '반려 · 강아지·고양이 간식' },
  { key: 'ebook',    label: '전자책', emoji: '📄', tint: '#eef1f7', title: '전자책 · 직접 만든 PDF' }
];

window.SHOP_PLATFORMS = {
  coupang: '쿠팡',
  naver: '네이버',
  kakao: '카카오',
  pdf: '전자책 PDF'
};

window.SHOP_PRODUCTS = [
  /* ---------- 주방 (2027-01-01 확인) ---------- */
  {
    id: 'towel-comet-clean-150',
    title: '코멧 깨끗한 천연펄프 2겹 키친타월 150매',
    category: 'kitchen',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 6,990원',
    image: 'assets/products/p16_kitchen_towel.png',
    url: 'https://link.coupang.com/a/jWPAt6ykwe',
    tags: ['키친타월', '키친타올', '주방타월', '주방타올', '종이타월', '종이행주', '천연펄프', '2겹', '150매', '대용량', '코멧', '주방', '살림', '주방용품'],
    note: '150매×8롤 · 주방용품 1위',
    updated: '2027-01-01'
  },
  {
    id: 'airfryer-liner-comet',
    title: '코멧 에어프라이어 종이호일 대형 23cm 150매',
    category: 'kitchen',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 6,990원',
    image: 'assets/products/p17_airfryer_liner.jpg',
    url: 'https://link.coupang.com/a/jWPCe4MggK',
    tags: ['에어프라이어', '에어프라이어용', '종이호일', '호일', '유산지', '원형', '23cm', '150매', '대용량', '코멧', '주방', '살림', '설거지'],
    note: '원형 접시형 150매 · 리뷰 6,300+',
    updated: '2027-01-01'
  },
  {
    id: 'spatula-lilive-silicone-set',
    title: 'lilive 실리콘 조리도구 4종세트',
    category: 'kitchen',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 8,720원',
    wasPrice: '9,531원',
    discount: '9%',
    image: 'assets/products/p13_silicone_spatula.jpg',
    url: 'https://link.coupang.com/a/jWNhFQbZIa',
    tags: ['실리콘', '주걱', '뒤집개', '국자', '스파츌라', '조리도구', '조리도구세트', '키친툴', '프라이팬', '코팅팬', '주방', '살림', 'lilive'],
    note: '뒤집개·국자·주걱·요리스푼 4종 · 걸이 구멍',
    updated: '2027-01-01'
  },
  {
    id: 'hooks-comet-s-hook',
    title: '코멧 다용도 고정형 S자 고리 12개',
    category: 'kitchen',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 2,220원',
    wasPrice: '2,363원',
    discount: '6%',
    image: 'assets/products/p14_kitchen_hooks.jpg',
    url: 'https://link.coupang.com/a/jWNjpZVKyi',
    tags: ['S자고리', 'S자 고리', 'S고리', '후크', '고리', '주방후크', '프라이팬걸이', '걸이', '정리', '수납', '코멧', '주방', '살림'],
    note: '12개 · 1개당 약 185원',
    updated: '2027-01-01'
  },
  {
    id: 'scrubber-tamsa-disposable',
    title: '탐사 뽑아쓰는 일회용 세제 수세미 40매×2팩',
    category: 'kitchen',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 7,310원',
    image: 'assets/products/p19_disposable_scrubber.jpg',
    url: 'https://link.coupang.com/a/jWPF7tRpam',
    tags: ['수세미', '일회용수세미', '뽑아쓰는수세미', '세제수세미', '설거지', '설거지용', '행주', '위생', '일회용', '탐사', '주방', '살림'],
    note: '뽑아쓰는 일회용 · 40매×2팩',
    updated: '2027-01-01'
  },
  {
    id: 'gloves-comet-food',
    title: '코멧 손이 편한 위생장갑 500개입',
    category: 'kitchen',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 5,280원',
    image: 'assets/products/p18_food_gloves.jpg',
    url: 'https://link.coupang.com/a/jWPD7kvggC',
    tags: ['위생장갑', '비닐장갑', '음식용장갑', '일회용장갑', '주방장갑', '김장', '500매', '500개입', '코멧', '주방', '살림'],
    note: '500매 · 주방용품 베스트 2위',
    updated: '2027-01-01'
  },
  {
    id: 'spoonrest-easy-sili',
    title: '이지실리 실리콘 조리도구 국자 받침대',
    category: 'kitchen',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 4,000원',
    image: 'assets/products/p15_spoon_rest.jpg',
    url: 'https://link.coupang.com/a/jWNlMFRYDA',
    tags: ['국자받침대', '주걱받침대', '받침대', '스푼레스트', '실리콘', '조리도구', '거치대', '주방', '프라이팬', '살림', '이지실리'],
    note: '조리대 위 국자·주걱·뚜껑 받침',
    updated: '2027-01-01'
  },
  {
    id: 'fryingpan-tefal-delfini-24',
    title: '테팔 인덕션 티타늄 1X 델피니 프라이팬 24cm',
    category: 'kitchen',
    featured: true,
    bestOrder: 2,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 30,900원',
    wasPrice: '43,900원',
    discount: '29%',
    image: 'assets/products/naver-fryingpan-tefal.jpg',
    url: 'https://naver.me/GzdykSUr',
    tags: ['프라이팬', '후라이팬', '인덕션프라이팬', '인덕션', '테팔', '티타늄1X', '델피니', '24cm', '열센서', '코팅팬', '주방', '살림', '조리도구'],
    note: '★ 4.81 · 리뷰 6,358 · 인덕션 겸용',
    updated: '2027-01-01'
  },

  /* ---------- 청소 (2027-01-01 확인) ---------- */
  {
    id: 'magic-block-clean',
    title: '깔끔한 매직블럭 주방·욕실 청소 스펀지',
    category: 'cleaning',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 5,740원',
    wasPrice: '7,460원',
    discount: '23%',
    image: 'assets/products/p20_magic_block.jpg',
    url: 'https://link.coupang.com/a/jWPHIou2oe',
    tags: ['매직블럭', '청소스펀지', '멜라민', '지우개', '찌든때', '주방청소', '욕실청소', '싱크대', '스펀지', '청소', '살림'],
    note: '물만 묻혀 찌든때 제거 · 23% 할인',
    updated: '2027-01-01'
  },
  {
    id: 'tape-cleaner-comet-set',
    title: '코멧 사선컷팅 테이프 클리너 3단 핸들 + 리필 7개',
    category: 'cleaning',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 11,990원',
    image: 'assets/products/p21_tape_cleaner.png',
    url: 'https://link.coupang.com/a/jWPJyjcD9g',
    tags: ['테이프클리너', '돌돌이', '먼지제거', '먼지클리너', '침대청소', '옷먼지', '소파청소', '사선컷팅', '리필', '3단', '코멧', '청소', '살림'],
    note: '3단 핸들 + 거치대 + 리필 7개 세트',
    updated: '2027-01-01'
  },
  {
    id: 'drain-strainer-comet',
    title: '코멧 싱크대 배수구 거름망 500매',
    category: 'cleaning',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 5,990원',
    image: 'assets/products/p22_drain_strainer.jpg',
    url: 'https://link.coupang.com/a/jWPWusFp8u',
    tags: ['배수구', '배수구거름망', '싱크대거름망', '음식물거름망', '배수구망', '주방청소', '싱크대', '500매', '코멧', '청소', '살림'],
    note: '500매 · 주방용품 베스트 28위',
    updated: '2027-01-01'
  },

  /* ---------- 생활 · 수면양말 (2027-01-02 확인) ---------- */
  {
    id: 'sleepsocks-ezihaim-4p',
    title: '이지하임 4켤레 무압박 수면양말 세트',
    category: 'living',
    featured: true,
    bestOrder: 1,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 7,900원',
    image: 'assets/products/p26_sleep_socks_ezhaim.png',
    url: 'https://link.coupang.com/a/jYogoOwY0q',
    tags: ['수면양말', '수면 양말', '무압박', '무압박수면양말', '양말', '겨울양말', '보온양말', '털양말', '털빠짐없는', '남녀공용', '이지하임', '4켤레', '4P', '세트', '발목', '겨울', '생활', '리빙'],
    note: '패션잡화 베스트 2위 · 4켤레 세트 · TOP10',
    updated: '2027-01-02'
  },
  {
    id: 'sleepsocks-yang-4p',
    title: '양과말 털빠짐없는 무압박 수면양말 4P',
    category: 'living',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 7,800원',
    image: 'assets/products/p27_sleep_socks_yang.png',
    url: 'https://link.coupang.com/a/jYoiK5G0iW',
    tags: ['수면양말', '수면 양말', '무압박', '무압박수면양말', '양말', '겨울양말', '보온양말', '털양말', '털빠짐없는', '양과말', '4P', '4켤레', '세트', '발목', '겨울', '생활', '리빙'],
    note: '★ 4.5 · 리뷰 343 · 패션잡화 베스트 10위',
    updated: '2027-01-02'
  },

  {
    id: 'sleepsocks-sockpiens-4p',
    title: '삭피엔스 헤비볼륨 무압박 롱 수면양말 4켤레',
    category: 'living',
    featured: true,
    bestOrder: 1,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'free'],
    priceLabel: '약 12,900원',
    wasPrice: '24,900원',
    discount: '48%',
    image: 'assets/products/naver-sleepsocks-sockpiens.jpg',
    url: 'https://naver.me/GArfO0iW',
    tags: ['수면양말', '수면 양말', '무압박수면양말', '무압박', '롱수면양말', '장목양말', '헤비볼륨', '양털양말', '임산부양말', '수족냉증', '방한양말', '삭피엔스', '4켤레', '국산', '겨울양말', '생활', '리빙'],
    note: '★ 4.82 · 리뷰 1,262 · 국산 · 무료배송',
    updated: '2027-01-02'
  },
  {
    id: 'bootsocks-dailymoment',
    title: '데일리모먼 무압박 양털 부츠 수면양말',
    category: 'living',
    featured: true,
    bestOrder: 1,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 4,500원',
    wasPrice: '7,000원',
    discount: '35%',
    image: 'assets/products/naver-bootsocks-dailymoment.jpg',
    url: 'https://naver.me/GqfyIDoq',
    tags: ['수면양말', '수면 양말', '부츠수면양말', '양털양말', '무압박수면양말', '무압박', '수족냉증', '임산부양말', '방한양말', '미끄럼방지', '롱수면양말', '데일리모먼', '겨울양말', '생활', '리빙'],
    note: '★ 4.78 · 리뷰 310 · 부츠형 · 배송비 3,000원',
    updated: '2027-01-02'
  },
  {
    id: 'footwarmer-allforhome-baby',
    title: '올포홈 아기 풋워머 양털 수면 발토시',
    category: 'living',
    featured: true,
    bestOrder: 1,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 14,900원',
    wasPrice: '21,800원',
    discount: '31%',
    image: 'assets/products/naver-footwarmer-allforhome.jpg',
    url: 'https://naver.me/5UVqHvzA',
    tags: ['아기풋워머', '풋워머', '아기양말', '유아양말', '신생아양말', '발토시', '발워머', '수면양말', '겨울양말', '아기겨울', '올포홈', '국산', '스트링', '생활', '리빙'],
    note: '★ 4.92 · 리뷰 5,179 · 아기·유아 · 배송비 3,000원',
    updated: '2027-01-02'
  },

  /* ---------- 생활 (2027-01-01 확인) ---------- */
  {
    id: 'slipper-ledan-arch',
    title: '르에단 아치 실내 슬리퍼 거실 실내화',
    category: 'living',
    featured: true,
    bestOrder: 1,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 7,600원',
    wasPrice: '9,900원',
    discount: '23%',
    image: 'assets/products/naver-arch-slipper.jpg',
    url: 'https://naver.me/GAruU3eV',
    tags: ['슬리퍼', '실내슬리퍼', '실내화', '거실화', '아치슬리퍼', '아치', '르에단', '족저근막염', '사무실슬리퍼', '사무실', '실내용', '발편한슬리퍼', '생활', '리빙'],
    note: '★ 4.83 · 리뷰 500 · 족저근막염·사무실',
    updated: '2027-01-01'
  },
  {
    id: 'laundry-sheet-comet',
    title: '코멧 홈 이염방지 세탁시트 200매',
    category: 'living',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 8,990원',
    image: 'assets/products/p23_laundry_sheet.jpg',
    url: 'https://link.coupang.com/a/jWPOCWy55o',
    tags: ['이염방지', '이염방지시트', '이염방지세탁시트', '세탁시트', '빨래', '세탁', '물빠짐', '색깔옷', '흰옷', '드럼세탁기', '통돌이', '200매', '코멧', '생활', '살림'],
    note: '200매 · 생활용품 베스트 33위',
    updated: '2027-01-01'
  },
  {
    id: 'shower-filter-comet',
    title: '코멧 홈 파워수압 필터 샤워기 + 필터 2개',
    category: 'living',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 6,290원',
    image: 'assets/products/p24_filter_shower.jpg',
    url: 'https://link.coupang.com/a/jWPQqIoNJ6',
    tags: ['샤워기', '필터샤워기', '샤워기필터', '수압상승', '물때', '염소제거', '녹물', '욕실', '코멧', '생활', '살림'],
    note: '본품+필터 2개입 · 생활용품 27위',
    updated: '2027-01-01'
  },
  {
    id: 'battery-energizer-aa',
    title: '에너자이저 맥스 AA 건전지 8개입 × 5팩',
    category: 'living',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 21,960원',
    wasPrice: '29,687원',
    discount: '26%',
    image: 'assets/products/p25_aa_battery.jpg',
    url: 'https://link.coupang.com/a/jWPSA7R08q',
    tags: ['건전지', 'AA건전지', 'AA', '에너자이저', '맥스', '알카라인', '대용량', '40알', '장난감', '도어락', '리모컨', '생활', '살림'],
    note: '총 40알 · 생활용품 베스트 6위',
    updated: '2027-01-01'
  },
  {
    id: 'belt-goodstouch-7700',
    title: '굿스터치 허리보호대 허리복대 의료용 7700',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 34,900원',
    wasPrice: '64,000원',
    discount: '45%',
    image: 'assets/products/naver-belt-goodstouch.jpg',
    url: 'https://naver.me/5If8BaAc',
    tags: ['허리보호대', '허리복대', '복대', '허리지지대', '의료용보호대', '의료용지지대', '디스크', '허리디스크', '허리통증', '요통', '굿스터치', '7700', '자세교정', '생활', '건강'],
    note: '★ 4.76 · 리뷰 33,951 · 의료용 지지대',
    updated: '2027-01-01'
  },
  {
    id: 'bookstand-norit-pr02a',
    title: '노르잇 투명독서대 높이조절 아크릴 PR02A',
    category: 'living',
    featured: true,
    bestOrder: 3,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 54,800원',
    wasPrice: '65,000원',
    discount: '15%',
    image: 'assets/products/naver-bookstand-norit.jpg',
    url: 'https://naver.me/GfrlH7XQ',
    tags: ['독서대', '북스탠드', '투명독서대', '아크릴독서대', '높이조절독서대', '각도조절', '책받침대', '책거치대', '노르잇', 'PR02A', '공부', '수험생', '책상', '생활'],
    note: '★ 4.9 · 리뷰 18,412 · 높이·각도 조절',
    updated: '2027-01-01'
  },
  {
    id: 'yogamat-aleaf-20mm',
    title: '아리프 NBR 요가매트 스탠다드 20mm',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 22,900원',
    wasPrice: '28,600원',
    discount: '19%',
    image: 'assets/products/naver-yogamat-aleaf.jpg',
    url: 'https://naver.me/FhuWxSd9',
    tags: ['요가매트', '홈트', '홈트레이닝', '운동매트', '스트레칭매트', 'NBR요가매트', '두꺼운요가매트', '층간소음', '필라테스', '20mm', '아리프', '아침운동', '생활', '운동'],
    note: '★ 4.71 · 리뷰 8,287 · 보관밴드 포함',
    updated: '2027-01-01'
  },
  {
    id: 'hotpack-myahot-160g',
    title: '마이핫 보온대 대용량 군용 핫팩 160g 50개',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 37,500원',
    wasPrice: '54,000원',
    discount: '30%',
    image: 'assets/products/naver-hotpack-160g.jpg',
    url: 'https://naver.me/FP84Kk38',
    tags: ['핫팩', '손난로', '일회용핫팩', '군용핫팩', '대용량핫팩', '마이핫', '보온대', '160g', '50개', '겨울', '방한', '군인핫팩', '생활'],
    note: '★ 4.92 · 리뷰 9,484 · 1개당 750원',
    updated: '2027-01-01'
  },
  {
    id: 'handwarmer-kakao-chun',
    title: '카카오프렌즈 손난로 보조배터리 춘식이',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 35,900원',
    wasPrice: '45,000원',
    discount: '20%',
    image: 'assets/products/naver-handwarmer-chun.jpg',
    url: 'https://naver.me/GJZ2t4lH',
    tags: ['손난로', '보조배터리', '카카오프렌즈', '춘식이', '충전식손난로', '5000mAh', '3단계온열', 'USB-C', '겨울', '선물', '생활'],
    note: '★ 4.85 · 리뷰 3,950 · 노란 후드 · 5000mAh',
    updated: '2027-01-01'
  },
  {
    id: 'handwarmer-kakao-rion',
    title: '카카오프렌즈 손난로 보조배터리 라이언',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 35,900원',
    wasPrice: '45,000원',
    discount: '20%',
    image: 'assets/products/naver-handwarmer-rion.jpg',
    url: 'https://naver.me/xF4iF5Ej',
    tags: ['손난로', '보조배터리', '카카오프렌즈', '라이언', '충전식손난로', '5000mAh', '3단계온열', 'USB-C', '겨울', '선물', '생활'],
    note: '★ 4.85 · 리뷰 3,950 · 네이비 패딩 · 5000mAh',
    updated: '2027-01-01'
  },
  {
    id: 'deodorizer-piev-airwasher',
    title: '피에브 에어워셔 고체 탈취제 피톤치드 250g',
    category: 'living',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 19,800원',
    wasPrice: '36,000원',
    discount: '45%',
    image: 'assets/products/naver-deodorizer-piev.jpg',
    url: 'https://naver.me/FvTp2de1',
    tags: ['탈취제', '고체탈취제', '방향제', '화장실탈취제', '냄새제거', '실내탈취', '옷장', '신발장', '피톤치드', '피에브', '에어워셔', '250g', '생활'],
    note: '★ 4.72 · 리뷰 46,599 · 화장실·옷장용',
    updated: '2027-01-01'
  },

  /* ---------- 뷰티 · 겨울 보습 크림 (2027-01-02 확인) ---------- */
  {
    id: 'madecacream-centellian24',
    title: '동국제약 센텔리안24 더 마데카크림 세트',
    category: 'beauty',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['free', 'point'],
    priceLabel: '약 62,900원',
    image: 'assets/products/naver-madecacream-centellian.jpg',
    url: 'https://naver.me/Grg2dfXj',
    tags: ['마데카크림', '더마데카크림', '센텔리안24', '동국제약', '보습크림', '주름개선', '병풀크림', '시카', '수분크림', '기초화장품', '크림세트', '겨울보습', '뷰티', '스킨케어'],
    note: '★ 4.87 · 리뷰 2.2만 · 45ml×6+15ml×4 · 무료배송',
    updated: '2027-01-02'
  },
  {
    id: 'cream-innisfree-greentea-80',
    title: '이니스프리 그린티 씨드 수분크림 80ml 2개',
    category: 'beauty',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'free'],
    priceLabel: '약 50,920원',
    wasPrice: '76,000원',
    discount: '33%',
    image: 'assets/products/naver-cream-innisfree.jpg',
    url: 'https://naver.me/FiPmMTLW',
    tags: ['이니스프리', '그린티', '수분크림', '보습크림', '그린티씨드', '히알루론산', '속건조', '겨울크림', '기초화장품', '80ml', '2개', '더블구성', '뷰티', '스킨케어'],
    note: '★ 4.86 · 리뷰 42,401 · 80ml×2 · 무료배송',
    updated: '2027-01-02'
  },
  {
    id: 'cream-purek-panthenol-80',
    title: '퓨어케이 D판테놀 10% 시카 리페어 크림 80ml',
    category: 'beauty',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'free'],
    priceLabel: '약 19,900원',
    wasPrice: '29,900원',
    discount: '33%',
    image: 'assets/products/naver-cream-purek.jpg',
    url: 'https://naver.me/GWWCVR08',
    tags: ['퓨어케이', '판테놀크림', 'D판테놀', '시카크림', '리페어크림', '피부장벽', '홍조', '진정크림', '보습크림', '트러블', '80ml', '뷰티', '스킨케어'],
    note: '★ 4.77 · 리뷰 3,153 · 무료배송',
    updated: '2027-01-02'
  },

  /* ---------- 뷰티 · 겨울 발 보습 (2027-01-02 확인) ---------- */
  {
    id: 'footcream-gowunbal-110g',
    title: '고운발 명품 크림 110g',
    category: 'beauty',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 5,490원',
    image: 'assets/products/p28_foot_cream_gowunbal.jpg',
    url: 'https://link.coupang.com/a/jYokFIBnCC',
    tags: ['고운발', '명품고운발', '풋크림', '발크림', '발 보습', '발보습', '보습크림', '발뒤꿈치', '뒤꿈치', '각질', '크림', '웰빙헬스', '발관리', '면양말', '겨울', '뷰티', '생활'],
    note: '★ 5.0 · 리뷰 3.1만 · 뷰티 베스트 3위',
    updated: '2027-01-02'
  },

  /* ---------- 뷰티 · 썸·호감 첫인상템 (2026-12-30 확인) ---------- */
  {
    id: 'handcream-wdressroom',
    title: '더블유드레스룸 퍼퓸 핸드크림 97 에이프릴코튼 50ml',
    category: 'beauty',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 5,500원',
    wasPrice: '12,000원',
    discount: '54%',
    image: 'assets/products/p10_handcream.jpg',
    url: 'https://link.coupang.com/a/jTJ3n1rsQK',
    tags: ['핸드크림', '핸드 크림', '보습', '퍼퓸', '향수', '코튼', '썸', '호감', '첫인상', '더블유드레스룸', '뷰티', '선물'],
    updated: '2026-12-30'
  },
  {
    id: 'lipbalm-vaseline',
    title: '바세린 립테라피 스틱 오리지널 4.8g',
    category: 'beauty',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 2,380원',
    image: 'assets/products/p11_lipbalm.jpg',
    url: 'https://link.coupang.com/a/jTJ48ppt2O',
    tags: ['립밤', '립테라피', '바세린', '보습', '입술', '썸', '호감', '첫인상', '뷰티', '남자립밤'],
    updated: '2026-12-30'
  },
  {
    id: 'book-talk-cover',
    title: '말투 하나 바꿨을 뿐인데 (리커버 에디션)',
    category: 'beauty',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 11,700원',
    wasPrice: '13,000원',
    discount: '10%',
    image: 'assets/products/p12_book.jpg',
    url: 'https://link.coupang.com/a/jTJ6NZCdwW',
    tags: ['책', '말투', '대화법', '심리', '인간관계', '썸', '호감', '첫인상', '자기계발', '베스트셀러'],
    updated: '2026-12-30'
  },

  /* ---------- 차량 · 타이어 관리 (2026-12-29 확인) ---------- */
  {
    id: 'tire-cleaner-bullsone',
    title: '불스원 퍼펙션 휠&타이어 크리너 600ml',
    category: 'car',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 5,250원',
    wasPrice: '7,500원',
    discount: '30%',
    image: 'assets/products/p09_wheel_cleaner.jpg',
    url: 'https://link.coupang.com/a/jR63mxtYDA',
    tags: ['타이어', '타이어크리너', '휠', '휠크리너', '세정제', '크리너', '불스원', '차량', '자동차', '셀프세차'],
    updated: '2026-12-29'
  },
  {
    id: 'tire-inflator-aurinex',
    title: '아우리넥스 휴대용 타이어 공기압 주입기',
    category: 'car',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 21,900원',
    wasPrice: '57,900원',
    discount: '62%',
    image: 'assets/products/p08_tire_inflator.jpg',
    url: 'https://link.coupang.com/a/jR6ZR3VPiu',
    tags: ['타이어', '공기압', '주입기', '에어펌프', '펑크', '휴대용', '아우리넥스', '차량', '자동차', '셀프정비'],
    updated: '2026-12-29'
  },
  {
    id: 'tire-dressing-hwaring',
    title: '훠링 고광택 타이어 광택제 650ml',
    category: 'car',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 8,130원',
    wasPrice: '8,750원',
    discount: '7%',
    image: 'assets/products/p07_tire_dressing.jpg',
    url: 'https://link.coupang.com/a/jR6YdGHrJQ',
    tags: ['타이어', '타이어광택', '광택제', '드레싱', '코팅', '훠링', '차량', '자동차'],
    updated: '2026-12-29'
  },

  /* ---------- 반려 · 강아지 간식 (2026-12-29 확인) ---------- */
  {
    id: 'dog-jerky-goodday',
    title: '굿데이 오리가슴살 육포 스틱 300g',
    category: 'pet',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 8,800원',
    wasPrice: '13,500원',
    discount: '35%',
    image: 'assets/products/p02_dog_jerky.jpg',
    url: 'https://link.coupang.com/a/jR6D4e3Yf6',
    tags: ['강아지', '강아지간식', '간식', '육포', '오리가슴살', '굿데이', '반려견', '개간식'],
    updated: '2026-12-29'
  },
  {
    id: 'dog-dental-drpetra',
    title: '닥터페트라 허니콤 덴탈플러스껌 28개',
    category: 'pet',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 23,600원',
    wasPrice: '36,000원',
    discount: '34%',
    image: 'assets/products/p01_dog_dental.jpg',
    url: 'https://link.coupang.com/a/jR6B8Cbciq',
    tags: ['강아지', '강아지간식', '간식', '덴탈껌', '치석', '구강', '닥터페트라', '허니콤', '반려견'],
    updated: '2026-12-29'
  },
  {
    id: 'dog-treat-tamsa',
    title: '탐사 동결건조 닭가슴살 트릿 240g',
    category: 'pet',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    priceLabel: '약 12,130원',
    wasPrice: '18,590원',
    image: 'assets/products/p03_dog_freeze.jpg',
    url: 'https://link.coupang.com/a/jR6FKDWN9o',
    tags: ['강아지', '강아지간식', '간식', '동결건조', '닭가슴살', '트릿', '탐사', '반려견'],
    updated: '2026-12-29'
  },

  /* ---------- 반려 · 고양이 간식 (2026-12-29 확인) ---------- */
  {
    id: 'cat-churu-petresearch',
    title: '펫리서치 짜먹는 츄 90개 (참치·연어·닭고기)',
    category: 'pet',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 12,960원',
    wasPrice: '17,960원',
    discount: '28%',
    image: 'assets/products/p04_cat_churu.jpg',
    url: 'https://link.coupang.com/a/jR6Hmf6Uy4',
    tags: ['고양이', '고양이간식', '간식', '짜먹는 츄', '츄르', '펫리서치', '참치', '연어', '닭고기', '반려묘'],
    updated: '2026-12-29'
  },
  {
    id: 'cat-treat-posiraegi',
    title: '뽀시래기 동결건조 큐브 트릿 북어 85g',
    category: 'pet',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 12,990원',
    wasPrice: '15,200원',
    discount: '15%',
    image: 'assets/products/p05_cat_freeze.jpg',
    url: 'https://link.coupang.com/a/jR6I0hhJD2',
    tags: ['고양이', '고양이간식', '간식', '동결건조', '북어', '트릿', '뽀시래기', '반려묘'],
    updated: '2026-12-29'
  },
  {
    id: 'cat-dental-greenies',
    title: '그리니즈 필라인 구강관리 스낵 참치 130g',
    category: 'pet',
    featured: false,
    platform: 'coupang',
    badge: '쿠팡',
    perks: ['sale'],
    priceLabel: '약 7,330원',
    wasPrice: '8,250원',
    discount: '11%',
    image: 'assets/products/p06_cat_dental.jpg',
    url: 'https://link.coupang.com/a/jR6KxIGgBE',
    tags: ['고양이', '고양이간식', '간식', '그리니즈', '구강', '치석', '참치', '덴탈', '반려묘'],
    updated: '2026-12-29'
  },
  {
    id: 'dogfood-mypet-signature2',
    title: '마이펫닥터 시그니처 2.0 강아지사료 눈+눈물 1kg',
    category: 'pet',
    featured: true,
    platform: 'naver',
    badge: '네이버',
    perks: ['sale', 'point'],
    priceLabel: '약 21,800원',
    wasPrice: '36,300원',
    discount: '39%',
    image: 'assets/products/naver-dogfood-mypet.jpg',
    url: 'https://naver.me/xRgexJw8',
    tags: ['강아지사료', '강아지', '사료', '저알러지', '가수분해', '처방식', '눈물사료', '눈물자국', '마이펫닥터', '시그니처2.0', '티어스컨트롤', '1kg', '반려견', '펫'],
    note: '★ 4.83 · 리뷰 87,875 · 눈+눈물 처방식',
    updated: '2027-01-01'
  },

  /* ---------- 전자책 (직접 만든 PDF) ---------- */
  {
    id: 'ebook-01-2027-checklist',
    title: '2027 가계부·고정비·청년혜택 실전 체크리스트',
    category: 'ebook',
    featured: false,
    platform: 'pdf',
    badge: 'PDF 전자책',
    priceLabel: '5,900원',
    image: 'assets/products/ebook1.jpg',
    url: 'https://litt.ly/cloverbulb',
    tags: ['전자책', 'pdf', '가계부', '고정비', '청년혜택', '체크리스트', '2027', '생활돈', '절약', '환급'],
    note: 'A4 25쪽 · 체크리스트 10종 · 결제 후 바로 다운로드',
    fit: 'contain',
    updated: '2026-12-29'
  }
];

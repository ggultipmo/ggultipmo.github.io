/* ============================================================
   네잎클로버전구 쇼핑허브 — 상품 데이터
   ------------------------------------------------------------
   새 상품 추가는 이 파일만 고치면 끝입니다.
   SHOP_PRODUCTS 배열 맨 위(또는 카테고리 안 원하는 순서)에
   객체 하나를 추가하고 커밋·푸시하면 사이트에 바로 반영돼요.

   필드
   - id         : 고유 문자열 (영문·숫자·하이픈)
   - title      : 상품명 (카드에 2줄까지 표시)
   - category   : 'car' | 'beauty' | 'pet' | 'living' | 'ebook'
   - featured   : true면 BEST 탭에 노출
   - platform   : 'coupang' | 'naver' | 'kakao' | 'pdf'
   - badge      : 사진 위에 붙는 짧은 배지 (예: '쿠팡', 'PDF 전자책')
                  ※ '로켓배송'은 상품 페이지에서 직접 확인된 경우에만 쓸 것
   - priceLabel : '약 5,250원' 형태 (확인 시점 가격)
   - wasPrice   : (선택) 정가 '7,500원'
   - discount   : (선택) 할인율 '30%'
   - image      : assets/products/... 경로 (실제 상품 사진, 직접 호스팅)
   - url        : 실제 제휴 단축 링크 (쿠팡 파트너스 등)
   - tags       : 검색용 키워드 배열
   - note       : (선택) 카드 하단 한 줄 안내
   - fit        : (선택) 'contain'이면 사진을 잘라내지 않고 전체 표시
   - updated    : 가격 확인일 'YYYY-MM-DD'
   ============================================================ */

window.SHOP_CATEGORIES = [
  { key: 'best',   label: 'BEST',   emoji: '🔥', tint: '#fff1e6', title: 'BEST 인기 꿀템' },
  { key: 'car',    label: '차량',   emoji: '🚗', tint: '#eaf3ff', title: '차량 · 타이어 관리' },
  { key: 'beauty', label: '뷰티',   emoji: '💄', tint: '#ffeef4', title: '뷰티 · 썸·호감 첫인상템' },
  { key: 'pet',    label: '반려',   emoji: '🐾', tint: '#fff5dc', title: '반려 · 강아지·고양이 간식' },
  { key: 'living', label: '살림',   emoji: '🍳', tint: '#e9f9ef', title: '살림' },
  { key: 'ebook',  label: '전자책', emoji: '📄', tint: '#eef1f7', title: '전자책 · 직접 만든 PDF' }
];

window.SHOP_PLATFORMS = {
  coupang: '쿠팡',
  naver: '네이버',
  kakao: '카카오',
  pdf: '전자책 PDF'
};

window.SHOP_PRODUCTS = [
  /* ---------- 차량 · 타이어 관리 (2026-12-29 확인) ---------- */
  {
    id: 'tire-cleaner-bullsone',
    title: '불스원 퍼펙션 휠&타이어 크리너 600ml',
    category: 'car',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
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
    priceLabel: '약 8,130원',
    wasPrice: '8,750원',
    discount: '7%',
    image: 'assets/products/p07_tire_dressing.jpg',
    url: 'https://link.coupang.com/a/jR6YdGHrJQ',
    tags: ['타이어', '타이어광택', '광택제', '드레싱', '코팅', '훠링', '차량', '자동차'],
    updated: '2026-12-29'
  },

  /* ---------- 뷰티 · 썸·호감 첫인상템 (2026-12-30 확인) ---------- */
  {
    id: 'handcream-wdressroom',
    title: '더블유드레스룸 퍼퓸 핸드크림 97 에이프릴코튼 50ml',
    category: 'beauty',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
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
    priceLabel: '약 11,700원',
    wasPrice: '13,000원',
    discount: '10%',
    image: 'assets/products/p12_book.jpg',
    url: 'https://link.coupang.com/a/jTJ6NZCdwW',
    tags: ['책', '말투', '대화법', '심리', '인간관계', '썸', '호감', '첫인상', '자기계발', '베스트셀러'],
    updated: '2026-12-30'
  },

  /* ---------- 반려 · 강아지 간식 (2026-12-29 확인) ---------- */
  {
    id: 'dog-jerky-goodday',
    title: '굿데이 오리가슴살 육포 스틱 300g',
    category: 'pet',
    featured: true,
    platform: 'coupang',
    badge: '쿠팡',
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
    priceLabel: '약 7,330원',
    wasPrice: '8,250원',
    discount: '11%',
    image: 'assets/products/p06_cat_dental.jpg',
    url: 'https://link.coupang.com/a/jR6KxIGgBE',
    tags: ['고양이', '고양이간식', '간식', '그리니즈', '구강', '치석', '참치', '덴탈', '반려묘'],
    updated: '2026-12-29'
  },

  /* ---------- 살림 (아직 상품 없음 — category: 'living'으로 추가하면 바로 노출) ---------- */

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

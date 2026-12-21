# 꿀팁모의 직장인·자취생 툴킷 (`@ggultipmo`)

모바일 최적화 **정적 웹사이트** 한 개에 노동법 계산기 4종과 추천 자취템 링크 허브를 담았습니다. 서버·DB가 필요 없어 무료 정적 호스팅(GitHub Pages, Netlify, Vercel, Cloudflare Pages)에 폴더째 올리면 바로 배포됩니다.

## 파일 구성

```
꿀팁모-웹사이트/
├── index.html          # 페이지 본문 (탭 2개: 노동법 계산기 / 추천 꿀템)
├── style.css           # 모바일 퍼스트 카드 UI (라이트 톤 + 앰버 포인트)
├── app.js              # 계산기 로직 4종 + 탭/입력 동작 (바닐라 JS, 의존성 0)
├── robots.txt          # 검색 로봇 허용 + sitemap 주소
├── sitemap.xml         # 사이트맵 기본 틀
├── assets/
│   ├── logo.png            # 꿀팁모 로고 (512px)
│   ├── favicon.png         # 파비콘 64px
│   ├── apple-touch-icon.png
│   ├── og-cover.png        # Open Graph / 트위터 카드 이미지 1200×630
│   └── item1.jpg ~ item6.jpg  # 추천템 썸네일 (인스타 카드뉴스 일러스트 크롭)
└── screenshot_1_calculator.png / screenshot_2_items.png  # 모바일 뷰포트 검증 캡처
```

## 탭 1 — 노동법 필수 계산기 4종 (2026년 기준)

| 계산기 | 반영한 공식·기준 |
|---|---|
| **퇴직금** | 퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365). 1일 평균임금 = 퇴직 전 3개월 임금총액 ÷ 그 기간의 총일수(달력일, 89~92일). 1년 이상·4주 평균 주 15시간 이상 조건 체크. **수습기간도 계속근로기간에 포함** 안내. |
| **주휴수당** | 조건: 4주 평균 주 15시간 이상 + 소정근로일 개근. 주휴수당 = (1주 소정근로시간 ÷ 40) × 8 × 시급(40시간 이상은 8 × 시급). 실제 환산 시급·예상 월급(월 4.345주 기준). 2026 최저시급 10,320원 미달 경고. |
| **연차수당·연차 개수** | 1년 미만: 1개월 개근 시 1일(최대 11일). 1년 이상: 15일, 3년 이상부터 최초 1년 초과 매 2년마다 1일 가산(최대 25일). 1일 통상임금 = 월 통상임금 ÷ 209 × 8. 미사용 연차일수 입력 시 수당 계산. |
| **실업급여 모의 계산** | 2026년 이직 기준. 하한 66,048원(최저시급 10,320원 × 8h × 80%), 상한 68,100원(기초일액 상한 113,500원 × 60%). 소정급여일수 120~270일(만 50세 미만/이상·장애인 구분). 대기 7일·수급기간 12개월 안내. |

> 모든 계산기 하단에 **"참고용 모의 계산이며 정확한 산정은 근로계약서·고용노동부 기준을 확인하세요."** 문구가 들어가 있습니다.
> 해가 바뀌면 `app.js` 맨 위 상수(`MIN_WAGE_2026`, `UNEMP_MAX_BASE`, `UNEMP_MAX_DAILY`)만 새 고시 값으로 고치면 됩니다.

## 탭 2 — 추천 꿀템 (쿠팡 파트너스)

- 쿠팡 파트너스 단축 URL 6종을 카드형 링크로 배치 (외부 링크에 `rel="nofollow sponsored noopener"` 적용).
- 상단·하단에 필수 고지 문구: **"이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."**
- 스레드(`@ggultip_mo`) · 인스타그램(`@ggultip_mo`) · 티스토리(`ggultipmo.tistory.com`) · 유튜브(`@ggultipmo`) 연결 버튼 포함.
- 가격·할인율은 2026-12-21 파트너스 기준이며, 바뀌면 `index.html`의 `.item-price` 텍스트만 수정하면 됩니다.

## 무료 배포 방법 (서버비 0원)

### 방법 A. GitHub Pages (추천)
1. GitHub에 새 저장소(예: `ggultipmo.github.io`)를 만듭니다.
2. 이 폴더의 파일을 저장소 루트에 그대로 올립니다.
3. 저장소 **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** 저장.
4. 1~2분 뒤 `https://<아이디>.github.io/` 로 열립니다.

### 방법 B. Netlify / Cloudflare Pages / Vercel
- 폴더를 그대로 끌어다 놓는 방식(Drag & Drop) 또는 Git 저장소 연결. 빌드 명령 없음, 게시 폴더는 이 폴더 루트.

### 배포 후 꼭 바꿀 것 (도메인)
`index.html`의 `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD의 `https://ggultipmo.github.io/`와 `robots.txt`·`sitemap.xml`의 주소를 실제 배포 도메인으로 바꿔 주세요. (예: `https://ggultipmo.com/` 또는 GitHub Pages 주소)

## SEO · 애드센스 준비

- `<title>`, `<meta name="description">`, Keywords, Canonical, Open Graph, Twitter Card, JSON-LD(WebSite·WebApplication·FAQPage) 포함.
- `robots.txt`, `sitemap.xml` 기본 틀 포함. 배포 후 **Google Search Console / 네이버 서치어드바이저**에 사이트·사이트맵을 등록하면 색인 요청을 할 수 있습니다.
- **Google AdSense**: `index.html` `<head>` 안의 주석 처리된 AdSense 스크립트 주석을 풀고 `ca-pub-XXXXXXXXXXXXXXXX`을 본인 게시자 ID로 바꿉니다. 광고를 넣고 싶은 위치(예: 계산기 카드 아래 `.disclaimer` 다음, 추천템 목록 사이)에 아래처럼 슬롯을 추가합니다.

```html
<!-- 계산기 카드 아래 예시 -->
<div class="ad-slot" aria-label="광고">
  <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
       data-ad-slot="0000000000" data-ad-format="auto" data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>
```

> 애드센스는 보통 사이트 공개·심사(콘텐츠 충분성) 후 승인됩니다. 승인 전에는 광고 코드를 넣지 않아도 됩니다.

## 로컬 확인

```bash
cd "work/꿀팁모-웹사이트"
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속 → 모바일 뷰포트(390×844)로 확인
```

`file://`로 `index.html`을 직접 열어도 계산기·탭은 모두 동작합니다.

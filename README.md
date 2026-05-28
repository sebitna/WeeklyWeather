# 날씨는요~ (Weekly Weather)

도시를 선택하면 Open-Meteo API로 **오늘부터 7일간**의 날씨 예보를 보여주는 React 웹앱입니다.

- **GitHub:** [sebitna/WeeklyWeather](https://github.com/sebitna/WeeklyWeather)
- **날씨 데이터:** [Open-Meteo](https://open-meteo.com/) (API Key 불필요)

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 앱 이름 | 날씨는요~ |
| 목적 | 도시별 7일 날씨 예보를 직관적인 카드 UI로 제공 |
| 대상 | React 입문 실습 (Vite + TypeScript + Tailwind CSS) |
| API | Open-Meteo Geocoding API + Forecast API |

### 데이터 흐름

```
도시 선택 (드롭다운)
    ↓
Geocoding API → 위도/경도 변환
    ↓
Forecast API → 7일 daily 데이터 수신
    ↓
React state 저장 → 메인 카드 + 주간 썸네일 렌더링
```

---

## 주요 기능

### MVP 기능

- **도시 드롭다운 선택** — 서울, 부산, 제주 등 10개 도시 지원
- **즉시 날씨 조회** — 도시 선택 시 버튼 없이 바로 API 호출
- **메인 날씨 카드** — 선택한 날짜의 날씨 아이콘, 설명, 최고/최저기온, 강수확률 표시
- **좌우 카드 넘김** — `<` `>` 화살표로 7일간 날짜 이동
- **주간 썸네일 바** — 하단에 7일치 미니 카드 배치, 클릭 시 메인 카드 연동
- **로딩 / 에러 처리** — API 실패, 도시 미발견 등 사용자 친화적 메시지
- **반응형 UI** — 모바일·데스크톱 대응

### UI 특징

- 녹색 그라데이션 배경 (`emerald → green → teal`)
- 오늘 날씨 카드에만 **Today** 라벨 표시
- 날짜 형식: `5/28(목)` (간결한 슬래시 형식)
- 도시명만 표시 (국가명 제외)

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프론트엔드 | React 19 + TypeScript |
| 빌드 도구 | Vite 6 |
| 스타일링 | Tailwind CSS 3 |
| API | Open-Meteo Geocoding / Forecast |
| 상태 관리 | useState, useEffect |

---

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:5173](http://localhost:5173) 으로 접속합니다.

### 빌드

```bash
npm run build
npm run preview
```

---

## 프로젝트 구조

```
weekly-weather-app/
├── src/
│   ├── api/
│   │   └── weather.ts              # Geocoding + Forecast API 호출
│   ├── components/
│   │   ├── SearchBar.tsx           # 도시 드롭다운 (선택 즉시 조회)
│   │   ├── TodayWeather.tsx        # 메인 날씨 카드 + 좌우 넘김
│   │   ├── WeeklyThumbnailBar.tsx  # 하단 주간 썸네일
│   │   ├── WeatherCard.tsx         # (레거시) 날씨 카드 컴포넌트
│   │   └── WeatherList.tsx         # (레거시) 카드 목록
│   ├── constants/
│   │   └── cities.ts               # 도시 드롭다운 옵션
│   ├── types/
│   │   └── weather.ts              # TypeScript 타입 정의
│   ├── utils/
│   │   ├── formatDate.ts           # 날짜 포맷 (5/28(목))
│   │   └── weatherCode.ts          # weather_code → 아이콘/설명
│   ├── App.tsx                     # 메인 앱 (상태 관리, 레이아웃)
│   └── main.tsx
├── api/README.md                   # Open-Meteo API 참고 문서
└── README.md
```

---

## API 사용

### 1. Geocoding — 도시명 → 좌표

```
GET https://geocoding-api.open-meteo.com/v1/search?name=Seoul&count=1&language=ko&format=json
```

### 2. Forecast — 7일 예보

```
GET https://api.open-meteo.com/v1/forecast
  ?latitude=37.5665&longitude=126.9780
  &daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max
  &timezone=auto&forecast_days=7
```

---

## 개발 및 수정 이력

초기 기획(MVP) 이후 아래와 같이 UI/UX를 개선했습니다.

| 구분 | 변경 내용 |
|------|-----------|
| 앱 이름 | `Weekly Weather App` → **날씨는요~** |
| 도시 검색 | 텍스트 입력 + 검색 버튼 → **드롭다운 선택 즉시 조회** |
| 예보 표시 | 7일 카드 전체 표시 → **오늘 메인 카드 + 하단 썸네일** |
| 카드 네비게이션 | — → **`<` `>` 화살표로 날짜 이동** |
| 일주일 예보 | 토글 버튼 방식 → **항상 하단 썸네일 표시 (버튼 제거)** |
| 디자인 | 파란색 그라데이션 → **녹색 그라데이션** |
| 날짜 형식 | `5월 28일 (목요일)` → **`5/28(목)`** |
| 라벨 | `오늘의 날씨` → 오늘만 **`Today`** 표시 |
| 국가명 | `서울, 대한민국` → **도시명만 표시** |
| 부제목 | `참 아름다운 날이에요~` → **제거** |

### 오류 수정 및 기술적 개선

| 문제 | 해결 |
|------|------|
| Node.js / npm 미설치 환경 | Node.js LTS 설치 후 `npm install` 가능하도록 환경 구성 |
| 도시 변경 시 카드 인덱스 유지 | 도시 변경 시 `cardIndex`를 0으로 초기화 |
| 메인 카드 ↔ 썸네일 동기화 | `cardIndex` state를 App에서 관리하여 양방향 연동 |
| API 호출 분리 | 컴포넌트 내부 fetch 제거, `src/api/weather.ts`로 일원화 |
| TypeScript 빌드 | `tsc -b && vite build` 검증 완료 |
| GitHub Pages 백지 화면 | 소스 직접 배포 + `base` 경로 미설정 → **Actions 빌드 배포 + `base: '/WeeklyWeather/'` 적용** |

---

## 배포 (GitHub Pages)

**URL:** https://sebitna.github.io/WeeklyWeather/

### 백지 화면이 나왔던 원인

1. **빌드 없이 소스 배포** — GitHub Pages가 `index.html`의 `/src/main.tsx`를 그대로 로드하려 했으나, 브라우저는 TSX를 실행할 수 없고 파일도 404 발생
2. **`base` 경로 미설정** — Vite 빌드 시 JS/CSS 경로가 `/assets/...`로 생성되어 `https://sebitna.github.io/assets/...`를 찾게 됨 (실제 경로는 `/WeeklyWeather/assets/...`)

### 해결 방법

- `vite.config.ts`에 `base: '/WeeklyWeather/'` (production 모드)
- `.github/workflows/deploy.yml` — push 시 `npm run build` 후 `dist` 폴더를 GitHub Pages에 배포

### GitHub 설정 (최초 1회)

1. 리포지토리 → **Settings** → **Pages**
2. **Build and deployment** → Source: **Deploy from a branch**
3. Branch: **`gh-pages`** / **`/ (root)`** 선택 → Save
4. Actions 워크플로 완료 후 **Ctrl + Shift + R** 로 강력 새로고침

> ⚠️ Source가 **`main` / root** 이면 소스 `index.html`의 `/src/main.tsx`가 그대로 배포되어 **백지 화면 + Console 404** 가 발생합니다. 반드시 **`gh-pages`** 브랜치를 선택하세요.

---

## 배포 (Vercel)

| 항목 | 값 |
|------|-----|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Open-Meteo는 API Key가 필요 없으므로 Vercel 환경변수 없이도 배포 가능합니다.

---

## 라이선스

교육용 실습 프로젝트입니다.

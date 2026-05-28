# Open-Meteo API

이 프로젝트는 [Open-Meteo](https://open-meteo.com/) API를 사용합니다. API key가 필요 없습니다.

## Geocoding API

도시명을 위도/경도로 변환합니다.

```
https://geocoding-api.open-meteo.com/v1/search?name=Seoul&count=1&language=ko&format=json
```

## Forecast API

위도/경도로 7일간 날씨 예보를 가져옵니다.

```
https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7
```

## 환경변수 (선택)

`.env.local` 파일에 API base URL을 설정할 수 있습니다.

```
VITE_GEOCODING_API_URL=https://geocoding-api.open-meteo.com/v1/search
VITE_FORECAST_API_URL=https://api.open-meteo.com/v1/forecast
```

import type {
  ForecastApiResponse,
  GeocodingApiResponse,
  GeocodingResult,
  WeatherData,
} from '../types/weather';
import { formatDate } from '../utils/formatDate';
import { getWeatherInfo } from '../utils/weatherCode';

const GEOCODING_BASE_URL =
  import.meta.env.VITE_GEOCODING_API_URL ??
  'https://geocoding-api.open-meteo.com/v1/search';

const FORECAST_BASE_URL =
  import.meta.env.VITE_FORECAST_API_URL ?? 'https://api.open-meteo.com/v1/forecast';

export async function searchCity(cityName: string): Promise<GeocodingResult> {
  const trimmedName = cityName.trim();

  if (!trimmedName) {
    throw new Error('도시명을 입력해주세요.');
  }

  const params = new URLSearchParams({
    name: trimmedName,
    count: '1',
    language: 'ko',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('도시 검색에 실패했습니다. 잠시 후 다시 시도해주세요.');
  }

  const data: GeocodingApiResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`"${trimmedName}" 도시를 찾을 수 없습니다.`);
  }

  const city = data.results[0];

  return {
    name: city.name,
    country: city.country,
    latitude: city.latitude,
    longitude: city.longitude,
    timezone: city.timezone,
  };
}

export async function fetchWeeklyForecast(city: GeocodingResult): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('날씨 정보를 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.');
  }

  const data: ForecastApiResponse = await response.json();
  const { daily } = data;

  const dailyWeather = daily.time.map((date, index) => {
    const weatherCode = daily.weather_code[index];
    const { label, icon } = getWeatherInfo(weatherCode);
    const { date: formattedDate, dayOfWeek } = formatDate(date);

    return {
      rawDate: date,
      date: formattedDate,
      dayOfWeek,
      weatherCode,
      weatherLabel: label,
      weatherIcon: icon,
      tempMax: Math.round(daily.temperature_2m_max[index]),
      tempMin: Math.round(daily.temperature_2m_min[index]),
      precipitationProbability: daily.precipitation_probability_max[index] ?? 0,
    };
  });

  return {
    city,
    daily: dailyWeather,
  };
}

export async function getWeatherByCity(cityName: string): Promise<WeatherData> {
  const city = await searchCity(cityName);
  return fetchWeeklyForecast(city);
}

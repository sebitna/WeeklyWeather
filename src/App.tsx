import { useCallback, useEffect, useState } from 'react';
import { getWeatherByCity } from './api/weather';
import SearchBar from './components/SearchBar';
import TodayWeather from './components/TodayWeather';
import WeeklyThumbnailBar from './components/WeeklyThumbnailBar';
import { DEFAULT_CITY } from './constants/cities';
import type { WeatherData } from './types/weather';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);

  const handleSearch = useCallback(async (city: string) => {
    setIsLoading(true);
    setError(null);
    setCardIndex(0);

    try {
      const data = await getWeatherByCity(city);
      setWeatherData(data);
    } catch (err) {
      setWeatherData(null);
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    handleSearch(DEFAULT_CITY);
  }, [handleSearch]);

  const hasWeather = weatherData && weatherData.daily.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-4 py-10">
        <header className="mb-8 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            날씨는요~
          </h1>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        <div className="mt-8 flex min-h-[3rem] w-full max-w-xl items-center justify-center">
          {isLoading && (
            <p className="animate-pulse text-lg font-medium text-white">
              날씨를 불러오는 중…
            </p>
          )}
          {!isLoading && error && (
            <p className="rounded-xl bg-red-500/90 px-4 py-2 text-center text-white shadow-md">
              {error}
            </p>
          )}
        </div>

        {hasWeather && !isLoading && (
          <div className="mt-6 flex w-full flex-col items-center gap-8">
            <TodayWeather
              dailyWeather={weatherData.daily}
              cityName={weatherData.city.name}
              cardIndex={cardIndex}
              onCardIndexChange={setCardIndex}
            />

            <WeeklyThumbnailBar
              dailyWeather={weatherData.daily}
              selectedIndex={cardIndex}
              onSelect={setCardIndex}
            />
          </div>
        )}
      </main>

      <footer className="py-4 text-center text-sm text-emerald-100/80">
        Weather data by{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white"
        >
          Open-Meteo
        </a>
      </footer>
    </div>
  );
}

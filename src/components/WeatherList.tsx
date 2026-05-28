import type { DailyWeather } from '../types/weather';
import WeatherCard from './WeatherCard';

interface WeatherListProps {
  dailyWeather: DailyWeather[];
  excludeToday?: boolean;
}

export default function WeatherList({ dailyWeather, excludeToday = true }: WeatherListProps) {
  const filteredWeather = excludeToday
    ? dailyWeather.filter((_, index) => index > 0)
    : dailyWeather;

  if (filteredWeather.length === 0) {
    return null;
  }

  return (
    <section className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredWeather.map((weather) => (
        <WeatherCard key={weather.rawDate} weather={weather} />
      ))}
    </section>
  );
}

import type { DailyWeather } from '../types/weather';

interface WeatherCardProps {
  weather: DailyWeather;
  isToday?: boolean;
}

export default function WeatherCard({ weather, isToday = false }: WeatherCardProps) {
  return (
    <article
      className={`flex flex-col items-center rounded-2xl bg-white/90 p-5 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl ${
        isToday ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-transparent' : ''
      }`}
    >
      <div className="mb-1 text-sm font-medium text-emerald-600">
        {isToday ? '오늘' : weather.dayOfWeek}요일
      </div>
      <h3 className="mb-3 text-lg font-bold text-gray-800">{weather.date}</h3>

      <div className="mb-2 text-5xl" aria-hidden="true">
        {weather.weatherIcon}
      </div>
      <p className="mb-4 text-sm font-medium text-gray-600">{weather.weatherLabel}</p>

      <div className="mb-3 flex items-center gap-3">
        <span className="text-2xl font-bold text-red-500">{weather.tempMax}°</span>
        <span className="text-gray-300">/</span>
        <span className="text-2xl font-bold text-emerald-600">{weather.tempMin}°</span>
      </div>

      <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-700">
        <span>💧</span>
        <span>강수확률 {weather.precipitationProbability}%</span>
      </div>
    </article>
  );
}

import type { DailyWeather } from '../types/weather';
import { isToday } from '../utils/formatDate';

interface TodayWeatherProps {
  dailyWeather: DailyWeather[];
  cityName: string;
  cardIndex: number;
  onCardIndexChange: (index: number) => void;
}

export default function TodayWeather({
  dailyWeather,
  cityName,
  cardIndex,
  onCardIndexChange,
}: TodayWeatherProps) {
  const weather = dailyWeather[cardIndex];
  const isFirst = cardIndex === 0;
  const isLast = cardIndex === dailyWeather.length - 1;

  const goPrev = () => {
    if (!isFirst) onCardIndexChange(cardIndex - 1);
  };

  const goNext = () => {
    if (!isLast) onCardIndexChange(cardIndex + 1);
  };

  return (
    <section className="flex w-full max-w-lg items-center justify-center gap-3 sm:gap-4">
      <button
        type="button"
        onClick={goPrev}
        disabled={isFirst}
        aria-label="이전 날씨"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/25 text-2xl font-bold text-white backdrop-blur-sm transition hover:bg-white/40 disabled:cursor-not-allowed disabled:opacity-30"
      >
        &lt;
      </button>

      <article className="flex min-w-0 flex-1 flex-col items-center rounded-3xl bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        {isToday(weather.rawDate) && (
          <p className="mb-1 text-sm font-medium text-emerald-600">Today</p>
        )}
        <h2 className="mb-1 text-xl font-bold text-gray-800 sm:text-2xl">{cityName}</h2>
        <p className="mb-6 text-gray-500">{weather.date}</p>

        <div className="mb-4 text-6xl sm:text-7xl" aria-hidden="true">
          {weather.weatherIcon}
        </div>
        <p className="mb-6 text-lg font-semibold text-gray-700 sm:text-xl">{weather.weatherLabel}</p>

        <div className="mb-6 flex items-center gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-500">최고</p>
            <p className="text-3xl font-bold text-red-500 sm:text-4xl">{weather.tempMax}°</p>
          </div>
          <span className="text-2xl text-gray-300">/</span>
          <div className="text-center">
            <p className="text-sm text-gray-500">최저</p>
            <p className="text-3xl font-bold text-emerald-600 sm:text-4xl">{weather.tempMin}°</p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-base text-emerald-700">
          <span>💧</span>
          <span>강수확률 {weather.precipitationProbability}%</span>
        </div>

        <p className="mt-4 text-sm text-gray-400">
          {cardIndex + 1} / {dailyWeather.length}
        </p>
      </article>

      <button
        type="button"
        onClick={goNext}
        disabled={isLast}
        aria-label="다음 날씨"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/25 text-2xl font-bold text-white backdrop-blur-sm transition hover:bg-white/40 disabled:cursor-not-allowed disabled:opacity-30"
      >
        &gt;
      </button>
    </section>
  );
}

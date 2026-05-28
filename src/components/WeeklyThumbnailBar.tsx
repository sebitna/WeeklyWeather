import type { DailyWeather } from '../types/weather';
import { isToday } from '../utils/formatDate';

interface WeeklyThumbnailBarProps {
  dailyWeather: DailyWeather[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function WeeklyThumbnailBar({
  dailyWeather,
  selectedIndex,
  onSelect,
}: WeeklyThumbnailBarProps) {
  return (
    <section className="w-full max-w-2xl">
      <h3 className="mb-3 text-center text-sm font-medium text-emerald-100">주간 예보</h3>
      <div className="flex justify-center gap-2 overflow-x-auto px-1 pb-1">
        {dailyWeather.map((weather, index) => {
          const isSelected = index === selectedIndex;
          const today = isToday(weather.rawDate);

          return (
            <button
              key={weather.rawDate}
              type="button"
              onClick={() => onSelect(index)}
              className={`flex min-w-[4.5rem] shrink-0 flex-col items-center rounded-xl px-2 py-2 transition ${
                isSelected
                  ? 'bg-white/95 shadow-lg ring-2 ring-white'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            >
              <span className="text-xs font-medium text-gray-600">
                {today ? '오늘' : weather.dayOfWeek}
              </span>
              <span className="text-2xl leading-none" aria-hidden="true">
                {weather.weatherIcon}
              </span>
              <span className="mt-1 text-xs font-bold text-red-500">{weather.tempMax}°</span>
              <span className="text-xs font-medium text-emerald-600">{weather.tempMin}°</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

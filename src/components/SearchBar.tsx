import { useState } from 'react';
import { CITY_OPTIONS, DEFAULT_CITY } from '../constants/cities';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const city = event.target.value;
    setSelectedCity(city);
    onSearch(city);
  };

  return (
    <div className="w-full max-w-xl">
      <select
        name="city"
        value={selectedCity}
        onChange={handleChange}
        disabled={isLoading}
        className="w-full rounded-xl border border-white/30 bg-white/90 px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {CITY_OPTIONS.map((city) => (
          <option key={city.value} value={city.value}>
            {city.label}
          </option>
        ))}
      </select>
    </div>
  );
}

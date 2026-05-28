export function getWeatherInfo(code: number): { label: string; icon: string } {
  if (code === 0) return { label: '맑음', icon: '☀️' };
  if (code === 1 || code === 2) return { label: '대체로 맑음', icon: '🌤️' };
  if (code === 3) return { label: '흐림', icon: '☁️' };
  if (code === 45 || code === 48) return { label: '안개', icon: '🌫️' };
  if (code === 51 || code === 53 || code === 55) return { label: '이슬비', icon: '🌦️' };
  if (code === 61 || code === 63 || code === 65) return { label: '비', icon: '🌧️' };
  if (code === 71 || code === 73 || code === 75) return { label: '눈', icon: '🌨️' };
  if (code === 95) return { label: '천둥번개', icon: '⛈️' };
  return { label: '알 수 없음', icon: '🌡️' };
}

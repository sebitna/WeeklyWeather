const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

export function formatDate(dateString: string): { date: string; dayOfWeek: string } {
  const date = new Date(`${dateString}T00:00:00`);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayOfWeek = DAY_NAMES[date.getDay()];

  return {
    date: `${month}/${day}(${dayOfWeek})`,
    dayOfWeek,
  };
}

export function isToday(dateString: string): boolean {
  const today = new Date();
  const date = new Date(`${dateString}T00:00:00`);

  return (
    today.getFullYear() === date.getFullYear() &&
    today.getMonth() === date.getMonth() &&
    today.getDate() === date.getDate()
  );
}

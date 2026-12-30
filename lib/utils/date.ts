function toSeoulDateParts(date: Date): string[] {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .split("-");
}

export function formatDate(rawDate: string): string {
  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) {
    return rawDate;
  }

  const [yyyy, mm, dd] = toSeoulDateParts(date);
  return `${yyyy}년 ${mm}월 ${dd}일`;
}

// 최신순 날짜 목록에서 가장 최근 달에 속한 날들을 고른다.
export function getLatestMonthDays(rawDates: string[]): { year: number; month: number; days: number[] } {
  const dates = rawDates.map((rawDate) => toSeoulDateParts(new Date(rawDate)).map(Number));
  const [year, month] = dates[0];

  return {
    year,
    month,
    days: dates.filter(([y, m]) => y === year && m === month).map(([, , day]) => day),
  };
}

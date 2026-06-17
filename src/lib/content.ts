export type DatedEntry = {
  data: {
    publishedAt?: Date | string;
    startDate?: Date | string;
    tags?: string[];
    featured?: boolean;
  };
};

const toTime = (value: Date | string | undefined) => {
  if (!value) return 0;
  return value instanceof Date ? value.getTime() : new Date(value).getTime();
};

export function sortByDateDesc<T extends DatedEntry>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => toTime(b.data.publishedAt ?? b.data.startDate) - toTime(a.data.publishedAt ?? a.data.startDate));
}

export function getFeaturedItems<T extends DatedEntry>(items: readonly T[], limit = 3): T[] {
  return sortByDateDesc(items.filter((item) => item.data.featured)).slice(0, limit);
}

export function uniqueTags<T extends DatedEntry>(items: readonly T[]): string[] {
  return Array.from(new Set(items.flatMap((item) => item.data.tags ?? []))).sort((a, b) => a.localeCompare(b));
}

export function formatKoreanDate(value: Date | string): string {
  return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(value));
}

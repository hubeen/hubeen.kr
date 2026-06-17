import { describe, expect, it } from 'vitest';
import { getFeaturedItems, sortByDateDesc, uniqueTags } from '../src/lib/content';

describe('content helpers', () => {
  const items = [
    { data: { title: 'Old research', publishedAt: new Date('2024-01-02'), tags: ['web', 'ctf'], featured: false } },
    { data: { title: 'Featured exploit', publishedAt: new Date('2025-03-01'), tags: ['web', 'research'], featured: true } },
    { data: { title: 'Recent writeup', publishedAt: new Date('2026-05-20'), tags: ['ctf'], featured: true } },
  ];

  it('sorts entries by published date descending without mutating the input', () => {
    const originalOrder = items.map((item) => item.data.title);

    const sorted = sortByDateDesc(items);

    expect(sorted.map((item) => item.data.title)).toEqual(['Recent writeup', 'Featured exploit', 'Old research']);
    expect(items.map((item) => item.data.title)).toEqual(originalOrder);
  });

  it('returns featured entries in newest-first order with a configurable limit', () => {
    const featured = getFeaturedItems(items, 1);

    expect(featured.map((item) => item.data.title)).toEqual(['Recent writeup']);
  });

  it('builds a unique alphabetical tag list', () => {
    expect(uniqueTags(items)).toEqual(['ctf', 'research', 'web']);
  });
});

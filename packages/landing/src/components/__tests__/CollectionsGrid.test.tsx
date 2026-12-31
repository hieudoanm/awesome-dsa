import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CollectionsGrid from '../CollectionsGrid';

const resource = (id: string, name: string) =>
  ({
    id,
    slug: id,
    name,
    description: `${name} description`,
    city: '',
    country: '',
    category: 'Sorting',
    subcategory: 'Reference',
    type: 'Reference',
    status: 'unknown',
    lastVerified: '',
    url: `https://example.com/${id}`,
    githubUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
    twitterUrl: '',
    youtubeUrl: '',
    access: '',
    license: '',
    modality: 'sorting',
    platform: 'web',
  }) as never;

const COLLECTIONS = [
  {
    slug: 'sorting-foundations',
    title: 'Sorting Foundations',
    series: 'Field Guides',
    description: 'Foundational sorting reading',
    resources: [resource('quicksort-wikipedia', 'Quicksort')],
    sources: [],
  },
  {
    slug: 'ds-foundations',
    title: 'Data Structures Foundations',
    series: 'Advanced Guides',
    description: 'Advanced data-structures reading',
    resources: [resource('hash-table-wikipedia', 'Hash Table')],
    sources: [],
  },
] as never[];

describe('CollectionsGrid', () => {
  it('groups collections by series', () => {
    render(<CollectionsGrid collections={COLLECTIONS} />);
    expect(screen.getByText('Field Guides')).toBeTruthy();
    expect(document.getElementById('series-field-guides')).toBeTruthy();
    expect(screen.getByText('Advanced Guides')).toBeTruthy();
    expect(screen.getByText('Sorting Foundations')).toBeTruthy();
    expect(screen.getByText('Data Structures Foundations')).toBeTruthy();
  });

  it('searches across series and collection content', async () => {
    render(<CollectionsGrid collections={COLLECTIONS} />);
    fireEvent.change(screen.getByLabelText('Search collections'), {
      target: { value: 'sorting' },
    });
    await waitFor(() => {
      expect(screen.queryByText('Sorting Foundations')).toBeTruthy();
      expect(screen.queryByText('Data Structures Foundations')).toBeNull();
      expect(screen.queryByText('Advanced Guides')).toBeNull();
    });
  });
});

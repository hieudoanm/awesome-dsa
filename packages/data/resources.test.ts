import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  deriveType,
  listCategories,
  listTypes,
  parseCsv,
  parseResources,
} from './resources.ts';

const HEADER =
  'name,id,description,city,country,category,subcategory,status,last_verified,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url,access,license,modality,platform';

const row = (overrides: Partial<Record<string, string>> = {}): string => {
  const cols: Record<string, string> = {
    name: 'Example',
    id: 'example',
    description: 'A one-line description',
    city: 'Boston',
    country: 'USA',
    category: 'Sorting',
    subcategory: 'Encyclopedia',
    status: 'unknown',
    last_verified: '',
    url: 'https://example.com',
    github_url: '',
    linkedin_url: '',
    instagram_url: '',
    twitter_url: '',
    youtube_url: '',
    access: 'free',
    license: 'MIT',
    modality: 'sorting',
    platform: 'web',
    ...overrides,
  };
  return [
    cols.name,
    cols.id,
    cols.description,
    cols.city,
    cols.country,
    cols.category,
    cols.subcategory,
    cols.status,
    cols.last_verified,
    cols.url,
    cols.github_url,
    cols.linkedin_url,
    cols.instagram_url,
    cols.twitter_url,
    cols.youtube_url,
    cols.access,
    cols.license,
    cols.modality,
    cols.platform,
  ].join(',');
};

describe('parseCsv', () => {
  it('handles quoted fields, escaped quotes and CRLF', () => {
    const rows = parseCsv('a,"b,c","d""e"\r\n1,2,3\n');
    assert.deepEqual(rows, [
      ['a', 'b,c', 'd"e'],
      ['1', '2', '3'],
    ]);
  });
});

describe('parseResources', () => {
  it('maps the id column to id and slug', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.id, 'example');
    assert.equal(item.slug, 'example');
  });

  it('maps status and last_verified', () => {
    const [item] = parseResources(
      `${HEADER}\n${row({ status: 'active', last_verified: '2025-01-15' })}`
    );
    assert.equal(item.status, 'active');
    assert.equal(item.lastVerified, '2025-01-15');
  });

  it('maps decision metadata columns', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.access, 'free');
    assert.equal(item.license, 'MIT');
    assert.equal(item.modality, 'sorting');
    assert.equal(item.platform, 'web');
  });

  it('throws when a required column is missing', () => {
    assert.throws(
      () => parseResources('name,url\nX,https://x.com'),
      /missing column/
    );
  });
});

describe('deriveType', () => {
  it('uses the reference format as the resource type', () => {
    assert.equal(deriveType('Sorting', 'Encyclopedia'), 'Encyclopedia');
    assert.equal(deriveType('Game Theory', 'Paper'), 'Paper');
    assert.equal(deriveType('Searching', 'Course'), 'Course');
    assert.equal(deriveType('Sorting', ''), 'Reference');
  });
});

describe('list helpers', () => {
  it('returns sorted distinct categories and types', () => {
    const items = parseResources(
      `${HEADER}\n${row()}\n${row({ id: 'other', category: 'Game Theory', subcategory: 'Paper' })}`
    );
    assert.deepEqual(listCategories(items), ['Game Theory', 'Sorting']);
    assert.deepEqual(listTypes(items), ['Encyclopedia', 'Paper']);
  });
});

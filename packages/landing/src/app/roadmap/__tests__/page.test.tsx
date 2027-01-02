import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/roadmap',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('roadmap page', () => {
  it('renders without crashing', async () => {
    const mod = await import('../page');
    const props = {
      params: Promise.resolve({}),
      searchParams: Promise.resolve({}),
    };
    const result = await (mod.default as (p: unknown) => unknown)(props);
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.length).toBeGreaterThan(0);
    expect(html).toContain('The DSA Roadmap');
  });

  it('exposes metadata with a canonical link', async () => {
    const mod = await import('../page');
    expect(mod.metadata?.title).toBe('Roadmap');
    expect(mod.metadata?.alternates?.canonical).toBe('/roadmap');
  });
});

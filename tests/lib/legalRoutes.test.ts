import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LEGAL_SLUGS } from '@/lib/legal';

const localeDir = path.join(process.cwd(), 'app', '[locale]');

describe('legal routes', () => {
  it('has a fixed route folder for every legal slug', () => {
    for (const slug of LEGAL_SLUGS) {
      expect(existsSync(path.join(localeDir, slug, 'page.tsx')), slug).toBe(true);
    }
  });

  it('has no catch-all under [locale] that would turn unknown URLs into soft 404s', () => {
    // Under [locale] the loading boundary streams first, so notFound()
    // there answers 200. Unknown URLs must fall through to app/not-found.tsx.
    expect(existsSync(path.join(localeDir, '[legalSlug]'))).toBe(false);
    expect(existsSync(path.join(localeDir, '[...rest]'))).toBe(false);
    expect(existsSync(path.join(localeDir, 'not-found.tsx'))).toBe(false);
    expect(existsSync(path.join(process.cwd(), 'app', 'not-found.tsx'))).toBe(true);
  });
});

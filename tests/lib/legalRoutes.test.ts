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

  it('has no one-segment catch-all that would turn unknown URLs into soft 404s', () => {
    expect(existsSync(path.join(localeDir, '[legalSlug]'))).toBe(false);
  });
});

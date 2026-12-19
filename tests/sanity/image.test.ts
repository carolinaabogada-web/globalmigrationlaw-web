import { beforeEach, describe, expect, it, vi } from 'vitest';
import sanityImageLoader from '@/sanity/lib/imageLoader';

const ref = 'image-abc123-800x600-png';

describe('urlForImage', () => {
  beforeEach(() => vi.resetModules());

  it('builds a CDN url, or nothing when there is no image', async () => {
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', 'testproj');
    vi.stubEnv('NEXT_PUBLIC_SANITY_DATASET', 'production');
    const { urlForImage } = await import('@/sanity/lib/image');
    const url = urlForImage({ _type: 'image', asset: { _type: 'reference', _ref: ref } })?.width(400).url();
    expect(url).toContain('https://cdn.sanity.io/images/testproj/production/abc123-800x600.png');
    expect(url).toContain('w=400');
    expect(urlForImage(undefined)).toBeUndefined();
  });
});

describe('client', () => {
  beforeEach(() => vi.resetModules());

  it('rejects instead of crashing when Sanity is not configured', async () => {
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', '');
    const { client } = await import('@/sanity/lib/client');
    await expect(client.fetch('*')).rejects.toThrow('not configured');
  });

  it('only reads published content', async () => {
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', 'testproj');
    const { client } = await import('@/sanity/lib/client');
    expect(client.config()).toMatchObject({ projectId: 'testproj', perspective: 'published', useCdn: true });
    expect(client.config().token).toBeUndefined();
  });
});

describe('sanityImageLoader', () => {
  it('asks the CDN for the exact width and quality', () => {
    const url = new URL(
      sanityImageLoader({ src: 'https://cdn.sanity.io/images/p/d/a.png?w=1800', width: 640, quality: 70 }),
    );
    expect(Object.fromEntries(url.searchParams)).toEqual({ w: '640', q: '70', fit: 'max', auto: 'format' });
  });

  it('uses quality 85 by default and leaves other images alone', () => {
    expect(sanityImageLoader({ src: 'https://cdn.sanity.io/a.png', width: 10 })).toContain('q=85');
    expect(sanityImageLoader({ src: '/local.png', width: 10 })).toBe('/local.png');
  });
});

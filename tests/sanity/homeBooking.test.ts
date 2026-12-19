import { describe, expect, it } from 'vitest';
import homePage from '@/sanity/schemaTypes/documents/homePage';
import { homePageQuery } from '@/sanity/lib/queries';
import { bookingFields } from '@/lib/bookingTexts';

describe('booking texts in Sanity', () => {
  it.each(Object.keys(bookingFields()))('%s can be edited in the studio and is read by the site', (name) => {
    const field = homePage.fields.find((f) => f.name === name);
    expect(field).toMatchObject({ group: 'booking' });
    expect(homePageQuery).toContain(name);
  });
});

import { describe, expect, it } from 'vitest';
import { buildWhatsAppLink, t } from '@/lib/utils';

describe('t', () => {
  it('picks the language and falls back to Spanish', () => {
    expect(t({ es: 'Hola', en: 'Hi', ar: 'مرحبا' }, 'en')).toBe('Hi');
    expect(t({ es: 'Hola', en: 'Hi', ar: 'مرحبا' }, 'ar')).toBe('مرحبا');
    expect(t({ es: 'Hola' }, 'en')).toBe('Hola');
    expect(t({ es: 'Hola' }, 'ar')).toBe('Hola');
    expect(t(undefined, 'es')).toBe('');
  });
});

describe('buildWhatsAppLink', () => {
  it('keeps only the digits and encodes the message', () => {
    expect(buildWhatsAppLink('+34 621 058 576', 'es', { es: 'Hola, ¿qué tal?' })).toBe(
      `https://wa.me/34621058576?text=${encodeURIComponent('Hola, ¿qué tal?')}`,
    );
  });

  it('uses a default message per language', () => {
    expect(decodeURIComponent(buildWhatsAppLink('34', 'en'))).toContain('advice on my immigration case');
  });
});

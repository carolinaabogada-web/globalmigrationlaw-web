import { defineType, defineField } from 'sanity';
import { CheckmarkCircleIcon } from '@sanity/icons';

const FIELDS: [name: string, title: string, type?: string][] = [
  ['email', 'Email'],
  ['acceptedAt', 'Fecha y hora (servidor)', 'datetime'],
  ['acceptedTerms', 'Casilla 1 aceptada', 'text'],
  ['acceptedWithdrawal', 'Casilla 2 aceptada', 'text'],
  ['price', 'Precio mostrado'],
  ['termsVersion', 'Versión de los términos'],
  ['privacyVersion', 'Versión de la política de privacidad'],
  ['termsText', 'Texto completo de los términos', 'text'],
  ['locale', 'Idioma'],
  ['ip', 'IP'],
  ['userAgent', 'Navegador'],
  ['page', 'Página'],
  ['browserTime', 'Hora del navegador'],
  ['browserTimeZone', 'Zona horaria del navegador'],
];

/**
 * Proof that a client accepted the conditions before booking. Written by
 * /api/booking-acceptance; in the studio it can be read or deleted (data
 * erasure requests) but never edited.
 */
export default defineType({
  name: 'bookingAcceptance',
  title: 'Aceptación de condiciones',
  type: 'document',
  icon: CheckmarkCircleIcon,
  readOnly: true,
  fields: FIELDS.map(([name, title, type = 'string']) => defineField({ name, title, type })),
  preview: {
    select: { title: 'email', subtitle: 'acceptedAt' },
  },
});

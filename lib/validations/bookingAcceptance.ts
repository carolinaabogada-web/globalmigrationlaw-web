import { z } from 'zod';

/** What the booking form sends when the client accepts the conditions. */
export const bookingAcceptanceSchema = z.object({
  email: z.string().trim().max(254).email(),
  locale: z.enum(['es', 'en', 'ar']),
  /** Browser clock: kept for reference, the server time is the reliable one. */
  acceptedAt: z.string().datetime(),
  timeZone: z.string().max(64),
  page: z.string().url().max(500),
  accepted: z.object({
    terms: z.string().max(1000),
    withdrawal: z.string().max(1000),
  }),
});

export type BookingAcceptanceInput = z.infer<typeof bookingAcceptanceSchema>;

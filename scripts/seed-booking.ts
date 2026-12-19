/**
 * Adds the texts of the home page booking section (lib/bookingTexts.ts)
 * to the `homePage` document in Sanity. Only fills fields that don't
 * exist yet, so edits made in /studio are never overwritten.
 *
 * Usage: npm run seed:booking
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in
 * .env.local, like scripts/seed.ts.
 */
import path from 'node:path';
import dotenv from 'dotenv';
import { createClient } from '@sanity/client';
import { bookingFields } from '../lib/bookingTexts';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error('Faltan NEXT_PUBLIC_SANITY_PROJECT_ID y/o SANITY_API_WRITE_TOKEN en .env.local.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-11-01',
  token,
  useCdn: false,
});

client
  .patch('homePage')
  .setIfMissing(bookingFields())
  .commit()
  .then(() => console.log('Listo. Revísalos en /studio → 🏠 Inicio → Reserva.'))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

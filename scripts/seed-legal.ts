/**
 * Uploads the four legal pages (ES/EN/AR) from lib/legal/*.ts to Sanity
 * as `legalPage` documents with fixed IDs (legal-<slug>).
 *
 * Usage:
 *   npm run seed:legal            # creates only the pages that don't exist yet
 *   npm run seed:legal -- --force # overwrites them (discards edits made in /studio)
 *   npm run seed:legal -- --force terminos-y-condiciones # only that page
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in
 * .env.local, like scripts/seed.ts.
 */
import path from 'node:path';
import dotenv from 'dotenv';
import { createClient } from '@sanity/client';
import { routing } from '../i18n/routing';
import { LEGAL_SLUGS, LEGAL_UPDATED, getLegalDoc, isLegalSlug } from '../lib/legal';
import { docToPortableText } from '../lib/legal/portableText';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;
const force = process.argv.includes('--force');
const requested = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const unknown = requested.filter((slug) => !isLegalSlug(slug));
if (unknown.length) {
  console.error(`Páginas desconocidas: ${unknown.join(', ')}. Opciones: ${LEGAL_SLUGS.join(', ')}.`);
  process.exit(1);
}
const slugs = requested.length ? LEGAL_SLUGS.filter((slug) => requested.includes(slug)) : LEGAL_SLUGS;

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

function localized<T>(pick: (locale: (typeof routing.locales)[number]) => T) {
  return Object.fromEntries(routing.locales.map((locale) => [locale, pick(locale)]));
}

async function main() {
  console.log(
    `Subiendo páginas legales a ${projectId}/${dataset} (${force ? 'sobrescribiendo' : 'solo las que faltan'})…`,
  );
  for (const slug of slugs) {
    const doc = {
      _id: `legal-${slug}`,
      _type: 'legalPage',
      slug,
      updatedAt: LEGAL_UPDATED,
      title: { _type: 'localeString', ...localized((l) => getLegalDoc(slug, l).title) },
      description: {
        _type: 'localeText',
        ...localized((l) => getLegalDoc(slug, l).description),
      },
      body: {
        _type: 'legalBody',
        ...localized((l) => docToPortableText(getLegalDoc(slug, l))),
      },
    };
    if (force) {
      await client.createOrReplace(doc);
      console.log(`  ✓ ${slug} (sobrescrita)`);
    } else {
      await client.createIfNotExists(doc);
      console.log(`  ✓ ${slug}`);
    }
  }
  console.log('Listo. Revísalas en /studio → ⚖️ Páginas legales.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

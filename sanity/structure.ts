import type { StructureResolver } from 'sanity/structure';
import { LEGAL_SLUGS } from '../lib/legal/types';

const LEGAL_TITLES: Record<(typeof LEGAL_SLUGS)[number], string> = {
  'aviso-legal': 'Aviso legal',
  'terminos-y-condiciones': 'Términos y condiciones',
  'politica-de-privacidad': 'Política de privacidad',
  'politica-de-cookies': 'Política de cookies',
};

const SINGLETONS = [
  { id: 'siteSettings', title: '⚙️ Configuración del sitio' },
  { id: 'homePage', title: '🏠 Inicio' },
  { id: 'specialtiesPage', title: '📋 Especialidades (página)' },
  { id: 'teamPage', title: '🧑‍⚖️ Nuestro Equipo (página)' },
  { id: 'aboutPage', title: 'ℹ️ Quiénes Somos (página)' },
];

/**
 * The four legal pages open straight into fixed documents
 * (legal-<slug>), like the singletons above.
 *
 * Custom desk structure so a non-technical editor sees the site's 5
 * fixed pages up top (each opens straight into its single document,
 * no "create new" confusion) and the two real collections —
 * Especialidades and Equipo — below as editable lists.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      ...SINGLETONS.map(({ id, title }) =>
        S.listItem()
          .id(id)
          .title(title)
          .child(S.document().schemaType(id).documentId(id)),
      ),
      S.divider(),
      S.listItem()
        .id('specialty')
        .title('📄 Lista de especialidades')
        .child(
          S.documentTypeList('specialty')
            .title('Especialidades')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
      S.listItem()
        .id('teamMember')
        .title('👥 Lista del equipo')
        .child(
          S.documentTypeList('teamMember')
            .title('Equipo')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
      S.divider(),
      S.listItem()
        .id('legalPages')
        .title('⚖️ Páginas legales')
        .child(
          S.list()
            .title('Páginas legales')
            .items(
              LEGAL_SLUGS.map((slug) =>
                S.listItem()
                  .id(`legal-${slug}`)
                  .title(LEGAL_TITLES[slug])
                  .child(
                    S.document()
                      .schemaType('legalPage')
                      .documentId(`legal-${slug}`)
                      .initialValueTemplate('legalPage-with-slug', { slug }),
                  ),
              ),
            ),
        ),
      S.divider(),
      S.listItem()
        .id('bookingAcceptance')
        .title('✅ Condiciones aceptadas')
        .child(
          S.documentTypeList('bookingAcceptance')
            .title('Condiciones aceptadas')
            .defaultOrdering([{ field: 'acceptedAt', direction: 'desc' }]),
        ),
    ]);

import { defineType, defineField } from 'sanity';
import { DocumentTextIcon } from '@sanity/icons';

const SLUG_TITLES: Record<string, string> = {
  'aviso-legal': 'Aviso legal',
  'terminos-y-condiciones': 'Términos y condiciones',
  'politica-de-privacidad': 'Política de privacidad',
  'politica-de-cookies': 'Política de cookies',
};

/**
 * One of the four fixed legal pages. They are opened from the desk
 * structure with fixed IDs (legal-<slug>), so the slug never changes.
 */
export default defineType({
  name: 'legalPage',
  title: 'Página legal',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'slug',
      title: 'Dirección de la página',
      description: 'Fija: no se puede cambiar.',
      type: 'string',
      readOnly: true,
      options: {
        list: Object.entries(SLUG_TITLES).map(([value, title]) => ({
          value,
          title: `/${value} (${title})`,
        })),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Título',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción para Google',
      description: 'Una o dos frases que resumen la página (no se muestran en ella).',
      type: 'localeText',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Fecha de la última actualización',
      description: 'Se muestra bajo el título. Cámbiala cada vez que modifiques el texto.',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Texto de la página',
      type: 'legalBody',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { slug: 'slug', title: 'title.es' },
    prepare: ({ slug, title }: { slug?: string; title?: string }) => ({
      title: title || SLUG_TITLES[slug || ''] || 'Página legal',
      subtitle: slug ? `/${slug}` : undefined,
    }),
  },
});

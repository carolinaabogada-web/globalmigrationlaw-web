import { defineType, defineField, defineArrayMember } from 'sanity';
import { ThListIcon } from '@sanity/icons';

/**
 * A plain table inside a legal text (e.g. "Qué datos tratamos" in the
 * privacy policy). Cells are plain text; **negrita** and
 * [texto](/ruta-o-url) work as in the rest of the site's legal pages.
 */
export default defineType({
  name: 'legalTable',
  title: 'Tabla',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'head',
      title: 'Encabezados de columna',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'rows',
      title: 'Filas',
      description:
        'Cada fila debe tener tantas celdas como encabezados. Para negrita usa **texto**; para enlaces, [texto](/politica-de-cookies).',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'legalTableRow',
          title: 'Fila',
          type: 'object',
          fields: [
            defineField({
              name: 'cells',
              title: 'Celdas',
              type: 'array',
              of: [defineArrayMember({ type: 'text', rows: 2 })],
            }),
          ],
          preview: {
            select: { cells: 'cells' },
            prepare: ({ cells }: { cells?: string[] }) => ({
              title: cells?.[0] || 'Fila',
              subtitle: cells?.slice(1).join(' · '),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { head: 'head', rows: 'rows' },
    prepare: ({ head, rows }: { head?: string[]; rows?: unknown[] }) => ({
      title: `Tabla: ${head?.join(' · ') || ''}`,
      subtitle: `${rows?.length || 0} filas`,
    }),
  },
});

import { defineType, defineField } from 'sanity';
import { LockIcon } from '@sanity/icons';

const LABELS: Record<string, string> = {
  companyDetails: 'Datos de la empresa (razón social, CIF, domicilio, email, teléfono, registro)',
  cookieTable: 'Tabla de cookies',
};

/**
 * A placeholder the site fills in from code. Its content must match
 * what the site really does (BBVA's contract data, the cookies the
 * consent banner manages), so it is not editable here: only where it
 * appears in the text.
 */
export default defineType({
  name: 'legalDynamic',
  title: 'Bloque automático',
  type: 'object',
  icon: LockIcon,
  fields: [
    defineField({
      name: 'kind',
      title: 'Qué muestra',
      description:
        'Este contenido lo genera la web automáticamente y no se edita aquí. Puedes moverlo o borrarlo del texto; para cambiar sus datos, pide el cambio al desarrollador.',
      type: 'string',
      options: {
        list: Object.entries(LABELS).map(([value, title]) => ({ value, title })),
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { kind: 'kind' },
    prepare: ({ kind }: { kind?: string }) => ({
      title: `🔒 ${LABELS[kind || ''] || 'Bloque automático'}`,
      subtitle: 'Generado automáticamente por la web',
    }),
  },
});

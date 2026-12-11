import { defineType, defineField, defineArrayMember } from 'sanity';
import { TranslateIcon } from '@sanity/icons';

const HREF = /^(\/|https?:\/\/|mailto:|tel:)/;

const legalContent = [
  defineArrayMember({
    type: 'block',
    styles: [
      { title: 'Párrafo', value: 'normal' },
      { title: 'Título de sección', value: 'h2' },
      { title: 'Cita / modelo', value: 'blockquote' },
    ],
    lists: [
      { title: 'Lista con viñetas', value: 'bullet' },
      { title: 'Lista numerada', value: 'number' },
    ],
    marks: {
      decorators: [
        { title: 'Negrita', value: 'strong' },
        { title: 'Cursiva', value: 'em' },
      ],
      annotations: [
        {
          name: 'link',
          title: 'Enlace',
          type: 'object',
          fields: [
            defineField({
              name: 'href',
              title: 'Dirección',
              description:
                'Página de la web (/politica-de-privacidad), web externa (https://…), correo (mailto:…) o teléfono (tel:…).',
              type: 'string',
              validation: (rule) =>
                rule
                  .required()
                  .custom((value) =>
                    !value || HREF.test(value)
                      ? true
                      : 'Debe empezar por /, https://, mailto: o tel:',
                  ),
            }),
          ],
        },
      ],
    },
  }),
  defineArrayMember({ type: 'legalTable' }),
  defineArrayMember({ type: 'legalDynamic' }),
];

/** The body of a legal page, once per language. */
export default defineType({
  name: 'legalBody',
  title: 'Texto (ES/EN/AR)',
  type: 'object',
  icon: TranslateIcon,
  fields: [
    defineField({
      name: 'es',
      title: 'Español',
      type: 'array',
      of: legalContent,
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'en',
      title: 'English',
      description: 'Si se deja vacío, la página en inglés muestra el texto en español.',
      type: 'array',
      of: legalContent,
    }),
    defineField({
      name: 'ar',
      title: 'العربية (árabe)',
      description: 'Si se deja vacío, la página en árabe muestra el texto en español.',
      type: 'array',
      of: legalContent,
    }),
  ],
});

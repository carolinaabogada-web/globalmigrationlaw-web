import { COMPANY as C } from '@/lib/company';
import type { LegalDoc, LegalSlug, LegalStrings } from './types';

const email = `[${C.email}](mailto:${C.email})`;

export const strings: LegalStrings = {
  links: {
    'aviso-legal': 'Aviso legal',
    'terminos-y-condiciones': 'Términos y condiciones',
    'politica-de-privacidad': 'Política de privacidad',
    'politica-de-cookies': 'Política de cookies',
  },
  /** Rendered by the "company data" block; values come from lib/company.ts. */
  companyDetails: [
    `**Titular:** ${C.legalName}`,
    `**CIF:** ${C.cif}`,
    `**Domicilio social:** ${C.address}, España.`,
    `**Correo electrónico:** ${email}`,
    `**Teléfono:** [${C.phone}](${C.phoneHref})`,
    `**Sitio web:** [${C.website}](https://${C.website})`,
    `Inscrita en el Registro Mercantil de Madrid, hoja ${C.registrySheet}, inscripción 1.ª (folio electrónico), de fecha 3 de noviembre de 2026.`,
  ],
  /** Rendered by the "cookie table" block; keep in step with lib/consent.ts. */
  cookieTable: {
    head: [
      'Cookie',
      'Proveedor',
      'Tipo y finalidad',
      'Duración',
      '¿Necesita consentimiento?',
    ],
    rows: [
      ['NEXT_LOCALE', 'Propia', 'Técnica: recordar el idioma elegido (ES/EN/AR)', 'Sesión', 'No'],
      ['gml_consent', 'Propia', 'Técnica: guardar tu elección sobre cookies', '12 meses', 'No'],
      ['dcml_popup_shown (almacenamiento de sesión)', 'Propia', 'Técnica: no repetir el aviso de bienvenida en la misma visita', 'Sesión', 'No'],
      ['_ga, _ga_<ID>', 'Google Analytics (Google Ireland Ltd.)', 'Analítica: estadísticas de visitas', '24 meses', 'Sí'],
      ['_fbp', 'Meta Platforms Ireland Ltd.', 'Publicidad: medir y mostrar anuncios', '3 meses', 'Sí'],
      ['li_sugr, bcookie, lidc, UserMatchHistory, AnalyticsSyncHistory', 'LinkedIn Ireland Unlimited Co.', 'Publicidad: medir campañas de LinkedIn', 'De 1 día a 12 meses', 'Sí'],
    ],
  },
  updated: 'Fecha de la última actualización',
};

export const docs: Record<LegalSlug, LegalDoc> = {
  'aviso-legal': {
    title: 'Aviso legal',
    description: `Datos identificativos del titular de ${C.website}, ${C.legalName}, y condiciones de uso de la web.`,
    blocks: [
      { type: 'h2', text: 'Datos identificativos' },
      {
        type: 'p',
        text: 'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI), se informa de los datos del titular de este sitio web:',
      },
      { type: 'dynamic', kind: 'companyDetails' },
      { type: 'h2', text: 'Datos de la profesión regulada' },
      {
        type: 'ul',
        items: [
          `**Abogada responsable:** ${C.lawyer}. Título de Licenciada en Derecho obtenido en España (Universidad Complutense de Madrid).`,
          `**Colegio profesional:** Ilustre Colegio de la Abogacía de Madrid (ICAM), número de colegiada ${C.icamNumber}.`,
          '**Normas profesionales aplicables:** Estatuto General de la Abogacía Española (Real Decreto 135/2021), Código Deontológico de la Abogacía Española y normativa del ICAM, disponibles en [www.abogacia.es](https://www.abogacia.es) y [www.icam.es](https://www.icam.es).',
        ],
      },
      { type: 'h2', text: 'Objeto' },
      {
        type: 'p',
        text: 'Este sitio web informa sobre los servicios de asesoramiento jurídico en extranjería, nacionalidad y movilidad internacional y permite reservar y pagar consultas en línea. El uso de la web supone la aceptación de este aviso legal.',
      },
      { type: 'h2', text: 'Uso de la web' },
      {
        type: 'p',
        text: 'El usuario se compromete a usar la web de forma lícita y a no dañarla ni impedir su funcionamiento. La información publicada es general y orientativa: no constituye asesoramiento jurídico para un caso concreto, que solo se presta tras la contratación del servicio.',
      },
      { type: 'h2', text: 'Propiedad intelectual' },
      {
        type: 'p',
        text: 'Los textos, logotipos, diseño y demás contenidos de la web pertenecen al titular o a terceros que han autorizado su uso. No se permite copiarlos ni distribuirlos sin autorización por escrito.',
      },
      { type: 'h2', text: 'Responsabilidad y enlaces' },
      {
        type: 'p',
        text: 'El titular no responde de los daños causados por un uso indebido de la web ni de los contenidos de sitios de terceros enlazados (por ejemplo WhatsApp, HubSpot, Stripe o Trustpilot).',
      },
      { type: 'h2', text: 'Legislación y jurisdicción' },
      {
        type: 'p',
        text: 'Se aplica la legislación española. Para cualquier controversia con consumidores serán competentes los juzgados del domicilio del consumidor.',
      },
    ],
  },

  'terminos-y-condiciones': {
    title: 'Términos y condiciones de contratación',
    description:
      'Condiciones de la consulta jurídica online: precio, pago, cambios, cancelaciones, devoluciones y derecho de desistimiento.',
    blocks: [
      { type: 'h2', text: '1. Quién presta el servicio' },
      {
        type: 'p',
        text: `${C.legalName}, CIF ${C.cif}, con domicilio en ${C.address}. El servicio lo presta la abogada ${C.lawyer}, colegiada en el ICAM con el número ${C.icamNumber}.`,
      },
      { type: 'h2', text: '2. Servicio que se contrata' },
      {
        type: 'p',
        text: 'A través de la web se reserva y paga una consulta jurídica de 30 minutos sobre extranjería o nacionalidad, por videollamada. La consulta no incluye la tramitación de expedientes; si se necesita, se enviará un presupuesto por separado (hoja de encargo).',
      },
      { type: 'h2', text: '3. Precio y pago' },
      {
        type: 'ul',
        items: [
          'Precio de la consulta: **100 €, IVA incluido** (82,64 € + 17,36 € de IVA al 21 %).',
          'El pago se hace con tarjeta o Google Pay en el momento de la reserva, a través de HubSpot y Stripe. El despacho no ve ni guarda los datos de la tarjeta.',
          'Tras el pago recibirás por email la confirmación de la cita y la factura.',
        ],
      },
      { type: 'h2', text: '4. Cambios y cancelaciones (anulaciones)' },
      {
        type: 'ul',
        items: [
          `Puedes cambiar o cancelar la cita gratis hasta 24 horas antes, escribiendo a ${email} o llamando al ${C.phone}.`,
          'Si cancelas con al menos 24 horas de antelación, te devolvemos el 100 % del importe.',
          'Si cancelas con menos antelación o no te presentas, no habrá devolución, aunque podremos ofrecerte un cambio de fecha si hay causa justificada.',
          'Si el despacho tiene que cancelar la cita, te ofreceremos otra fecha o la devolución completa, a tu elección.',
        ],
      },
      { type: 'h2', text: '5. Devoluciones' },
      {
        type: 'p',
        text: 'Las devoluciones se hacen en el mismo medio de pago que usaste, en un máximo de 14 días naturales desde que se acepta la cancelación. El plazo en que aparece el dinero en tu cuenta depende de tu banco.',
      },
      { type: 'h2', text: '6. Derecho de desistimiento' },
      {
        type: 'p',
        text: `Si eres consumidor, tienes derecho a desistir del contrato en un plazo de 14 días naturales desde la contratación, sin dar explicaciones (artículos 102 y siguientes del Real Decreto Legislativo 1/2007, Ley General para la Defensa de los Consumidores y Usuarios). Para ejercerlo, envía un email a ${email} o usa el modelo de formulario de abajo.`,
      },
      {
        type: 'p',
        text: '**Excepción:** si pides que la consulta se haga dentro de esos 14 días, al reservar aceptas expresamente que el servicio empiece antes y reconoces que, una vez realizada la consulta, pierdes el derecho de desistimiento (artículo 103.a de esa ley). Si desistes antes de la consulta, te devolvemos todo.',
      },
      { type: 'p', text: '**Modelo de formulario de desistimiento:**' },
      {
        type: 'quote',
        text: `A la atención de ${C.legalName}, ${C.address}, ${C.email}: Por la presente le comunico que desisto del contrato de la consulta reservada el [fecha]. Nombre: [ ]. Domicilio: [ ]. Fecha y firma (solo si se envía en papel).`,
      },
      { type: 'h2', text: '7. Confidencialidad' },
      {
        type: 'p',
        text: 'Toda la información que compartas está protegida por el secreto profesional de la abogacía.',
      },
      { type: 'h2', text: '8. Reclamaciones' },
      {
        type: 'p',
        text: `Puedes enviar quejas a ${email}. También puedes dirigirte al Servicio de Atención al Ciudadano del ICAM o a las Juntas Arbitrales de Consumo. Se aplica la ley española y son competentes los juzgados de tu domicilio.`,
      },
    ],
  },

  'politica-de-privacidad': {
    title: 'Política de privacidad',
    description: `Cómo trata ${C.legalName} tus datos personales, con qué finalidad, durante cuánto tiempo y cómo ejercer tus derechos.`,
    blocks: [
      { type: 'h2', text: 'Responsable del tratamiento' },
      { type: 'dynamic', kind: 'companyDetails' },
      { type: 'h2', text: 'Qué datos tratamos y para qué' },
      {
        type: 'table',
        head: ['Finalidad', 'Datos', 'Base legal (RGPD)', 'Cuánto tiempo'],
        rows: [
          [
            'Atender consultas por WhatsApp, email o formulario',
            'Nombre, contacto, mensaje',
            'Tu consentimiento (art. 6.1.a) y medidas precontractuales (art. 6.1.b)',
            'Hasta resolver la consulta y 1 año más',
          ],
          [
            'Gestionar la reserva y el pago de la consulta',
            'Nombre, email, comentarios que añadas, datos de la cita, justificante de pago',
            'Ejecución del contrato (art. 6.1.b)',
            'Mientras dure la relación y los plazos legales',
          ],
          [
            'Guardar la prueba de las condiciones que aceptas al reservar',
            'Email, fecha y hora, textos aceptados, idioma, página, dirección IP y navegador',
            'Obligación legal (art. 6.1.c) e interés legítimo en acreditar la aceptación (art. 6.1.f)',
            '5 años, por posibles reclamaciones',
          ],
          [
            'Prestar el servicio jurídico',
            'Datos de identidad, situación migratoria, familiares y documentos que aportes',
            'Ejecución del contrato (art. 6.1.b) y obligaciones legales (art. 6.1.c)',
            'Hasta 5 años tras terminar el asunto, por posibles responsabilidades',
          ],
          [
            'Facturación y contabilidad',
            'Nombre, NIF, importe',
            'Obligación legal (art. 6.1.c)',
            '6 años (Código de Comercio) y 4 años (normativa tributaria)',
          ],
          [
            'Analítica web y publicidad (solo si aceptas las cookies)',
            'Datos de navegación e identificadores de cookies',
            'Tu consentimiento (art. 6.1.a)',
            'Según la [Política de cookies](/politica-de-cookies)',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Si nos das datos de otras personas (por ejemplo familiares), debes informarles antes.',
      },
      { type: 'h2', text: 'Quién recibe tus datos' },
      {
        type: 'ul',
        items: [
          'Administraciones públicas (Oficinas de Extranjería, Ministerio de Justicia, consulados) cuando sea necesario para tu trámite.',
          'Proveedores que nos ayudan, con contrato de encargado del tratamiento: alojamiento web (Vercel Inc.), envío de los correos de la web (Resend), contenidos de la web y registro de aceptaciones (Sanity), HubSpot (reservas y gestión de clientes), Stripe (pagos), Google (correo, calendario y videollamadas), WhatsApp/Meta (mensajería) y asesoría contable.',
          'Solo si aceptas las cookies correspondientes: Google (Google Analytics y Google Tag Manager, analítica), Meta (Meta Pixel, publicidad) y LinkedIn (LinkedIn Insight Tag, publicidad).',
        ],
      },
      {
        type: 'p',
        text: 'Algunos de estos proveedores (Vercel, Resend, Sanity, HubSpot, Stripe, Google, Meta y LinkedIn) pueden tratar datos en EE. UU., amparados por el Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo de la Comisión Europea.',
      },
      { type: 'h2', text: 'Tus derechos' },
      {
        type: 'p',
        text: `Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos, y retirar tu consentimiento, escribiendo a ${email} con copia de tu documento de identidad. Si no estás satisfecho, puedes reclamar ante la Agencia Española de Protección de Datos ([www.aepd.es](https://www.aepd.es)).`,
      },
      { type: 'h2', text: 'Seguridad' },
      {
        type: 'p',
        text: 'Aplicamos medidas técnicas y organizativas adecuadas y el deber de secreto profesional.',
      },
      {
        type: 'p',
        text: '**Normativa:** Reglamento (UE) 2016/679 (RGPD) y Ley Orgánica 3/2018 (LOPDGDD).',
      },
    ],
  },

  'politica-de-cookies': {
    title: 'Política de cookies',
    description:
      'Qué cookies usa esta web, para qué sirven, cuánto duran y cómo aceptarlas, rechazarlas o cambiar tu elección.',
    blocks: [
      { type: 'h2', text: 'Qué son las cookies' },
      {
        type: 'p',
        text: 'Son pequeños archivos que la web guarda en tu navegador para que funcione o para obtener estadísticas. Las usamos conforme al artículo 22.2 de la LSSI y la Guía sobre el uso de las cookies de la AEPD.',
      },
      { type: 'h2', text: 'Cookies que usa esta web' },
      { type: 'dynamic', kind: 'cookieTable' },
      {
        type: 'p',
        text: 'Usamos también **Google Tag Manager**, una herramienta que no instala cookies propias y solo se encarga de cargar las etiquetas de analítica. Se activa únicamente si aceptas las cookies de analítica.',
      },
      { type: 'h2', text: 'Cómo aceptarlas o rechazarlas' },
      {
        type: 'p',
        text: 'Al entrar en la web verás un aviso con los botones «Aceptar», «Rechazar» y «Configurar», con el mismo peso visual. Las cookies que no son técnicas solo se instalan si las aceptas. Puedes cambiar tu elección en cualquier momento desde el enlace «Configurar cookies» del pie de página, o borrarlas desde tu navegador.',
      },
      { type: 'h2', text: 'Transferencias internacionales' },
      {
        type: 'p',
        text: 'Algunos proveedores (Google, Meta, LinkedIn) pueden tratar datos en EE. UU. Más información en nuestra [Política de privacidad](/politica-de-privacidad).',
      },
    ],
  },
};

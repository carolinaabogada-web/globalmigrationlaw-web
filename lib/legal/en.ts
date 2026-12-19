import { COMPANY as C } from '@/lib/company';
import type { LegalDoc, LegalSlug, LegalStrings } from './types';

const email = `[${C.email}](mailto:${C.email})`;

export const strings: LegalStrings = {
  links: {
    'aviso-legal': 'Legal notice',
    'terminos-y-condiciones': 'Terms and conditions',
    'politica-de-privacidad': 'Privacy policy',
    'politica-de-cookies': 'Cookie policy',
  },
  /** Rendered by the "company data" block; values come from lib/company.ts. */
  companyDetails: [
    `**Owner:** ${C.legalName}`,
    `**Tax ID (CIF):** ${C.cif}`,
    `**Registered office:** ${C.address}, Spain.`,
    `**Email:** ${email}`,
    `**Phone:** [${C.phone}](${C.phoneHref})`,
    `**Website:** [${C.website}](https://${C.website})`,
    `Registered in the Commercial Registry of Madrid (Registro Mercantil de Madrid), sheet ${C.registrySheet}, 1st entry (electronic folio), dated 3 November 2026.`,
  ],
  /** Rendered by the "cookie table" block; keep in step with lib/consent.ts. */
  cookieTable: {
    head: ['Cookie', 'Provider', 'Type and purpose', 'Duration', 'Consent required?'],
    rows: [
      ['NEXT_LOCALE', 'Own', 'Technical: remember the chosen language (ES/EN/AR)', 'Session', 'No'],
      ['gml_consent', 'Own', 'Technical: store your cookie choice', '12 months', 'No'],
      ['dcml_popup_shown (session storage)', 'Own', 'Technical: avoid repeating the welcome message during the same visit', 'Session', 'No'],
      ['_ga, _ga_<ID>', 'Google Analytics (Google Ireland Ltd.)', 'Analytics: visit statistics', '24 months', 'Yes'],
      ['_fbp', 'Meta Platforms Ireland Ltd.', 'Advertising: measure and show ads', '3 months', 'Yes'],
      ['li_sugr, bcookie, lidc, UserMatchHistory, AnalyticsSyncHistory', 'LinkedIn Ireland Unlimited Co.', 'Advertising: measure LinkedIn campaigns', '1 day to 12 months', 'Yes'],
    ],
  },
  updated: 'Last updated',
  translationNotice:
    'This is a translation provided for information purposes. In case of any discrepancy, the Spanish version prevails.',
};

export const docs: Record<LegalSlug, LegalDoc> = {
  'aviso-legal': {
    title: 'Legal notice',
    description: `Identification details of the owner of ${C.website}, ${C.legalName}, and terms of use of the website.`,
    blocks: [
      { type: 'h2', text: 'Identification details' },
      {
        type: 'p',
        text: 'In accordance with article 10 of Spanish Law 34/2002, of 11 July, on Information Society Services and Electronic Commerce (LSSI), the details of the owner of this website are as follows:',
      },
      { type: 'dynamic', kind: 'companyDetails' },
      { type: 'h2', text: 'Regulated profession details' },
      {
        type: 'ul',
        items: [
          `**Responsible lawyer:** ${C.lawyer}. Law degree (Licenciatura en Derecho) obtained in Spain (Complutense University of Madrid).`,
          `**Professional body:** Madrid Bar Association (Ilustre Colegio de la Abogacía de Madrid, ICAM), membership number ${C.icamNumber}.`,
          '**Applicable professional rules:** General Statute of the Spanish Legal Profession (Royal Decree 135/2021), Code of Ethics of the Spanish Legal Profession and ICAM regulations, available at [www.abogacia.es](https://www.abogacia.es) and [www.icam.es](https://www.icam.es).',
        ],
      },
      { type: 'h2', text: 'Purpose' },
      {
        type: 'p',
        text: 'This website provides information about legal advice services in immigration, nationality and international mobility, and allows consultations to be booked and paid for online. Using the website implies acceptance of this legal notice.',
      },
      { type: 'h2', text: 'Use of the website' },
      {
        type: 'p',
        text: 'Users undertake to use the website lawfully and not to damage it or prevent it from working. The information published is general and for guidance only: it does not constitute legal advice for a specific case, which is only provided once the service has been contracted.',
      },
      { type: 'h2', text: 'Intellectual property' },
      {
        type: 'p',
        text: 'The texts, logos, design and other content of the website belong to the owner or to third parties who have authorised their use. They may not be copied or distributed without written authorisation.',
      },
      { type: 'h2', text: 'Liability and links' },
      {
        type: 'p',
        text: 'The owner is not liable for damage caused by improper use of the website or for the content of linked third-party sites (for example WhatsApp, HubSpot, Stripe or Trustpilot).',
      },
      { type: 'h2', text: 'Governing law and jurisdiction' },
      {
        type: 'p',
        text: 'Spanish law applies. Any dispute with consumers will be heard by the courts of the consumer’s place of residence.',
      },
    ],
  },

  'terminos-y-condiciones': {
    title: 'Terms and conditions of contract',
    description:
      'Terms of the online legal consultation: price, payment, changes, cancellations, refunds and right of withdrawal.',
    blocks: [
      { type: 'h2', text: '1. Who provides the service' },
      {
        type: 'p',
        text: `${C.legalName}, Tax ID ${C.cif}, with registered office at ${C.address}. The service is provided by the lawyer ${C.lawyer}, member of the Madrid Bar Association (ICAM) under number ${C.icamNumber}.`,
      },
      { type: 'h2', text: '2. Service contracted' },
      {
        type: 'p',
        text: 'Through the website you book and pay for a 60-minute legal consultation on immigration or nationality, by video call. The consultation does not include handling applications; if this is needed, a separate quote (engagement letter) will be sent.',
      },
      { type: 'h2', text: '3. Price and payment' },
      {
        type: 'ul',
        items: [
          'Consultation price: **€100, VAT included** (€82.64 + €17.36 VAT at 21%).',
          'Payment is made by card or Google Pay at the time of booking, through HubSpot and Stripe. The firm never sees or stores your card details.',
          'After payment you will receive the appointment confirmation and the invoice by email.',
        ],
      },
      { type: 'h2', text: '4. Changes and cancellations' },
      {
        type: 'ul',
        items: [
          `You can change or cancel the appointment free of charge up to 24 hours before, by writing to ${email} or calling ${C.phone}.`,
          'If you cancel at least 24 hours in advance, we will refund 100% of the amount.',
          'If you cancel with less notice or do not attend, there will be no refund, although we may offer you a new date if there is a justified reason.',
          'If the firm has to cancel the appointment, we will offer you another date or a full refund, at your choice.',
        ],
      },
      { type: 'h2', text: '5. Refunds' },
      {
        type: 'p',
        text: 'Refunds are made to the same payment method you used, within a maximum of 14 calendar days from the date the cancellation is accepted. The time it takes for the money to appear in your account depends on your bank.',
      },
      { type: 'h2', text: '6. Right of withdrawal' },
      {
        type: 'p',
        text: `If you are a consumer, you have the right to withdraw from the contract within 14 calendar days of contracting, without giving any reason (articles 102 et seq. of Royal Legislative Decree 1/2007, General Law for the Protection of Consumers and Users). To exercise it, send an email to ${email} or use the model form below.`,
      },
      {
        type: 'p',
        text: '**Exception:** if you ask for the consultation to take place within those 14 days, when booking you expressly agree that the service begins earlier and acknowledge that, once the consultation has been carried out, you lose the right of withdrawal (article 103.a of that law). If you withdraw before the consultation, we will refund everything.',
      },
      { type: 'p', text: '**Model withdrawal form:**' },
      {
        type: 'quote',
        text: `To ${C.legalName}, ${C.address}, ${C.email}: I hereby give notice that I withdraw from the contract for the consultation booked on [date]. Name: [ ]. Address: [ ]. Date and signature (only if sent on paper).`,
      },
      { type: 'h2', text: '7. Confidentiality' },
      {
        type: 'p',
        text: 'All the information you share is protected by lawyer–client professional secrecy.',
      },
      { type: 'h2', text: '8. Complaints' },
      {
        type: 'p',
        text: `You can send complaints to ${email}. You can also contact the ICAM Citizen Service or the Consumer Arbitration Boards (Juntas Arbitrales de Consumo). Spanish law applies and the courts of your place of residence have jurisdiction.`,
      },
    ],
  },

  'politica-de-privacidad': {
    title: 'Privacy policy',
    description: `How ${C.legalName} processes your personal data, for what purpose, for how long and how to exercise your rights.`,
    blocks: [
      { type: 'h2', text: 'Data controller' },
      { type: 'dynamic', kind: 'companyDetails' },
      { type: 'h2', text: 'What data we process and why' },
      {
        type: 'table',
        head: ['Purpose', 'Data', 'Legal basis (GDPR)', 'How long'],
        rows: [
          [
            'Answering enquiries by WhatsApp, email or form',
            'Name, contact details, message',
            'Your consent (art. 6.1.a) and pre-contractual measures (art. 6.1.b)',
            'Until the enquiry is resolved and 1 more year',
          ],
          [
            'Managing the booking and payment of the consultation',
            'Name, email, any comments you add, appointment details, proof of payment',
            'Performance of the contract (art. 6.1.b)',
            'For the duration of the relationship and the legal periods',
          ],
          [
            'Keeping proof of the conditions you accept when booking',
            'Email, date and time, accepted texts, language, page, IP address and browser',
            'Legal obligation (art. 6.1.c) and legitimate interest in proving acceptance (art. 6.1.f)',
            '5 years, for possible claims',
          ],
          [
            'Providing the legal service',
            'Identity data, immigration status, family members and documents you provide',
            'Performance of the contract (art. 6.1.b) and legal obligations (art. 6.1.c)',
            'Up to 5 years after the matter ends, for possible liabilities',
          ],
          [
            'Invoicing and accounting',
            'Name, tax ID, amount',
            'Legal obligation (art. 6.1.c)',
            '6 years (Commercial Code) and 4 years (tax regulations)',
          ],
          [
            'Web analytics and advertising (only if you accept cookies)',
            'Browsing data and cookie identifiers',
            'Your consent (art. 6.1.a)',
            'As set out in the [Cookie policy](/politica-de-cookies)',
          ],
        ],
      },
      {
        type: 'p',
        text: 'If you give us data about other people (for example family members), you must inform them first.',
      },
      { type: 'h2', text: 'Who receives your data' },
      {
        type: 'ul',
        items: [
          'Public authorities (Immigration Offices, Ministry of Justice, consulates) when necessary for your application.',
          'Providers who help us, under a data processing agreement: web hosting (Vercel Inc.), delivery of the website’s emails (Resend), website content and record of acceptances (Sanity), HubSpot (bookings and client management), Stripe (payments), Google (email, calendar and video calls), WhatsApp/Meta (messaging) and our accounting firm.',
          'Only if you accept the corresponding cookies: Google (Google Analytics and Google Tag Manager, analytics), Meta (Meta Pixel, advertising) and LinkedIn (LinkedIn Insight Tag, advertising).',
        ],
      },
      {
        type: 'p',
        text: 'Some of these providers (Vercel, Resend, Sanity, HubSpot, Stripe, Google, Meta and LinkedIn) may process data in the USA, under the EU-US Data Privacy Framework or the European Commission’s standard contractual clauses.',
      },
      { type: 'h2', text: 'Your rights' },
      {
        type: 'p',
        text: `You can request access, rectification, erasure, objection, restriction and portability of your data, and withdraw your consent, by writing to ${email} with a copy of your identity document. If you are not satisfied, you can lodge a complaint with the Spanish Data Protection Agency ([www.aepd.es](https://www.aepd.es)).`,
      },
      { type: 'h2', text: 'Security' },
      {
        type: 'p',
        text: 'We apply appropriate technical and organisational measures and the duty of professional secrecy.',
      },
      {
        type: 'p',
        text: '**Regulations:** Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).',
      },
    ],
  },

  'politica-de-cookies': {
    title: 'Cookie policy',
    description:
      'Which cookies this website uses, what they are for, how long they last and how to accept, reject or change your choice.',
    blocks: [
      { type: 'h2', text: 'What cookies are' },
      {
        type: 'p',
        text: 'They are small files that the website stores in your browser so that it works or to obtain statistics. We use them in accordance with article 22.2 of the LSSI and the Spanish Data Protection Agency (AEPD) Guide on the use of cookies.',
      },
      { type: 'h2', text: 'Cookies used on this website' },
      { type: 'dynamic', kind: 'cookieTable' },
      {
        type: 'p',
        text: 'We also use **Google Tag Manager**, a tool that does not set cookies of its own and only loads the analytics tags. It is activated only if you accept analytics cookies.',
      },
      { type: 'h2', text: 'How to accept or reject them' },
      {
        type: 'p',
        text: 'When you visit the website you will see a notice with the buttons “Accept”, “Reject” and “Settings”, with the same visual weight. Non-technical cookies are only set if you accept them. You can change your choice at any time from the “Cookie settings” link in the footer, or delete them from your browser.',
      },
      { type: 'h2', text: 'International transfers' },
      {
        type: 'p',
        text: 'Some providers (Google, Meta, LinkedIn) may process data in the USA. More information in our [Privacy policy](/politica-de-privacidad).',
      },
    ],
  },
};

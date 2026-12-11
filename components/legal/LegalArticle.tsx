import { PortableText, type PortableTextComponents } from 'next-sanity';
import { Link } from '@/i18n/navigation';
import type { LegalStrings } from '@/lib/legal';
import type { LegalPtBlock, PtLegalDynamic, PtLegalTable } from '@/lib/legal/portableText';
import { InlineText } from './InlineText';

const LINK_CLASS = 'text-primary underline underline-offset-2 hover:text-accent';

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className='mb-6 overflow-x-auto rounded-xl border border-border'>
      <table className='w-full min-w-[640px] border-collapse text-[14px]'>
        <thead className='bg-bg-alt'>
          <tr>
            {head.map((cell, i) => (
              <th
                key={i}
                scope='col'
                className='border-b border-border px-4 py-3 text-start font-semibold text-primary'
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className='align-top even:bg-bg-alt/40'>
              {row.map((cell, c) => (
                <td key={c} className='border-b border-border px-4 py-3'>
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function components(data: LegalStrings): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => <p className='mb-4'>{children}</p>,
      h2: ({ children }) => (
        <h2 className='mb-3 mt-10 font-serif text-[22px] leading-snug text-primary md:text-[26px]'>
          {children}
        </h2>
      ),
      blockquote: ({ children }) => (
        <blockquote className='mb-4 border-s-4 border-accent bg-bg-alt px-5 py-4 italic'>
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className='mb-4 list-disc space-y-2 ps-6 marker:text-accent'>{children}</ul>
      ),
      number: ({ children }) => (
        <ol className='mb-4 list-decimal space-y-2 ps-6 marker:text-accent'>{children}</ol>
      ),
    },
    marks: {
      strong: ({ children }) => <strong className='font-semibold text-ink'>{children}</strong>,
      em: ({ children }) => <em>{children}</em>,
      link: ({ value, children }) => {
        const href: string = value?.href || '';
        if (href.startsWith('/')) {
          return (
            <Link href={href} className={LINK_CLASS}>
              {children}
            </Link>
          );
        }
        const external = href.startsWith('http');
        // <bdi> keeps emails, phones and URLs left-to-right inside
        // Arabic paragraphs; it has no effect in LTR text.
        return (
          <bdi>
            <a
              href={href}
              dir='ltr'
              className={LINK_CLASS}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {children}
            </a>
          </bdi>
        );
      },
    },
    types: {
      legalTable: ({ value }: { value: PtLegalTable }) => (
        <Table head={value.head || []} rows={(value.rows || []).map((r) => r.cells || [])} />
      ),
      legalDynamic: ({ value }: { value: PtLegalDynamic }) =>
        value.kind === 'cookieTable' ? (
          <Table head={data.cookieTable.head} rows={data.cookieTable.rows} />
        ) : (
          <ul className='mb-4 list-disc space-y-2 ps-6 marker:text-accent'>
            {data.companyDetails.map((item, i) => (
              <li key={i}>
                <InlineText text={item} />
              </li>
            ))}
          </ul>
        ),
    },
  };
}

export function LegalArticle({
  title,
  body,
  data,
  rtl,
  updatedLabel,
  updatedDate,
  translationNotice,
}: {
  title: string;
  /** Portable Text from Sanity (or converted from the code fallback). */
  body: LegalPtBlock[];
  /** Locale data for the automatic blocks (company data, cookie table). */
  data: LegalStrings;
  rtl: boolean;
  updatedLabel: string;
  updatedDate: string;
  translationNotice?: string;
}) {
  return (
    <article
      dir={rtl ? 'rtl' : 'ltr'}
      className='animate-fade-up px-0 pb-16 pt-14 md:pb-24 md:pt-20'
    >
      {/* A bit wider than the narrow container so the 5-column cookie table fits. */}
      <div className='mx-auto w-full max-w-4xl px-5 md:px-12'>
        <h1 className='mb-4 font-serif text-[32px] leading-tight text-primary md:text-[42px]'>
          {title}
        </h1>
        <p className='mb-8 text-[13.5px] text-ink-soft'>
          {updatedLabel}: {updatedDate}
        </p>
        {translationNotice ? (
          <p className='mb-8 rounded-lg border border-border bg-bg-alt px-4 py-3 text-[13.5px] text-ink-muted'>
            {translationNotice}
          </p>
        ) : null}
        <div className='text-[15.5px] leading-relaxed text-ink-muted'>
          <PortableText value={body} components={components(data)} />
        </div>
      </div>
    </article>
  );
}

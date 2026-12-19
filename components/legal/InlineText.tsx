import { Fragment } from 'react';
import { Link } from '@/i18n/navigation';

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
const LINK_CLASS = 'text-primary underline underline-offset-2 hover:text-accent';

/** Renders the legal texts' inline markup: **bold** and [label](href). */
export function InlineText({
  text,
  linkClassName = LINK_CLASS,
}: {
  text: string;
  linkClassName?: string;
}) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const [, bold, label, href] = match;

    if (bold !== undefined) {
      parts.push(<strong className='font-semibold text-ink'>{bold}</strong>);
    } else if (href.startsWith('/')) {
      parts.push(
        <Link href={href} className={linkClassName}>
          {label}
        </Link>,
      );
    } else {
      // <bdi> keeps emails, phones and URLs in left-to-right order
      // inside Arabic (RTL) paragraphs; it has no effect in LTR text.
      const external = href.startsWith('http');
      parts.push(
        <bdi>
          <a
            href={href}
            dir='ltr'
            className={linkClassName}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {label}
          </a>
        </bdi>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}

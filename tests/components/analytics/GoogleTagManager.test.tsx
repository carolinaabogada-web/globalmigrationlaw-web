import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GoogleTagManagerScript } from '@/components/analytics/GoogleTagManager';

describe('GoogleTagManagerScript', () => {
  it('renders nothing when NEXT_PUBLIC_GTM_ID is not set', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', '');
    const { container } = render(<GoogleTagManagerScript />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the init script with the GTM id inlined', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', 'GTM-TEST');
    const { container } = render(<GoogleTagManagerScript />);
    expect(container.querySelector('script')?.textContent).toContain("'GTM-TEST'");
  });
});

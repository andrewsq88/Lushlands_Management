import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AuthForm } from '../AuthForm';
import { PublicPage } from './PublicPage';
import { REGISTER_PREP_CARD_HREF } from './registerPrep';

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({ signUp: vi.fn(), signIn: vi.fn(), user: null, loading: false, signOut: vi.fn() }),
}));

const HEADLINE = "Does your rental need to go on England's new landlord register?";
const LINE =
  "Answer a few quick questions with RegisterPrep's free checker to see whether you need to register and what to have ready.";
const BUTTON = 'Try the free checker';
const SMALL = 'RegisterPrep is an independent guide and is not part of government.';

/** react-dom/server escapes apostrophes in text nodes. */
function inHtml(value: string): string {
  return value.replace(/'/g, '&#x27;');
}
const HREF_ESCAPED = REGISTER_PREP_CARD_HREF.replace(/&/g, '&amp;');

const WITH_CARD = ['/', '/guides/landlord-register-england'];
const WITHOUT_CARD = [
  '/welcome',
  '/faq',
  '/terms',
  '/privacy',
  '/disclaimer',
  '/guides/track-rent-payments',
  '/guides/maintenance-log-template',
  '/guides/tenant-records',
  '/guides/property-management-for-letting-agents',
];

function pageHtml(path: string): string {
  return renderToString(<PublicPage path={path} signedIn={false} />);
}

describe('RegisterPrep cross-promo card', () => {
  it('points the card button at the checker with the cross-promo query', () => {
    expect(REGISTER_PREP_CARD_HREF).toBe(
      'https://www.registerprep.co.uk/do-i-need-to-register/?utm_source=lushlands&utm_medium=referral&utm_campaign=cross_promo&utm_content=register_card',
    );
  });

  it.each(WITH_CARD)('renders the exact card once on %s, clear of ad slots', (path) => {
    const html = pageHtml(path);
    expect(html.split(inHtml(HEADLINE)).length - 1).toBe(1);
    expect(html).toContain(inHtml(LINE));
    expect(html).toContain(inHtml(SMALL));
    const hrefAt = html.indexOf(`href="${HREF_ESCAPED}"`);
    expect(hrefAt).toBeGreaterThan(-1);
    const link = html.slice(hrefAt, hrefAt + 600);
    expect(link).toContain(BUTTON);
    expect(link).toContain('rel="noopener"');
    expect(link).toContain('target="_blank"');

    const asideStart = html.indexOf('<aside');
    const asideEnd = html.indexOf('</aside>');
    const aside = html.slice(asideStart, asideEnd);
    expect(asideStart).toBeGreaterThan(-1);
    expect(aside).not.toContain('fixed');
    expect(aside).not.toContain('dialog');
    expect(aside).not.toMatch(/handles registration|guarantees compliance/i);

    const slots = [...html.matchAll(/data-ad-slot="/g)].map((match) => match.index ?? -1);
    const previous = slots.filter((index) => index < asideStart).at(-1);
    const next = slots.find((index) => index > asideEnd);
    expect(previous).toBeTypeOf('number');
    expect(next).toBeTypeOf('number');
    expect(html.slice(previous, asideStart)).toMatch(/<h2\b/);
    expect(html.slice(asideEnd, next)).toMatch(/<h2\b/);
  });

  it.each(WITHOUT_CARD)('does not render the card on %s', (path) => {
    const html = pageHtml(path);
    expect(html).not.toContain(inHtml(HEADLINE));
    expect(html).not.toContain(HREF_ESCAPED);
    expect(html).not.toContain(BUTTON);
  });

  it('keeps the England guide on the checker, without the prep pack or homepage', () => {
    const html = pageHtml('/guides/landlord-register-england');
    const hrefs = [...html.matchAll(/href="(https:\/\/www\.registerprep\.co\.uk[^"]*)"/g)].map((match) =>
      match[1].replace(/&amp;/g, '&'),
    );
    expect(hrefs).toEqual([REGISTER_PREP_CARD_HREF]);
    expect(html).not.toContain('/prep-pack/');
    expect(html).not.toContain('Check if you need to register');
    expect(html).not.toContain('See the prep pack');
    expect(html).not.toContain('Landlord register checker');
    expect(html).not.toContain('https://www.registerprep.co.uk/?');
    expect(pageHtml('/')).toContain('Landlord register checker');
    expect(pageHtml('/welcome')).toContain('Landlord register checker');
  });

  it('is absent from the sign-in form', () => {
    render(<AuthForm />);
    expect(screen.queryByText(HEADLINE)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Try the free checker/ })).not.toBeInTheDocument();
  });
});

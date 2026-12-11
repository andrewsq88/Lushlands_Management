import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { PUBLIC_PAGES } from './pageMeta';
import { PRIVATE_PATHS, PUBLIC_PATHS } from './publicPaths';
import { buildRobotsTxt, buildSitemapXml } from './sitemap';
import { OFFICIAL_SOURCES } from './sources';

function words(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

describe('public SEO', () => {
  it('gives every guide a 40 to 60 word answer and a last-updated date', () => {
    for (const guide of GUIDES) {
      const count = words(guide.shortAnswer);
      expect(count, guide.path).toBeGreaterThanOrEqual(40);
      expect(count, guide.path).toBeLessThanOrEqual(60);
      expect(guide.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(guide.title.length).toBeLessThan(60);
      expect(guide.description.length).toBeLessThan(155);
    }
  });

  it('keeps titles and descriptions unique', () => {
    const titles = PUBLIC_PAGES.map((page) => page.title);
    const descriptions = PUBLIC_PAGES.map((page) => page.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const page of PUBLIC_PAGES) {
      expect(page.canonical.startsWith('https://www.lushlandsmanagement.com')).toBe(true);
    }
  });

  it('allows AI crawlers on public pages and leaves private routes out of the sitemap', () => {
    const robots = buildRobotsTxt();
    for (const agent of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot']) {
      expect(robots).toContain(`User-agent: ${agent}\n`);
    }
    for (const path of PUBLIC_PATHS) {
      expect(robots).toContain(`Allow: ${path}\n`);
    }
    const sitemap = buildSitemapXml();
    for (const path of PRIVATE_PATHS) {
      expect(sitemap).not.toContain(`https://www.lushlandsmanagement.com${path}`);
      expect(robots).toContain(`Disallow: ${path}\n`);
    }
    expect(sitemap).toContain('https://www.lushlandsmanagement.com/guides/how-to-reference-a-tenant');
    expect(sitemap).toContain('https://www.lushlandsmanagement.com/guides/end-of-tenancy-checklist');
    expect(sitemap).not.toContain('/auth');
    expect(sitemap).not.toContain('/payments');
    expect(sitemap).not.toContain('/subscription');
  });

  it('cites only https official sources', () => {
    for (const url of Object.values(OFFICIAL_SOURCES)) {
      expect(url.startsWith('https://www.gov.uk/')).toBe(true);
    }
  });
});

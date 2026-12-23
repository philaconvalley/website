import { test, expect } from '@playwright/test';

/**
 * The crew, partner, and client-proof sections show only people and
 * organizations that said yes (src/lib/showcase.ts). These tests run against a
 * build, where drafts must never appear, and they hold whether or not any
 * entry has been approved yet:
 * - no draft badge on any page;
 * - a section either is absent or has at least one card;
 * - every card that does appear has what the schema promises.
 */

for (const route of ['/about', '/support']) {
  test(`${route} shows no draft entries`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('[data-draft]')).toHaveCount(0);
  });
}

test('About shows the crew only with real photos, each linked to a bio', async ({ page }) => {
  await page.goto('/about');
  const team = page.getByTestId('team');
  if ((await team.count()) === 0) return;
  const members = team.locator('li');
  expect(await members.count()).toBeGreaterThan(0);
  for (const member of await members.all()) {
    const photo = member.locator('img');
    await expect(photo).toHaveAttribute('alt', /\S/);
    await photo.scrollIntoViewIfNeeded();
    // Lazy images load after scrolling, so wait for the real size.
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0);
    await expect(member.locator('h3')).not.toBeEmpty();
    await expect(member.locator('p')).toHaveText(/^Crew · \S/);
    // The bio lives on the member's own page (crew redesign, 10/23/2026).
    const href = await member.getByRole('link').getAttribute('href');
    expect(href).toMatch(/^\/about\/crew\/[\w-]+$/);
    const bio = await page.request.get(href!);
    expect(bio.status()).toBe(200);
  }
});

test('About shows partners only with real logos', async ({ page }) => {
  await page.goto('/about');
  const partners = page.getByTestId('partners');
  if ((await partners.count()) === 0) return;
  const cards = partners.locator('li');
  expect(await cards.count()).toBeGreaterThan(0);
  for (const card of await cards.all()) {
    const logo = card.locator('img');
    await expect(logo).toHaveAttribute('alt', /\S/);
    await logo.scrollIntoViewIfNeeded();
    // Lazy images load after scrolling, so wait for the real size.
    await expect
      .poll(() => logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test('Studio is a 404 with no approved client story, and links to it match', async ({ page }) => {
  const studioLive = (await page.goto('/studio'))?.status() === 200;
  for (const route of ['/', '/about', '/support']) {
    await page.goto(route);
    const links = page.locator('a[href="/studio"]');
    if (studioLive) await expect(links.first()).toBeAttached();
    else await expect(links).toHaveCount(0);
  }
});

test('Studio asks for one thing, and shows only finished client proof', async ({ page }) => {
  const response = await page.goto('/studio');
  test.skip(response?.status() !== 200, 'Studio waits for its first approved client story');
  await expect(page.locator('[data-draft]')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveText('Built with you. Run by you.');
  await expect(page.getByTestId('studio-cta')).toHaveAttribute('href', '/contact');
  const proofs = page.getByTestId('studio-proof');
  // "See the work" exists only when there is work to see.
  await expect(page.getByRole('link', { name: 'See the work' })).toHaveCount(
    (await proofs.count()) > 0 ? 1 : 0,
  );
  for (const proof of await proofs.all()) {
    await expect(proof.locator('h3')).not.toBeEmpty();
    // An approved story shows something real: a screenshot or the client's words.
    expect(
      (await proof.locator('img').count()) + (await proof.locator('blockquote').count()),
    ).toBeGreaterThan(0);
    for (const img of await proof.locator('img').all()) {
      await expect(img).toHaveAttribute('alt', /\S/);
    }
  }
});

test('an offer is a card only until it has a client story', async ({ page }) => {
  const response = await page.goto('/studio');
  test.skip(response?.status() !== 200, 'Studio waits for its first approved client story');
  for (const kind of ['build', 'teach', 'host']) {
    const offer = page.getByTestId(`studio-offer-${kind}`);
    const hasStory = (await offer.getByTestId('studio-proof').count()) > 0;
    await expect(offer.getByTestId('studio-offer-card')).toHaveCount(hasStory ? 0 : 1);
    await expect(offer.getByTestId('studio-offer-heading')).toHaveCount(hasStory ? 1 : 0);
  }
});

test('a client card leads with the new site, larger than the old one', async ({ page }) => {
  const response = await page.goto('/studio');
  test.skip(response?.status() !== 200, 'Studio waits for its first approved client story');
  for (const card of await page.getByTestId('studio-proof').all()) {
    if ((await card.locator('[data-shot="before"]').count()) === 0) continue;
    const after = await card.locator('[data-shot="after"]').boundingBox();
    const before = await card.locator('[data-shot="before"]').boundingBox();
    expect(after!.width).toBeGreaterThan(before!.width * 1.5);
    expect(after!.y).toBeLessThan(before!.y);
  }
});

test('Studio counts the same free nights as its client stories', async ({ page }) => {
  const response = await page.goto('/studio');
  test.skip(response?.status() !== 200, 'Studio waits for its first approved client story');
  let total = 0;
  for (const line of await page.getByTestId('nights-funded').allTextContents()) {
    total += Number(line.match(/\d+/)?.[0]);
  }
  const words = [
    'zero',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
  ];
  const claim = page.getByTestId('studio-does-good');
  if (total > 0) {
    await expect(claim).toContainText(`free build nights, about ${words[total] ?? total} so far.`);
  } else {
    await expect(claim).not.toContainText(/\d|about/);
  }
});

test('the old case-study pages are gone', async ({ page }) => {
  const response = await page.goto('/work/preview-dsm215');
  expect(response?.status()).toBe(404);
});

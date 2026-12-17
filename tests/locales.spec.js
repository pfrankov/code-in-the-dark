import { expect, test } from '@playwright/test';

test('development server serves the language index and each advertised locale', async ({ request }) => {
  const index = await request.get('/locales/languages.json');
  expect(index.ok()).toBe(true);
  const { languages } = await index.json();
  expect(languages[0]).toBe('en');
  expect(languages).toContain('ru');
  for (const language of languages) {
    const locale = await request.get(`/locales/${language}.json`);
    expect(locale.ok()).toBe(true);
    expect(Object.keys(await locale.json()).length).toBeGreaterThan(0);
  }
  const missing = await request.get('/locales/not-a-locale.json', {
    headers: { Accept: 'application/json' },
  });
  expect(missing.status()).toBe(404);
});

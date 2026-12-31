import { test, expect } from '@playwright/test';

test('page has correct title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Awesome DSA/);
});

test('home introduces the unified DSA experience', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: 'Data structures & algorithms, structured and interactive.',
      level: 1,
    })
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Games' })).toBeVisible();
});

test('games hub lists the engineering catalogue', async ({ page }) => {
  await page.goto('/games/engineering/');

  await expect(
    page.getByRole('heading', { name: 'Engineering', level: 1 })
  ).toBeVisible();
  for (const group of ['Sorting', 'Searching', 'Storage and indexing']) {
    await expect(
      page.getByRole('heading', { name: group, exact: true })
    ).toBeVisible();
  }
});

test('theory page links into an interactive visualiser', async ({ page }) => {
  await page.goto('/games/engineering/bubble-sort/');

  await expect(
    page.getByRole('heading', { name: 'Bubble Sort', exact: true, level: 1 })
  ).toBeVisible();
  await page
    .getByRole('link', { name: /Bubble Sort Visualiser/i })
    .first()
    .click();
  await expect(page).toHaveURL(
    /\/games\/engineering\/bubble-sort\/interactive\//
  );
});

test('theme toggles', async ({ page }) => {
  await page.goto('/');

  const initial = await page.locator('html').getAttribute('data-theme');
  await page.getByTestId('theme-toggle').first().click();
  const theme = await page.locator('html').getAttribute('data-theme');
  expect(theme).not.toBe(initial);
  expect(['awesome-dsa-dark', 'awesome-dsa-light']).toContain(theme);
});

test('404 page for unknown routes', async ({ page }) => {
  await page.goto('/nonexistent');

  await expect(page.getByText('404')).toBeVisible();
});

import { expect, test } from '@playwright/test';

test('home page loads and runs its script without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.clock.setFixedTime(new Date('2028-06-15T12:00:00Z'));

  await page.goto('/');

  await expect(page).toHaveTitle('claude_one');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'claude_one',
  );
  await expect(page.getByRole('contentinfo')).toHaveText('© 2026–2028');
  expect(errors).toEqual([]);
});

test('home page fits the screen width', async ({ page }) => {
  await page.goto('/');

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

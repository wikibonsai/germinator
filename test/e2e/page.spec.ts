import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

test('the first screen explains itself, and a ready-made entry opens without a key', async ({ page }: { page: Page }) => {
  await page.goto('/');
  await expect(page.locator('.explainer')).toBeVisible();
  await page.getByRole('button', { name: 'context window', exact: true }).click();
  await expect(page.locator('.explainer')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Context window' })).toBeVisible();
});

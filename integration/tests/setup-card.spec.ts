import { expect, test } from '@playwright/test';

test('switches client guides without closing the card or losing the selected tab', async ({
	page
}) => {
	await page.goto('/patterns/setup-card.html');
	const card = page.locator('details.accordion');
	const tabs = card.getByRole('tab');
	const panel = card.getByRole('tabpanel');
	await expect(tabs).toHaveCount(6);
	await expect(panel).toHaveAccessibleName('Copilot CLI');
	await card.getByRole('tab', { name: 'VS Code' }).click();
	await expect(panel).toHaveAccessibleName('VS Code');
	await card.getByRole('tab', { selected: true }).press('End');
	await expect(panel).toHaveAccessibleName('Claude');

	const summary = card.locator('summary');
	await summary.press('Enter');
	await expect(tabs).toHaveCount(0);
	await summary.press('Space');
	await expect(panel).toHaveAccessibleName('Claude');
});

test('copies the visible server endpoint and announces the result', async ({ context, page }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto('/patterns/setup-card.html');
	const endpoint = page.locator('[data-copy-endpoint]');
	await endpoint.getByRole('button', { name: 'Copy server endpoint' }).click();
	await expect(endpoint.getByRole('status')).toHaveText('Endpoint copied.');
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		await endpoint.locator('code').innerText()
	);
});

test('keeps the endpoint available when clipboard access is denied', async ({ page }) => {
	await page.addInitScript(() => {
		navigator.clipboard.writeText = () =>
			Promise.reject(new DOMException('Denied', 'NotAllowedError'));
	});
	await page.goto('/patterns/setup-card.html');
	const endpoint = page.locator('[data-copy-endpoint]');
	await endpoint.getByRole('button', { name: 'Copy server endpoint' }).click();
	await expect(endpoint.getByRole('status')).toContainText('copy the endpoint manually');
	await expect(endpoint.locator('code')).toBeVisible();
});

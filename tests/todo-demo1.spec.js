import { test, expect } from '@playwright/test';

test('test to-do app @sanity', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');
    await page.locator('html').click();
    await page.getByTestId('text-input').click();
    await page.getByTestId('text-input').fill('buy grocery');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('go for walk');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('play');
    await page.getByTestId('text-input').press('Enter');
    await page.getByRole('listitem').filter({ hasText: 'buy grocery' }).getByTestId('todo-item-toggle').check();
    await page.getByRole('listitem').filter({ hasText: 'play' }).getByTestId('todo-item-toggle').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await page.getByTestId('todo-item-label').click();
    await page.getByTestId('todo-item-toggle').check();
    await page.getByRole('link', { name: 'Completed' }).click();
    await page.getByRole('link', { name: 'Active' }).click();
    await page.getByRole('link', { name: 'All' }).click();
    await expect(page.getByTestId('todo-item-label')).toContainText('go for walk');
    await page.getByTestId('text-input').click();
    await page.getByTestId('text-input').fill('football');
    await page.getByTestId('text-input').press('Enter');

    //for failure:
    await expect(page.locator('.todo-list li')).toHaveCount(0);

});

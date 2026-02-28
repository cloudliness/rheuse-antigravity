import { test, expect } from '@playwright/test';

test.describe('E-commerce Flow', () => {
    test('should load home page and navigate to a product', async ({ page }) => {
        await page.goto('http://localhost:3000');

        // Check for hero text
        await expect(page.locator('h1')).toContainText('Elevate your everyday');

        // Click on the first product (using the name from the card)
        await page.click('text=Bamboo Straw Set');

        // Verify product page
        await expect(page).toHaveURL(/\/product\/1/);
        await expect(page.locator('h1')).toContainText('Bamboo Straw Set');
    });

    test('should add a product to the cart from product page', async ({ page }) => {
        await page.goto('http://localhost:3000/product/1');

        // Click Add to Bag
        await page.click('button[data-testid="add-to-bag-button"]:has-text("Add to Bag")');

        // Check if cart drawer opens
        await expect(page.locator('h2:has-text("Your Bag")')).toBeVisible();
        await expect(page.locator('h3:has-text("Bamboo Straw Set")')).toBeVisible();

        // Check cart count in navbar
        const cartCount = page.locator('span.bg-accent.text-white');
        await expect(cartCount).toContainText('1');
    });

    test('should navigate to account page (preview mode)', async ({ page }) => {
        await page.goto('http://localhost:3000/account?preview=true');
        await expect(page).toHaveURL(/\/account/);
        await expect(page.locator('h1')).toContainText('My Account');
    });
});

// File: tests/e2e/landing-page.spec.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Landing Page E2E Tests

import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/RelationFlips/);
  });

  test('displays main hero section', async ({ page }) => {
    // Check for main headline
    const headline = page.getByRole('heading', { 
      name: /deepen your relationships through meaningful conversation/i 
    });
    await expect(headline).toBeVisible();

    // Check for psychology-backed badge
    const badge = page.getByText(/psychology-backed conversations/i);
    await expect(badge).toBeVisible();

    // Check for CTA buttons
    const getStartedBtn = page.getByRole('link', { name: /get started free/i });
    await expect(getStartedBtn).toBeVisible();
    
    const exploreBtn = page.getByRole('link', { name: /explore products/i });
    await expect(exploreBtn).toBeVisible();
  });

  test('displays features section', async ({ page }) => {
    // Check features section heading
    const heading = page.getByRole('heading', { 
      name: /everything you need to strengthen relationships/i 
    });
    await expect(heading).toBeVisible();

    // Check for all three features
    await expect(page.getByText(/1,500\+ expert questions/i)).toBeVisible();
    await expect(page.getByText(/ai-powered insights/i)).toBeVisible();
    await expect(page.getByText(/voice conversations/i)).toBeVisible();
  });

  test('displays products section', async ({ page }) => {
    // Scroll to products section
    await page.getByRole('heading', { name: /choose your conversation experience/i }).scrollIntoViewIfNeeded();

    // Check for FlipRelationships product
    await expect(page.getByText('FlipRelationships')).toBeVisible();
    await expect(page.getByText(/deepen intimacy with your partner/i)).toBeVisible();
    await expect(page.getByText('$19.99/mo')).toBeVisible();
    await expect(page.getByText('Available Now')).toBeVisible();

    // Check for coming soon products
    await expect(page.getByText('FlipJournal')).toBeVisible();
    await expect(page.getByText('FlipGames')).toBeVisible();
  });

  test('CTA buttons navigate correctly', async ({ page }) => {
    // Click "Get started free" button
    const getStartedBtn = page.getByRole('link', { name: /get started free/i }).first();
    await getStartedBtn.click();
    
    // Should navigate to sign-up page
    await expect(page).toHaveURL(/sign-up/);
  });

  test('product CTA navigates to sign-up', async ({ page }) => {
    // Scroll to products
    await page.getByText('FlipRelationships').scrollIntoViewIfNeeded();
    
    // Click FlipRelationships "Get Started" button
    const productBtn = page.getByRole('link', { name: /get started/i }).first();
    await productBtn.click();
    
    // Should navigate to sign-up
    await expect(page).toHaveURL(/sign-up/);
  });

  test('is mobile responsive', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Hero should still be visible
    const headline = page.getByRole('heading', { 
      name: /deepen your relationships/i 
    });
    await expect(headline).toBeVisible();
    
    // Features should be stacked vertically
    const featuresSection = page.locator('#features');
    await expect(featuresSection).toBeVisible();
  });

  test('all sections load without errors', async ({ page }) => {
    // Listen for console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // Scroll through entire page
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Wait for any lazy-loaded content
    await page.waitForTimeout(1000);
    
    // Should have no console errors
    expect(errors).toHaveLength(0);
  });

  test('header navigation is visible', async ({ page }) => {
    // Check for header links
    await expect(page.getByRole('link', { name: /features/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /products/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /pricing/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /about/i })).toBeVisible();
  });

  test('footer is present', async ({ page }) => {
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check for footer (adjust selector based on your actual footer)
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });
});

test.describe('Landing Page Performance', () => {
  test('loads within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    const loadTime = Date.now() - startTime;
    
    // Should load in under 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });
});

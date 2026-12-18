import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHtmlReport } from 'axe-html-reporter';

test.describe('Accessibility test', () => {
  test('Testing the app accessibility', async ({ page }) => {
  await page.goto('/');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);

    const results = await new AxeBuilder({ page }).analyze();
      createHtmlReport({
        results,
        options: {
          projectKey: 'VI Report',
          outputDir: 'reports/',
          reportFileName: 'a11y.html',
        },
      });
  });
});
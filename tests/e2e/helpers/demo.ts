import type { Page } from '@playwright/test';

export async function startDemo(page: Page, role: 'admin' | 'usuario' = 'usuario') {
  await page.goto('/');
  await page.evaluate((demoRole) => {
    sessionStorage.setItem('fitanalytics.token', 'demo');
    sessionStorage.setItem('fitanalytics.mode', 'demo');
    sessionStorage.setItem('fitanalytics.demoRole', demoRole);
  }, role);
  await page.reload();
}

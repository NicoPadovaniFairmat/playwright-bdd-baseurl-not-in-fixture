import { test as base, createBdd } from 'playwright-bdd';
import path from 'path';
import { expect } from '@playwright/test';

export const test = base.extend<{ testContext: object }, { workerStorageState: string }>({
  testContext: async ({}, use) => {
    console.log('Using fixture.ts');
    const testContext = {};
    await use(testContext);
  },
  storageState: ({ workerStorageState }, use) => {
    use(workerStorageState);
  },
  workerStorageState: [
    async ({ browser }, use) => {
      const id = test.info().parallelIndex;
      const fileName = path.resolve(test.info().project.outputDir, `.auth/${id}.json`);

      const page = await browser.newPage();
      await page.goto('');

      await expect(page).toHaveTitle(new RegExp('Fast and reliable'));

      await page.context().storageState();

      await page.context().storageState({ path: fileName });
      await page.close();
      await use(fileName);
    },
    { scope: 'worker' },
  ],
});

export const { Given, When, Then } = createBdd(test);

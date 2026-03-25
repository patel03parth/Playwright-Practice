// @ts-check
import { ConsoleLogHandler } from '@applitools/eyes-playwright';
import { test, expect } from '@playwright/test';
import { title } from 'node:process';


test('Login User and validate Central sidebar menus', async ({ page }) => {
  test.setTimeout(180000);

  await page.goto('https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_Angular%26state%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26redirect_uri%3Dhttps%253A%252F%252Fapp-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520CoredataService%2520NotificationService%2520CommissionService%2520CalendarService%2520TaskService%2520PaymentService%26code_challenge%3DAD_WFg0b8rW8emqR6Ev0kQZPkcrBstsyo5m3o2pWPkg%26code_challenge_method%3DS256%26nonce%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26culture%3Den%26ui-culture%3Den%26Code%3Dnextere', {
    timeout: 120000,
    waitUntil: 'networkidle',
  });

  await page.evaluate(() => {
    document.body.style.zoom = '0.75';
  });

  // Login flow.
  await page.click('#switchTenant');
  await page.locator('#tenantInput').fill('Sendra_FMO');
  await page.click('id=saveTenant');
  await page.locator('#switchTenant').waitFor({ state: 'visible', timeout: 60000 });
  await page.locator('#userNameInput').fill('Sendra_FMO');
  await page.locator('#passwordInput').fill('Sendraa@3698');
  await page.click('#sendRequest');

  test.setTimeout(120000);

  page.locator("div[touranchor='AgenciesTab']");

  await page.locator('#sidemenu').hover();
  await page.waitForTimeout(1000);

  const sidebarMenuLocator = page.locator("(//div[@class='simplebar-content'])[2]//ul/li/a");
  const sidebarCount = await sidebarMenuLocator.count();

  expect(sidebarCount).toBeGreaterThan(0);

  for (let i = 0; i < sidebarCount; i++) {
    const item = sidebarMenuLocator.nth(i);
    const label = (await item.innerText()).trim();

    console.log(`Clicking sidebar menu [${i + 1}/${sidebarCount}]: ${label}`);

    // Check if it's visible, but only wait 2 seconds
    if (await page.locator("//kendo-icon[@class='k-i-close k-button-icon k-icon k-font-icon ng-star-inserted']").isVisible({ timeout: 2000 })) {
      await page.locator("//kendo-icon[@class='k-i-close k-button-icon k-icon k-font-icon ng-star-inserted']").click();

    }
    else {

      if (await page.locator("button.btn-close").isVisible({ timeout: 2000 })) {

        await page.locator('button.btn-close').click();

      }
      else {
        await page.locator('#sidemenu').hover();
        await page.locator('#sidemenu').scrollIntoViewIfNeeded();
        await item.hover();
        await item.click();
      }
    }

    await page.waitForLoadState('networkidle', { timeout: 60000 });

    const errorLocator = page.locator('text=/Error|Not Found|Something went wrong|500|502|503|401|403/');
    await expect(errorLocator).toHaveCount(0, { timeout: 5000 });

    // Optional: verify the page has a title or main content to ensure loaded.
    await expect(page.locator('body')).toBeVisible({ timeout: 10000 });

    // Small pause to allow dynamic content to settle.
    await page.waitForTimeout(1000);
  }

  // Optional: Logout.
  await page.locator('i.CaretDown.ms-2.ng-star-inserted').click();
  if (await page.locator("button.btn-close").isVisible({ timeout: 2000 })) {

    await page.locator('button.btn-close').click();

  }
  else {
    await page.locator(':text("Logout")').click();
  }
  console.log("Central Test completed successfully.");
  
  await page.close();
});


test('Login User and validate CRM sidebar menus', async ({ page }) => {
  test.setTimeout(180000);

  await page.goto('https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_CRM_Angular%26state%3Dc2RLRGJEY01hdC5wY1N3TUJBdWVwTUhxblBrT2hXS0dRd0pYZVZhU0RmVW5y%26redirect_uri%3Dhttps%253A%252F%252Fcrm-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520ProductService%2520CoredataService%2520NotificationService%2520CRMService%2520TaskService%2520ConsentService%2520CalendarService%2520LeadService%2520PaymentService%26code_challenge%3DAZTwHIn9hbY8UJSmlwoZp61IJaCHUZjB8hikZ6GNPro%26code_challenge_method%3DS256%26nonce%3Dc2RLRGJEY01hdC5wY1N3TUJBdWVwTUhxblBrT2hXS0dRd0pYZVZhU0RmVW5y%26culture%3Den%26ui-culture%3Den', {
    timeout: 120000,
    waitUntil: 'networkidle',
  });

  await page.evaluate(() => {
    document.body.style.zoom = '0.75';
  });

  // Login flow.
  await page.click('#switchTenant');
  await page.locator('#tenantInput').fill('Sendra_FMO');
  await page.click('id=saveTenant');
  await page.locator('#switchTenant').waitFor({ state: 'visible', timeout: 60000 });
  await page.locator('#userNameInput').fill('Sendra_FMO');
  await page.locator('#passwordInput').fill('Sendraa@3698');
  await page.click('#sendRequest');

  test.setTimeout(120000);

  page.locator("div[touranchor='AgenciesTab']");

  await page.locator('#sidemenu').hover();
  await page.waitForTimeout(1000);

  const sidebarMenuLocator = page.locator("(//div[@class='simplebar-content'])[2]//ul/li/a");
  const sidebarCount = await sidebarMenuLocator.count();

  expect(sidebarCount).toBeGreaterThan(0);

  for (let i = 0; i < sidebarCount; i++) {
    const item = sidebarMenuLocator.nth(i);
    const label = (await item.innerText()).trim();

    console.log(`Clicking sidebar menu [${i + 1}/${sidebarCount}]: ${label}`);

    // Check if it's visible, but only wait 2 seconds
    if (await page.locator("//kendo-icon[@class='k-i-close k-button-icon k-icon k-font-icon ng-star-inserted']").isVisible({ timeout: 2000 })) {
      await page.locator("//kendo-icon[@class='k-i-close k-button-icon k-icon k-font-icon ng-star-inserted']").click();

    }
    else {

      if (await page.locator("button.btn-close").isVisible({ timeout: 2000 })) {

        await page.locator('button.btn-close').click();

      }
      else {
        await page.locator('#sidemenu').hover();
        await page.locator('#sidemenu').scrollIntoViewIfNeeded();
        await item.hover();
        await item.click();
      }
    }

    await page.waitForLoadState('networkidle', { timeout: 60000 });

    const errorLocator = page.locator('text=/Error|Not Found|Something went wrong|An internal error occurred during your request!|500|502|503|401|403/');
    await expect(errorLocator).toHaveCount(0, { timeout: 5000 });

    // Optional: verify the page has a title or main content to ensure loaded.
    await expect(page.locator('body')).toBeVisible({ timeout: 10000 });

    // Small pause to allow dynamic content to settle.
    await page.waitForTimeout(1000);
  }

  // Optional: Logout.
  await page.locator('i.CaretDown.ms-2:visible').click();
  if (await page.locator("button.btn-close").isVisible({ timeout: 2000 })) {

    await page.locator('button.btn-close').click();

  }
  else {
    await page.locator(':text("Logout")').click();
  }

  console.log("CRM Test completed successfully.");
  await page.close();
});



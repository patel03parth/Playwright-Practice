// @ts-check
//import { test, expect } from '@playwright/test';
import { ai } from '@zerostep/playwright';
import { test } from '@applitools/eyes-playwright/fixture';


test('Login User', async ({ page }) => {
  await page.goto('https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_Angular%26state%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26redirect_uri%3Dhttps%253A%252F%252Fapp-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520CoredataService%2520NotificationService%2520CommissionService%2520CalendarService%2520TaskService%2520PaymentService%26code_challenge%3DAD_WFg0b8rW8emqR6Ev0kQZPkcrBstsyo5m3o2pWPkg%26code_challenge_method%3DS256%26nonce%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26culture%3Den%26ui-culture%3Den%26Code%3Dnextere');
  //console.log("Title:", title);

  // Switch tanant.
  await ai('click the "Switch" button', {page, test});

  //Enter Input Value.
  await ai('Fill the Tenant field with "Sendra_FMO"', { page, test });

  //Save Tenant
  await ai('click the "Save" button', {page, test});

  //Wait for Locator.
  await page.locator('#switchTenant').waitFor({ state: 'visible' });

  //write input into username/email
  //await page.locator('#userNameInput').fill('Sendra_FMO');
  await ai('Fill the Username field with "Sendra_FMO"', { page, test });

  //write input into password field
   await ai('Fill the Password field with "Sendraa@3698"', { page, test });

   await ai('Click "Sign In" button', { page, test });

 /* test.setTimeout(105000);

 //await page.locator("//i[@class='ms-2 ng-star-inserted CaretDown']").waitFor({ state: 'visible' });

  await page.locator('i.ms-2.ng-star-inserted.CaretDown').click();

  const logoutLink = page.locator(':text("Logout")');

  await expect(logoutLink).toBeVisible();*/

  page.close();

});



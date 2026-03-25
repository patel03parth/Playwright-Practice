import { test, expect } from '@playwright/test';

test('Invite Agent and Onboarding', async ({ page }) => {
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
  await page.locator('#switchTenant').waitFor({ waitUntil: 'visible', timeout: 60000 });
  await page.locator('#userNameInput').fill('Sendra_FMO');
  await page.locator('#passwordInput').fill('Sendraa@3698');
  await page.click('#sendRequest');

  test.setTimeout(120000);

  page.locator("div[touranchor='AgenciesTab']").waitFor({ state: 'visible', timeout: 99000 });

  //const inviteAgentBtn = page.locator("div[touranchor='InvitedAgentButton']").waitFor({ state: 'visible', timeout: 60000 });
  await page.locator("div[touranchor='InvitedAgentButton']").click();

  await expect("kendo-dialog-title-440106").toBeVisible();

  const uplineDropDown = await page.locator("//kendo-dropdownlist[@id='k-d8a2c384-61e5-419d-b6ec-6061da6c1369']//button[@aria-label='Select']").click();
  await page.uplineDropDown.fill("Abs");
  await page.keyboard.down('ArrowDown');
  await page.keyboard.press('Tab');
  await page.locator("k-739d847c-0121-4ddb-8538-b51bf6bc7666").fill("dummy@yopmail.com");
  await page.keyboard.press('Tab');
  await page.fill("22334455");
  await expect(page.getByRole('button', { name: 'Send Invitation' })).toBeEnabled();
  //await page.getByRole('button', { name: 'Send Invitation' }).click();
  //await expect("(//div[@class='k-notification-group'])[1]").toBeVisible();





});
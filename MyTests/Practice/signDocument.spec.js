import { test, expect } from '@playwright/test';

test('Send Document and Sign Check Status', async ({ page }) => {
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

  //await page.locator("//tr[td[7][contains(., 'Yes')]]//td[2]//p[1]").click(); // Locator for the first raw's agents.
  await page.getByText('Venessa Romero', { exact: true , timeout: 6000}).click(); // Locator for the document for first raw's agent.

  await page.locator("//p[@class='mb-0']/..//p[@class='mb-0']").waitFor({ state: 'visible', timeout: 50000 });;

  const agentName = await page.locator("kendo-card-body div[class='row col-12'] div:nth-child(1) p:nth-child(2) strong:nth-child(1)").textContent(); // Locator for the Agent Name.
  const agentEmail = await page.locator("kendo-card-body div:nth-child(2) div:nth-child(2) p:nth-child(2) strong:nth-child(1)").textContent(); // Locator for the Agent Email.
  const agentNPN = await page.locator("//kendo-card-body//div[@class='row col-12 mt-2']//p[2]/span").textContent(); // Locator for the Agent NPN   .
  console.log('Agent Name:', agentName);
  console.log('Agent Email:', agentEmail);
  console.log('Agent NPN:', agentNPN);

  await page.locator("//ul[@class='list-group']/li[6]").click(); // Click on the Sign Document button.
  await page.getByText('Send Sign Document').click(); // Click on the Send Sign Document button.
  await page.locator("(//kendo-icon[@class='k-i-caret-alt-down k-button-icon k-icon k-font-icon ng-star-inserted'])[2]").click(); // Click on the Send button in the pop-up.
  for(let i=0;i<=4; i++){
  await page.keyboard.down('ArrowDown');}
  await page.keyboard.press("Tab");
 // await page.getByRole("btn btn-primary").click(); //Send Document
  await page.keyboard.press('Control+T');
  await page.goto("https://yopmail.com/en/",{timeout: 10000});
  await page.locator("login").fill(agentEmail);
  page.keyboard.press("Enter");











 




    page.close();

});
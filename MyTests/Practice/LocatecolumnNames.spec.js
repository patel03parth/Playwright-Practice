const { test, expect } = require('@playwright/test');

test('Login User', async ({ page }) => {
  await page.goto('https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_Angular%26state%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26redirect_uri%3Dhttps%253A%252F%252Fapp-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520CoredataService%2520NotificationService%2520CommissionService%2520CalendarService%2520TaskService%2520PaymentService%26code_challenge%3DAD_WFg0b8rW8emqR6Ev0kQZPkcrBstsyo5m3o2pWPkg%26code_challenge_method%3DS256%26nonce%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26culture%3Den%26ui-culture%3Den%26Code%3Dnextere');


  // Switch tanant.
  await page.click('#switchTenant');

  //Enter Input Value.
  await page.locator('#tenantInput').fill('Sendra_FMO');

  //Save Tenant
  await page.click('id=saveTenant');

  //Wait for Locator.
  await page.locator('#switchTenant').waitFor({ state: 'visible' });

  //write input into username/email field
  await page.locator('#userNameInput').fill('Sendra_FMO');

  //write input into password field
  await page.locator('#passwordInput').fill('Sendraa@3698');

  await page.click('#sendRequest');

  test.setTimeout(105000);

  //await page.waitForSelector("div[touranchor='AgentsTab']");


  await page.click("div[touranchor='AgenciesTab']");

  await page.waitForSelector("//div[contains(@class,'k-grid-header-wrap')]//th//span[contains(@class,'k-column-title ng-star-inserted')]");

  const gridColumnsName = await page.$$("//div[contains(@class,'k-grid-header-wrap')]//th//span[contains(@class,'k-column-title ng-star-inserted')]");

  for (const gridcolumnName of gridColumnsName) {

    const gridName = await gridcolumnName.textContent();
    console.log('Agency Grid Columns Nme:', gridName);

  }

  await page.click("div[touranchor='AgentsTab']");

  await page.locator('#sidemenu').hover();

  test.setTimeout(10000);

  const sideBarMenus = await page.$$("(//div[@class='simplebar-content'])[2]//ul/li/a/span");

  for (const sidebarmenuName of sideBarMenus) {

    const menuName = await sidebarmenuName.textContent();
    console.log('SideBarMenus:', menuName);

  }

  //await page.click("//ngx-simplebar[@class='sidebar-menu-scroll simplebar-scrollable-y']//div[@class='simplebar-content']/..//li[@class='nav-item ng-star-inserted']");
  await page.keyboard.press('End');
  await page.click("//a[@data-title='Settings']");
  await page.locator(':text("General")').click();

  const sideBarSettingMenus = await page.$$("//div[@class='menu-dropdown ng-star-inserted collapse show']/..//a");

  for (const sidebarsettingmenu of sideBarSettingMenus) {

    const settingmenu = await sidebarsettingmenu.textContent();
    console.log('SideBarSettingMenus:', settingmenu);

  }

})
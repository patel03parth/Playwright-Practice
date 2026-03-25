import { test, expect, Page } from '@playwright/test';

//Global error handling to catch any unexpected network errors during tests
// Ignore static assets / browser extension 4xx/5xx to avoid false positives
const relevantErrorUrl = (url: string) => url.includes('/nextere/') || url.includes('/connect/');

test.beforeEach(async ({ page }) => {
    page.on('response', response => {
        const url = response.url();
        if (!relevantErrorUrl(url)) return;

        // Fail for any Client (4xx) or Server (5xx) error for relevant API/request URLs
        if (response.status() >= 400) {
            const errorMsg = `🛑 Global Network Failure: [${response.status()}] at ${url}`;
            console.error(errorMsg);
            throw new Error(errorMsg);
        }
    });

    page.on('requestfailed', request => {
        const url = request.url();
        if (!relevantErrorUrl(url)) return;
        console.error(`⚠️ Request failed: ${request.method()} ${url} (${request.failure()?.errorText})`);
    });

    page.on('pageerror', err => {
        console.error(`❌ Page error: ${err}`);
    });
});

const LOGIN_URL = `https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_Angular%26state%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26redirect_uri%3Dhttps%253A%252F%252Fapp-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520CoredataService%2520NotificationService%2520CommissionService%2520CalendarService%2520TaskService%2520PaymentService%26code_challenge%3DAD_WFg0b8rW8emqR6Ev0kQZPkcrBstsyo5m3o2pWPkg%26code_challenge_method%3DS256%26nonce%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26culture%3Den%26ui-culture%3Den%26Code%3Dnextere`;

const CREDENTIALS = {
    tenant: 'Sendra_FMO',
    username: 'Sendra_FMO',
    password: 'Sendraa@3698',
};

test.describe('Invitation Counter Verification Test', () => {

    test('Verify invitation counts match displayed records', async ({ page }) => {
        // extend timeout for reload-heavy app flow
        test.setTimeout(180000);

        // Navigate to login page with longer timeout and networkidle wait
        await page.goto(LOGIN_URL, { waitUntil: 'networkidle', timeout: 90000 });
        await page.waitForLoadState('networkidle');

        // Fill in login credentials
        await page.click('#switchTenant');
        await page.locator('#tenantInput').fill(CREDENTIALS.tenant);
        await page.click('id=saveTenant');
        await page.locator('#switchTenant').waitFor({ state: 'visible' });
        await page.getByRole('textbox', { name: 'Email or Username' }).fill(CREDENTIALS.username);
        await page.getByRole('textbox', { name: 'Password' }).fill(CREDENTIALS.password);

        // Click Sign In button
        await page.click('#sendRequest');

        // Wait for navigation to complete
        //test.setTimeout(105000); 

        await page.waitForSelector('.agent-number', { timeout: 90000 });

        // Get invitation counts
        const openInvitationCountText = await page.locator("//div[@class='col d-flex align-items-center gap-4']//div[1]/span[2]").textContent();
        const contractInvitationCountText = await page.locator("//div[@class='col d-flex align-items-center gap-4']//div[2]/span[2]").textContent();
        const contractRequestInvitationCountText = await page.locator("//div[@class='col d-flex align-items-center gap-4']//div[3]/span[2]").textContent();

        const openInvitationCount = parseInt(openInvitationCountText?.trim() || '0', 10);
        const contractInvitationCount = parseInt(contractInvitationCountText?.trim() || '0', 10);
        const contractRequestInvitationCount = parseInt(contractRequestInvitationCountText?.trim() || '0', 10);

        // Test 1: Open Invitation
        console.log(`✓ TEST 1: Open Invitation Count = ${openInvitationCountText}`);
        if (openInvitationCountText === '0') {
            console.log(`  ⊘ Count is 0 - NOT CLICKABLE - SKIPPING\n`);
            await page.screenshot({ path: 'MyTests\agencyMgt\invitationScreenshots\open-invitation-count-0.png', fullPage: true });
        } else {
            await testInvitationCounter(page, 'Open Invitation', openInvitationCount, 0);
            await page.screenshot({ path: 'MyTests\agencyMgt\invitationScreenshots\open-invitation-count.png', fullPage: true });
        }

        // Test 2: Contract Invitation
        console.log(`✓ TEST 2: Contract Invitation Count = ${contractInvitationCount}`);
        if (contractInvitationCountText === '0') {
            console.log(`  ⊘ Count is 0 - NOT CLICKABLE - SKIPPING\n`);
            await page.screenshot({ path: 'MyTests\agencyMgt\invitationScreenshots\contract-invitation-count-0.png', fullPage: true });
        } else {
            await testInvitationCounter(page, 'Contract Invitation', contractInvitationCount, 1);
        }

        // Test 3: Contract Request Invitation
        console.log(`✓ TEST 3: Contract Request Invitation Count = ${contractRequestInvitationCount}`);
        if (contractRequestInvitationCountText === '0') {
            console.log(`  ⊘ Count is 0 - NOT CLICKABLE - SKIPPING\n`);
            await page.screenshot({ path: 'MyTests\agencyMgt\invitationScreenshots\contract-request-invitation-count-0.png', fullPage: true });
        } else {
            await testInvitationCounter(page, 'Contract Request Invitation', contractRequestInvitationCount, 2);
        }
        
        page.close();

    });
});

async function testInvitationCounter(
    page: Page,
    invitationType: string,
    expectedCount: number,
    elementIndex: number
): Promise<void> {
    // Click on the invitation count
    const countElement = page.locator(`//div[@class='col d-flex align-items-center gap-4']//div[${elementIndex + 1}]/span[2]`);

    try {
        await countElement.click({ force: true });
    } catch (error) {
        console.error(`❌ Click failed for ${invitationType}: ${error}`);
        await page.screenshot({ path: `error-click-${invitationType.replace(/\s+/g, '_')}.png`, fullPage: true });
        throw error;
    }

    // Determine the type parameter for the URL filter
    const typeMap: { [key: string]: number } = {
        'Open Invitation': 1,
        'Contract Invitation': 2,
        'Contract Request Invitation': 3
    };

    const typeParam = typeMap[invitationType] || 1;

    // Wait for navigation to Invitations Hub with correct filter
    await page.waitForURL(`**/invitation?type=${typeParam}`, { timeout: 15000 });

    // Wait for page to load
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `MyTests\agencyMgt\invitationScreenshots\${invitationType.replace(/\s+/g, '_')}-count.png`, fullPage: true });

    // Count the actual records in the table
    const actualRecordCount = await page.locator('table tbody tr').count();

    console.log(`  Expected Records: ${expectedCount}`);
    console.log(`  Actual Records Found: ${actualRecordCount}`);

    // Verify count matches
    if (actualRecordCount === expectedCount) {
        console.log(`  Result: ✅ PASSED - Count matches records\n`);
        expect(actualRecordCount).toBe(expectedCount);
    } else {
        console.log(`  Result: ❌ FAILED - Count mismatch!\n`);
        await page.screenshot({ path: `count-mismatch-${invitationType.replace(/\s+/g, '_')}.png`, fullPage: true });
        expect(actualRecordCount).toBe(expectedCount);
    }

    // Navigate back to Agency Management for the next test
    await page.getByRole('link', { name: 'Agency Management' }).click();
    //await page.waitForLoadState('networkidle');
    await page.waitForSelector('.agent-number', { timeout: 90000 });
}



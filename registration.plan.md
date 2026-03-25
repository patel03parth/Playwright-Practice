# Independent Agent Registration Flow Test Plan

## Application Overview

This test plan covers the end-to-end registration flow for an Independent Agent on https://auth-qa.nextere.com, including user type selection, referral source selection, and account creation form validation. It ensures the Sign Up button is only enabled when all required fields are filled and mandatory agreements are checked.

## Test Scenarios

### 1. Independent Agent Registration

**Seed:** `MyTests/seed.spec.ts`

#### 1.1. Successful registration with all fields filled

**File:** `MyTests/registration.successful.spec.ts`

**Steps:**
  1. Navigate to https://auth-qa.nextere.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DOnboarding_Angular%26state%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26redirect_uri%3Dhttps%253A%252F%252Fapp-qa.nextere.com%26scope%3Doffline_access%2520openid%2520profile%2520email%2520phone%2520AccountService%2520IdentityService%2520AdministrationService%2520SaasService%2520CoredataService%2520NotificationService%2520CommissionService%2520CalendarService%2520TaskService%2520PaymentService%26code_challenge%3DAD_WFg0b8rW8emqR6Ev0kQZPkcrBstsyo5m3o2pWPkg%26code_challenge_method%3DS256%26nonce%3DUU8yV3B6QmRCV1ZZUWRaYzFFUk50d2xPWHFSSEVyRTNfSThyVTh1MV9qTHUu%26culture%3Den%26ui-culture%3Den%26Code%3Dnextere&error=sessionExpired
    - expect: Page loads with login form and session expired alert
  2. Click on 'Create Account' link
    - expect: Registration page loads with user type selection
  3. Click on 'Independent Agent' card
    - expect: Independent Agent option is selectable
  4. Verify Continue button is enabled after selecting Independent Agent
    - expect: Continue button becomes enabled
  5. Click 'Continue →' button
    - expect: Proceeds to referral selection step
  6. Verify referral cards are visible
    - expect: Referral options are displayed
  7. Click on 'Google Search' card and verify Continue is enabled
    - expect: Continue button becomes enabled after first selection
  8. Click on each remaining card one-by-one: LinkedIn, Facebook, YouTube, Industry Event / Trade Show, Colleague / Referral, Webinar, Podcast, Email / Newsletter, Other
    - expect: All cards can be selected
  9. Click 'Continue →' button
    - expect: Proceeds to account creation form
  10. Verify form is visible
    - expect: Form fields are displayed: First Name, Last Name, User Name, Email, Password, Confirm Password, checkboxes
  11. Verify Sign Up button is disabled initially
    - expect: Sign Up button remains disabled
  12. Fill First Name with 'John'
    - expect: Button still disabled
  13. Fill Last Name with 'Doe'
    - expect: Button still disabled
  14. Fill User Name with 'johndoe'
    - expect: Button still disabled
  15. Fill Email with 'john@example.com'
    - expect: Button still disabled
  16. Fill Password with 'Password123!'
    - expect: Button still disabled
  17. Fill Confirm Password with 'Password123!'
    - expect: Button still disabled
  18. Check 'I have read and agree to the Terms of Service'
    - expect: Button still disabled
  19. Check 'I have read and agree to the Privacy Policy'
    - expect: Button still disabled
  20. Check 'I agree to receive marketing emails...'
    - expect: Sign Up button becomes enabled
  21. Click 'Sign Up' button (assuming no actual submission for test)
    - expect: Registration completes successfully

#### 1.2. Registration fails with missing First Name

**File:** `MyTests/registration.missingFirstName.spec.ts`

**Steps:**
  1. Navigate to URL
    - expect: Page loads
  2. Click 'Create Account'
    - expect: Registration page loads
  3. Click 'Independent Agent' and Continue
    - expect: User type selected
  4. Click all referral cards and Continue
    - expect: Referral selected
  5. Verify form is visible
    - expect: Form loads
  6. Leave First Name empty, fill others, check checkboxes
    - expect: Button disabled
  7. Verify Sign Up button is disabled
    - expect: Sign Up remains disabled

#### 1.3. Registration fails with unchecked Terms of Service

**File:** `MyTests/registration.uncheckedTerms.spec.ts`

**Steps:**
  1. Navigate to URL
    - expect: Page loads
  2. Click 'Create Account'
    - expect: Registration page loads
  3. Click 'Independent Agent' and Continue
    - expect: User type selected
  4. Click all referral cards and Continue
    - expect: Referral selected
  5. Fill all fields
    - expect: Form loads
  6. Check Privacy Policy and Marketing, leave Terms unchecked
    - expect: Button disabled
  7. Verify Sign Up button is disabled
    - expect: Sign Up remains disabled

#### 1.4. Registration fails with invalid Email format

**File:** `MyTests/registration.invalidEmail.spec.ts`

**Steps:**
  1. Navigate to URL
    - expect: Page loads
  2. Click 'Create Account'
    - expect: Registration page loads
  3. Click 'Independent Agent' and Continue
    - expect: User type selected
  4. Click all referral cards and Continue
    - expect: Referral selected
  5. Fill all fields with invalid email 'invalid'
    - expect: Form loads
  6. Check all checkboxes
    - expect: Button disabled
  7. Verify Sign Up button is disabled
    - expect: Sign Up remains disabled due to invalid email

#### 1.5. Registration fails with password mismatch

**File:** `MyTests/registration.passwordMismatch.spec.ts`

**Steps:**
  1. Navigate to URL
    - expect: Page loads
  2. Click 'Create Account'
    - expect: Registration page loads
  3. Click 'Independent Agent' and Continue
    - expect: User type selected
  4. Click all referral cards and Continue
    - expect: Referral selected
  5. Fill all fields, but Confirm Password with 'Different123!'
    - expect: Form loads
  6. Check all checkboxes
    - expect: Button disabled
  7. Verify Sign Up button is disabled
    - expect: Sign Up remains disabled

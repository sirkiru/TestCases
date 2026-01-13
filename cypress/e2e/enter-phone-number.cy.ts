import EnterYourPhoneNumberPage from "../pages/EnterYourPhoneNumberPage.js";

/*
  Test cases for First-Time Loan Application page
  Covers:
  - Page load and have all elements
  - Clicking Start Application button leads to Enter Your Phone Number Page
*/
describe("Verify Enter Your Phone Number page opens correctly", () => {
  const enterYourPhoneNumberPage = new EnterYourPhoneNumberPage();
  it("Test case 1: Positive case: Verify when user click Start Application button Enter Your Phone Number page is shown", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.VerifyEnterYourPhoneNumberShown();
    enterYourPhoneNumberPage.VerifyPhoneNumberShown();
    enterYourPhoneNumberPage.VerifyPlaceholderShown();
  });

  it("Test Case 2: Positive case – User should reach the OTP page after entering a valid phone number with country code", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.enterPhoneNumberInput("+254720805088");
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.verifyOTPShown();
  });

  it("Test Case 3: Positive case – User should reach the OTP page after entering a valid phone number without country code", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.enterPhoneNumberInput("0720805088");
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.verifyOTPShown();
  });

  it("Test Case 3: Positive case – Verify that clicking the Back button on the OTP page navigates the user to the Enter Your Phone Number page", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.enterPhoneNumberInput("+254720805088");
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.clickBackBtn();
    enterYourPhoneNumberPage.VerifyEnterYourPhoneNumberShown();
  });

  it("Test Case 4: Negative case – Ensure that the user cannot proceed without entering a phone number and receives an appropriate", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.verifyPleaseFillOutTheFieldShown();
  });

  it("Test Case 5: Negative case – Verify that entering a wrong phone number with prefix does not allow OTP generation.", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.enterPhoneNumberInput("+25472080088 ");
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.verifyPleaseFillOutTheFieldShown();
  });

  it("Test Case 7: Negative case – Verify Invalid phone number format shown", () => {
    enterYourPhoneNumberPage.visit();
    enterYourPhoneNumberPage.clickStartApplicationBtn();
    enterYourPhoneNumberPage.enterPhoneNumberInput("45647577");
    enterYourPhoneNumberPage.clickSendOTPBtn();
    enterYourPhoneNumberPage.verifyInvalidPhoneNumberFormatShown();
  });
});

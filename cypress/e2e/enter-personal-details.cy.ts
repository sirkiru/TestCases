import PersonalDetailsPage from "../pages/PersonalDetailsPage.js";

/*
  Test cases for Personal Details page
  Covers:
  - Entering correct Personal Details
  - Clicking Next button without entering data
*/
describe("Test Scenario 1: Verify user can enter Personal Details", () => {
  const personalDetailsPage = new PersonalDetailsPage();
  it("Test Case 1: Positive Case – All fields filled correctly", () => {
    personalDetailsPage.visit();
    personalDetailsPage.startApplicationBtn();
    personalDetailsPage.enterPhoneNumberInput("+254720805088");
    personalDetailsPage.clickSendOTPBtn();
    personalDetailsPage.enterOTPInput("0000");
    personalDetailsPage.clickVerifyBtn();
    personalDetailsPage.enterFullNameInput("John Doe");
    personalDetailsPage.enterNationalIdInput("45654767");
    personalDetailsPage.enterEmailInput("john@mail.com");
    personalDetailsPage.enterDobInput("1990-08-08");
    personalDetailsPage.clickNextBtn();
    personalDetailsPage.VerifyLoanDetailsShown();
  });

  it("Test Case 2: : Negative Case – Invalid Full Name", () => {
    personalDetailsPage.visit();
    personalDetailsPage.startApplicationBtn();
    personalDetailsPage.enterPhoneNumberInput("+254720805088");
    personalDetailsPage.clickSendOTPBtn();
    personalDetailsPage.enterOTPInput("0000");
    personalDetailsPage.clickVerifyBtn();
    personalDetailsPage.clickNextBtn();
    personalDetailsPage.verifyPleaseFillOutThisFieldShown();
  });
});

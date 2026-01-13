import VerifyOTPPage from "../pages/VerifyOTPPage.js";

/*
  Test cases for Very OTP page
  Covers:
  - Page load and have all elements
  - Entering One-Time Password
  -Valdating correct OTP is entered
*/
describe("Test Scenario 4: Verify that the system accepts a valid OTP", () => {
  const verifyOTPPage = new VerifyOTPPage();
  it("Test case 1: Positive case: Verify when correct url is used First-Time Loan Application page is shown", () => {
    verifyOTPPage.visit();
    verifyOTPPage.startApplicationBtn();
    verifyOTPPage.enterPhoneNumberInput("+254720805088");
    verifyOTPPage.clickSendOTPBtn();
    verifyOTPPage.VerifyVerifyOTPShown();
    verifyOTPPage.VerifyEnterOTPSentTOShown();
    verifyOTPPage.VerifyOneTimePasswordShown();
    verifyOTPPage.VerifyPlaceholderShown();
    verifyOTPPage.VerifyVerifyButtonShown();
    verifyOTPPage.VerifyBackButtonShown();
  });

  it("Test Case 2: Positive Case: Verify that entering a valid OTP allows the user to proceed.", () => {
    verifyOTPPage.visit();
    verifyOTPPage.startApplicationBtn();
    verifyOTPPage.enterPhoneNumberInput("+254720805088");
    verifyOTPPage.clickSendOTPBtn();
    verifyOTPPage.enterOTPInput("0000");
    verifyOTPPage.clickVerifyBtn();
    verifyOTPPage.VerifyPersonalDetailsShown();
  });

    it("Test Case 3: Negative Case – Invalid OTP (correct length)", () => {
    verifyOTPPage.visit();
    verifyOTPPage.startApplicationBtn();
    verifyOTPPage.enterPhoneNumberInput("+254720805088");
    verifyOTPPage.clickSendOTPBtn();
    verifyOTPPage.enterOTPInput("1111");
    verifyOTPPage.clickVerifyBtn();
    verifyOTPPage
  });
});

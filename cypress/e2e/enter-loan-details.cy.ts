import LoanDetails from "../pages/LoanDetails.js";

/*
  Test cases for Loan Details page
  Covers:
  - Entering correct Loan Details
  - Clicking Submit Application button without entering data
*/
describe("Test Scenario 1: Verify user can enter Personal Details", () => {
  const loanDetails = new LoanDetails();
  it("Test Case 1: Positive Case – All fields filled correctly", () => {
    loanDetails.visit();
    loanDetails.startApplicationBtn();
    loanDetails.enterPhoneNumberInput("+254720895988");
    loanDetails.clickSendOTPBtn();
    loanDetails.enterOTPInput("0000");
    loanDetails.clickVerifyBtn();
    loanDetails.enterFullNameInput("John Doe");
    loanDetails.enterNationalIdInput("45654767");
    loanDetails.enterEmailInput("john@mail.com");
    loanDetails.enterDobInput("1990-08-08");
    loanDetails.clickNextBtn();
    loanDetails.enterLoanAmount("1000");
    loanDetails.enterLoanTerm("30");
    loanDetails.enterPurpose("Testing");
    loanDetails.clickSubmitBtn();
    loanDetails.VerifyCongratulationsMessageShown();
  });

  it("Test Case 2: Negative – Amount less than 1000", () => {
    loanDetails.visit();
    loanDetails.startApplicationBtn();
    loanDetails.enterPhoneNumberInput("+25476895988");
    loanDetails.clickSendOTPBtn();
    loanDetails.enterOTPInput("0000");
    loanDetails.clickVerifyBtn();
    loanDetails.enterFullNameInput("John Doe");
    loanDetails.enterNationalIdInput("45654767");
    loanDetails.enterEmailInput("john@mail.com");
    loanDetails.enterDobInput("1990-08-08");
    loanDetails.clickNextBtn();
    loanDetails.enterLoanAmount("900");
    loanDetails.enterLoanTerm("30");
    loanDetails.enterPurpose("Testing");
    loanDetails.clickSubmitBtn();
    loanDetails.verifyLoanAmountWarningShown();
  });
});

import FirstTimeLoanApplicationPage from "../pages/FirstTimeLoanApplicationPage.js";

/*
  Test cases for First-Time Loan Application page
  Covers:
  - Page load and have all elements
  - Clicking Start Application button leads to Enter Your Phone Number Page
*/
describe("Verify the First-Time Loan Application page opens correctly", () => {
  const firstTimeLoanApplicationPage = new FirstTimeLoanApplicationPage();
  it("Test case 1: Positive case: Verify when correct url is used First-Time Loan Application page is shown", () => {
    firstTimeLoanApplicationPage.visit();
    firstTimeLoanApplicationPage.VerifyFirstTimeLoanApplicationShown();
    firstTimeLoanApplicationPage.VerifyWelcomeMsgShown();
    firstTimeLoanApplicationPage.VerifyStartApplicationBtnShown();
    firstTimeLoanApplicationPage.clickStartApplicationBtn();
    firstTimeLoanApplicationPage.VerifyEnterYourPhoneNumberPageShown();
  });
});

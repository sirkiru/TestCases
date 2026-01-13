class LoanDetails {
  //Base url
  visit() {
    cy.visit("http://localhost:5173");
  }

  //Locators for elements
  startApplicationBtn() {
    return cy.contains("button", "Start Application").click();
  }

  enterPhoneNumberInput(phoneNo: string) {
    return cy.get("#phone").clear().type(phoneNo);
  }

  clickSendOTPBtn() {
    return cy.contains("button", "Send OTP").click();
  }

  enterOTPInput(otp: string) {
    return cy.get("#otp").clear().type(otp);
  }

  clickVerifyBtn() {
    return cy.contains("button", "Verify").click();
  }

  enterFullNameInput(fullName: string) {
    return cy.get("#fullName").clear().type(fullName);
  }

  enterNationalIdInput(nationalId: string) {
    return cy.get("#nationalId").clear().type(nationalId);
  }

  enterEmailInput(email: string) {
    return cy.get("#email").clear().type(email);
  }

  enterDobInput(dob: string) {
    return cy.get("#dob").clear().type(dob);
  }

  clickNextBtn() {
    return cy.contains("button", "Next").click();
  }

  enterLoanAmount(loanAmount: string) {
    return cy.get("#loanAmount").clear().type(loanAmount);
  }

  enterLoanTerm(loanTermText: string) {
    return cy.get("#loanTerm").select(loanTermText);
  }

  enterPurpose(purpose: string) {
    return cy.get("#purpose").clear().type(purpose);
  }

  clickSubmitBtn() {
    return cy.contains("button", "Submit Application").click();
  }

  //Validations
  VerifyCongratulationsMessageShown() {
    cy.get("p")
      .should("be.visible")
      .and("include.text", "🎉 Congratulations! Your loan has been approved.");
  }

  verifyLoanAmountWarningShown() {
    cy.get("div.field-error")
      .contains("Loan amount must be at least 1000")
      .should("be.visible");
  }
}
export default LoanDetails;

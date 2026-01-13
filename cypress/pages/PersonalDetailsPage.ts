class PersonalDetailsPage {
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

  //Validations
  VerifyVerifyOTPShown() {
    cy.get("h2").should("be.visible").and("include.text", "Verify OTP");
  }

  VerifyLoanDetailsShown() {
    cy.get("h2").should("be.visible").and("include.text", "Loan Details");
  }

  verifyPleaseFillOutThisFieldShown() {
    cy.get("#fullName:invalid").should("exist");
  }
}
export default PersonalDetailsPage;

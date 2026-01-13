class VerifyOTPPage {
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

  //Validations
  VerifyVerifyOTPShown() {
    cy.get("h2").should("be.visible").and("include.text", "Verify OTP");
  }

  VerifyEnterOTPSentTOShown() {
    cy.contains("p", "Enter the OTP sent to ").should("be.visible");
  }

  VerifyOneTimePasswordShown() {
    cy.contains("label", "One-Time Password").should("be.visible");
  }

  VerifyPlaceholderShown() {
    cy.get("input").should("have.attr", "placeholder", "0000");
  }

  VerifyVerifyButtonShown() {
    cy.contains("button", "Verify").should("be.visible");
  }

  VerifyBackButtonShown() {
    cy.contains("button", "Back").should("be.visible");
  }

  VerifyPersonalDetailsShown() {
    cy.contains("h2", "Personal Details").should("be.visible");
  }

  verifyInvalidOTPShown() {
    cy.get("div.error-message").contains("Invalid OTP").should("be.visible");
  }
}
export default VerifyOTPPage;

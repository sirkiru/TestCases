class EnterYourPhoneNumberPage {
  //Base url
  visit() {
    cy.visit("http://localhost:5173");
  }
  //Locators for elements
  startApplicationBtn() {
    return cy.contains("button", "Start Application");
  }

  clickStartApplicationBtn() {
    this.startApplicationBtn().click();
  }

  enterPhoneNumberInput(phoneNo: string) {
    return cy.get("#phone").clear().type(phoneNo);
  }

  clickSendOTPBtn() {
    return cy.contains("button", "Send OTP").click();
  }

  clickBackBtn() {
    return cy.contains("button", "Back").click();
  }

  //Validations
  VerifyEnterYourPhoneNumberShown() {
    cy.contains("h2", "Enter Your Phone Number").should("be.visible");
  }

  VerifyPhoneNumberShown() {
    cy.contains("label", "Phone Number").should("be.visible");
  }

  VerifyPlaceholderShown() {
    cy.get("input").should("have.attr", "placeholder", "+256 700 000 000");
  }

  VerifySendOTPShown() {
    cy.contains("button", "Send OTP").should("be.visible");
  }

  verifyInvalidPhoneNumberFormatShown() {
    cy.get("div.error-message")
      .contains("Invalid phone number format")
      .should("be.visible");
  }
  verifyOTPShown() {
    cy.contains("h2", "Verify OTP").should("be.visible");
  }

  verifyPleaseFillOutTheFieldShown() {
    cy.get("input[required]:invalid").should("exist");
  }
}
export default EnterYourPhoneNumberPage;

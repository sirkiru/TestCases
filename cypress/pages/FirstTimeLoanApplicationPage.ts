class FirstTimeLoanApplicationPage {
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

  //Validations
  VerifyFirstTimeLoanApplicationShown() {
    cy.contains("h1", "First-Time Loan Application").should("be.visible");
  }

  VerifyWelcomeMsgShown() {
    cy.contains(
      "p",
      "Welcome! Let's get you started with your loan application."
    ).should("be.visible");
  }

  VerifyStartApplicationBtnShown() {
    cy.contains("button", "Start Application").should("be.visible");
  }

  VerifyEnterYourPhoneNumberPageShown() {
    cy.contains("h2", "Enter Your Phone Number").should("be.visible");
  }

  VerifyThisSiteCantBeReachedShown() {
    cy.contains("p", "Sorry, we could not load:").should("be.visible");
  
  }

  enterPhoneNumberInput(phoneNo: string) {
    return cy.get("#phone").clear().type(phoneNo);
  }

  clickSendOTPBtn() {
    return cy.contains("button", "Send OTP").click();
  }

  
}
export default FirstTimeLoanApplicationPage;

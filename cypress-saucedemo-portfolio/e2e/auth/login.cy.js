import LoginPage from '../../pages/LoginPage'

describe('login tests', () => {

  beforeEach(() => {
    LoginPage.visit()
  })
  // Review this test at first!
  it('logs in ok with correct user', () => {
    LoginPage.login('standard_user', 'secret_sauce')
    cy.url().should('include', '/inventory') 
  })

 it('locked user cant login', () => {
    LoginPage.login('locked_out_user', 'secret_sauce')
    LoginPage.getError().should('be.visible')
    LoginPage.getError().should('contain', 'locked out')
  })

  it('shows error if fields are empty ', () => {
    cy.get('[data-test="login-button"]').click()
    LoginPage.getError().should('be.visible')
})
// Review this path here! Css selector invalid.
  it('wrong password shows error', () => {
    LoginPage.login('standard_user', 'wrongpassword')
    LoginPage.getError().should('be.visible')
  })

})


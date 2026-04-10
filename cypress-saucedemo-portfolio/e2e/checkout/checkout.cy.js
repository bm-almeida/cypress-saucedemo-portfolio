import InventoryPage from '../../pages/InventoryPage'
import CartPage from '../../pages/CartPage'
import CheckoutPage from '../../pages/CheckoutPage'

describe('checkout tests', () => {

    beforeEach(() => {
        cy.login()
    }) 

    it('full checkout from adding item to confirmation', () => {
        // add item to cart
        InventoryPage.addToCart('Sauce Labs Backpack')
        InventoryPage.goToCart()

        //start checkout
        CartPage.goToCheckout()
        
        // fill form
        CheckoutPage.fillForm('John', 'Doe', '12345')
        
        //finish order
        CheckoutPage.finish()

        // check it worked
        CheckoutPage.getConfirmation().should('have.text', 'Thank you for your order!')
    })
})

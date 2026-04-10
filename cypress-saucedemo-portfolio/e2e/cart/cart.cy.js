import InventoryPage from '../../pages/InventoryPage'
import CartPage from '../../pages/CartPage'

describe('cart tests', () => {
    beforeEach(() => {
        cy.login()
    })
    it('add item to cart and badge shows 1', () => {
        InventoryPage.addToCart('Sauce Labs Backpack')
        InventoryPage.getCartBadge().should('have.text', '1')     
    })

    it('add 2 items  to cart and badge shows 2', () => {
        InventoryPage.addToCart('Sauce Labs Backpack')
        InventoryPage.addToCart('Sauce Labs Bike Light')
        InventoryPage.getCartBadge().should('have.text', '2')     
    })

    it('add item to cart and remove it', () => {
        InventoryPage.addToCart('Sauce Labs Backpack')
        InventoryPage.removeFromCart('Sauce Labs Backpack')
        InventoryPage.getCartBadge().should('not.exist')     
    })
    })

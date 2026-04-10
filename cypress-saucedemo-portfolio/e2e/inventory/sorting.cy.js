import InventoryPage from '../../pages/InventoryPage'

describe('inventory page tests', () => {

    beforeEach(() => {
     cy.login()
    })

    it('should show 6 products', () => {
        InventoryPage.getItems().should('have.length', 6)
    })

    it('sort a to z', () => {
        InventoryPage.sortBy('az')
        InventoryPage.getItems().first().find('.inventory_item_name').should('have.text','Sauce Labs Backpack')
    })

   it('sort by price low to high', () => {
      InventoryPage.sortBy('lohi')
      InventoryPage.getItems().first().find('.inventory_item_price').should('have.text', '$7.99')

   })
})

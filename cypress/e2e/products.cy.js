describe('Funcionalidades: Produtos', () => {
    const baseUrl = 'https://www.saucedemo.com/';
    const nomeUsuario= 'standard_user';
    const senha = 'secret_sauce';

    beforeEach(() => {
        cy.visit(baseUrl)
        cy.get('#user-name').type(nomeUsuario)
        cy.get('#password').type(senha)
        cy.get('#login-button').click()
    })

    it('Validar lista de produtos aparece após login', () => {
        cy.get('.inventory_item').should('be.visible')
    })

    it('Ordenação A-Z', () => {
        cy.get('.product_sort_container').select('az')
        cy.get('.inventory_item_name').first().should('contain', 'Sauce Labs Backpack')
    })

    it('Ordenação Z-A', () => {
    cy.get('.product_sort_container').select('za')
    cy.get('.inventory_item_name').first().should('contain', 'Test.allTheThings')
  })

})
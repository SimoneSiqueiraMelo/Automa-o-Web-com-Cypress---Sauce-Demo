describe('Funcionalidade: Carrinho', () => {
    const baseUrl = 'https://www.saucedemo.com/';
    const nomeUsuario= 'standard_user';
    const senha = 'secret_sauce';

    beforeEach(() => {
        cy.visit(baseUrl)
        cy.get('#user-name').type(nomeUsuario)
        cy.get('#password').type(senha)
        cy.get('#login-button').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()
        cy.get('[data-test="checkout"]').click()
    })

    it('Checkout com dados válidos', () => {
        cy.get('[data-test="firstName"]').type('Simone')
        cy.get('[data-test="lastName"]').type('Melo')
        cy.get('[data-test="postalCode"]').type('17560-000')

        cy.get('[data-test="continue"]').click()
        cy.url().should('include', 'checkout-step-two')
    })

    it('Campos vazios no checkout', () => {
        cy.get('[data-test="continue"]').click()
        cy.get('[data-test="error"]').should('contain', 'is required')
    })

    it('Finalizar compra', () => {
        cy.get('[data-test="firstName"]').type('Simone')
        cy.get('[data-test="lastName"]').type('Melo')
        cy.get('[data-test="postalCode"]').type('17560-000')
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="finish"]').click()
        cy.get('.complete-header').should('contain', 'Thank you for your order!')
    })

    it('Cancelar checkout', () => {
        cy.get('[data-test="cancel"]').click()
        cy.url().should('include', 'inventory')
    })

})
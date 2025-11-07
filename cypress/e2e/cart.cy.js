describe('Funcionalidade: Carrinho', () => {
    const baseUrl = 'https://www.saucedemo.com/';
    const nomeUsuario= 'standard_user';
    const senha = 'secret_sauce';

    beforeEach(() => {
        cy.visit(baseUrl)
        cy.get('#user-name').type(nomeUsuario)
        cy.get('#password').type(senha)
        cy.get('#login-button').click()
    })

    it('Adicionar 1 produto no carrinho', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_badge').should('contain', '1')
    })

    it('Adicionar 2 produtos no carrinho', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        cy.get('.shopping_cart_badge').should('contain', '2')
    })

    it('Remover produto do carrinho', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()

        cy.get('.shopping_cart_badge').should('not.exist')
    })

    it('Visualizar carrinho com itens', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()

        cy.get('.cart_item').should('be.visible')
    });

})
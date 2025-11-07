describe("Fluxo do Swag Labs App", () => {
    const baseUrl = 'https://www.saucedemo.com/';
    const nomeUsuario= 'standard_user';
    const senha = 'secret_sauce';
    const usuarioBloqueado = 'locked_out_user';

    beforeEach(() => {
        cy.visit(baseUrl)
    })

    it('Login com credenciais válidas', () => {
        cy.get('#user-name').type(nomeUsuario)
        cy.get('#password').type(senha)
        cy.get('#login-button').click()
    })

    it('Login com senha inválida', () => {
        cy.get('#user-name').type(nomeUsuario)
        cy.get('#password').type('errada')
        cy.get('#login-button').click()

        cy.get('[data-test="error"]').should('contain', 'Epic sadface')
    })

    it('Login com usuário bloqueado', () => {
        cy.get('#user-name').type(usuarioBloqueado)
        cy.get('#password').type(senha)
        cy.get('#login-button').click()

        cy.get('[data-test="error"]').should('contain', 'locked out')
    })

    it('Deve exibir alerta ao tentar logar sem preencher campos', () => {
        cy.get('#login-button').click()
        cy.get('[data-test="error"]').should('contain', 'is required')
    })
})


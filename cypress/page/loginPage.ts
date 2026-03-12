export class LoginPage {

    campoUsuario(usuario:string){
        cy.get('#user-name').type(usuario)
        
    }
    

    campoUsuarioInvalido(usuario:string){
        cy.get('#user-name').type(usuario)

    }

    campoSenha(senha:string){
        cy.get('#password').type(senha)

    }

    campoSenhaInvalida(senha:string){
        cy.get('#password').type(senha)

    }


    botaoLogin(){
        cy.get('#login-button').click()

    }

    verificacaoAcessoSite(){
        cy.location('pathname').should('eq', '/inventory.html')

    }

    mensagemErroUsarioSenhaInvalido(mensagemInvalida:string){
        cy.get('.error-message-container').last()
        .should('be.visible')
        .invoke('text')
        .should('eq',mensagemInvalida)

    }

    mensagemErroCamposUsuarioVazios(mensagemUsuarioVazio:string){
        cy.get('.error-message-container').last()
        .should('be.visible')
        .invoke('text')
        .should('eq',mensagemUsuarioVazio)
    }


    mensagemErroCamposSenhaVazios(mensagemSenhaVazio:string){
        cy.get('.error-message-container').last()
        .should('be.visible')
        .invoke('text')
        .should('eq',mensagemSenhaVazio)
    }



    
}
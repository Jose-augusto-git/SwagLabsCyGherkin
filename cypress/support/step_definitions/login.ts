import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { LoginPage } from "../../page/loginPage";
import { urlPage } from "../../page/urlPage";

const loginPage = new LoginPage();


Given ("que o usuario acessa a página de login", () => {
    cy.visit(urlPage)
});

When("o usuario insere o usuario: {string} e a senha: {string}", (usuario:string, senha:string) => {
    loginPage.campoUsuario(usuario)
    loginPage.campoSenha(senha)
    loginPage.botaoLogin()

})

Then("deve ser redirecionado para a pagina de produtos",() => {
    loginPage.verificacaoAcessoSite()

});

When("o usuario insere o usuario  {string} correto e a senha {string} errada", (usuario:string, senha:string) => {
    loginPage.campoUsuario(usuario)
    loginPage.campoSenhaInvalida(senha)
    loginPage.botaoLogin()

});

Then("deve receber a mensagem de erro {string}", (mensagemInvalida:string) => {
    loginPage.mensagemErroUsarioSenhaInvalido(mensagemInvalida)
})

When("o usuario insere o usuario {string} errado e a senha {string} correta", (usuario:string, senha:string) => {
    loginPage.campoUsuarioInvalido(usuario)
    loginPage.campoSenha(senha)
    loginPage.botaoLogin()

});

When("o usuario deixar os campos de usuario e senha vazias", () => {
    loginPage.botaoLogin()

});

Then("deve receber uma mensagem informando {string}", (mensagemUsuarioVazio:string) => {
    loginPage.mensagemErroCamposUsuarioVazios(mensagemUsuarioVazio)
})

When("o usuario insere o usuario: {string} e deixa a senha vazia", (usuario:string) => {
    loginPage.campoUsuario(usuario)
    loginPage.botaoLogin()

});

When("o usuario deixa o campo de usuario vazio e insere a senha: {string}", (senha:string) => {
    loginPage.campoSenha(senha)
    loginPage.botaoLogin()

});






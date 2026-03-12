# language: en

Feature: Login no Swag Labs

  Background:
    Given que o usuario acessa a página de login

    Scenario: Login com sucesso [1]
      When o usuario insere o usuario: "standard_user" e a senha: "secret_sauce"
      Then deve ser redirecionado para a pagina de produtos

    Scenario: Login com senha invalida [2]
      When o usuario insere o usuario  "standard" correto e a senha "erro" errada
      Then deve receber a mensagem de erro "Epic sadface: Username and password do not match any user in this service"

    Scenario: Login com usuario invalido [3]
      When o usuario insere o usuario "standard" errado e a senha "secret_sauce" correta
      Then deve receber a mensagem de erro "Epic sadface: Username and password do not match any user in this service"

    Scenario: Login com usuario e senha vazio [4]
      When o usuario deixar os campos de usuario e senha vazias
      Then deve receber uma mensagem informando "Epic sadface: Username is required"

    Scenario: Login com usuario valido e senha vazia [5]
      When o usuario insere o usuario: "standard_user" e deixa a senha vazia
      Then deve receber uma mensagem informando "Epic sadface: Password is required"

    Scenario: Login sem usuario e com senha valida [6]
      When o usuario deixa o campo de usuario vazio e insere a senha: "secret_sauce"
      Then deve receber uma mensagem informando "Epic sadface: Username is required"
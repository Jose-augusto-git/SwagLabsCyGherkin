# Swag Labs Cypress BDD

Este projeto contém a automação de testes E2E (End-to-End) para a aplicação [Swag Labs](https://www.saucedemo.com/), utilizando Cypress com a sintaxe BDD (Behavior-Driven Development) através do Cucumber (Gherkin). O desenvolvimento foi implementado utilizando TypeScript e o padrão de projeto Page Object Model (POM).

## 🚀 Tecnologias e Ferramentas

- **[Cypress](https://www.cypress.io/)** (v15.11) - Framework moderno para testes E2E.
- **[TypeScript](https://www.typescriptlang.org/)** (v5.9) - Superset JavaScript para tipagem estática e maior segurança no código.
- **[Cucumber/Gherkin](https://github.com/badeball/cypress-cucumber-preprocessor)** - Pré-processador para utilizar BDD (`@badeball/cypress-cucumber-preprocessor`).
- **esbuild** (`@bahmutov/cypress-esbuild-preprocessor`) - Empacotador (bundler) extremamente rápido utilizado para processar os arquivos no Cypress.
- **Page Object Model (POM)** - Padrão de projeto adotado para facilitar a manutenção e encapsular a lógica de interação das páginas.

## 📁 Estrutura do Projeto

A organização de pastas do Cypress segue o seguinte modelo principal:

```
SwagLabsCyGherkin/
├── cypress/
│   ├── e2e/                     # Arquivos Gherkin (.feature) com a descrição dos cenários de teste.
│   ├── page/                    # Classes Page Objects contendo locators e métodos de interação com a UI.
│   └── support/
│       └── step_definitions/    # Arquivos TypeScript (.ts) mapeando os steps (Dado, Quando, Então) do Gherkin.
├── cypress.config.ts            # Arquivo principal de configuração do Cypress (plugins, setup de e2e).
├── package.json                 # Gerenciamento de dependências e scripts do Node.js.
└── README.md                    # Documentação do projeto.
```

## ⚙️ Pré-requisitos

É necessário ter as seguintes ferramentas instaladas:
- **[Node.js](https://nodejs.org/)** (Recomendado utilizar a versão LTS)
- **NPM** (Gerenciador de pacotes padrão do Node) ou **Yarn**

## 📦 Instalação

1. Clone este repositório para sua máquina local.
2. Acesse a pasta raiz do projeto via terminal, exemplo:
   ```bash
   cd SwagLabsCyGherkin
   ```
3. Instale todas as dependências necessárias executando:
   ```bash
   npm install
   ```

## 🏃 Como Executar os Testes

O projeto possui os seguintes scripts ou formas de execução:

### Via Interface Interativa (Modo Visual - UI)
Abre a interface do Cypress (Launchpad) onde você pode escolher o navegador e visualizar cada step do teste em tempo real.

```bash
npm run cy:open
# ou
npx cypress open
```

### Via Linha de Comando (Modo Headless)
Executa em segundo plano (útil para pipelines de CI/CD).

```bash
npx cypress run
```

## 🥒 Como Utilizar o Gherkin e Cucumber (Passo a Passo)

Este projeto já está configurado, mas caso queira entender o processo ou aplicar em outro projeto, siga este passo a passo:

### 1. Instalação das Dependências

Instale o Cypress (caso não tenha), o pré-processador do Cucumber e o esbuild para integração:

```bash
npm install -D cypress @badeball/cypress-cucumber-preprocessor @bahmutov/cypress-esbuild-preprocessor
```

*(Obs: Recomendamos também o uso prático de TypeScript instalando o `typescript` via npm).*

### 2. Configuração do cypress.config.ts

Configure o Cypress para reconhecer os arquivos `.feature` e utilizar o bundler esbuild.

No arquivo `cypress.config.ts`, adicione as configurações no bloco `e2e`:

```typescript
import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createEsbuildPlugin from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  e2e: {
    specPattern: "**/*.feature", // Define que os testes serão arquivos .feature
    async setupNodeEvents(on, config) {
      // Injeta o plugin do Cucumber
      await addCucumberPreprocessorPlugin(on, config);
      // Configura o esbuild
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));
      return config;
    },
  },
});
```

### 3. Configuração do package.json

Para que o plugin saiba onde procurar os códigos correspondentes aos cenários, adicione esta configuração no final do seu arquivo `package.json`:

```json
  "cypress-cucumber-preprocessor": {
    "stepDefinitions": [
      "cypress/support/step_definitions/**/*.{js,ts}"
    ]
  }
```

### 4. Escrevendo o arquivo Gherkin (.feature)

A estrutura natural do Cucumber começa pela criação do teste sob a perspectiva do negócio. Crie um arquivo com a extensão `.feature` dentro da pasta `cypress/e2e/`.

Exemplo (`login.feature`):
```gherkin
# language: pt
Funcionalidade: Login no Swag Labs

  Cenário: Realizar login com credenciais válidas
    Dado que eu navego para a página de login
    Quando eu preencho o usuário com "standard_user"
    E preencho a senha com "secret_sauce"
    E clico no botão de login
    Então eu devo ver a página de produtos
```

*(Nota: a primeira linha `# language: pt` permite escrever os comandos Dado/Quando/Então em português).*

### 5. Criando as Definições de Passos (Step Definitions)

Para cada Gherkin step (Dado, Quando, Então) que criamos no arquivo `.feature`, precisamos escrever um bloco de código Cypress que executa as ações de fato. Crie um arquivo `.ts` correspondente dentro de `cypress/support/step_definitions/`.

Exemplo (`loginSteps.ts`):
```typescript
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que eu navego para a página de login", () => {
  cy.visit("https://www.saucedemo.com/");
});

When("eu preencho o usuário com {string}", (usuario: string) => {
  // Chamada Cypress direta ou usando Page Objects
  cy.get('[data-test="username"]').type(usuario);
});

When("preencho a senha com {string}", (senha: string) => {
  cy.get('[data-test="password"]').type(senha);
});

When("clico no botão de login", () => {
  cy.get('[data-test="login-button"]').click();
});

Then("eu devo ver a página de produtos", () => {
  cy.url().should('include', '/inventory.html');
});
```

Pronto! Ao rodar o Cypress pelo `npm run cy:open` e clicar no arquivo `.feature`, os passos serão vinculados e executados magicamente.

## Minha feature Gherkin

```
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
```

## Vídeo com teste funcionando

![12 03 2026_08 36 24_REC](https://github.com/user-attachments/assets/eb3a4649-03f2-416e-a27d-d61c34965eb2)

## 📝 Boas Práticas e Padrões

- **BDD e Gherkin:** Os cenários de uso do sistema estão escritos usando a sintaxe Gherkin para que as especificações sejam compreendidas por pessoas técnicas e não-técnicas.
- **Page Objects:** Todo o acesso e mapeamento de elementos do DOM está isolado na pasta `cypress/page`. Os arquivos de definições de passos (`step_definitions`) apenas chamam os métodos fornecidos pelas Pages.
- **Configuração de Ambiente:** As configurações gerais do Cypress e a injeção do pré-processador do Cucumber estão disponíveis no `cypress.config.ts`.

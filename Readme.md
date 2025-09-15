# Projeto de Estudo: Funções e Testes Unitários em JavaScript

Este projeto foi desenvolvido com o objetivo de demonstrar a criação de funções em JavaScript e a implementação de testes unitários para validar seu comportamento. É um repositório educacional focado em boas práticas de desenvolvimento e na importância da testagem de código.

## Bibliotecas Utilizadas

Para a execução e validação dos testes, foram utilizadas as seguintes bibliotecas:

*   **Mocha:** Um framework de testes para JavaScript que oferece uma interface flexível para escrever testes.
*   **Chai:** Uma biblioteca de asserções que trabalha em conjunto com o Mocha, fornecendo uma sintaxe expressiva e legível para as verificações dos testes.

## Como Instalar e Rodar

Para configurar e executar este projeto em sua máquina, siga os passos abaixo:

1.  **Clone o repositório:**

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd gerenciar-usuarios
    ```

2.  **Instale as dependências:**

    Certifique-se de ter o Node.js e o npm (ou Yarn) instalados em seu sistema. Em seguida, instale as bibliotecas utilizadas no projeto:

    ```bash
    npm install
3.  **Execute os testes:**

    Após a instalação das dependências, você pode rodar os testes unitários utilizando o comando:

    ```bash
    npx mocha
    ```

    Isso executará todos os arquivos `.test.js` dentro da pasta `test` e subdiretórios.

## Conteúdo dos Diretórios

### `src/` (Funções)

Este diretório contém os arquivos com as funções JavaScript que implementam a lógica de negócios do projeto. Cada arquivo representa uma funcionalidade específica:

*   `contarItensLista.js`: Contém a função para contar o número de itens em uma lista (array).
*   `gerenciarListaProdutos.js`: Inclui funções para adicionar, remover e listar produtos.
*   `gerenciarUsuarios.js`: Gerencia a adição e o retorno de usuários em uma lista simulada.
*   `somarNumeros.js`: Contém a função para somar dois números.
*   `validarMaiorIdade.js`: Implementa a lógica para verificar se uma idade corresponde à maioridade.

### `test/` (Testes Unitários)

Este diretório contém os arquivos de testes unitários, um para cada arquivo de função correspondente na pasta `src`. Os testes são escritos usando Mocha e Chai, garantindo a correção das funções:

*   `contarItensLista.test.js`: Testes para a função `contarItensLista`.
*   `gerenciarListaProdutos.test.js`: Testes para as funções de gerenciamento de produtos.
*   `gerenciarUsuarios.test.js`: Testes para as funções de gerenciamento de usuários.
*   `somarDoisNumeros.test.js`: Testes para a função `somarDoisNumeros`.
*   `validarMaiorIdade.test.js`: Testes para a função `validarMaiorIdade`.

/**
 * @fileoverview Conjunto de testes para as funções de gerenciamento de usuários.
 * Estes testes garantem que as operações de adição e retorno de usuários funcionam
 * conforme o esperado, mantendo a integridade da lista de usuários.
 */

// Importa as funções `retornarUsuarios` e `adicionarNovoUsuario` do módulo `gerenciarUsuarios`.
const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
// Importa a biblioteca de asserções Chai para a criação de testes legíveis e expressivos.
const { expect } = require('chai')

/**
 * @description Bloco de testes que agrupa os cenários de validação para as funções de gerenciamento de usuários.
 */
describe('Testes para as funções de gerenciamento de usuários', () => {
    /**
     * @test Caso de teste: verifica se um novo usuário é adicionado corretamente à lista.
     * Assegura que o último usuário da lista corresponde ao usuário recém-adicionado.
     * para "Deve validar que um novo usuário é adicionado corretamente à lista."
     */
    it('Deve validar que um novo usuário é adicionado corretamente à lista.', () => {
        const novoUsuario = {
            nome: 'Francisquinha',
            email: 'francisquinha@gmail.com',
            idade: 25,
            cnh: true
        };
        // Adiciona um novo usuário à lista.
        adicionarNovoUsuario(novoUsuario);
        const listaDeUsuarios = retornarUsuarios();
        // Verifica se o nome e o email do último usuário adicionado correspondem ao esperado.
        expect(listaDeUsuarios.at(-1).nome).to.equal('Francisquinha');
        expect(listaDeUsuarios.at(-1).email).to.equal('francisquinha@gmail.com')
        // Verifica se o objeto completo do último usuário adicionado é igual ao esperado.
        // 'to.eql' é usado para comparação de objetos em Chai.
        expect(listaDeUsuarios.at(-1)).to.eql(novoUsuario)
    });

    /**
     * @test Caso de teste: verifica se o tamanho da lista de usuários aumenta em 1 após a adição.
     * Garante que a função `adicionarNovoUsuario` impacta corretamente o número total de usuários.
     * para "Deve aumentar o tamanho da lista em 1 após a adição de um novo usuário."
     */
    it('Deve aumentar o tamanho da lista em 1 após a adição de um novo usuário.', function () {
        const tamanhoAntes = retornarUsuarios().length;
        // Adiciona um usuário de teste.
        adicionarNovoUsuario({ nome: 'Ana', email: 'ana@gmail.com', idade: 19, cnh: false });
        const tamanhoDepois = retornarUsuarios().length;
        // Verifica se o tamanho da lista aumentou em uma unidade.
        expect(tamanhoDepois).to.equal(tamanhoAntes + 1);
    });
});
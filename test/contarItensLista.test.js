/**
 * @fileoverview Conjunto de testes para a função `contarItensLista`.
 * Estes testes garantem que a função `contarItensLista` funciona corretamente
 * para diferentes cenários, como listas vazias, com um item, com vários itens
 * de tipos variados e com valores 'falsy'.
 */

// Importa a função `contarItensLista` do arquivo de funções.
const { contarItensLista } = require('../src/contarItensLista');
// Importa a biblioteca de asserções Chai, que fornece uma sintaxe expressiva para os testes.
const { expect } = require('chai');

/**
 * @description Bloco de testes que agrupa os cenários de validação para a função `contarItensLista`.
 */
describe('Deve validar a quantidade de itens da lista', () => {
    /**
     * @test Caso de teste: verifica se a função retorna 0 para uma lista vazia.
     * Garante que a função lida corretamente com o caso base de uma lista sem elementos.
     */
    it('Deve retornar 0 para lista vazia', () => {
        // 'expect().to.equal()' é uma asserção do Chai que verifica se o valor retornado é estritamente igual ao esperado.
        expect(contarItensLista([])).to.equal(0);
    });

    /**
     * @test Caso de teste: verifica se a função retorna 1 quando há exatamente um item na lista.
     */
    it('Deve retornar 1 quando há 1 item', () => {
        expect(contarItensLista(['Teste'])).to.equal(1);
    });

    /**
     * @test Caso de teste: verifica se a função retorna o número correto de itens
     * mesmo quando a lista contém elementos de tipos de dados diferentes.
     */
    it('Deve retornar 2 quando há 2 itens de tipos diferentes', () => {
        expect(contarItensLista(['Teste', 1])).to.equal(2);
    });

    /**
     * @test Caso de teste: verifica se a função conta corretamente os itens
     * que são considerados 'falsy' em JavaScript (ex: null, undefined, 0, '').
     */
    it('Deve contar itens “falsy” normalmente', () => {
        expect(contarItensLista([null, undefined, 0, ""])).to.equal(4);
    });
});
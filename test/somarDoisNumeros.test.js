/**
 * @fileoverview Conjunto de testes para a função `somarDoisNumeros`.
 * Estes testes verificam se a função realiza a adição corretamente
 * para diferentes tipos de números: positivos, negativos e decimais.
 */

// Importa a função `somarDoisNumeros` do arquivo de funções.
const { somarDoisNumeros } = require('../src/somarNumeros');
// Importa a biblioteca de asserções Chai para a validação dos resultados dos testes.
const { expect } = require('chai')

/**
 * @description Bloco de testes que agrupa os cenários de validação para a função `somarDoisNumeros`.
 */
describe('Testes para a função `somarDoisNumeros`', () => {
    /**
     * @test Caso de teste: verifica a soma de dois números positivos.
     */
    it('A soma de 4 mais 5 deve ser 9.', () => {
        // 'expect().to.equal()' é uma asserção do Chai que verifica se o valor retornado é estritamente igual ao esperado.
        expect(somarDoisNumeros(4, 5)).to.equal(9)
    });

    /**
     * @test Caso de teste: verifica a soma de zero com zero.
     * Garante que a função lida corretamente com valores nulos de entrada.
     */
    it('A soma de 0 mais 0 deve ser 0.', () => {
        expect(somarDoisNumeros(0, 0)).to.equal(0)
    });

    /**
     * @test Caso de teste: verifica a soma de dois números negativos.
     */
    it('A soma de números negativos, -2 mais -3, deve ser -5.', () => {
        expect(somarDoisNumeros(-2, -3)).to.equal(-5)
    });

    /**
     * @test Caso de teste: verifica a soma de dois números decimais (ponto flutuante).
     * para "A soma de números decimais, 1.3 mais 4.2, deve ser 5.5."
     */
    it('A soma de números decimais, 1.3 mais 4.2, deve ser 5.5.', () => {
        expect(somarDoisNumeros(1.3, 4.2)).to.equal(5.5)
    });
});
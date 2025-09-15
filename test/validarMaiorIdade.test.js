/**
 * @fileoverview Conjunto de testes para a função `validarMaiorIdade`.
 * Estes testes cobrem diferentes cenários de idade, incluindo maioridade,
 * menoridade e idades inválidas (negativas), garantindo a lógica correta da função.
 */

// Importa a função `validarMaiorIdade` do arquivo de funções.
const { validarMaiorIdade } = require('../src/validarMaiorIdade');
// Importa a biblioteca de asserções Chai para a validação dos resultados dos testes.
const { expect } = require('chai');

/**
 * @description Bloco de testes que agrupa os cenários de validação para a função `validarMaiorIdade`.
 */
describe('Testes para a função `validarMaiorIdade`', () => {
    /**
     * @test Caso de teste: verifica se a função retorna `true` para uma idade de 18 anos.
     * Garante que a idade mínima para maioridade é corretamente identificada.
     */
    it('Deve retornar true para idade de 18 anos.', () => {
        // 'expect().to.equal()' é uma asserção do Chai que verifica se o valor retornado é estritamente igual ao esperado.
        expect(validarMaiorIdade(18)).to.equal(true);
    });

    /**
     * @test Caso de teste: verifica se a função retorna `false` para uma idade de 17 anos.
     * Garante que idades abaixo da maioridade são corretamente identificadas como menores.
     */
    it('Deve retornar false para idade de 17 anos.', () => {
        expect(validarMaiorIdade(17)).to.equal(false);
    });

    /**
     * @test Caso de teste: verifica se a função retorna `false` para uma idade de 0 anos.
     * Garante que idades no limite inferior da menoridade são corretamente tratadas.
     */
    it('Deve retornar false para idade de 0 anos.', () => {
        expect(validarMaiorIdade(0)).to.equal(false);
    });

    /**
     * @test Caso de teste: verifica se a função retorna a mensagem de erro para idades negativas.
     * Garante que a validação de entrada para idades inválidas funciona.
     * A mensagem esperada foi atualizada para "Idade inválida" (com acento), conforme a correção na função original.
     */
    it('Deve retornar mensagem "Idade inválida" quando a idade for um número negativo.', () => {
        expect(validarMaiorIdade(-1)).to.equal('Idade inválida');
    });
});
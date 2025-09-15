/**
 * @fileoverview Conjunto de testes para as funções de gerenciamento de produtos.
 * Estes testes validam o comportamento das funções de adicionar, remover e listar produtos,
 * garantindo a integridade e funcionalidade do gerenciamento da lista.
 */

// Importa as funções de gerenciamento de produtos do arquivo de funções.
const { retornarListaDeProdutos, adicionarNovoProduto, removerUmProdutoExistente, resetarProdutos } = require('../src/gerenciarListaProdutos');
// Importa a biblioteca de asserções Chai para facilitar a escrita dos testes.
const { expect } = require('chai');

/**
 * @description Bloco de testes para as funcionalidades de gerenciamento da lista de produtos.
 */
describe('Testes para o gerenciamento da lista de produtos', () => {
    // Define uma lista base de produtos para ser usada em cada teste.
    const base = ['Play Station 5', 'TV', 'controle'];

    /**
     * @beforeEach Hook que é executado antes de cada teste (`it`).
     * Garante que a lista de produtos seja resetada para um estado inicial conhecido
     * antes da execução de cada teste, isolando o ambiente de cada um.
     */
    beforeEach(function () {
        resetarProdutos(base);
    });

    /**
     * @test Caso de teste: verifica se a função `adicionarNovoProduto` adiciona corretamente um produto.
     * Espera-se que o novo produto esteja no final da lista e que o tamanho da lista aumente em 1.
     */
    it('Deve adicionar um novo produto ao final da lista e aumentar o tamanho em 1.', function () {
        const tamanhoAntes = retornarListaDeProdutos().length;
        adicionarNovoProduto('sofá');
        const lista = retornarListaDeProdutos();
        // Verifica se o último item da lista é o produto recém-adicionado.
        expect(lista.at(-1)).to.equal('sofá');
        // Verifica se o tamanho da lista aumentou em uma unidade.
        expect(lista.length).to.equal(tamanhoAntes + 1);
    });

    /**
     * @test Caso de teste: verifica se a função `removerUmProdutoExistente` remove um produto.
     * Espera-se que a função retorne uma mensagem de sucesso e que o produto não esteja mais na lista.
     */
    it('Deve remover um produto existente da lista.', function () {
        adicionarNovoProduto('colchão');
        expect(retornarListaDeProdutos().at(-1)).to.equal('colchão');
        const resultado = removerUmProdutoExistente('colchão');
        // Verifica a mensagem de sucesso ao remover o produto.
        expect(resultado).to.equal('Produto "colchão" removido com sucesso.');
        // Verifica se o produto não está mais presente na lista.
        expect(retornarListaDeProdutos().includes('colchão')).to.be.false;
    });

    /**
     * @test Caso de teste: verifica o comportamento da função `removerUmProdutoExistente`
     * ao tentar remover um produto que não existe na lista.
     * Espera-se que retorne a mensagem de produto inexistente.
     */
    it('Deve retornar mensagem ao tentar remover produto inexistente.', function () {
        const resultado = removerUmProdutoExistente('pneu');
        // Verifica a mensagem de erro para produto inexistente. Correção gramatical: remove ponto de exclamação.
        expect(resultado).to.equal('Produto inexistente na lista de produtos.');
    });
});
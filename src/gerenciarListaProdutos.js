/**
 * @description Array global que simula um armazenamento de produtos.
 * Este array é utilizado para demonstrar as operações de gerenciamento de uma lista de itens.
 */
const produtos = ['Play Station 5', 'TV', 'controle']

/**
 * @function retornarListaDeProdutos
 * @description Retorna a lista completa de produtos atualmente armazenada.
 * Esta função permite visualizar todos os itens disponíveis no "estoque" simulado.
 * @returns {Array<string>} Uma cópia da lista de produtos.
 */
function retornarListaDeProdutos() {
    return produtos;
};

/**
 * @function adicionarNovoProduto
 * @description Adiciona um novo produto à lista de produtos.
 * @param {string} produto - O nome do produto a ser adicionado.
 */
function adicionarNovoProduto(produto) {
    produtos.push(produto);
};

/**
 * @function removerUmProdutoExistente
 * @description Remove um produto específico da lista de produtos, se ele existir.
 * @param {string} item - O nome do produto a ser removido.
 * @returns {string} Uma mensagem indicando o sucesso ou falha da remoção.
 */
function removerUmProdutoExistente(item) {
    const index = produtos.indexOf(item);
    if (index !== -1) {
        produtos.splice(index, 1);  // Remove o item
        return (`Produto "${item}" removido com sucesso.`);
    } else {
        return 'Produto inexistente na lista de produtos.';
    }
};

/**
 * @function resetarProdutos
 * @description Limpa a lista atual de produtos e a substitui por uma nova lista fornecida.
 * É útil para redefinir o estado da lista em testes ou para carregar um novo conjunto de dados.
 * @param {Array<string>} novos - Uma nova lista de produtos para substituir a existente.
 */
function resetarProdutos(novos) {
    // Limpa todos os elementos do array 'produtos'.
    produtos.length = 0;
    // Adiciona cada novo produto fornecido à lista.
    novos.forEach(p => produtos.push(p));
};

module.exports = {
    retornarListaDeProdutos,
    adicionarNovoProduto,
    removerUmProdutoExistente,
    resetarProdutos
};
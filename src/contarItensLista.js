/**
 * @function contarItensLista
 * @description Esta função recebe uma lista (array) como entrada e retorna o número total de itens presentes nela.
 * É útil para saber o tamanho de uma coleção de dados, como o número de produtos em um carrinho ou o número de usuários cadastrados.
 * @param {Array<any>} lista - A lista (array) de itens a ser contada.
 * @returns {number} O número de itens na lista.
 */
function contarItensLista(lista) {
    // A propriedade 'length' de um array retorna a quantidade de elementos que ele contém.
    return lista.length;
};

module.exports = {
    contarItensLista
};
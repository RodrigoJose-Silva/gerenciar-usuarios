/**
 * @function somarDoisNumeros
 * @description Esta função realiza a soma de dois números fornecidos como entrada.
 * É um exemplo básico de operação aritmética, demonstrando como receber parâmetros, realizar um cálculo e retornar um valor.
 * @param {number} valor_1 - O primeiro número a ser somado.
 * @param {number} valor_2 - O segundo número a ser somado.
 * @returns {number} A soma dos dois números.
 */
function somarDoisNumeros(valor_1, valor_2) {
    // Calcula a soma dos dois valores de entrada.
    const soma = valor_1 + valor_2;
    return soma;
};

module.exports = {
    somarDoisNumeros
};
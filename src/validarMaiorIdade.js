/**
 * @function validarMaiorIdade
 * @description Esta função verifica se uma pessoa tem idade suficiente para ser considerada maior de idade (18 anos ou mais).
 * Também valida se a idade fornecida é um valor positivo.
 * @param {number} idade - A idade da pessoa a ser validada.
 * @returns {boolean|string} Retorna `true` se a pessoa for maior de idade, `false` se for menor de idade, ou uma mensagem de erro se a idade for inválida (negativa).
 */
function validarMaiorIdade(idade) {
    // Verifica se a idade é um valor negativo, o que é inválido.
    if (idade < 0) { return 'Idade inválida'; } 
    // Se a idade for 18 ou mais, a pessoa é considerada maior de idade.
    else if (idade >= 18) { return true; }
    // Caso contrário (idade entre 0 e 17), a pessoa é menor de idade.
    else { return false; }
};

module.exports = {
    validarMaiorIdade
};
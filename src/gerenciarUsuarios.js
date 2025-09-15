/**
 * @description Array global que simula um banco de dados de usuários.
 * Cada objeto no array representa um usuário com propriedades como nome, email, idade e cnh (Carteira Nacional de Habilitação).
 */
const usuarios = [
    {
        nome: 'Matheus',
        email: 'matheus@gmail.com',
        idade: 20,
        cnh: true
    },
    {
        nome: 'Lucas',
        email: 'lucas@gmail.com',
        idade: 32,
        cnh: false
    },
    {
        nome: 'Marcos',
        email: 'marcos@gmail.com',
        idade: 28,
        cnh: true
    },
    {
        nome: 'João',
        email: 'joao@gmail.com',
        idade: 44,
        cnh: false
    }
]

/**
 * @function retornarUsuarios
 * @description Retorna a lista completa de usuários cadastrados.
 * Esta função permite acessar todos os dados dos usuários armazenados no sistema simulado.
 * @returns {Array<Object>} Uma cópia da lista de objetos de usuários.
 */
function retornarUsuarios() {
    return usuarios;
};

/**
 * @function adicionarNovoUsuario
 * @description Adiciona um novo usuário à lista de usuários.
 * @param {Object} usuario - Um objeto representando o novo usuário a ser adicionado.
 * Deve conter as propriedades: nome, email, idade e cnh.
 */
function adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
};
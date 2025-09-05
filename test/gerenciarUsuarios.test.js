const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai')

describe('Testar as fuções de gestão de usuário', () => {
    it('Validar que um novo nome de usuário é incrementado na lista', () => {
        adicionarNovoUsuario('Francisquinha');

        const listaDeUsuarios = retornarUsuarios();

        expect(listaDeUsuarios.at(-1)).to.equal('Francisquinha')
    });
});
const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai')

describe('Testar as fuções de gestão de usuário', () => {
    it('Validar que um novo nome de usuário é incrementado na lista', () => {
        adicionarNovoUsuario(
            {
                nome: 'Francisquinha',
                email: 'francisquinha@gmail.com'
            }
        );

        const listaDeUsuarios = retornarUsuarios();

        expect(listaDeUsuarios.at(-1).nome).to.equal('Francisquinha');
        expect(listaDeUsuarios.at(-1).email).to.equal('francisquinha@gmail.com')

        expect(listaDeUsuarios.at(-1)).to.eql(// '.to.eql' compara o objeto por completo
            {
                nome: 'Francisquinha',
                email: 'francisquinha@gmail.com'
            }
        )
    });
});
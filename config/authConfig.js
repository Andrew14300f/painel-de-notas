(function configurarAutenticacao() {
    const USUARIO_PADRAO = 'admin';
    const SENHA_PADRAO = 'admin';
    const CHAVE_SESSAO = 'painel_notas_autenticado_v1';
    const VALOR_SESSAO = 'true';

    window.AuthConfig = Object.freeze({
        USUARIO_PADRAO,
        SENHA_PADRAO,
        CHAVE_SESSAO,
        VALOR_SESSAO
    });
}());


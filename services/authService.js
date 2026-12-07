(function criarAuthService() {
    const CONFIG = window.AuthConfig;

    function login(usuario, senha) {
        if (!credenciaisValidas(usuario, senha)) return false;
        sessionStorage.setItem(CONFIG.CHAVE_SESSAO, CONFIG.VALOR_SESSAO);
        return true;
    }

    function logout() {
        sessionStorage.removeItem(CONFIG.CHAVE_SESSAO);
    }

    function estaAutenticado() {
        return sessionStorage.getItem(CONFIG.CHAVE_SESSAO) === CONFIG.VALOR_SESSAO;
    }

    function credenciaisValidas(usuario, senha) {
        // TODO: trocar por chamada à API com senha criptografada (hash)
        return usuario === CONFIG.USUARIO_PADRAO && senha === CONFIG.SENHA_PADRAO;
    }

    window.AuthService = Object.freeze({ login, logout, estaAutenticado });
}());


(function iniciarLoginView() {
    const loginView = document.getElementById('loginView');
    const appView = document.getElementById('appView');
    const loginForm = document.getElementById('loginForm');
    const loginErro = document.getElementById('loginErro');
    const loginSenha = document.getElementById('loginSenha');
    const toggleSenha = document.getElementById('toggleSenha');
    const btnSair = document.getElementById('btnSair');

    function alternarViews(autenticado) {
        loginView.hidden = autenticado;
        appView.hidden = !autenticado;
    }

    function exibirErro(exibir) {
        loginErro.hidden = !exibir;
    }

    function enviarLogin(evento) {
        evento.preventDefault();
        const usuario = document.getElementById('loginUsuario').value.trim();
        const autenticado = window.AuthService.login(usuario, loginSenha.value);
        exibirErro(!autenticado);
        if (autenticado) alternarViews(true);
    }

    function alternarSenha() {
        const senhaVisivel = loginSenha.type === 'text';
        loginSenha.type = senhaVisivel ? 'password' : 'text';
        toggleSenha.setAttribute('aria-label', senhaVisivel ? 'Mostrar senha' : 'Ocultar senha');
        toggleSenha.setAttribute('aria-pressed', String(!senhaVisivel));
    }

    function sair() {
        window.AuthService.logout();
        exibirErro(false);
        alternarViews(false);
    }

    document.addEventListener('DOMContentLoaded', () => {
        alternarViews(window.AuthService.estaAutenticado());
        loginForm.addEventListener('submit', enviarLogin);
        toggleSenha.addEventListener('click', alternarSenha);
        btnSair.addEventListener('click', sair);
    });
}());


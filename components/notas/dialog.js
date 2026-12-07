{
    const CONFIG = window.NotasInteracaoConfig;
    const FUNDO = document.getElementById('dialogoNota');
    const DIALOGO = FUNDO.querySelector('[role="dialog"]');
    const CAMPO_TITULO = document.getElementById('descricaoNota');
    const CAMPO_TEXTO = document.getElementById('conteudoNota');
    const APP = document.getElementById('appView');
    let acionador = null;
    let idAtivo = null;
    let temporizadorFechamento = 0;
    document.documentElement.style.setProperty('--notas-blur-fundo', `${CONFIG.BLUR_FUNDO}px`);
    document.documentElement.style.setProperty('--notas-duracao-dialogo', `${CONFIG.DURACAO_ANIMACAO_DIALOGO}ms`);

    function elementosFocaveis() {
        return [...DIALOGO.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')];
    }

    function abrir(nota, elementoAcionador) {
        window.clearTimeout(temporizadorFechamento);
        idAtivo = nota.id;
        acionador = elementoAcionador;
        FUNDO.dataset.notaId = nota.id;
        CAMPO_TITULO.value = nota.descricao;
        CAMPO_TEXTO.value = nota.conteudo;
        FUNDO.hidden = false;
        FUNDO.inert = false;
        FUNDO.removeAttribute('aria-hidden');
        APP.inert = true;
        requestAnimationFrame(() => FUNDO.classList.add('notas-dialogo-aberto'));
        CAMPO_TITULO.focus();
    }

    function fechar(salvarEdicoes = true) {
        if (!idAtivo) return;
        if (salvarEdicoes) document.dispatchEvent(new CustomEvent('notas:atualizar', {
            detail: { id: idAtivo, descricao: CAMPO_TITULO.value, conteudo: CAMPO_TEXTO.value }
        }));
        idAtivo = null;
        FUNDO.classList.remove('notas-dialogo-aberto');
        FUNDO.inert = true;
        FUNDO.setAttribute('aria-hidden', 'true');
        APP.inert = false;
        if (acionador?.isConnected) acionador.focus();
        acionador = null;
        const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        temporizadorFechamento = window.setTimeout(() => { FUNDO.hidden = true; }, reduzMovimento ? 0 : CONFIG.DURACAO_ANIMACAO_DIALOGO);
    }

    function prenderFoco(evento) {
        if (evento.key === 'Escape') {
            evento.preventDefault();
            fechar();
            return;
        }
        if (evento.key !== 'Tab') return;
        const focaveis = elementosFocaveis();
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];
        if (!primeiro) {
            evento.preventDefault();
            DIALOGO.focus();
        } else if (evento.shiftKey && (document.activeElement === primeiro || !DIALOGO.contains(document.activeElement))) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && (document.activeElement === ultimo || !DIALOGO.contains(document.activeElement))) {
            evento.preventDefault();
            primeiro.focus();
        }
    }

    FUNDO.addEventListener('click', (evento) => {
        if (evento.target === FUNDO) fechar();
    });
    DIALOGO.addEventListener('keydown', prenderFoco);
    DIALOGO.querySelector('[data-acao="fechar"]').addEventListener('click', fechar);
    document.addEventListener('notas:limpa', (evento) => {
        if (evento.detail.id !== idAtivo) return;
        CAMPO_TITULO.value = '';
        CAMPO_TEXTO.value = '';
    });
    window.NotasDialog = Object.freeze({ abrir, fechar });
}


(function protegerSelecaoNotas() {
    const CONFIG = window.NotasInteracaoConfig;
    const LISTA = document.getElementById('listaNotas');
    const CARD_SELECTOR = '.nota-card';
    const EDITABLE_SELECTOR = 'input,textarea,select,[contenteditable="true"]';
    const CONTROL_SELECTOR = 'button,input,textarea,select';

    function elementoAlvo(evento) {
        return evento.target instanceof Element ? evento.target : null;
    }

    function tratarMouseDown(evento) {
        if (evento.button === CONFIG.MOUSE_BUTTON_LEFT) return;
        const alvo = elementoAlvo(evento);
        if (!alvo || alvo.closest(EDITABLE_SELECTOR)) return;
        evento.preventDefault();
    }

    function bloquearSelecao(evento) {
        const alvo = elementoAlvo(evento);
        if (!alvo?.closest(CARD_SELECTOR) || alvo.closest(EDITABLE_SELECTOR)) return;
        evento.preventDefault();
    }

    function bloquearArrastoDeControle(evento) {
        const alvo = elementoAlvo(evento);
        if (alvo?.closest(CARD_SELECTOR) && alvo.closest(CONTROL_SELECTOR)) evento.preventDefault();
    }

    LISTA.addEventListener('mousedown', tratarMouseDown);
    LISTA.addEventListener('selectstart', bloquearSelecao);
    LISTA.addEventListener('dragstart', bloquearArrastoDeControle);
    LISTA.addEventListener('contextmenu', bloquearSelecao);
}());


(function criarClipboardService() {
    function copiar(texto) {
        return navigator.clipboard.writeText(texto);
    }

    window.ClipboardService = Object.freeze({ copiar });
}());


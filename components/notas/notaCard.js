(function criarNotaCard() {
    function formatarNumero(numero) {
        return String(numero).padStart(2, '0');
    }

    function atualizar(cartao, nota) {
        const titulo = nota.descricao || 'Nota';
        const numero = formatarNumero(nota.numero);
        cartao.querySelector('[data-titulo]').textContent = titulo;
        cartao.querySelector('[data-numero]').textContent = `Nº ${numero}`;
        cartao.querySelector('[data-arrasto]').setAttribute('aria-label', `Abrir ${titulo} Nº ${numero}`);
        cartao.querySelector('[data-conteudo]').setAttribute('aria-label', `Texto da Nota Nº ${numero}`);
        const campo = cartao.querySelector('[data-conteudo]');
        if (campo.value !== nota.conteudo) campo.value = nota.conteudo;
    }

    function criar(template, nota) {
        const cartao = template.content.firstElementChild.cloneNode(true);
        cartao.dataset.notaId = nota.id;
        cartao.draggable = false;
        atualizar(cartao, nota);
        return cartao;
    }

    window.NotaCard = Object.freeze({ criar, atualizar });
}());


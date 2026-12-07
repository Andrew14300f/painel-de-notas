{
    const CONFIG = window.NotasInteracaoConfig;
    const LISTA = document.getElementById('listaNotas');
    let gesto = null;
    let origem = null;
    function elementoAlvo(evento) {
        return evento.target instanceof Element ? evento.target : null;
    }
    function cartaoAlvo(evento) {
        return elementoAlvo(evento)?.closest('.nota-card');
    }
    function tratarMouseDown(evento) {
        if (evento.button !== CONFIG.MOUSE_BUTTON_LEFT) return;
        const alvo = elementoAlvo(evento);
        const cabecalho = alvo?.closest('[data-arrasto]');
        const cartao = cabecalho?.closest('.nota-card');
        if (!cartao || alvo.closest('button,input,textarea,select')) return;
        cartao.draggable = true;
        gesto = { cabecalho, cartao, x: evento.clientX, y: evento.clientY, moveu: false, arrastoNativo: false };
    }
    function tratarMouseMove(evento) {
        if (!gesto) return;
        if (!gesto.moveu) gesto.moveu = Math.hypot(evento.clientX - gesto.x, evento.clientY - gesto.y) >= CONFIG.LIMIAR_CLIQUE_ARRASTO;
        if (!gesto.moveu) return;
        gesto.cartao.classList.add('nota-arrastando');
        const destino = document.elementFromPoint(evento.clientX, evento.clientY)?.closest('.nota-card');
        LISTA.querySelectorAll('.nota-card').forEach((cartao) => cartao.classList.toggle('nota-destino', cartao === destino && cartao !== gesto.cartao));
    }
    function tratarMouseUp(evento) {
        if (!gesto) return;
        const atual = gesto;
        atual.cartao.draggable = false;
        atual.moveu ||= Math.hypot(evento.clientX - atual.x, evento.clientY - atual.y) >= CONFIG.LIMIAR_CLIQUE_ARRASTO;
        if (atual.arrastoNativo) return;
        const destino = document.elementFromPoint(evento.clientX, evento.clientY)?.closest('.nota-card');
        limparArrasto();
        if (atual.moveu && destino && destino !== atual.cartao) document.dispatchEvent(new CustomEvent('notas:trocar', { detail: { idA: atual.cartao.dataset.notaId, idB: destino.dataset.notaId } }));
    }
    function abrirNota(cabecalho) {
        document.dispatchEvent(new CustomEvent('notas:abrir', { detail: { id: cabecalho.closest('.nota-card').dataset.notaId, acionador: cabecalho } }));
    }
    function tratarClique(evento) {
        const cabecalho = elementoAlvo(evento)?.closest('[data-arrasto]');
        if (!cabecalho) {
            gesto = null;
            return;
        }
        const cliqueMouse = gesto?.cabecalho === cabecalho && !gesto.moveu;
        if (cliqueMouse || evento.detail === 0) abrirNota(cabecalho);
        gesto = null;
    }

    function tratarTeclado(evento) {
        const cabecalho = elementoAlvo(evento)?.closest('[data-arrasto]');
        if (!cabecalho || !['Enter', ' '].includes(evento.key)) return;
        evento.preventDefault();
        abrirNota(cabecalho);
    }

    function tratarDragStart(evento) {
        if (elementoAlvo(evento)?.closest('button,input,textarea,select')) {
            evento.preventDefault();
            return;
        }
        const cartao = cartaoAlvo(evento);
        if (!cartao || !cartao.draggable || gesto?.cartao !== cartao || !gesto.moveu) {
            evento.preventDefault();
            return;
        }
        origem = cartao;
        gesto.moveu = true;
        gesto.arrastoNativo = true;
        cartao.classList.add('nota-arrastando');
        evento.dataTransfer.setData('text/plain', cartao.dataset.notaId);
        evento.dataTransfer.effectAllowed = 'move';
    }

    function tratarDragOver(evento) {
        const destino = cartaoAlvo(evento);
        if (!origem || !destino) return;
        evento.preventDefault();
        destino.classList.toggle('nota-destino', destino !== origem);
    }

    function limparArrasto() {
        LISTA.querySelectorAll('.nota-card').forEach((cartao) => {
            cartao.draggable = false;
            cartao.classList.remove('nota-arrastando', 'nota-destino');
        });
        origem = null;
    }

    function tratarDrop(evento) {
        const destino = cartaoAlvo(evento);
        if (!origem || !destino) return;
        evento.preventDefault();
        if (origem !== destino) document.dispatchEvent(new CustomEvent('notas:trocar', {
            detail: { idA: origem.dataset.notaId, idB: destino.dataset.notaId }
        }));
        limparArrasto();
    }

    LISTA.addEventListener('mousedown', tratarMouseDown);
    document.addEventListener('mousemove', tratarMouseMove);
    document.addEventListener('mouseup', tratarMouseUp);
    LISTA.addEventListener('click', tratarClique);
    LISTA.addEventListener('keydown', tratarTeclado);
    LISTA.addEventListener('dragstart', tratarDragStart);
    LISTA.addEventListener('dragover', tratarDragOver);
    LISTA.addEventListener('dragleave', (evento) => cartaoAlvo(evento)?.classList.remove('nota-destino'));
    LISTA.addEventListener('drop', tratarDrop);
    LISTA.addEventListener('dragend', limparArrasto);
}


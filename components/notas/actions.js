(function criarNotasAcoes() {
    const CONFIG = window.NotasInteracaoConfig;
    const SERVICE = window.NotasInteracaoService;
    const DIALOGO = document.getElementById('dialogoNota');
    const FEEDBACKS = new WeakMap();

    let contexto = null;
    function configurar(novoContexto) {
        contexto = novoContexto;
    }
    function copiarComFeedback(botao) {
        const temporizador = FEEDBACKS.get(botao);
        if (temporizador) window.clearTimeout(temporizador);
        botao.textContent = '✅ Copiado!';
        FEEDBACKS.set(botao, window.setTimeout(() => {
            if (botao.isConnected) botao.textContent = 'Copiar';
        }, CONFIG.DURACAO_FEEDBACK_COPIA));
    }
    async function copiarNota(id, botao) {
        const nota = contexto.getNotas().find((item) => item.id === id);
        if (!nota) return;
        const dialogoAberto = botao.closest('#dialogoNota');
        const texto = dialogoAberto ? document.getElementById('conteudoNota').value : nota.conteudo;
        try {
            await window.ClipboardService.copiar(texto);
            copiarComFeedback(botao);
        } catch {
            contexto.anunciar('Não foi possível copiar a nota. Verifique a permissão da área de transferência.', true);
        }
    }
    function excluirNota(id) {
        const notas = contexto.getNotas();
        if (!notas.some((nota) => nota.id === id)) return;
        if (!window.confirm('Deseja excluir a descrição e o texto desta nota?')) return;
        const atualizadas = SERVICE.limparNota(notas, id);
        contexto.setNotas(atualizadas);
        contexto.atualizarCartao(atualizadas.find((nota) => nota.id === id));
        contexto.salvar();
        document.dispatchEvent(new CustomEvent('notas:limpa', { detail: { id } }));
    }
    function tratarClique(evento) {
        if (!(evento.target instanceof Element)) return;
        const botao = evento.target.closest('[data-acao]');
        if (!botao) return;
        const cartao = botao.closest('.nota-card');
        const id = cartao?.dataset.notaId || DIALOGO.dataset.notaId;
        if (botao.dataset.acao === 'copiar') void copiarNota(id, botao);
        if (botao.dataset.acao === 'excluir') excluirNota(id);
    }
    function tratarEntrada(evento) {
        if (evento.target instanceof HTMLTextAreaElement && evento.target.matches('[data-conteudo]')) {
            contexto.atualizarNota(evento.target.closest('.nota-card').dataset.notaId, { conteudo: evento.target.value });
        }
    }

    window.NotasAcoes = Object.freeze({ configurar, tratarClique, tratarEntrada });
}());


{
    const SERVICE = window.NotasInteracaoService;
    const STORAGE = window.NotasStorageService;
    const CARD = window.NotaCard;
    const LISTA = document.getElementById('listaNotas');
    const TEMPLATE = document.getElementById('templateNota');
    const STATUS = document.getElementById('notasStatus');
    let notas = [];

    function anunciar(texto, erro = false) {
        STATUS.textContent = texto;
        STATUS.classList.toggle('notas-status-erro', erro);
    }

    function localizarCartao(id) {
        return [...LISTA.children].find((cartao) => cartao.dataset.notaId === id);
    }

    function atualizarCartao(nota) {
        const cartao = localizarCartao(nota.id);
        if (cartao) CARD.atualizar(cartao, nota);
    }

    function renderizarNotas() {
        LISTA.replaceChildren();
        notas.forEach((nota) => LISTA.append(CARD.criar(TEMPLATE, nota)));
    }

    function salvar() {
        try {
            STORAGE.salvarNotas(notas);
        } catch {
            anunciar('Não foi possível salvar as notas neste navegador.', true);
        }
    }

    function atualizarNota(id, campos) {
        if (!notas.some((nota) => nota.id === id)) return;
        notas = SERVICE.atualizarNota(notas, id, campos);
        atualizarCartao(notas.find((nota) => nota.id === id));
        salvar();
    }

    function tratarAbertura(evento) {
        const nota = notas.find((item) => item.id === evento.detail.id);
        if (nota) window.NotasDialog.abrir(nota, evento.detail.acionador);
    }

    function tratarAtualizacaoDialogo(evento) {
        const { id, descricao, conteudo } = evento.detail;
        atualizarNota(id, { descricao, conteudo });
    }

    function tratarTroca(evento) {
        const { idA, idB } = evento.detail;
        const idsValidos = notas.some((nota) => nota.id === idA) && notas.some((nota) => nota.id === idB);
        if (idA === idB || !idsValidos) return;
        window.getSelection()?.removeAllRanges();
        notas = SERVICE.trocarNotas(notas, idA, idB);
        atualizarCartao(notas.find((nota) => nota.id === idA));
        atualizarCartao(notas.find((nota) => nota.id === idB));
        salvar();
    }

    function restaurarPadroes() {
        try {
            window.NotasDialog.fechar(false);
            notas = STORAGE.restaurarPadroes();
            renderizarNotas();
            anunciar('Padrões originais restaurados.');
        } catch {
            anunciar('Não foi possível restaurar as notas neste navegador.', true);
        }
    }

    function definirQuantidade() {
        const valor = window.prompt(`Quantidade de notas (atual: ${notas.length}):`, String(notas.length));
        if (valor === null) return;
        const quantidade = Number.parseInt(valor, 10);
        if (!SERVICE.quantidadeValida(quantidade)) {
            anunciar('Informe uma quantidade entre 1 e 50.', true);
            return;
        }
        notas = SERVICE.ajustarQuantidade(notas, quantidade);
        salvar();
        renderizarNotas();
        anunciar(`Quantidade atualizada para ${quantidade} notas.`);
    }

    window.NotasAcoes.configurar({
        getNotas: () => notas,
        setNotas: (atualizadas) => { notas = atualizadas; },
        atualizarCartao,
        atualizarNota,
        salvar,
        anunciar
    });
    document.addEventListener('click', window.NotasAcoes.tratarClique);
    document.addEventListener('input', window.NotasAcoes.tratarEntrada);
    document.addEventListener('notas:abrir', tratarAbertura);
    document.addEventListener('notas:atualizar', tratarAtualizacaoDialogo);
    document.addEventListener('notas:trocar', tratarTroca);
    document.addEventListener('notas:restaurar', restaurarPadroes);
    document.getElementById('btnRestaurarPadroes')?.addEventListener('click', restaurarPadroes);
    document.getElementById('btnQuantidadeNotas')?.addEventListener('click', definirQuantidade);
    try {
        notas = STORAGE.carregarNotas();
        renderizarNotas();
    } catch {
        anunciar('Não foi possível ler as notas salvas. Os dados originais foram preservados.', true);
    }
}


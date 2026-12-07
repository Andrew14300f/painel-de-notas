{
    const CONFIG = window.NotasInteracaoConfig;
    const SERVICE = window.NotasInteracaoService;

    function lerJSON(valor) {
        try {
            return JSON.parse(valor);
        } catch (erro) {
            throw new Error('Os dados salvos das notas não são válidos.', { cause: erro });
        }
    }

    function criarRegistroPersistido(nota) {
        return { id: nota.id, numero: nota.numero, descricao: nota.descricao, conteudo: nota.conteudo };
    }

    function serializarNotas(notas) {
        const normalizadas = SERVICE.normalizarNotas(notas);
        return JSON.stringify(normalizadas.map(criarRegistroPersistido));
    }

    function migrarNotas(valor) {
        const notas = SERVICE.normalizarNotas(lerJSON(valor));
        const dadosCanonicos = serializarNotas(notas);
        if (valor !== dadosCanonicos) localStorage.setItem(CONFIG.STORAGE_KEY, dadosCanonicos);
        return notas;
    }

    function carregarNotas() {
        const valor = localStorage.getItem(CONFIG.STORAGE_KEY);
        if (valor === null) {
            const notas = CONFIG.criarNotasPadrao();
            salvarNotas(notas);
            return notas;
        }
        return migrarNotas(valor);
    }

    function salvarNotas(notas) {
        localStorage.setItem(CONFIG.STORAGE_KEY, serializarNotas(notas));
    }

    function restaurarPadroes() {
        const notas = CONFIG.criarNotasPadrao();
        salvarNotas(notas);
        return notas;
    }

    window.NotasStorageService = Object.freeze({ carregarNotas, salvarNotas, restaurarPadroes });
}

{
    const CONFIG = window.NotasInteracaoConfig;
    const SERVICE = window.NotasInteracaoService;

    function lerJSON(valor) {
        try {
            return JSON.parse(valor);
        } catch (erro) {
            throw new Error('Os dados salvos das notas não são válidos.', { cause: erro });
        }
    }

    function criarRegistroPersistido(nota) {
        return { id: nota.id, numero: nota.numero, descricao: nota.descricao, conteudo: nota.conteudo };
    }

    function serializarNotas(notas) {
        const normalizadas = SERVICE.normalizarNotas(notas);
        return JSON.stringify(normalizadas.map(criarRegistroPersistido));
    }

    function migrarNotas(valor) {
        const notas = SERVICE.normalizarNotas(lerJSON(valor));
        const dadosCanonicos = serializarNotas(notas);
        if (valor !== dadosCanonicos) localStorage.setItem(CONFIG.STORAGE_KEY, dadosCanonicos);
        return notas;
    }

    function carregarNotas() {
        const valor = localStorage.getItem(CONFIG.STORAGE_KEY);
        if (valor === null) return [];
        return migrarNotas(valor);
    }

    function salvarNotas(notas) {
        localStorage.setItem(CONFIG.STORAGE_KEY, serializarNotas(notas));
    }

    function restaurarPadroes() {
        salvarNotas([]);
        return [];
    }

    window.NotasStorageService = Object.freeze({ carregarNotas, salvarNotas, restaurarPadroes });
}


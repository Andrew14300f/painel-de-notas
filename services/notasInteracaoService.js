{
    const CONFIG = window.NotasInteracaoConfig;
    const CAMPOS_EDITAVEIS = new Set(['descricao', 'conteudo']);

    function normalizarNota(nota, indice) {
        if (!nota || typeof nota !== 'object' || Array.isArray(nota)) throw new TypeError('Nota inválida.');
        if (nota.conteudo !== undefined && typeof nota.conteudo !== 'string') throw new TypeError('Conteúdo da nota inválido.');
        if (nota.descricao !== undefined && typeof nota.descricao !== 'string') throw new TypeError('Descrição da nota inválida.');
        const numero = Number.isInteger(nota.numero) && nota.numero > 0 ? nota.numero : indice + 1;
        const id = typeof nota.id === 'string' && nota.id ? nota.id : `nota-${numero}`;
        const descricao = typeof nota.descricao === 'string' ? nota.descricao : '';
        const conteudo = typeof nota.conteudo === 'string' ? nota.conteudo : '';
        return { id, numero, descricao, conteudo };
    }

    function normalizarNotas(notas) {
        if (!Array.isArray(notas)) throw new TypeError('A lista de notas deve ser um array.');
        return notas.map((nota, indice) => normalizarNota(nota, indice));
    }

    function trocarNotas(lista, idA, idB) {
        if (!Array.isArray(lista)) throw new TypeError('A lista de notas deve ser um array.');
        const indiceA = lista.findIndex((nota) => nota.id === idA);
        const indiceB = lista.findIndex((nota) => nota.id === idB);
        if (indiceA < 0 || indiceB < 0 || idA === idB) return lista.slice();
        return lista.map((nota, indice) => {
            if (indice === indiceA) return { ...nota, descricao: lista[indiceB].descricao, conteudo: lista[indiceB].conteudo };
            if (indice === indiceB) return { ...nota, descricao: lista[indiceA].descricao, conteudo: lista[indiceA].conteudo };
            return nota;
        });
    }

    function atualizarNota(lista, id, campos) {
        if (!Array.isArray(lista) || !campos || typeof campos !== 'object') throw new TypeError('Atualização de nota inválida.');
        if (!Object.keys(campos).every((campo) => CAMPOS_EDITAVEIS.has(campo))) throw new TypeError('Campo de nota não editável.');
        if (campos.descricao !== undefined && typeof campos.descricao !== 'string') throw new TypeError('Descrição da nota inválida.');
        if (campos.conteudo !== undefined && typeof campos.conteudo !== 'string') throw new TypeError('Conteúdo da nota inválido.');
        return lista.map((nota) => nota.id === id ? { ...nota, ...campos } : nota);
    }

    function limparNota(lista, id) {
        return atualizarNota(lista, id, { descricao: '', conteudo: '' });
    }

    function quantidadeValida(quantidade) {
        return Number.isInteger(quantidade)
            && quantidade >= CONFIG.QUANTIDADE_NOTAS_MINIMA
            && quantidade <= CONFIG.QUANTIDADE_NOTAS_MAXIMA;
    }

    function criarNotaVazia(indice) {
        return { id: `nota-${indice + 1}`, numero: indice + 1, descricao: '', conteudo: '' };
    }

    function ajustarQuantidade(lista, quantidade) {
        if (!Array.isArray(lista) || !quantidadeValida(quantidade)) throw new TypeError('Quantidade de notas inválida.');
        const notas = lista.slice(0, quantidade);
        while (notas.length < quantidade) notas.push(criarNotaVazia(notas.length));
        return notas;
    }

    window.NotasInteracaoService = Object.freeze({ normalizarNotas, trocarNotas, atualizarNota, limparNota, quantidadeValida, ajustarQuantidade });
}


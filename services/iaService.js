(function criarIaService() {
    const URL_SERVIDOR_IA = 'https://old-paper-7c3f.andrew1430000f.workers.dev/';

    async function melhorar(texto) {
        const resposta = await fetch(URL_SERVIDOR_IA, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ texto })
        });
        const dados = await resposta.json();
        if (!dados.textoMelhorado) throw new Error('Resposta sem texto');
        return dados.textoMelhorado;
    }

    window.IaService = Object.freeze({ melhorar });
}());


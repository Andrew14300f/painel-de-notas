(function configurarInteracaoNotas() {
    const MOUSE_BUTTON_LEFT = 0;
    const STORAGE_KEY = 'painel_sac_notas_dinamicas_v1';
    const LIMIAR_CLIQUE_ARRASTO = 5;
    const DURACAO_ANIMACAO_DIALOGO = 200;
    const BLUR_FUNDO = 6;
    const DURACAO_FEEDBACK_COPIA = 1200;
    const QUANTIDADE_NOTAS_PADRAO = 12;

    function criarNotasPadrao() {
        return Array.from({ length: QUANTIDADE_NOTAS_PADRAO }, (_, indice) => ({
            id: `nota-${indice + 1}`,
            numero: indice + 1,
            descricao: '',
            conteudo: ''
        }));
    }

    window.NotasInteracaoConfig = Object.freeze({
        MOUSE_BUTTON_LEFT,
        STORAGE_KEY,
        LIMIAR_CLIQUE_ARRASTO,
        DURACAO_ANIMACAO_DIALOGO,
        BLUR_FUNDO,
        DURACAO_FEEDBACK_COPIA,
        criarNotasPadrao
    });
}());

(function configurarInteracaoNotas() {
    const MOUSE_BUTTON_LEFT = 0;
    const STORAGE_KEY = 'painel_sac_notas_dinamicas_v1';
    const LIMIAR_CLIQUE_ARRASTO = 5;
    const DURACAO_ANIMACAO_DIALOGO = 200;
    const BLUR_FUNDO = 6;
    const DURACAO_FEEDBACK_COPIA = 1200;
    window.NotasInteracaoConfig = Object.freeze({ MOUSE_BUTTON_LEFT, STORAGE_KEY, LIMIAR_CLIQUE_ARRASTO, DURACAO_ANIMACAO_DIALOGO, BLUR_FUNDO, DURACAO_FEEDBACK_COPIA });
}());


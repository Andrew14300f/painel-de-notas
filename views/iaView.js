(function iniciarIaView() {
    const DURACAO_FEEDBACK_COPIA = 1500;

    function exibirCopiado() {
        const mensagem = document.getElementById('msg13');
        mensagem.style.color = 'var(--accent)';
        mensagem.textContent = 'Copiado com sucesso!';
        window.setTimeout(() => mensagem.textContent = '', DURACAO_FEEDBACK_COPIA);
    }

    function copiarTexto(textAreaId) {
        const textArea = document.getElementById(textAreaId);
        if (!textArea) return;
        window.ClipboardService.copiar(textArea.value).then(exibirCopiado);
    }

    async function melhorarTexto() {
        const textArea = document.getElementById('nota13');
        const mensagem = document.getElementById('msg13');
        const botao = document.getElementById('btnMelhorar');
        if (!textArea.value.trim()) {
            mensagem.style.color = 'var(--danger)';
            mensagem.textContent = 'Escreva algo antes de melhorar.';
            return;
        }
        botao.disabled = true;
        botao.textContent = 'Melhorando...';
        try {
            textArea.value = await window.IaService.melhorar(textArea.value.trim());
            mensagem.style.color = 'var(--accent)';
            mensagem.textContent = 'Texto melhorado com sucesso!';
        } catch {
            mensagem.style.color = 'var(--danger)';
            mensagem.textContent = 'Erro de conexão. Tente novamente.';
        }
        botao.disabled = false;
        botao.textContent = 'Melhorar com IA';
    }

    window.IaView = Object.freeze({ copiarTexto, melhorarTexto });
}());


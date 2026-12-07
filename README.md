# Painel de Notas SAC

Painel web estático para organizar respostas rápidas de atendimento e melhorar textos com apoio de IA.

## Visão geral

O projeto oferece uma tela de login local e um painel de notas para uso rápido no atendimento. As notas podem ser copiadas, editadas, reorganizadas e mantidas no navegador.

## Funcionalidades

- Login local com sessão usando `sessionStorage`.
- Acesso inicial com usuário `admin` e senha `admin`.
- Treze notas de atendimento prontas para edição.
- Copiar o conteúdo das notas para a área de transferência.
- Arrastar notas para trocar suas posições e conteúdo.
- Persistência das mensagens e interações usando `localStorage`.
- Nota especial para melhorar textos com IA.
- Interface responsiva para desktop e dispositivos móveis.
- GitHub Pages configurado para publicação automática.

## Acesso online

O projeto está disponível em:

<https://andrew14300f.github.io/painel-de-notas/>

Credenciais atuais de demonstração:

- Usuário: `admin`
- Senha: `admin`

> Esta autenticação é apenas local e demonstrativa. Não deve ser usada para proteger dados reais.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- `localStorage` e `sessionStorage`
- GitHub Pages

Não são necessárias bibliotecas ou dependências para executar o projeto.

## Execução local

Abra o arquivo `index.html` em um navegador. O projeto também pode ser publicado em qualquer serviço compatível com arquivos estáticos.

## Estrutura principal

```text
index.html              Entrada da aplicação
styles/                 Estilos do painel, login e interações
views/                  Inicialização e views da interface
components/notas/       Componentes e interações das notas
config/                 Constantes de configuração
services/               Autenticação, armazenamento, cópia e IA
tests/                  Testes automatizados
```

## Testes

Com Node.js instalado, execute:

```bash
node --test
```

## Observações

- A autenticação não possui backend nem criptografia nesta versão.
- Os recursos de login social e recuperação de senha estão visíveis, mas desativados.
- A integração de IA depende da configuração do serviço correspondente.


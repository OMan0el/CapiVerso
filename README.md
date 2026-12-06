# 🦫 CapiVerso

**Projeto de conclusão — Transforme-se 2026 | Instituto PROA + Serasa Experian**

O **CapiVerso** é uma plataforma web educacional criada por estudantes do programa Transforme-se 2026 para ajudar jovens a encontrar **oportunidades gratuitas de capacitação em tecnologia**.

A pessoa responde a um quiz com cinco perguntas sobre seu perfil e suas preferências. A proposta é recomendar cursos e iniciativas de instituições confiáveis, com acesso aos seus sites oficiais. O projeto é independente e educacional: não é uma plataforma oficial de inscrição do PROA ou da Serasa Experian.

> **Status em 06/12/2026:** em desenvolvimento; interface e quiz básico disponíveis. **O catálogo real e o algoritmo de recomendações personalizadas ainda não estão integrados.** Os cartões atualmente exibidos em resultados são demonstrativos e não devem ser interpretados como recomendações verificadas.

## Objetivo e público-alvo

Facilitar o acesso à qualificação tecnológica, principalmente para jovens de **15 a 25 anos**, nas áreas de:

- Programação e Desenvolvimento;
- Dados e Inteligência Artificial;
- Design e Experiência do Usuário (UX/UI);
- Redes e Segurança.

A implementação atual valida idades inteiras de **15 a 99 anos**, embora o público prioritário seja de 15 a 25 anos. Requisitos de participação em cada programa devem ser confirmados diretamente com a instituição.

## Como funciona

1. Acesse a **página inicial** e clique em **Encontrar cursos**.
2. Responda às cinco perguntas do **quiz**: idade, modalidade, áreas de tecnologia, duração e materiais de estudo.
3. Consulte a **página de resultados**. A recomendação personalizada, baseada em programas reais, está em implementação nas Issues [#6](../../issues/6) e [#8](../../issues/8).
4. Quando o catálogo estiver integrado, acesse os **sites oficiais** dos programas indicados para conferir os requisitos e as inscrições.

O quiz armazena respostas temporariamente no navegador por meio de `sessionStorage`. Não solicita CPF, endereço ou telefone.

## Funcionalidades e andamento

| Funcionalidade | Estado em 06/12/2026 |
| --- | --- |
| Página inicial e navegação pelas páginas principais | ✅ Implementada |
| Quiz com cinco perguntas e navegação entre elas | ✅ Implementado |
| Validação de idade e de respostas obrigatórias | ✅ Implementada |
| Reiniciar/refazer o quiz | ✅ Implementado |
| Escolha de múltiplas áreas de tecnologia | 🔍 Implementada e testada no [PR #18](https://github.com/OMan0el/proa-conecta/pull/18); aguardando merge |
| Modo claro/escuro, com preferência salva no navegador | ✅ Implementado |
| Interface da página de resultados e filtros visuais | ✅ Implementada (dados temporários) |
| Catálogo com ao menos cinco oportunidades reais e links oficiais | ⏳ Pendente — [Issue #8](https://github.com/OMan0el/proa-conecta/issues/8) |
| Cálculo de recomendações a partir das respostas | ⏳ Pendente — [Issue #6](https://github.com/OMan0el/proa-conecta/issues/6) |
| Tratamento final de ausência de recomendações e acesso sem quiz | ⏳ Pendente — [Issue #6](../../issues/6) |

### Funcionalidades extras do MVP — protótipos de interface

Além das três páginas principais, a equipe desenvolveu, como **entrega extra de interface**, o fluxo visual de:

- **Cadastro:** `cadastro.html` — formulário com validações básicas de preenchimento;
- **Login:** `login.html` — formulário demonstrativo;
- **Confirmação:** `conta-criada.html` — tela exibida após o fluxo de cadastro.

**Importante:** esses três recursos são **protótipos navegáveis**. **Não criam contas, não autenticam usuários, não salvam credenciais e não oferecem perfis ou cursos salvos.** Não insira senhas ou dados pessoais reais durante a demonstração. As páginas foram acrescentadas por iniciativa da equipe e **não dependem de backend**.

## Tecnologias e ferramentas

- **HTML5, CSS3 e JavaScript puro** — interface, responsividade e interatividade, sem framework;
- **`sessionStorage`** — transporte temporário das respostas do quiz;
- **`localStorage`** — preferência de tema claro/escuro;
- **Figma** — identidade visual e prototipação;
- **Git, GitHub, Pull Requests e Issues** — versionamento e colaboração;
- **GitHub Projects** — planejamento e acompanhamento.

## Executar localmente

Não há dependências para instalar, compilação ou backend.

1. Clone o repositório (ou baixe o ZIP) e abra a pasta do projeto.
2. Execute um servidor HTTP local, por exemplo:

```bash
python3 -m http.server 5500
```

3. Acesse `http://localhost:5500/` no navegador.

Evite abrir os arquivos diretamente via `file://`, pois o comportamento do armazenamento de sessão pode variar. Para simular a seleção múltipla antes do merge do PR #18, execute a branch correspondente.

## Estrutura do projeto

```text
.
├── index.html             # página inicial
├── quiz.html              # perguntas e navegação
├── resultados.html        # interface de resultados
├── cadastro.html          # extra: protótipo de cadastro
├── login.html             # extra: protótipo de login
├── conta-criada.html      # extra: confirmação demonstrativa
├── css/
│   └── style.css
├── js/
│   ├── quiz.js            # perguntas, validação e sessionStorage
│   ├── programas.js       # catálogo real (a preencher)
│   ├── recomendacao.js    # regras de recomendação (a implementar)
│   ├── resultados.js      # renderização e filtros
│   └── tema.js            # tema claro/escuro
├── assets/
│   └── images/
├── docs/
│   └── arquitetura.md
├── .github/
│   └── pull_request_template.md
├── .nojekyll             # evita processamento Jekyll no Pages
└── README.md
```

## Protótipo e documentação

- [Protótipo CapiVerso — Desktop (Figma)](https://www.figma.com/design/o7JJwvZQr4oAGTQiROkkPH/CapiVerso---Desktop?node-id=0-1)
- [Arquitetura técnica](docs/arquitetura.md)
- [Issues e pendências](https://github.com/OMan0el/proa-conecta/issues)
- [Planejamento da Sprint Final — Issue #10](https://github.com/OMan0el/proa-conecta/issues/10)
- [Requisitos do MVP — Issue #11](https://github.com/OMan0el/proa-conecta/issues/11)

## Publicação — GitHub Pages

O site é estático e pode ser publicado pelo **GitHub Pages** a partir da pasta raiz (`/(root)`) da branch `main`.

**Configuração inicial (responsável pelo repositório):**

1. Abra **Settings → Pages** no GitHub.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch **main** e a pasta **/(root)**; clique em **Save**.
4. Aguarde o GitHub mostrar a URL publicada e valide no navegador.

Depois de configurado, **novos commits integrados à `main`** publicam a versão atualizada automaticamente. Commits em branches de trabalho e PRs ainda não integrados não alteram o site público.

> **URL pública:** preencher após confirmar a ativação do Pages. Renomear o repositório também altera o endereço de um site de projeto, e a URL antiga do Pages **não** recebe o mesmo redirecionamento automático do repositório.

## Equipe

| Integrante | Responsabilidade | GitHub |
| --- | --- | --- |
| Pedro Manoel | Tech Lead | [@OMan0el](https://github.com/OMan0el) |
| Gabriel | Product Owner / organização | [@gabrielawanda](https://github.com/gabrielawanda) |
| Juliana | UX/UI, pesquisa e conteúdo | [@Eijuliana2004](https://github.com/Eijuliana2004) |
| Caio | Desenvolvimento | [@scaio7201-dot](https://github.com/scaio7201-dot) |
| Rayssa | Desenvolvimento | [@rayssasoaresr](https://github.com/rayssasoaresr) |
| Thiago | Qualidade e testes | [@Thiago3104](https://github.com/Thiago3104) |

## Escopo, privacidade e limitações

- O MVP central possui **três páginas**: início, quiz e resultados.
- As páginas de cadastro, login e confirmação são **extras demonstrativos**, não um sistema de autenticação.
- Não há banco de dados, painel administrativo ou IA generativa no sistema de recomendação.
- As respostas do quiz permanecem somente na sessão do navegador; a preferência de tema é armazenada localmente.
- Um programa recomendado **não significa** inscrição aberta, vaga garantida, aprovação ou elegibilidade confirmada.
- Informações não verificadas devem ser indicadas como tal; os sites oficiais são a referência para requisitos atuais.

## Entrega

**Apresentação final:** **11 de dezembro de 2026**.

*Projeto educacional independente, desenvolvido por estudantes do Transforme-se 2026. Não representa um serviço oficial do Instituto PROA ou da Serasa Experian.*

# CapiVerso

**Projeto de conclusão — Transforme-se 2026 | Instituto PROA + Serasa Experian**

> Projeto educacional independente desenvolvido por estudantes. O CapiVerso não é uma plataforma oficial de inscrições do Instituto PROA ou da Serasa Experian.

## Sobre o projeto

O **CapiVerso** conecta jovens a oportunidades gratuitas de capacitação em **tecnologia**. A pessoa responde a um quiz e recebe indicações de cursos e programas alinhados a interesses e preferências, com informações de requisitos e links para as páginas oficiais.

A plataforma foi criada como projeto de conclusão do **Transforme-se 2026**, iniciativa do Instituto PROA em parceria com a Serasa Experian. O objetivo é facilitar a descoberta de oportunidades e aplicar os conhecimentos de front-end, pesquisa, design, testes e colaboração adquiridos durante a formação.

## Objetivo e público

- **Objetivo:** aproximar jovens de programas e cursos de tecnologia, com orientação simples e informações transparentes.
- **Público prioritário:** jovens de 15 a 25 anos. *Observação:* o campo de idade atualmente aceita de 15 a 99 anos; uma mudança de limite depende de decisão da equipe.
- **Escopo do MVP:** página inicial, quiz de cinco perguntas e recomendações personalizadas, sem backend e sem realizar inscrições.

## Tecnologias e ferramentas

- **HTML5:** estrutura semântica das páginas.
- **CSS3 (Grid e Flexbox):** identidade visual, responsividade e tema claro/escuro.
- **JavaScript (Vanilla JS):** quiz, validação, classificação de oportunidades e criação dos cards.
- **Figma:** prototipação de telas e identidade visual.
- **Git, GitHub, Issues, Pull Requests e GitHub Projects:** organização, versionamento e revisão.
- **GitHub Pages:** publicação estática.
- **Acessibilidade:** funcionalidades nativas de teclado e menu mobile, além do widget de acessibilidade incorporado do [PR #20](https://github.com/OMan0el/CapiVerso/pull/20), com a biblioteca externa [accessibility-widgets](https://github.com/sinanisler/accessibility-widgets) (GPL-3.0).

## Funcionalidades

**Implementadas na branch `feature/mvp-final-integrado` (PR #21):**

- [x] Página inicial apresentando a proposta e o acesso ao quiz.
- [x] Quiz com cinco perguntas: idade, modalidade, múltiplas áreas, duração e materiais de estudo.
- [x] Validação das respostas e possibilidade de voltar/reiniciar.
- [x] Recomendações calculadas a partir de um catálogo com **20 cursos/programas específicos**, sem cards fictícios.
- [x] Filtro por área, informações do curso e link para a página oficial.
- [x] Aplicação de limites etários conhecidos e apresentação dos demais requisitos declarados.
- [x] Estados para acesso sem quiz e resultados vazios.
- [x] Tema claro/escuro e layout responsivo; menu mobile nas três páginas principais.
- [x] Script de acessibilidade integrado às seis páginas.

**Pendências de homologação (antes do merge na `main`):**

- [ ] Verificação visual e de navegação em dispositivos e navegadores reais.
- [ ] Revisão final de inscrições, links e dados das instituições.
- [ ] Validar a diferença entre duração em meses no quiz e classificação por carga horária.
- [ ] QA e aprovação do PR #21 antes de atualizar o GitHub Pages.

As páginas `cadastro.html`, `login.html` e `conta-criada.html` são **demonstrações visuais**, não possuem autenticação, não criam contas e **não fazem parte do fluxo obrigatório** do MVP. Use apenas dados fictícios nelas.

## Estrutura do projeto

```text
CapiVerso/
├── .github/
│   └── pull_request_template.md
├── assets/
│   └── images/
│       └── [capivaras e identidade visual]
├── css/
│   └── style.css
├── docs/
│   └── arquitetura.md
├── js/
│   ├── acessibilidade.js
│   ├── programas.js
│   ├── quiz.js
│   ├── recomendacao.js
│   ├── resultados.js
│   └── tema.js
├── tests/
│   └── recomendacao.test.js
├── index.html
├── quiz.html
├── resultados.html
├── cadastro.html
├── login.html
├── conta-criada.html
└── README.md
```

**Arquivos principais:** `quiz.js` monta e valida as perguntas; `programas.js` registra os cursos e requisitos; `recomendacao.js` calcula compatibilidade; `resultados.js` monta os cards; `tema.js` gerencia o tema; `acessibilidade.js` carrega a ferramenta de acessibilidade.

Consulte [docs/arquitetura.md](docs/arquitetura.md) para contratos de dados, fluxo, pontuação e limitações.

## Como executar

O MVP é estático: não requer instalação de dependências de produção ou servidor de aplicação. Para testar localmente, na pasta do projeto:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Usar `file://` pode mudar o comportamento de armazenamento entre páginas.

Para executar os testes da lógica (Node.js instalado):

```bash
node tests/recomendacao.test.js
```

O widget de acessibilidade depende do carregamento de uma biblioteca de terceiros por CDN; se ela estiver indisponível, as demais funções do site continuam acessíveis.

## Equipe

O CapiVerso é desenvolvido por uma equipe de seis estudantes do Transforme-se 2026.

| Integrante | Função | GitHub |
| --- | --- | --- |
| **Pedro Manoel** | Tech Lead | [@OMan0el](https://github.com/OMan0el) |
| **Gabriela** | Product Owner | [@gabrielawanda](https://github.com/gabrielawanda) |
| **Juliana** | UX/UI e Pesquisa | [@Eijuliana2004](https://github.com/Eijuliana2004) |
| **Rayssa** | Desenvolvedora Front-End | [@rayssasoaresr](https://github.com/rayssasoaresr) |
| **Caio** | Desenvolvedor JavaScript | [@scaio7201-dot](https://github.com/scaio7201-dot) |
| **Thiago** | QA (Qualidade) | [@DevGuaxi](https://github.com/DevGuaxi) |

## Situação e entrega

A plataforma está em revisão final no **[PR #21 — MVP integrado](https://github.com/OMan0el/CapiVerso/pull/21)**. A branch `main` e o GitHub Pages devem ser atualizados somente depois da aprovação e dos testes finais.

**Entrega prevista: 11 de dezembro de 2026.**

# CapiVerso

**Projeto de conclusão — Transforme-se 2026 | Instituto PROA + Serasa Experian**

> Projeto educacional independente desenvolvido por estudantes. O CapiVerso não é uma plataforma oficial de inscrições do Instituto PROA ou da Serasa Experian.

## Sobre o projeto

O **CapiVerso** conecta jovens a oportunidades gratuitas de capacitação em **tecnologia**. A pessoa responde a um quiz e recebe indicações de cursos e programas alinhados a interesses e preferências, com informações de requisitos e links para as páginas oficiais.

A plataforma foi criada como projeto de conclusão do **Transforme-se 2026**, iniciativa do Instituto PROA em parceria com a Serasa Experian. O objetivo é facilitar a descoberta de oportunidades e aplicar os conhecimentos de front-end, pesquisa, design, testes e colaboração adquiridos durante a formação.

## Objetivo e público

- **Objetivo:** aproximar jovens de programas e cursos de tecnologia, com orientação simples e informações transparentes.
- **Público-alvo:** jovens de 15 a 25 anos.
- **Escopo do MVP:** página inicial, quiz de cinco perguntas e recomendações personalizadas.

## Tecnologias e ferramentas

- **HTML5:** estrutura semântica das páginas.
- **CSS3 (Grid e Flexbox):** identidade visual, responsividade e tema claro/escuro.
- **JavaScript (Vanilla JS):** quiz, validação, classificação de oportunidades e criação dos cards.
- **Figma:** prototipação de telas e identidade visual.
- **GitHub:** organização do projeto, versionamento e colaboração entre os integrantes.
- **GitHub Pages:** publicação do site.

## Funcionalidades

- [x] **Página inicial:** apresentação do CapiVerso e acesso ao quiz.
- [x] **Quiz:** perguntas interativas, registro de respostas e navegação entre perguntas.
- [x] **Resultados:** recomendações de cursos de tecnologia, informações e links oficiais.
- [x] **Refazer quiz:** permitir que o usuário responda novamente às perguntas.
- [x] **Validação das respostas:** impedir que o questionário seja finalizado sem responder às perguntas obrigatórias.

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

Acesse o CapiVerso diretamente pelo GitHub Pages:

**[Acessar CapiVerso](https://oman0el.github.io/CapiVerso/)**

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

## Status e entrega

**11 de dezembro de 2026.**

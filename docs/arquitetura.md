# Arquitetura técnica — CapiVerso

**Versão:** 1.0 — documentação da branch `feature/mvp-final-integrado` (PR #21)  
**Projeto:** Transforme-se 2026 — Instituto PROA + Serasa Experian  
**Responsável pela integração:** Tech Lead  
**Entrega prevista:** 11/12/2026

> **Estado do documento:** descreve a implementação **existente na branch do PR #21**, que ainda não representa necessariamente o conteúdo da `main`. A integração final depende da revisão e dos testes do grupo. Recomendação não equivale a garantia de elegibilidade, inscrição aberta ou vaga.

## 1. Propósito e escopo

O **CapiVerso** apresenta a jovens oportunidades gratuitas de capacitação em tecnologia. Uma pessoa responde a cinco perguntas e recebe sugestões ordenadas por compatibilidade, com informações, requisitos conhecidos e links para cursos e programas em sites oficiais.

### Fluxo principal do MVP

1. `index.html`: apresentação do projeto e acesso ao quiz.
2. `quiz.html`: cinco perguntas, validação, navegação e armazenamento temporário.
3. `resultados.html`: análise das respostas, filtros por área, cards dos cursos e links oficiais.

**Fora do MVP:** autenticação real, contas, armazenamento de usuários no servidor, banco de dados, painel administrativo, IA generativa e efetivação de inscrições. As páginas `cadastro.html`, `login.html` e `conta-criada.html` são **demonstrações de interface** sem sistema de contas, e devem ser sinalizadas como tal.

## 2. Tecnologias e publicação

| Camada | Implementação |
| --- | --- |
| Estrutura e interface | HTML5 semântico e CSS3 (Flexbox, Grid, media queries) |
| Lógica de aplicação | JavaScript puro, sem framework e sem módulo ES |
| Persistência do quiz | `sessionStorage` do navegador |
| Preferência visual | `localStorage` para tema e preferências do widget |
| Hospedagem | GitHub Pages — páginas estáticas servidas por HTTPS |
| Versionamento | Git, Issues e Pull Requests no GitHub |
| Acessibilidade complementar | `js/acessibilidade.js`, reaproveitado do PR #20; biblioteca `accessibility-widgets@2.0.14` via jsDelivr e SRI |

O quiz e as recomendações executam **no navegador, sem API de aplicação e sem backend próprio**. O widget de acessibilidade é opcional para o funcionamento do quiz; a biblioteca usa CDN e licença **GPL-3.0**, que precisa ser respeitada na distribuição do projeto. O widget não substitui testes manuais de acessibilidade.

## 3. Estrutura existente na branch

```text
CapiVerso/
├── .github/
│   └── pull_request_template.md
├── assets/
│   └── images/                  # mascotes e identidade visual
├── css/
│   └── style.css
├── docs/
│   └── arquitetura.md
├── js/
│   ├── acessibilidade.js        # carrega o widget do PR #20
│   ├── programas.js             # catálogo de cursos e requisitos
│   ├── quiz.js                  # perguntas, interface e respostas
│   ├── recomendacao.js          # elegibilidade parcial e pontuação
│   ├── resultados.js            # filtros, cards e estados de tela
│   └── tema.js                  # alternância claro/escuro
├── tests/
│   └── recomendacao.test.js     # testes automatizados do algoritmo
├── index.html
├── quiz.html
├── resultados.html
├── cadastro.html                # extra demonstrativo
├── login.html                   # extra demonstrativo
├── conta-criada.html            # extra demonstrativo
└── README.md
```

### Responsabilidade dos scripts

| Script | Papel |
| --- | --- |
| `quiz.js` | Define as cinco perguntas, monta opções, valida entradas, controla navegação e grava respostas da sessão. |
| `programas.js` | Disponibiliza `catalogoProgramas`, com 20 cursos/programas, áreas, fontes, links e dados confirmados ou desconhecidos. |
| `recomendacao.js` | Oferece `respostasValidas()` e `calcularRecomendacoes()`, com filtros por idade confirmada e ordenação por preferências. |
| `resultados.js` | Lê `sessionStorage`, mostra aviso sem quiz, cria cards com `textContent`, filtra áreas e limpa a sessão ao refazer. |
| `tema.js` | Salva e aplica modo claro/escuro no navegador. |
| `acessibilidade.js` | Configura e carrega widget de acessibilidade externo com versão e SRI fixados. |

**Ordem obrigatória em `resultados.html`:** `programas.js` → `recomendacao.js` → `resultados.js` → `tema.js`; `acessibilidade.js` é carregado com `defer`. Os arquivos usam variáveis/funções disponíveis globalmente por scripts tradicionais; a ordem é parte do contrato e não deve ser alterada sem refatoração.

## 4. Fluxo funcional e armazenamento

```text
index.html ──► quiz.html
                   │ 5 perguntas obrigatórias
                   ▼
            respostasUsuario
                   │ sessionStorage.setItem("respostasConecta", JSON.stringify(...))
                   ▼
            resultados.html
                   ├── programas.js (catálogo)
                   ├── recomendacao.js (filtro e pontuação)
                   └── resultados.js (cards, links, filtros)
                              │
                              ▼
                       sites oficiais
```

**Contrato das respostas**: `[idade, modalidade, areas[], duracao, materiais]`

```javascript
["18", "online", ["programacao", "dados"], "medio", "sim"]
```

| Índice | Campo | Valores aceitos |
| --- | --- | --- |
| 0 | Idade | Inteiro de 15 a 99, digitado como texto no quiz |
| 1 | Modalidade | `online`, `presencial`, `hibrido` |
| 2 | Áreas | Array não vazio com `programacao`, `dados`, `design`, `redes` |
| 3 | Duração | `rapido`, `medio`, `longo`, `indiferente` |
| 4 | Materiais | `sim`, `nao`, `indiferente` |

**Atenção:** a opção `hibrido` do **quiz** significa **“Tanto faz”** (sem restrição de modalidade). O valor `hibrido` do **catálogo** descreve uma formação **semipresencial**. Esses significados distintos são tratados no algoritmo.

As respostas são salvas exclusivamente no navegador com a chave `respostasConecta`. Iniciar ou reiniciar o quiz limpa a resposta anteriormente concluída. A página de resultados valida o conteúdo salvo, inclusive JSON malformado, e não mostra cards quando falta uma resposta válida. `Refazer quiz` elimina os dados da sessão.

O `localStorage` é reservado para modo visual e configurações do widget; o site não utiliza armazenamento remoto das respostas nem solicita dados pessoais para calcular recomendações.

## 5. Modelo do catálogo

O arquivo `js/programas.js` contém **20 registros individuais** de cursos/programas, incluindo iniciativas da Fundação Bradesco, Cisco, EV.G e Instituto PROA. Cada registro referencia um curso ou programa específico, não apenas uma instituição genérica.

**Campos principais:**

| Campo | Tipo / semântica |
| --- | --- |
| `id`, `nome`, `instituicao`, `descricao` | Identificação, título e apresentação do curso |
| `areas` | Array de áreas técnicas; vazio quando a formação é transversal |
| `modalidades` | Array: `online`, `presencial`, `hibrido` |
| `cargaHoraria` | Horas publicadas ou `null` quando não informadas |
| `duracaoTexto` | Duração como publicada (ex.: `"40 horas"`, `"6 meses"`) |
| `duracaoCategoria` | Categoria editorial para o quiz: `rapido`, `medio`, `longo` |
| `materiais` | `true` para apoio didático confirmado ou `null` quando não confirmado |
| `materiaisDescricao` | Descrição dos recursos didáticos ou da incerteza |
| `idadeMin`, `idadeMax` | Idades oficiais confirmadas, ou `null` quando desconhecidas |
| `escolaridade`, `requisitosExtra` | Condições informadas ou incertezas, sem presumir elegibilidade |
| `situacaoInscricoes`, `statusInscricao` | Texto de inscrição e categoria operacional; podem mudar |
| `gratuito` | Gratuidade declarada para o curso/programa |
| `link`, `fonteOficial` | Página específica do curso e referência institucional |
| `ultimaVerificacao` | Controle **interno** da atualização dos dados; **não aparece nos cards** |
| `transversal` | `true` para programa complementar não vinculado a uma área técnica específica |

**Regras de dados:** não inventar limite etário, escolaridade, situação de matrícula, duração ou existência de materiais. `null` significa **informação não confirmada**. Quando a instituição informar novos requisitos, a pesquisa atualiza o registro e o QA revalida o comportamento. A recomendação não substitui os critérios oficiais.

## 6. Algoritmo de recomendação implementado

A função `calcularRecomendacoes(respostas, programas = catalogoProgramas)` retorna cursos válidos **ordenados**. Sua lógica atual:

1. Validar formato e valores de todas as cinco respostas; retornar `[]` quando inválidos.
2. Selecionar cursos que correspondam a pelo menos uma área escolhida; cursos marcados `transversal` podem participar como opção complementar.
3. Remover cursos cuja faixa etária **confirmada** exclua o usuário. Idades não informadas não são motivo de exclusão.
4. Calcular pontuação para ordenação:

| Critério | Pontos |
| --- | ---: |
| Cada área selecionada que corresponde ao curso | +10 |
| Formação transversal | Pontuação-base 1, em vez dos pontos por área |
| Modalidade exata preferida | +3 |
| Curso semipresencial com preferência presencial ou online | +1 |
| Categoria de duração igual à preferência | +2 |
| Materiais confirmados quando o usuário precisa deles | +1 |
| Inscrição autoinstrucional, matrícula online ou aberta informada | +0,1 |

As opções `indiferente` não geram bônus nem penalidade. Em caso de empate, preserva-se a **ordem do catálogo**. Essa pontuação classifica **compatibilidade por preferências**, não a qualidade do curso nem a garantia de inscrição.

**Limitação explícita:** escolaridade, localidade e disponibilidade diária **não são perguntas do quiz**; seus requisitos são exibidos nos cards para conferência e não podem ser tratados como elegibilidade já verificada.

## 7. Renderização e navegação

- `resultados.js` cria cards usando APIs do DOM e `textContent`, sem interpolar dados do catálogo como HTML de usuário.
- Cada card exibe nome do curso, instituição, descrição, duração, idade, modalidade, materiais, escolaridade, demais requisitos e situação de inscrições.
- O botão abre o **link HTTPS do curso** em nova aba com `rel="noopener noreferrer"`.
- Filtros de área consideram apenas as áreas que correspondem às respostas selecionadas.
- Uma sessão ausente/inválida mostra o aviso de quiz não respondido; lista vazia mostra orientação para refazer ou escolher outra área.
- A data de consulta permanece guardada apenas no catálogo interno, sem aparecer na interface.

### Layout responsivo e acessibilidade

- `css/style.css` contém ajustes para desktop, tablet e celulares até larguras compactas, com regras adicionais em **820 px, 680 px, 600 px, 480 px e 360 px**.
- Em telas de até **820 px**, a navegação principal é substituída por um `<details>`/`<summary>` **nativo**, acessível por teclado e sem dependência de JavaScript.
- O quiz e os cards passam para layouts de uma coluna nas resoluções menores; botões e links mantêm alvos de toque apropriados.
- `js/acessibilidade.js`, recuperado do [PR #20](https://github.com/OMan0el/CapiVerso/pull/20), é referenciado em **todas as seis páginas** e solicita a biblioteca externa com SRI.
- O estilo inclui indicação visual de foco e redução de movimento para quem ativa essa preferência no sistema.

**Importante:** a existência do widget e das regras responsivas **não significa conformidade WCAG garantida**. Teclado, contraste, leitores de tela, foco e comportamento do menu precisam de testes manuais. O carregamento do CDN e do hash SRI deve ser testado no GitHub Pages com internet.

## 8. Segurança, privacidade e restrições

- O MVP não tem autenticação, banco de dados ou integração com serviços de matrícula.
- Formulários de demonstração devem pedir apenas **dados fictícios**, sem coletar senhas reais.
- Preferir `textContent` ao exibir o catálogo e usar URLs HTTPS com destinos oficiais.
- Evitar anunciar matrícula ou elegibilidade garantidas; essas informações mudam com o tempo.
- O widget externo é a única dependência JavaScript de terceiros introduzida nesta etapa; se seu CDN falhar, o quiz deve permanecer funcional.

## 9. Testes e publicação

**Testes automatizados:** `tests/recomendacao.test.js`, com **14 cenários** de catálogo e algoritmo, cobrindo limites etários, multicategoria, PROA, UX, preferências, links e entradas inválidas. Execute:

```bash
node tests/recomendacao.test.js
```

**Teste local das páginas:**

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000` e verifique o fluxo `index.html → quiz.html → resultados.html`.

**Checklist de revisão antes de integrar à `main`:**

- [x] Implementação base e 20 registros cadastrados na branch.
- [x] Script do PR #20 incorporado e referenciado nas seis páginas.
- [x] Menu móvel nativo implementado para as três páginas do MVP.
- [x] Descrição de equipe, responsabilidades e arquitetura atualizada.
- [ ] Testar o widget real carregado por CDN e sua integridade SRI.
- [ ] Confirmar teclado, menu móvel, filtros e layout nos navegadores/dispositivos reais.
- [ ] Conferir os links, requisitos e inscrições mais recentes das instituições.
- [ ] Alinhar a pergunta de duração (semanas/meses) com a classificação por horas do catálogo.
- [ ] Obter validação do QA, aprovação do Tech Lead e integrar o PR #21.
- [ ] Conferir GitHub Pages após merge.

## 10. Organização colaborativa

- GitHub **Issues** para requisitos, pesquisa, desenvolvimento e QA.
- Branches de trabalho com commits descritivos; PR para integração e revisão.
- O PR #21 já incorpora partes selecionadas da **main** e do **PR #20**. Evitar merges indiscriminados de versões antigas sobre o código integrado.
- Os créditos e as participações registradas do grupo estão no [README](../README.md).
- As decisões e lacunas identificadas ficam documentadas; **pendências não significam funcionalidades concluídas**.

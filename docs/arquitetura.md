# Arquitetura técnica — CapiVerso

**Versão:** 0.2 — revisão da Sprint Final (06/12/2026)  
**Responsável pela revisão:** Tech Lead  
**Issues:** #1 (arquitetura inicial), #6 (recomendação), #8 (catálogo), #9 (perguntas), #10 (sprint), #11 (requisitos)  
**Entrega prevista:** 11/12/2026

> **Situação atual:** a interface principal, o quiz básico e as telas extras estão no repositório. A seleção múltipla está implementada e testada no PR #18, mas **ainda não foi integrada à `main`**. O catálogo real, as regras de recomendação e a substituição dos resultados de exemplo continuam pendentes.

## 1. Objetivo e escopo

O **CapiVerso** é uma plataforma educacional estática que apresenta a jovens **oportunidades gratuitas de formação em tecnologia**. O fluxo central coleta preferências por meio de um quiz e deverá recomendar programas de instituições reais, com links oficiais.

**Público prioritário:** de 15 a 25 anos. A regra implementada atualmente no campo de idade permite **15 a 99 anos**; a equipe deve confirmar se esse limite será mantido.

**Áreas:** `programacao`, `dados`, `design`, `redes`.

### Páginas do MVP central

1. `index.html` — apresentação, proposta e chamada para iniciar o quiz.
2. `quiz.html` — cinco perguntas, validação, armazenamento temporário e navegação.
3. `resultados.html` — apresentação de programas, filtros e opção de refazer.

### Extras de interface entregues pela equipe

- `cadastro.html` — tela demonstrativa de cadastro.
- `login.html` — tela demonstrativa de login.
- `conta-criada.html` — tela de confirmação demonstrativa.

**Esses extras não implementam autenticação.** Os formulários apenas validam campos no navegador e avançam para outra página; não existe servidor, registro de contas, sessão autenticada, recuperação de senha nem persistência de credenciais. Os usuários devem ser avisados para **não fornecer dados ou senhas reais**.

Não fazem parte desta versão: backend, banco de dados, painel administrativo, sistema real de contas, IA para recomendações, inscrições pela plataforma e APIs obrigatórias.

## 2. Tecnologias

- **HTML5:** estrutura semântica.
- **CSS3:** identidade visual, layouts e responsividade.
- **JavaScript puro:** controle do quiz, compatibilidade e renderização.
- **`sessionStorage`:** respostas temporárias do quiz; chave `respostasConecta`.
- **`localStorage`:** preferência visual de tema; chave `capiverso_tema`.
- **Figma:** prototipação, identidade visual e fluxo.
- **Git/GitHub:** Issues, branches, PRs e revisão.
- **GitHub Pages:** publicação estática prevista a partir da branch `main`, pasta `/(root)`.

Não há etapa de build nem dependências de produção. Servir o diretório por HTTP/HTTPS (por exemplo, `python3 -m http.server 5500`).

## 3. Organização dos arquivos

```text
.
├── index.html
├── quiz.html
├── resultados.html
├── cadastro.html            # extra de interface
├── login.html               # extra de interface
├── conta-criada.html        # extra de interface
├── css/
│   └── style.css
├── js/
│   ├── quiz.js
│   ├── programas.js
│   ├── recomendacao.js
│   ├── resultados.js
│   └── tema.js
├── assets/
│   └── images/
├── docs/
│   └── arquitetura.md
├── .github/
│   └── pull_request_template.md
├── .nojekyll               # disponibilização estática no Pages
└── README.md
```

A raiz contém o `index.html` para publicação via GitHub Pages; **não** configurar a publicação a partir da pasta `docs/`.

## 4. Responsabilidades dos scripts

| Arquivo | Responsabilidade | Estado atual |
| --- | --- | --- |
| `js/quiz.js` | Perguntas, validações, navegação e salvamento em `sessionStorage` | Base implementada; seleção múltipla no PR #18 |
| `js/programas.js` | Catálogo de programas reais, requisitos e links oficiais | **Vazio** na `main`; pendente #8 |
| `js/recomendacao.js` | Elegibilidade, compatibilidade e ordenação | **Função provisória**, devolve catálogo sem filtrar; pendente #6 |
| `js/resultados.js` | Ler as respostas, processar lista, filtrar e renderizar cartões | Exibe **exemplos temporários** e links `#`; pendente #6 |
| `js/tema.js` | Alternar tema claro/escuro, lembrar preferência local | Implementado |

A página `resultados.html` carrega os scripts nesta ordem: `programas.js` → `recomendacao.js` → `resultados.js` → `tema.js`. O MVP utiliza scripts clássicos, sem ES modules; preservar a disponibilidade de dados/funções e evitar dupla declaração no escopo global.

## 5. Fluxo do MVP

```text
index.html
    ↓ botão Encontrar cursos
quiz.html
    ↓ valida as cinco respostas
sessionStorage["respostasConecta"]
    ↓ navega para resultados.html
resultados.js
    ↓ ler respostas e catálogo (programas.js)
recomendacao.js
    ↓ filtrar requisitos comprovados e ordenar compatibilidade
resultados.html
    ↓ cartões com dados verificados e links oficiais
sites das instituições
```

**Tratamentos obrigatórios:** sem respostas salvas, não apresentar cartões falsamente personalizados; sem programas compatíveis, apresentar mensagem clara; ao refazer o quiz, limpar as respostas anteriores; links devem levar a fontes oficiais.

O projeto **não garante** elegibilidade, inscrições abertas, aprovação ou vagas.

## 6. Perguntas e contrato de respostas

Ordem atual definida por `js/quiz.js` na branch do PR #18:

| Índice | Pergunta | Tipo | Valores |
| ---: | --- | --- | --- |
| 0 | Quantos anos você tem? | `numero` | Número inteiro, atualmente 15–99 |
| 1 | Como você prefere estudar? | `unica` | `presencial`, `hibrido`, `online` |
| 2 | Em qual área você gostaria de aprender? | `multipla` | Array de `programacao`, `dados`, `design`, `redes` |
| 3 | Quanto tempo você gostaria de dedicar ao curso? | `unica` | `rapido`, `longo`, `medio`, `indiferente` |
| 4 | Você precisa de materiais de estudo? | `unica` | `sim`, `indiferente`, `nao` |

Exemplo de `sessionStorage.getItem("respostasConecta")` após concluir:

```json
["18", "online", ["programacao", "dados"], "medio", "sim"]
```

**Observações relevantes:**

- A opção `hibrido` da pergunta 2 representa **“Tanto faz”** no texto atual, não uma exigência de cursos híbridos.
- As áreas são um **array** após o merge do PR #18; antes dele, a `main` ainda possui a versão anterior da pergunta.
- A opção `nao` em materiais significa **“não preciso de materiais extras”**. Não deve excluir cursos que os ofereçam.
- A opção `indiferente` não deve restringir nem penalizar programas.
- A posição/ordem das respostas deve ser mantida de maneira consistente entre quiz e algoritmo.
- Nenhuma pergunta coleta escolaridade ou localização; **não presumir** esses requisitos como satisfeitos.

## 7. Catálogo de oportunidades — contrato proposto

A Issue #8 deverá entregar pelo menos cinco oportunidades **reais, gratuitas e tecnológicas**, verificadas por fontes oficiais.

```javascript
const exemploEstrutura = {
  id: "identificador-estavel",
  nome: "Nome oficial",
  instituicao: "Instituição",
  descricao: "Resumo verificado",
  areas: ["programacao"],
  modalidade: "online",
  duracaoTexto: null,
  duracaoCategoria: null,  // rapido | medio | longo | null
  materiais: null,        // true | false | null
  idadeMin: null,
  idadeMax: null,
  requisitosExtra: [],
  gratuito: true,
  situacaoInscricoes: null,
  linkOficial: "https://exemplo-instituicao.org",
  ultimaVerificacao: null
};
```

**Este objeto é apenas ilustrativo, não é um programa real.** A equipe deve ajustar e confirmar o esquema final em conjunto com Pesquisa e Desenvolvimento antes da integração, usando `null` ou indicação de desconhecido para informações não verificadas.

O catálogo deve registrar, sempre que disponível: nome, instituição, resumo, áreas, modalidade, duração, materiais, faixa etária, escolaridade, abrangência, requisitos, situação de inscrições, gratuidade, fonte oficial e data de consulta.

## 8. Política de recomendação — a implementar

A Issue #6 deverá construir uma função determinística (por exemplo, `calcularRecomendacoes(respostas)`) com três fases:

1. **Verificação de critérios obrigatórios conhecidos:** quando um requisito confirmado e verificável for incompatível, o programa não pode ser apresentado como elegível.
2. **Compatibilidade por preferências:** priorizar uma ou mais áreas selecionadas, modalidade (incluindo “Tanto faz”), duração e materiais quando os dados estiverem disponíveis.
3. **Apresentação transparente:** ordenar resultados, informar condições que não puderam ser verificadas, usar links oficiais, tratar lista vazia.

**Regras de segurança das informações:** não inventar requisitos, não declarar elegibilidade por ausência de dados e não presumir inscrições abertas. Uma recomendação é uma indicação de interesse, não promessa de vaga.

**Estado constatado em 06/12:** o catálogo na `main` está vazio e a função existente retorna a lista sem efetuar cálculos. A renderização atual usa cartões temporários com links `#`. Essas partes precisam ser substituídas antes de declarar o MVP funcional.

## 9. Privacidade e recursos demonstrativos

- Armazenar apenas as respostas necessárias no `sessionStorage` da mesma origem e aba.
- Não enviar respostas a serviços externos nem persistir respostas como contas de usuário.
- Não coletar nome, CPF, telefone ou endereço para recomendar cursos.
- As páginas demonstrativas de cadastro e login não devem sugerir que exista segurança de contas, armazenamento ou autenticação.
- Evitar uso de senhas ou e-mails reais ao testar os protótipos de cadastro/login.
- A preferência claro/escuro pode permanecer em `localStorage` e não representa perfil autenticado.

## 10. Publicação via GitHub Pages

Este projeto é um **site estático**: HTML, CSS, JS e imagens com caminhos relativos. A publicação recomendada é:

1. GitHub → **Settings → Pages**;
2. **Build and deployment → Deploy from a branch**;
3. Branch `main`, pasta `/(root)`, **Save**;
4. Conferir a URL disponibilizada pelo GitHub e realizar testes na versão pública.

Uma vez configurado, novos commits que chegarem à `main` **desencadeiam atualizações automáticas** do site. PRs abertos não são publicados na versão principal.

**Atenção ao rename:** o repositório será renomeado de `proa-conecta` para `Capiverso` pela administração. O GitHub redireciona URLs de repositório antigas, porém **não redireciona automaticamente URLs anteriores de sites GitHub Pages do tipo projeto**. Atualizar o link divulgado após o rename.

## 11. Padrões de contribuição

- Branch a partir de `main`: `feature/...`, `fix/...`, `docs/...` ou `chore/...`.
- Commits pequenos e descritivos; criar PR com resumo, testes e Issue relacionada.
- Tech Lead e integrantes responsáveis revisam; QA valida o que for necessário.
- Integrar à `main` após revisão; fechar uma Issue somente quando seus critérios forem comprovados.
- Usar HTML semântico, classes CSS consistentes, funções JS de responsabilidade clara.
- Proteger as informações do usuário e tratar falhas visíveis na interface.

## 12. Critérios para entrega e pendências

- [x] Três páginas centrais e navegação base construídas.
- [x] Páginas extras demonstrativas de cadastro/login/confirmação construídas.
- [x] Estrutura de arquivos, tema visual e quiz de cinco perguntas documentados.
- [ ] Integrar PR #18 e validar a seleção múltipla na `main`.
- [ ] Finalizar e verificar o catálogo de cinco programas — #8.
- [ ] Implementar e integrar recomendação baseada nas respostas — #6.
- [ ] Eliminar resultados fictícios e apresentar estados vazios corretos — #6.
- [ ] Concluir testes funcionais, acessibilidade e responsividade — #7.
- [ ] Publicar e testar a versão final no GitHub Pages.
- [ ] Validar documentação, apresentação e critérios de aceite com a equipe.

**Protótipo visual:** [Figma — CapiVerso Desktop](https://www.figma.com/design/o7JJwvZQr4oAGTQiROkkPH/CapiVerso---Desktop?node-id=0-1).

**Observação:** esta versão substitui a descrição antiga “PROA Conecta”, mantendo o histórico de arquitetura inicial no Git e na Issue #1.

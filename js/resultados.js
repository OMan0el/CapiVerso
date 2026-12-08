
// elementos da tela
const listaResultados = document.getElementById("lista-resultados");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const contadorResultados = document.getElementById("contador-resultados");
const btnRefazer = document.getElementById("btn-refazer");
const avisoSemQuiz = document.getElementById("aviso-sem-quiz");

// lê as respostas salvas no quiz
const respostasSalvas = JSON.parse(
  sessionStorage.getItem("respostasConecta")
);

// mostra aviso se a pessoa abrir a página sem responder ao quiz
if (!respostasSalvas && avisoSemQuiz) {
  avisoSemQuiz.classList.remove("oculto");
}

// configura os resultados de acordo com a área escolhida
const configuracaoAreas = {
  programacao: {
    filtro: "Programação e Desenvolvimento",
    titulo: "Instituições para quem quer aprender programação",
    descricao:
      "Encontre oportunidades para aprender a criar sites, aplicativos, sistemas e desenvolver suas habilidades em programação."
  },

  dados: {
    filtro: "Dados e Inteligência Artificial",
    titulo: "Instituições para quem quer aprender Dados e Inteligência Artificial",
    descricao:
      "Encontre oportunidades para aprender análise de dados, automação e inteligência artificial."
  },

  design: {
    filtro: "UX/UI Design",
    titulo: "Instituições para quem quer aprender Design e Experiência do Usuário",
    descricao:
      "Encontre oportunidades para aprender sobre criação de interfaces, protótipos e experiências digitais."
  },

  redes: {
    filtro: "Redes e Segurança",
    titulo: "Instituições para quem quer aprender Redes e Segurança",
    descricao:
      "Encontre oportunidades para aprender sobre infraestrutura, redes de computadores e segurança digital."
  }
};

// a área escolhida é a terceira resposta do quiz (posição 2)
const areaEscolhida = respostasSalvas?.[2];
const configuracaoAtual = configuracaoAreas[areaEscolhida];

// utiliza a lista completa de instituições do programas.js
function obterProgramasParaExibir() {
  return typeof catalogoProgramas !== "undefined"
    ? catalogoProgramas
    : null;
}

// verifica se a instituição pertence à categoria selecionada
function correspondeAoFiltro(programa, filtro) {
  if (filtro === "todas") return true;

  return (
    programa.categoria === filtro ||
    programa.subtitulo === filtro
  );
}

// atualiza o contador de instituições
function atualizarContador(total) {
  if (!contadorResultados) return;

  const palavra =
    total === 1
      ? "instituição recomendada"
      : "instituições recomendadas";

  contadorResultados.textContent =
    `Mostrando ${total} ${palavra}`;
}

// monta as tags dos cards usando as informações do rodapé
function montarTags(programa) {
  const texto = programa.rodape || "Gratuito";

  const partes = texto
    .split("·")
    .map((t) => t.trim())
    .filter(Boolean)
    .reverse();

  return partes
    .map(
      (t, i) =>
        `<span class="${i === 0 ? "tag-azul" : "tag-cinza"}">${t}</span>`
    )
    .join("");
}

// exibe os cards de acordo com a categoria selecionada
function renderizarCards(filtro = "todas") {
  const listaBase = obterProgramasParaExibir();

  // verifica se o catálogo foi carregado
  if (!listaBase) {
    listaResultados.innerHTML = `
      <article class="card-branco">
        <h3>Não foi possível carregar as instituições</h3>
        <p class="texto-card">
          Confira se o arquivo js/programas.js existe
          e se a lista se chama catalogoProgramas.
        </p>
      </article>
    `;
    return;
  }

  // filtra as instituições
  let filtrados = listaBase.filter((item) =>
    correspondeAoFiltro(item, filtro)
  );

  // na aba "Todas", mostra cada instituição apenas uma vez
  if (filtro === "todas") {
    const jaMostradas = new Set();

    filtrados = filtrados.filter((item) => {
      const chave = item.nome.split(" — ")[0];

      if (jaMostradas.has(chave)) return false;

      jaMostradas.add(chave);
      return true;
    });
  }

  listaResultados.innerHTML = "";

  atualizarContador(filtrados.length);

  // mensagem caso não existam instituições na categoria
  if (filtrados.length === 0) {
    listaResultados.innerHTML = `
      <article class="card-branco">
        <h3>Nenhuma instituição encontrada nessa categoria</h3>
        <p class="texto-card">
          Clique em "Todas" para ver todas as oportunidades.
        </p>
      </article>
    `;
    return;
  }

  // cria os cards das instituições
  filtrados.forEach((programa) => {
    const card = document.createElement("article");
    card.className = "card-branco card-programa";

    card.innerHTML = `
      <div class="card-programa-info">
        <div class="tags-linha">
          ${montarTags(programa)}
        </div>

        <h3>${programa.nome}</h3>

        <p class="texto-card">
          ${programa.descricao}
        </p>
      </div>

      <a
        href="${programa.link || "#"}"
        class="btn-principal"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acessar site ↗
      </a>
    `;

    listaResultados.appendChild(card);
  });
}

// controla os botões de filtro
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) =>
      b.classList.remove("ativo")
    );

    botao.classList.add("ativo");

    renderizarCards(botao.dataset.filtro);
  });
});

// botão para refazer o quiz
if (btnRefazer) {
  btnRefazer.addEventListener("click", () => {
    sessionStorage.removeItem("respostasConecta");
  });
}

// configura o resultado inicial conforme a área escolhida
if (configuracaoAtual) {
  // atualiza o título
  document.getElementById("titulo-resultados").textContent =
    configuracaoAtual.titulo;

  // atualiza a descrição
  document.getElementById("descricao-resultados").textContent =
    configuracaoAtual.descricao;

  // seleciona automaticamente o filtro correspondente
  botoesFiltro.forEach((botao) => {
    botao.classList.remove("ativo");

    if (botao.dataset.filtro === configuracaoAtual.filtro) {
      botao.classList.add("ativo");
    }
  });

  // mostra somente as instituições da área escolhida
  renderizarCards(configuracaoAtual.filtro);

} else if (respostasSalvas) {
  // caso a área não seja reconhecida, mostra todas
  renderizarCards("todas");

} else {
  // caso a pessoa não tenha respondido ao quiz
  atualizarContador(0);

  if (listaResultados) {
    listaResultados.innerHTML = "";
  }
}

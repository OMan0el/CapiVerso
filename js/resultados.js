// elementos da tela
const listaResultados = document.getElementById("lista-resultados");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const btnRefazer = document.getElementById("btn-refazer");
const avisoSemQuiz = document.getElementById("aviso-sem-quiz");

// lê respostas salvas e mostra aviso se abrir direto
const respostasSalvas = JSON.parse(sessionStorage.getItem("respostasConecta"));

if (!respostasSalvas && avisoSemQuiz) {
  avisoSemQuiz.classList.remove("oculto");
}

// exemplos
const exemplosTemporarios = [
  {
    nome: "Trilha Front-End e Lógica",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    area: "programacao",
    descricao: "Aprenda HTML, CSS, JavaScript e lógica de programação do zero para criar sites e aplicações.",
    rodape: "Gratuito · Online",
    link: "#"
  },
  {
    nome: "Formação em UX/UI Design",
    subtitulo: "Design e Experiência do Usuário",
    categoria: "UX/UI Design",
    area: "design",
    descricao: "Domine Figma, pesquisa com usuários, prototipação e design de interfaces digitais.",
    rodape: "Gratuito · Online",
    link: "#"
  },
  {
    nome: "Introdução a Dados e IA",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    area: "dados",
    descricao: "Primeiros passos em análise de dados, Python, automação e fundamentos de Inteligência Artificial.",
    rodape: "Gratuito · Online",
    link: "#"
  },
  {
    nome: "Fundamentos de Redes e Cibersegurança",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    area: "redes",
    descricao: "Entenda infraestrutura de redes, nuvem, proteção de dados e segurança digital.",
    rodape: "Gratuito · Online",
    link: "#"
  }
];

// puxa lista
function obterProgramasParaExibir() {
  if (typeof calcularRecomendacoes === "function" && respostasSalvas) {
    const recomendados = calcularRecomendacoes(respostasSalvas);
    if (Array.isArray(recomendados) && recomendados.length > 0) {
      return recomendados;
    }
  }
  return exemplosTemporarios;
}

// verifica se o programa pertence à aba clicada
function correspondeAoFiltro(programa, filtro) {
  if (filtro === "todas") return true;

  const mapaAreas = {
    "Programação e Desenvolvimento": ["programacao", "Programação e Desenvolvimento"],
    "UX/UI Design": ["design", "UX/UI Design", "Design e Experiência do Usuário"],
    "Dados e Inteligência Artificial": ["dados", "Dados e Inteligência Artificial"],
    "Redes e Segurança": ["redes", "seguranca", "Redes e Segurança", "Redes, Segurança e Proteção"]
  };

  const valoresAceitos = mapaAreas[filtro] || [filtro];
  const categoriaPrograma = programa.categoria || "";
  const areaPrograma = programa.area || "";
  const areasLista = Array.isArray(programa.areas) ? programa.areas : [];

  return (
    valoresAceitos.includes(categoriaPrograma) ||
    valoresAceitos.includes(areaPrograma) ||
    areasLista.some((a) => valoresAceitos.includes(a))
  );
}

// desenha os cards na tela conforme o filtro escolhido
function renderizarCards(filtro = "todas") {
  listaResultados.innerHTML = "";
  const listaBase = obterProgramasParaExibir();

  const filtrados = listaBase.filter((item) => correspondeAoFiltro(item, filtro));

  if (filtrados.length === 0) {
    listaResultados.innerHTML = `
      <article class="card-branco">
        <h3>Nenhum curso encontrado nessa categoria</h3>
        <p class="texto-card">Clique em "Todas" para ver todas as oportunidades recomendadas para o seu perfil.</p>
      </article>
    `;
    return;
  }

  filtrados.forEach((programa) => {
    const card = document.createElement("article");
    card.className = "card-branco card-programa";

    card.innerHTML = `
      <div>
        <span class="tag-azul">${programa.categoria || "Tecnologia"}</span>
        <h3>${programa.nome}</h3>
        <p class="programa-subtitulo">${programa.subtitulo || programa.instituicao || "Programa gratuito"}</p>
        <p class="texto-card">${programa.descricao}</p>
      </div>

      <div class="card-rodape">
        <span>${programa.rodape || programa.modalidade || "Gratuito"}</span>
        <a href="${programa.link || programa.linkOficial || "#"}" target="_blank" rel="noopener noreferrer">Acessar site ↗️</a>
      </div>
    `;

    listaResultados.appendChild(card);
  });
}

// clique botões de filtro
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    renderizarCards(botao.dataset.filtro);
  });
});

if (btnRefazer) {
  btnRefazer.addEventListener("click", () => {
    sessionStorage.removeItem("respostasConecta");
  });
}

// carrega cards ao abrir a página
renderizarCards("todas");
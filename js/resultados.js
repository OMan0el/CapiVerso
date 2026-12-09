// Pagina de resultados: preserva os componentes originais e aproveita o layout do PR #20.
// Nao exibir resultados inventados. Todo card depende do catalogo pesquisado.

const listaResultados = document.getElementById("lista-resultados");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const contadorResultados = document.getElementById("contador-resultados");
const btnRefazer = document.getElementById("btn-refazer");
const avisoSemQuiz = document.getElementById("aviso-sem-quiz");
const painelResultados = document.getElementById("painel-resultados");

const nomesAreas = {
  programacao: "Programação e Desenvolvimento",
  dados: "Dados e Inteligência Artificial",
  design: "Design e UX/UI",
  redes: "Redes e Segurança"
};

function lerRespostas() {
  try {
    const valorSalvo = sessionStorage.getItem("respostasConecta");
    const respostas = valorSalvo ? JSON.parse(valorSalvo) : null;
    return typeof respostasValidas === "function" && respostasValidas(respostas) ? respostas : null;
  } catch (erro) {
    return null;
  }
}

const respostasSalvas = lerRespostas();
const recomendacoes = respostasSalvas && typeof calcularRecomendacoes === "function"
  ? calcularRecomendacoes(respostasSalvas)
  : [];

function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function criarMensagem(titulo, descricao) {
  const card = criarElemento("article", "card-branco estado-vazio");
  card.appendChild(criarElemento("h3", "", titulo));
  card.appendChild(criarElemento("p", "texto-card", descricao));
  return card;
}

function criarCard(programa) {
  const card = criarElemento("article", "card-branco card-programa");
  const informacoes = criarElemento("div", "card-programa-info");
  const tags = criarElemento("div", "tags-linha");
  const areas = programa.areasCorrespondentes || [];

  areas.forEach((area) => tags.appendChild(criarElemento("span", "tag-azul", nomesAreas[area] || area)));
  informacoes.appendChild(tags);
  informacoes.appendChild(criarElemento("h3", "", programa.nome));
  informacoes.appendChild(criarElemento("p", "texto-card", programa.descricao));
  informacoes.appendChild(criarElemento("p", "programa-subtitulo", programa.rodape || "Consulte as modalidades no site oficial"));
  informacoes.appendChild(criarElemento("p", "aviso-card", "Confira requisitos e disponibilidade no site oficial."));
  card.appendChild(informacoes);

  // Apenas links HTTPS provenientes do catalogo da pesquisa.
  try {
    const url = new URL(programa.link);
    if (url.protocol === "https:") {
      const link = criarElemento("a", "btn-principal", "Acessar site ↗");
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Abrir site oficial de " + programa.nome);
      card.appendChild(link);
    }
  } catch (erro) {
    informacoes.appendChild(criarElemento("p", "texto-card", "Link indisponível. Informe à equipe."));
  }
  return card;
}

function atualizarContador(total) {
  if (contadorResultados) {
    contadorResultados.textContent = total === 1 ? "1 instituição encontrada" : total + " instituições encontradas";
  }
}

function renderizarCards(filtro = "todas") {
  if (!listaResultados) return;
  listaResultados.replaceChildren();
  const lista = filtro === "todas"
    ? recomendacoes
    : recomendacoes.filter((p) => Array.isArray(p.areasCorrespondentes) && p.areasCorrespondentes.includes(filtro));
  atualizarContador(lista.length);

  if (lista.length === 0) {
    listaResultados.appendChild(criarMensagem(
      "Nenhuma instituição encontrada",
      "Não encontramos opções nessa categoria com os dados atuais. Experimente Todas ou refaça o quiz."
    ));
    return;
  }
  lista.forEach((programa) => listaResultados.appendChild(criarCard(programa)));
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle("ativo", ativo);
      b.setAttribute("aria-pressed", String(ativo));
    });
    renderizarCards(botao.dataset.filtro);
  });
});

if (btnRefazer) {
  btnRefazer.addEventListener("click", () => sessionStorage.removeItem("respostasConecta"));
}

if (!respostasSalvas) {
  if (avisoSemQuiz) avisoSemQuiz.classList.remove("oculto");
  if (painelResultados) painelResultados.classList.add("oculto");
} else {
  if (avisoSemQuiz) avisoSemQuiz.classList.add("oculto");
  if (painelResultados) painelResultados.classList.remove("oculto");

  const areas = [...new Set(respostasSalvas[2])];
  const areasTexto = areas.map((a) => nomesAreas[a]).filter(Boolean).join(", ");
  const titulo = document.getElementById("titulo-resultados");
  const descricao = document.getElementById("descricao-resultados");
  if (titulo) titulo.textContent = "Oportunidades nas áreas que você escolheu";
  if (descricao) descricao.textContent = "Seus interesses: " + areasTexto + ". Priorizamos essas áreas e sua modalidade de estudo. Confira os requisitos e inscrições nos sites oficiais.";
  renderizarCards("todas");
}

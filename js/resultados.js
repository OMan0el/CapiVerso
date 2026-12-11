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

  if (programa.gratuito) tags.appendChild(criarElemento("span", "tag-azul", "Gratuito"));
  const areas = programa.areasCorrespondentes || [];
  if (programa.transversal) tags.appendChild(criarElemento("span", "tag-cinza", "Formação transversal / carreira"));
  areas.forEach((a) => tags.appendChild(criarElemento("span", "tag-cinza", nomesAreas[a] || a)));
  informacoes.appendChild(tags);

  informacoes.appendChild(criarElemento("h3", "", programa.nome));
  informacoes.appendChild(criarElemento("p", "instituicao-curso", "Instituição: " + programa.instituicao));
  informacoes.appendChild(criarElemento("p", "texto-card", programa.descricao));

  // Expor critérios oficiais; null significa que a fonte não informou.
  const detalhes = criarElemento("dl", "detalhes-curso");
  const idade = Number.isInteger(programa.idadeMin)
    ? (Number.isInteger(programa.idadeMax)
      ? programa.idadeMin + " a " + programa.idadeMax + " anos"
      : "A partir de " + programa.idadeMin + " anos")
    : "Idade mínima não informada no curso";
  const modalidade = (programa.modalidades || [])
    .map(m => ({online:"Online", presencial:"Presencial", hibrido:"Semipresencial"}[m] || m)).join(", ") || "A confirmar";
  const campos = [
    ["Duração", programa.duracaoTexto || "Não informada"],
    ["Idade", idade],
    ["Modalidade", modalidade],
    ["Materiais de estudo", programa.materiaisDescricao || "Disponibilidade não confirmada"],
    ["Escolaridade", programa.escolaridade || "Não especificada na página oficial"],
    ["Outros requisitos", programa.requisitosExtra || "Conferir no site oficial"],
    ["Inscrições", programa.situacaoInscricoes || "Consultar disponibilidade"]
  ];
  campos.forEach(([rotulo,valor]) => {
    const grupo = criarElemento("div", "detalhe-curso");
    grupo.appendChild(criarElemento("dt", "", rotulo));
    grupo.appendChild(criarElemento("dd", "", valor));
    detalhes.appendChild(grupo);
  });
  informacoes.appendChild(detalhes);
  informacoes.appendChild(criarElemento("p", "aviso-card",
    "Confira condições e inscrição diretamente na instituição."));
  card.appendChild(informacoes);

  const blocoAcesso = criarElemento("div", "acesso-curso");
  try {
    const url = new URL(programa.link);
    if (url.protocol === "https:") {
      const etiqueta = programa.statusInscricao === "pre_inscricao"
        ? "Pré-inscrição 2027 ↗"
        : programa.statusInscricao === "consultar"
          ? "Consultar turmas ↗" : "Ver curso oficial ↗";
      const link = criarElemento("a", "btn-principal", etiqueta);
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Abrir a página oficial: " + programa.nome);
      blocoAcesso.appendChild(link);
    } else {
      blocoAcesso.appendChild(criarElemento("p", "aviso-card", "Link oficial indisponível."));
    }
  } catch (_erro) {
    blocoAcesso.appendChild(criarElemento("p", "aviso-card", "Link oficial indisponível."));
  }
  card.appendChild(blocoAcesso);
  return card;
}

function atualizarContador(total) {
  if (contadorResultados) {
    contadorResultados.textContent = total === 1 ? "1 curso encontrado" : total + " cursos encontrados";
  }
}

function renderizarCards(filtrosAtivos) {
  if (!listaResultados) return;
  listaResultados.replaceChildren();
  const lista = filtrosAtivos.includes("todas")
    ? recomendacoes
    : recomendacoes.filter((p) => Array.isArray(p.areasCorrespondentes) &&
        p.areasCorrespondentes.some((area) => filtrosAtivos.includes(area)));
  atualizarContador(lista.length);

  if (lista.length === 0) {
    listaResultados.appendChild(criarMensagem(
      "Nenhum curso encontrado",
      "Não encontramos cursos nessa categoria com os requisitos conhecidos. Experimente Todas ou refaça o quiz."
    ));
    return;
  }
  lista.forEach((programa) => listaResultados.appendChild(criarCard(programa)));
}

// Na abertura, destacar as áreas escolhidas; depois, cada clique filtra uma área ou Todas.
function aplicarFiltros(filtrosAtivos) {
  botoesFiltro.forEach((botao) => {
    const ativo = filtrosAtivos.includes(botao.dataset.filtro);
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  renderizarCards(filtrosAtivos);
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => aplicarFiltros([botao.dataset.filtro]));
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
  if (titulo) titulo.textContent = "Cursos e programas nas áreas que você escolheu";
  if (descricao) descricao.textContent = "Seus interesses: " + areasTexto + ". Priorizamos cursos por área, modalidade, duração e materiais conhecidos. Os requisitos escolares e de localização devem ser conferidos no site oficial.";
  aplicarFiltros(areas.length === Object.keys(nomesAreas).length ? ["todas"] : areas);
}

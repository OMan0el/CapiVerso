// Recomendacao deterministica do CapiVerso: usa os cinco campos do quiz.
// Respostas: [idade, modalidade, areas[], duracao, materiais].
// Modalidade "hibrido" no quiz significa "Tanto faz", nao obrigacao de aulas hibridas.

function respostasValidas(respostas) {
  if (!Array.isArray(respostas) || respostas.length !== 5) return false;
  const [idade, modalidade, areas, duracao, materiais] = respostas;
  const idadeNumero = Number(idade);
  return (
    Number.isInteger(idadeNumero) && idadeNumero >= 15 && idadeNumero <= 99 &&
    ["online", "presencial", "hibrido"].includes(modalidade) &&
    Array.isArray(areas) && areas.length > 0 &&
    areas.every((area) => ["programacao", "design", "dados", "redes"].includes(area)) &&
    ["rapido", "medio", "longo", "indiferente"].includes(duracao) &&
    ["sim", "nao", "indiferente"].includes(materiais)
  );
}

function calcularRecomendacoes(respostas, programas = catalogoProgramas) {
  if (!respostasValidas(respostas) || !Array.isArray(programas)) return [];

  const [idade, modalidade, areasSelecionadas, duracao, materiais] = respostas;
  const idadeNumero = Number(idade);
  const areasUnicas = [...new Set(areasSelecionadas)];

  return programas
    .map((programa, indiceOriginal) => {
      const areasPrograma = Array.isArray(programa.areas) ? programa.areas : [];
      const areasCorrespondentes = areasUnicas.filter((area) => areasPrograma.includes(area));
      if (areasCorrespondentes.length === 0) return null;

      // Somente bloquear por idade se o requisito vier da pesquisa confirmada.
      if (Number.isInteger(programa.idadeMin) && idadeNumero < programa.idadeMin) return null;
      if (Number.isInteger(programa.idadeMax) && idadeNumero > programa.idadeMax) return null;

      // Nunca tratar duracao ou materiais desconhecidos como criterio eliminatorio.
      let pontos = areasCorrespondentes.length * 10;
      const modalidades = Array.isArray(programa.modalidades) ? programa.modalidades : [];
      if (modalidade !== "hibrido" &&
          (modalidades.includes(modalidade) || modalidades.includes("hibrido"))) pontos += 3;
      if (duracao !== "indiferente" && programa.duracaoCategoria === duracao) pontos += 2;
      if (materiais === "sim" && programa.materiais === true) pontos += 1;
      // "nao" para materiais = nao preciso; cursos com materiais continuam validos.

      return { ...programa, areasCorrespondentes, pontuacao: pontos, indiceOriginal };
    })
    .filter(Boolean)
    .sort((a, b) => b.pontuacao - a.pontuacao || a.indiceOriginal - b.indiceOriginal);
}

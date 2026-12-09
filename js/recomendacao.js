// Recomendacao simples, transparente e deterministica do CapiVerso.
// Quiz: [idade, modalidade, areas[], duracao, materiais].
// A opção "hibrido" no QUIZ representa "Tanto faz" e não exige aulas híbridas.
// Escolaridade e localização NÃO são coletadas no quiz: só podem ser exibidas como alerta.

function respostasValidas(respostas) {
  if (!Array.isArray(respostas) || respostas.length !== 5) return false;
  const [idade, modalidade, areas, duracao, materiais] = respostas;
  const n = Number(idade);
  return Number.isInteger(n) && n >= 15 && n <= 99 &&
    ["online", "presencial", "hibrido"].includes(modalidade) &&
    Array.isArray(areas) && areas.length > 0 &&
    areas.every(a => ["programacao", "dados", "design", "redes"].includes(a)) &&
    ["rapido", "medio", "longo", "indiferente"].includes(duracao) &&
    ["sim", "nao", "indiferente"].includes(materiais);
}

function calcularRecomendacoes(respostas, programas = catalogoProgramas) {
  if (!respostasValidas(respostas) || !Array.isArray(programas)) return [];
  const [idade, modalidade, areas, duracao, materiais] = respostas;
  const idadeNumero = Number(idade);
  const areasSelecionadas = [...new Set(areas)];

  return programas.map((curso, indiceOriginal) => {
    const areasCurso = Array.isArray(curso.areas) ? curso.areas : [];
    const areasCorrespondentes = areasSelecionadas.filter(a => areasCurso.includes(a));
    // As formações transversais (ex.: Plataforma PROA) não alegam ensinar
    // todas as áreas de tecnologia; aparecem em "Todas", com menor pontuação.
    if (!areasCorrespondentes.length && !curso.transversal) return null;

    // Bloqueio SOMENTE por idade oficial confirmada e cadastrada.
    if (Number.isInteger(curso.idadeMin) && idadeNumero < curso.idadeMin) return null;
    if (Number.isInteger(curso.idadeMax) && idadeNumero > curso.idadeMax) return null;

    let pontuacao = areasCorrespondentes.length * 10;
    if (curso.transversal) pontuacao = 1;

    const modalidades = Array.isArray(curso.modalidades) ? curso.modalidades : [];
    if (modalidade !== "hibrido") {
      if (modalidades.includes(modalidade)) pontuacao += 3;
      else if (modalidades.includes("hibrido")) pontuacao += 1;
    }

    // Duração: categoria estimada para o quiz com base na carga horária,
    // NÃO promessa de que o curso dure certo número de dias ou meses.
    if (duracao !== "indiferente" && curso.duracaoCategoria === duracao) pontuacao += 2;

    // "sim" dá preferência a material digital confirmado.
    // "nao" significa dispensar materiais extras: não excluir cursos que tenham.
    if (materiais === "sim" && curso.materiais === true) pontuacao += 1;

    // Cursos com inscrição imediata ganham um pequeno desempate.
    if (["abertas", "autoinstrucional", "matricula_online"].includes(curso.statusInscricao)) pontuacao += 0.1;

    return {...curso, indiceOriginal, areasCorrespondentes, pontuacao};
  })
    .filter(Boolean)
    .sort((a,b) => b.pontuacao - a.pontuacao || a.indiceOriginal - b.indiceOriginal);
}

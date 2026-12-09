// Testes do catálogo oficial e da recomendação. Execute: node tests/recomendacao.test.js
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const contexto = vm.createContext({});
for (const arquivo of ["js/programas.js", "js/recomendacao.js"]) {
  const fonte = fs.readFileSync(path.join(__dirname, "..", arquivo), "utf8");
  vm.runInContext(fonte, contexto, { filename: arquivo });
}
const cursos = vm.runInContext("catalogoProgramas", contexto);
const recomendar = vm.runInContext("calcularRecomendacoes", contexto);
const respostas = (idade, areas, modalidade="online", duracao="rapido", materiais="sim") =>
  [String(idade), modalidade, areas, duracao, materiais];

let total = 0;
function testar(titulo, verificar) {
  verificar();
  console.log("OK:", titulo);
  total += 1;
}
testar("mínimo de 10 cursos específicos, não instituições genéricas", () => {
  assert.ok(cursos.length >= 10);
  assert.equal(new Set(cursos.map(c => c.id)).size, cursos.length);
  assert.ok(cursos.every(c => c.nome && c.instituicao && c.link && c.duracaoTexto));
});
testar("links HTTPS para páginas específicas oficiais", () => {
  assert.ok(cursos.every(c => c.link.startsWith("https://")));
  assert.ok(cursos.every(c => new URL(c.link).pathname.length > 1));
});
testar("gratuidade e data de verificação explícitas", () => {
  assert.ok(cursos.every(c => c.gratuito === true && c.ultimaVerificacao === "2026-12-09"));
});
testar("cada curso declara idade, duração, material, escola e inscrição ou desconhecido", () => {
  assert.ok(cursos.every(c =>
    "idadeMin" in c && "idadeMax" in c && "escolaridade" in c &&
    "materiais" in c && "materiaisDescricao" in c && "situacaoInscricoes" in c &&
    "duracaoCategoria" in c && "requisitosExtra" in c));
});
testar("PROA possui duas formações reais e requisitos etários conhecidos", () => {
  const proa = cursos.filter(c => c.instituicao === "Instituto PROA");
  assert.equal(proa.length, 2);
  assert.ok(proa.every(c => c.idadeMin === 17 && c.idadeMax === 22));
  assert.ok(proa.some(c => c.statusInscricao === "pre_inscricao"));
});
testar("aos 15 anos não recomenda cursos que exigem 16, 17 ou 18", () => {
  const r = recomendar(respostas(15, ["programacao", "dados", "design", "redes"]));
  assert.ok(r.length > 0);
  assert.ok(r.every(c => c.idadeMin === null || c.idadeMin <= 15));
});
testar("PROA é indicado somente na faixa 17–22", () => {
  assert.ok(recomendar(respostas(17, ["programacao"])).some(c => c.id === "proa-plataforma"));
  assert.ok(recomendar(respostas(22, ["programacao"])).some(c => c.id === "proa-proprofissao"));
  assert.ok(recomendar(respostas(23, ["programacao"])).every(c => !c.id.startsWith("proa-")));
});
testar("múltiplas áreas são processadas simultaneamente", () => {
  const r = recomendar(respostas(18, ["programacao", "dados"]));
  assert.ok(r.some(c => c.areasCorrespondentes.length === 2));
  assert.ok(r.every(c => c.areasCorrespondentes.length > 0 || c.transversal));
});
testar("a área de Design retorna cursos reais de UX", () => {
  const r = recomendar(respostas(18, ["design"], "online", "medio"));
  assert.ok(r.some(c => c.id === "evg-ux"));
  assert.ok(r.some(c => c.id === "evg-app-design"));
  assert.ok(r.some(c => c.id === "evg-ux-writing"));
});
testar("preferência por duração média favorece cursos com carga maior", () => {
  const r = recomendar(respostas(20, ["dados"], "online", "medio", "nao"));
  assert.ok(r.find(c => c.id === "cisco-data-python").pontuacao >
            r.find(c => c.id === "cisco-ia-moderna").pontuacao);
});
testar("material confirmado é preferido; desconhecido não é excluído", () => {
  const r = recomendar(respostas(18, ["dados"], "online", "rapido", "sim"));
  assert.ok(r.some(c => c.materiais === true));
  assert.ok(recomendar(respostas(18, ["dados"], "online", "rapido", "nao")).length > 0);
});
testar("modalidade Tanto faz não exclui cursos online ou híbridos", () => {
  const r = recomendar(respostas(19, ["programacao"], "hibrido"));
  assert.ok(r.some(c => c.modalidades.includes("online")));
  assert.ok(r.some(c => c.modalidades.includes("hibrido")));
});
testar("não cria resultados para respostas inválidas ou catálogo vazio", () => {
  assert.equal(recomendar(respostas(14, ["dados"])).length, 0);
  assert.equal(recomendar(respostas(18, [])).length, 0);
  assert.equal(recomendar(respostas(18, ["dados"]), []).length, 0);
});
testar("regra etária artificial impede recomendação não elegível", () => {
  const ficticio = [{id:"x", nome:"Teste", areas:["redes"],idadeMin:18,idadeMax:21,modalidades:["online"]}];
  assert.equal(recomendar(respostas(17, ["redes"]), ficticio).length, 0);
  assert.equal(recomendar(respostas(18, ["redes"]), ficticio).length, 1);
  assert.equal(recomendar(respostas(22, ["redes"]), ficticio).length, 0);
});
console.log("Todos os",total,"cenários de teste passaram.");

// Execute com: node tests/recomendacao.test.js
// Testes simples com bibliotecas nativas do Node, sem npm install.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const raiz = path.join(__dirname, "..");
const sandbox = vm.createContext({});
for (const arquivo of ["js/programas.js", "js/recomendacao.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, arquivo), "utf8"), sandbox, { filename: arquivo });
}
const recomendar = vm.runInContext("calcularRecomendacoes", sandbox);
const catalogo = vm.runInContext("catalogoProgramas", sandbox);
let total = 0;
function testar(nome, caso) {
  caso();
  total++;
  console.log("OK:", nome);
}

const r = (areas, modalidade = "online", idade = "18", duracao = "medio", materiais = "sim") =>
  [idade, modalidade, areas, duracao, materiais];

testar("catálogo consolidado sem duplicatas e links HTTPS", () => {
  assert.ok(catalogo.length >= 5);
  assert.equal(new Set(catalogo.map((p) => p.id)).size, catalogo.length);
  assert.ok(catalogo.every((p) => p.link.startsWith("https://")));
});

testar("múltiplas áreas são consideradas juntas", () => {
  const saida = recomendar(r(["programacao", "dados"]));
  assert.ok(saida.length > 0);
  assert.ok(saida.some((p) => p.areasCorrespondentes.length === 2));
  assert.ok(saida.every((p) => p.areasCorrespondentes.length > 0));
});

testar("resultados só aparecem para áreas escolhidas", () => {
  const saida = recomendar(r(["redes"]));
  assert.ok(saida.length > 0);
  assert.ok(saida.every((p) => p.areasCorrespondentes.includes("redes")));
});

testar("preferência presencial influencia a ordem, não exclui", () => {
  const saida = recomendar(r(["programacao"], "presencial"));
  assert.ok(saida.find((p) => p.id === "senai-sp").pontuacao >
            saida.find((p) => p.id === "curso-em-video").pontuacao);
});

testar("Tanto faz não exclui modalidade", () => {
  const saida = recomendar(r(["programacao"], "hibrido"));
  assert.ok(saida.some((p) => p.modalidades.includes("online")));
  assert.ok(saida.some((p) => p.modalidades.includes("presencial")));
});

testar("materiais desconhecidos não eliminam oportunidades", () => {
  assert.ok(recomendar(r(["dados"], "online", "18", "medio", "sim")).length > 0);
  assert.ok(recomendar(r(["dados"], "online", "18", "medio", "nao")).length > 0);
});

testar("idade obrigatória confirmada é respeitada", () => {
  const programa = [{ id: "teste", areas: ["dados"], modalidades: ["online"], idadeMin: 18, idadeMax: 25 }];
  assert.equal(recomendar(r(["dados"], "online", "15"), programa).length, 0);
  assert.equal(recomendar(r(["dados"], "online", "18"), programa).length, 1);
});

testar("entrada inválida ou catálogo vazio não geram resultados", () => {
  assert.equal(recomendar(["10", "online", ["dados"], "medio", "sim"]).length, 0);
  assert.equal(recomendar(r([])).length, 0);
  assert.equal(recomendar(r(["dados"]), []).length, 0);
});

testar("desempate estável pela ordem do catálogo", () => {
  const iguais = [
    { id: "a", areas: ["dados"], modalidades: ["online"] },
    { id: "b", areas: ["dados"], modalidades: ["online"] }
  ];
  assert.equal(recomendar(r(["dados"]), iguais)[0].id, "a");
});

console.log("Todos os", total, "testes passaram.");

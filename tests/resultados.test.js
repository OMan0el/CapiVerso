const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../js/resultados.js"), "utf8");
const areas = ["programacao", "dados", "design", "redes"];
const filtros = ["todas", ...areas];
const catalogo = areas.map(a => ({nome:a, areasCorrespondentes:[a], link:"https://example.com/curso"}))
  .concat([{nome:"duas", areasCorrespondentes:["programacao","dados"],link:"https://example.com/curso"},
           {nome:"transversal", areasCorrespondentes:[],transversal:true,link:"https://example.com/curso"}]);
function elemento() {
  const classes = new Set();
  return {classList:{add:v=>classes.add(v),remove:v=>classes.delete(v),
    toggle:(v,on)=>on?classes.add(v):classes.delete(v),contains:v=>classes.has(v)},
    attrs:{},children:[],dataset:{},textContent:"",events:{},
    setAttribute(k,v){this.attrs[k]=v;},appendChild(v){this.children.push(v);},
    replaceChildren(){this.children=[];},addEventListener(k,v){this.events[k]=v;}};
}
const executar = new Function("document","sessionStorage","respostasValidas","calcularRecomendacoes","URL",source);
let total=0;
for (let mask=1;mask<16;mask++) {
  const escolhidas=areas.filter((_,i)=>mask&(1<<i));
  const botoes=filtros.map(v=>Object.assign(elemento(),{dataset:{filtro:v}}));
  const nodes=new Map();
  const get=id=>{if(!nodes.has(id))nodes.set(id,elemento());return nodes.get(id);};
  const cursos=catalogo.map(c=>({...c,areasCorrespondentes:c.areasCorrespondentes.filter(a=>escolhidas.includes(a))}))
    .filter(c=>c.transversal||c.areasCorrespondentes.length);
  executar({getElementById:get,querySelectorAll:()=>botoes,createElement:()=>elemento()},
    {getItem:()=>JSON.stringify(["20","online",escolhidas,"medio","sim"]),removeItem(){}},
    ()=>true,()=>cursos,URL);
  function verificar(ativos,lista) {
    assert.deepEqual(botoes.filter(b=>b.classList.contains("ativo")).map(b=>b.dataset.filtro),
      filtros.filter(a=>ativos.includes(a)));
    assert.ok(botoes.every(b=>b.attrs["aria-pressed"]===String(ativos.includes(b.dataset.filtro))));
    assert.equal(get("contador-resultados").textContent,lista.length===1?"1 curso encontrado":lista.length+" cursos encontrados");
    const cards=get("lista-resultados").children;
    if (!lista.length) assert.equal(cards[0].children[0].textContent,"Nenhum curso encontrado");
    else {
      assert.equal(cards.length,lista.length);
      assert.deepEqual(cards.map(c=>c.children[0].children[1].textContent),lista.map(c=>c.nome));
    }
    total++;
  }
  verificar(escolhidas.length===4?["todas"]:escolhidas,
    escolhidas.length===4?cursos:cursos.filter(c=>c.areasCorrespondentes.length));
  for (const botao of botoes) {
    botao.events.click();
    const a=botao.dataset.filtro;
    verificar([a],a==="todas"?cursos:cursos.filter(c=>c.areasCorrespondentes.includes(a)));
  }
}
console.log(total+" verificações em 15 combinações de áreas passaram.");

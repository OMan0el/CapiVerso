// variação tema claro e escuro
const CHAVE_TEMA = 'capiverso_tema';

function aplicarTema(tema) {
  const botaoTema = document.getElementById('btn-tema');
  const escuroAtivo = tema === 'escuro';

  document.body.classList.toggle('modo-escuro', escuroAtivo);

  if (botaoTema) {
    botaoTema.textContent = escuroAtivo ? '☀️ Modo claro' : '🌙 Modo escuro';
    botaoTema.setAttribute('aria-pressed', String(escuroAtivo));
  }
}

function alternarTema() {
  const proximoTema = document.body.classList.contains('modo-escuro') ? 'claro' : 'escuro';
  localStorage.setItem(CHAVE_TEMA, proximoTema);
  aplicarTema(proximoTema);
}

document.addEventListener('DOMContentLoaded', () => {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA) || 'claro';
  aplicarTema(temaSalvo);

  const botaoTema = document.getElementById('btn-tema');
  if (botaoTema) {
    botaoTema.addEventListener('click', alternarTema);
  }
});
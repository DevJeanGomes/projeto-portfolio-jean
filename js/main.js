const raiz = document.documentElement;
const botaoTema = document.getElementById('tema');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const form = document.getElementById('form');
const status = document.getElementById('status');

// Modo escuro: usa a preferência salva ou a do sistema
try {
  const salvo = localStorage.getItem('tema');
  if (salvo) raiz.dataset.theme = salvo;
} catch (e) {}

botaoTema.addEventListener('click', () => {
  const escuro = raiz.dataset.theme
    ? raiz.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.theme = escuro ? 'light' : 'dark';
  try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
});

// Menu mobile
function fecharMenu() {
  menu.classList.remove('aberto');
  burger.setAttribute('aria-expanded', 'false');
}
burger.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  burger.setAttribute('aria-expanded', String(aberto));
});
menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') fecharMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Formulário: abre o Gmail com a mensagem pronta para o Jean
const EMAIL = 'jean.gomes@estudante.iftm.edu.br';
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    status.textContent = 'Preencha nome, e-mail válido e mensagem.';
    return;
  }
  const nome = form.nome.value.trim();
  const assunto = 'Contato pelo portfólio - ' + nome;
  const corpo = 'Olá, Jean!\n\n' + form.msg.value.trim() + '\n\nDe: ' + nome + ' (' + form.email.value.trim() + ')';
  const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) +
    '&su=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  window.open(url, '_blank', 'noopener');
  status.textContent = 'Abri o Gmail com sua mensagem. Se preferir outro app, use o e-mail acima.';
  form.reset();
});

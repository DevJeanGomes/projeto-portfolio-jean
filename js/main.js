const raiz = document.documentElement;
const botaoTema = document.getElementById('tema');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const form = document.getElementById('form');
const statusMsg = document.getElementById('status');
const EMAIL = 'jean.gomes@estudante.iftm.edu.br';

// Modo escuro: usa a preferência salva ou a do sistema
try {
  const salvo = localStorage.getItem('tema');
  if (salvo) raiz.dataset.theme = salvo;
} catch (e) {}

if (botaoTema) {
  botaoTema.addEventListener('click', () => {
    const escuro = raiz.dataset.theme
      ? raiz.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    raiz.dataset.theme = escuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
  });
}

// Menu mobile
function fecharMenu() {
  if (!menu || !burger) return;
  menu.classList.remove('aberto');
  burger.setAttribute('aria-expanded', 'false');
}

if (burger && menu) {
  burger.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    burger.setAttribute('aria-expanded', String(aberto));
  });

  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') fecharMenu();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharMenu();
});

// Formulário: abre o Gmail com a mensagem pronta para o Jean
if (form && statusMsg) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const emailRemetente = form.email.value.trim();
    const mensagem = form.msg.value.trim();

    if (!nome || !form.email.checkValidity() || !emailRemetente || !mensagem) {
      statusMsg.textContent = 'Preencha nome, e-mail válido e mensagem sem deixar campos vazios.';
      return;
    }

    const assunto = 'Contato pelo portfólio - ' + nome;
    const corpo = 'Olá, Jean!\n\n' + mensagem + '\n\nDe: ' + nome + ' (' + emailRemetente + ')';
    const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) +
      '&su=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);

    const janela = window.open(url, '_blank', 'noopener,noreferrer');
    if (!janela) {
      statusMsg.textContent = 'O navegador bloqueou a nova aba. Use o link de e-mail ao lado para enviar.';
      return;
    }

    statusMsg.textContent = 'Abri o Gmail com sua mensagem. Se preferir outro app, use o e-mail acima.';
    form.reset();
  });
}
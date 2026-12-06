const raiz = document.documentElement;
const botaoTema = document.getElementById('tema');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const form = document.getElementById('form');
const statusMsg = document.getElementById('status');
const EMAIL = 'jean.gomes@estudante.iftm.edu.br';

// recupera o tema salvo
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

// menu mobile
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

// formulário: abre o Gmail com a mensagem pronta
if (form && statusMsg) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const emailRemetente = form.email.value.trim();
    const mensagem = form.msg.value.trim();
    const tipo = form.assunto.value;

    if (!nome || !form.email.checkValidity() || !emailRemetente || !tipo || !mensagem) {
      statusMsg.textContent = 'Preencha nome, e-mail válido, assunto e mensagem.';
      return;
    }

    const assunto = 'Portfólio: ' + tipo + ' - ' + nome;
    const corpo = 'Olá, Jean!\n\n' + mensagem + '\n\nDe: ' + nome + ' (' + emailRemetente + ')';
    const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) +
      '&su=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);

    const janela = window.open(url, '_blank');
    if (!janela) {
      statusMsg.textContent = 'O navegador bloqueou a nova aba. Use o link de e-mail ao lado para enviar.';
      return;
    }

    statusMsg.textContent = 'Abri o Gmail com sua mensagem. Se preferir outro app, use o e-mail acima.';
    form.reset();
  });
}
// animações da página
function iniciarAnimacoes() {
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // itens que aparecem ao rolar
  const itens = document.querySelectorAll('.secao h2, .intro, .sobre-fig, .sobre-texto p, .citacao-fig, .skills li, .capitulo, .notas, .contato-grid > *');
  itens.forEach((item) => {
    const posicao = [...item.parentElement.children].indexOf(item);
    item.style.setProperty('--atraso', Math.min(posicao, 6) * 90 + 'ms');
    item.classList.add('revelar');
  });

  if (reduzido || !('IntersectionObserver' in window)) {
    itens.forEach((item) => item.classList.add('visivel'));
  } else {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15 });
    itens.forEach((item) => observador.observe(item));
  }

  // barra de progresso da rolagem
  const barra = document.querySelector('.progresso');
  function atualizarBarra() {
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = 'scaleX(' + (total > 0 ? scrollY / total : 0) + ')';
  }
  if (barra) {
    addEventListener('scroll', atualizarBarra, { passive: true });
    atualizarBarra();
  }

  // link do menu da seção atual
  const links = [...document.querySelectorAll('.menu-lista a[href^="#"]')];
  const espiao = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + entrada.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => {
    const secao = document.querySelector(a.getAttribute('href'));
    if (secao) espiao.observe(secao);
  });

  addEventListener('scroll', () => {
    if (scrollY < 200) links.forEach((a) => a.classList.remove('ativo'));
  }, { passive: true });

  // luz que segue o mouse no topo
  const hero = document.querySelector('.hero');
  if (hero && !reduzido && matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('mousemove', (e) => {
      const area = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', e.clientX - area.left + 'px');
      hero.style.setProperty('--my', e.clientY - area.top + 'px');
    });
  }

  // efeito de digitação
  const digita = document.querySelector('.digita');
  if (digita && !reduzido) {
    const palavras = digita.dataset.palavras.split(',');
    let p = 0;
    let i = 0;
    let apagando = false;

    function escrever() {
      const palavra = palavras[p];
      digita.textContent = palavra.slice(0, i);
      if (!apagando && i === palavra.length) {
        apagando = true;
        setTimeout(escrever, 1400);
        return;
      }
      if (apagando && i === 0) {
        apagando = false;
        p = (p + 1) % palavras.length;
      }
      i += apagando ? -1 : 1;
      setTimeout(escrever, apagando ? 50 : 110);
    }
    escrever();
  }
}

iniciarAnimacoes();

// print ampliado
function iniciarLightbox() {
  const caixa = document.getElementById('lightbox');
  if (!caixa || !caixa.showModal) return;
  const imagem = document.getElementById('lightbox-img');
  const legenda = document.getElementById('lightbox-legenda');

  document.querySelectorAll('[data-ampliar]').forEach((botao) => {
    botao.addEventListener('click', () => {
      imagem.src = botao.dataset.ampliar;
      imagem.alt = botao.dataset.alt;
      legenda.textContent = botao.dataset.legenda;
      caixa.showModal();
    });
  });

  document.getElementById('lightbox-fechar').addEventListener('click', () => caixa.close());
  caixa.addEventListener('click', (e) => {
    if (e.target === caixa) caixa.close();
  });
}

// notas de estudo: arrastar com o mouse
function iniciarNotas() {
  const trilho = document.querySelector('.notas');
  if (!trilho) return;
  let arrastando = false;
  let inicioX = 0;
  let inicioScroll = 0;

  trilho.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    arrastando = true;
    inicioX = e.clientX;
    inicioScroll = trilho.scrollLeft;
    trilho.classList.add('arrastando');
  });
  addEventListener('pointermove', (e) => {
    if (arrastando) trilho.scrollLeft = inicioScroll - (e.clientX - inicioX);
  });
  addEventListener('pointerup', () => {
    arrastando = false;
    trilho.classList.remove('arrastando');
  });
}

iniciarLightbox();
iniciarNotas();

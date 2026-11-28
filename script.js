// 1. MENU MOBILE
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// 2. FILTRO DA SEÇÃO PROJETOS & ESTILOS DE TRABALHO
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'todos' || category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 3. BOTÃO "ORÇAR ESTE MODELO" PREENCHE O FORMULÁRIO DE ORÇAMENTO
document.querySelectorAll('.btn-quote-item').forEach(button => {
  button.addEventListener('click', () => {
    const productName = button.getAttribute('data-product');
    const quoteServiceInput = document.getElementById('quoteService');
    quoteServiceInput.value = productName;

    document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => quoteServiceInput.focus(), 500);
  });
});

// 4. SISTEMA DE AVALIAÇÃO DOS CLIENTES (ESTRELAS + LOCALSTORAGE)
const defaultReviews = [
  {
    name: 'Ricardo Mendes',
    service: 'Guarda-Corpo em Vidro Temperado',
    rating: 5,
    comment: 'Instalação impecável no terraço aqui de casa. As torres em alumínio preto ficaram muito firmes e o alinhamento dos vidros ficou perfeito.',
    date: 'Novembro de 2026'
  },
  {
    name: 'Fernanda Oliveira',
    service: 'Janela de Correr / Persiana Integrada',
    rating: 5,
    comment: 'Colocamos janelas com persiana integrada nos quartos e reduziu muito o barulho da rua. Atendimento pontual e acabamento limpo.',
    date: 'Outubro de 2026'
  },
  {
    name: 'Loja Concept Store',
    service: 'Fachada Comercial / Vitrine',
    rating: 5,
    comment: 'A fachada de vidro temperado 10mm com perfil preto transformou a frente da nossa loja. Entrega dentro do prazo combinado.',
    date: 'Outubro de 2026'
  }
];

function getReviews() {
  const saved = localStorage.getItem('cwv_esquadrias_reviews');
  return saved ? JSON.parse(saved) : defaultReviews;
}

function saveReviews(reviews) {
  localStorage.setItem('cwv_esquadrias_reviews', JSON.stringify(reviews));
}

function renderReviews() {
  const reviews = getReviews();
  const container = document.getElementById('reviewsContainer');
  const totalEl = document.getElementById('totalReviews');
  const avgEl = document.getElementById('averageRating');

  container.innerHTML = '';

  let sum = 0;
  reviews.forEach(rev => {
    sum += Number(rev.rating);
    const starsStr = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);

    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-top">
        <div class="reviewer-info">
          <strong>${escapeHTML(rev.name)}</strong>
          <span>✔ ${escapeHTML(rev.service)}</span>
        </div>
        <div class="review-stars">${starsStr}</div>
      </div>
      <p class="review-text">"${escapeHTML(rev.comment)}"</p>
      <span class="review-date">${escapeHTML(rev.date)}</span>
    `;
    container.appendChild(card);
  });

  totalEl.textContent = reviews.length;
  avgEl.textContent = (sum / reviews.length).toFixed(1);
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Controle interativo das estrelas no formulário
const stars = document.querySelectorAll('#starInput .star');
const ratingInput = document.getElementById('ratingValue');

stars.forEach(star => {
  star.addEventListener('click', () => {
    const val = Number(star.getAttribute('data-value'));
    ratingInput.value = val;

    stars.forEach(s => {
      const sVal = Number(s.getAttribute('data-value'));
      s.classList.toggle('active', sVal <= val);
    });
  });
});

// Envio do formulário de avaliação
document.getElementById('reviewForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const service = document.getElementById('serviceType').value;
  const rating = Number(ratingInput.value);
  const comment = document.getElementById('clientComment').value.trim();

  if (!name || !service || !comment) return;

  const today = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  const reviews = getReviews();
  reviews.unshift({
    name,
    service,
    rating,
    comment,
    date: today.charAt(0).toUpperCase() + today.slice(1)
  });

  saveReviews(reviews);
  renderReviews();

  e.target.reset();
  ratingInput.value = 5;
  stars.forEach(s => s.classList.add('active'));
  alert('Obrigado! Sua avaliação foi publicada com sucesso.');
});

// 5. ENVIO DO ORÇAMENTO DIRETO PARA O WHATSAPP DA CWV
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('quoteName').value.trim();
  const service = document.getElementById('quoteService').value.trim();
  const details = document.getElementById('quoteDimensions').value.trim();

  const phone = '5541992648534';
  const message =
    `Olá, CWV Esquadrias! Vim pelo site e gostaria de um orçamento.\n\n` +
    `*Nome:* ${name}\n` +
    `*Projeto/Modelo:* ${service}\n` +
    `*Detalhes/Medidas:* ${details || 'A combinar na medição técnica'}`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
});

// 6. LIGHTBOX PARA AMPLIAR AS FOTOS AO CLICAR
function openLightbox(src, caption) {
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  lightbox.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// Inicializa as avaliações ao abrir o site
renderReviews();

// 7. FORÇAR REDIRECIONAMENTO HTTPS QUANDO O SITE ESTIVER ONLINE (PRODUÇÃO)
if (
  window.location.protocol === 'http:' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'
) {
  window.location.replace(
    'https://' + window.location.hostname + window.location.pathname + window.location.search
  );
}

// 8. CONTROLE DO BANNER DE COOKIES (LGPD)
const cookieBanner = document.getElementById('cookieBanner');
const acceptCookiesBtn = document.getElementById('acceptCookiesBtn');
const rejectCookiesBtn = document.getElementById('rejectCookiesBtn');

function initCookieBanner() {
  const consent = localStorage.getItem('cwv_cookie_consent');
  if (!consent && cookieBanner) {
    setTimeout(() => {
      cookieBanner.classList.add('show');
    }, 600);
  }
}

if (acceptCookiesBtn) {
  acceptCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cwv_cookie_consent', 'accepted_all');
    cookieBanner.classList.remove('show');
  });
}

if (rejectCookiesBtn) {
  rejectCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cwv_cookie_consent', 'essential_only');
    cookieBanner.classList.remove('show');
  });
}

initCookieBanner();
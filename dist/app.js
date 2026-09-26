import { products, productHref, contactHref, whatsapp } from './data.js';

const root = document.querySelector('#app');
const path = window.location.pathname;
const slug = path.match(/^\/produtos\/([^/]+)\/?$/)?.[1];
const product = products.find(item => item.slug === slug);
const onDetail = Boolean(product);
const photo = name => `/assets/${name}`;
const arrow = '<span aria-hidden="true">↗</span>';

function header() {
  return `<header class="site-header" id="topo">
    <a class="brand" href="/" aria-label="Patos de Milhas, página inicial"><span class="brand-mark">PM<span class="brand-dot">.</span></span><span class="brand-name">PATOS <em>DE</em> MILHAS</span></a>
    <nav class="nav" aria-label="Navegação principal">
      <a href="/${onDetail ? '#sobre' : '#sobre'}">Quem somos</a>
      <a href="/${onDetail ? '#produtos' : '#produtos'}">Experiências</a>
      <a href="/${onDetail ? '#metodo' : '#metodo'}">Nosso jeito</a>
      <a class="nav-contact" href="${whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Patos de Milhas e gostaria de conversar.')}" target="_blank" rel="noopener">Fale com a gente ${arrow}</a>
    </nav>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="footer-head"><span class="eyebrow">O próximo destino começa aqui</span><h2>Vamos tirar seus planos <em>do papel?</em></h2><a class="button button-gold magnetic" href="${whatsapp}?text=${encodeURIComponent('Olá! Vim pelo novo site da Patos de Milhas e quero conversar sobre os produtos.')}" target="_blank" rel="noopener">Conversar pelo WhatsApp ${arrow}</a></div>
    <div class="footer-bottom"><div class="footer-logo">PATOS DE MILHAS<span>.</span></div><p>Estratégia para viajar melhor, viver mais e ir além.</p><div class="footer-links"><a href="/">Início</a><a href="/#produtos">Produtos</a><a href="https://www.instagram.com/patosdemilhas/" target="_blank" rel="noopener">Instagram ↗</a></div><small>© ${new Date().getFullYear()} Patos de Milhas</small></div>
  </footer>`;
}

function card(item, index) {
  return `<article class="product-card reveal" data-group="${item.group}" style="--card-index:${index}">
    <a class="product-card-link" href="${productHref(item)}" aria-label="Conhecer ${item.title}">
      <div class="card-top"><span>${item.type}</span><span>${item.number} / 09</span></div>
      <div class="card-art" aria-hidden="true"><span class="card-orbit"></span><span class="card-art-text">${item.number}</span></div>
      <div class="card-copy"><h3>${item.title}</h3><p>${item.summary}</p></div>
      <div class="card-bottom"><span>Conhecer experiência</span><span class="card-arrow">↗</span></div>
    </a>
  </article>`;
}

function home() {
  document.title = 'Patos de Milhas | Viaje mais longe com estratégia';
  document.querySelector('meta[name="description"]').content = 'Conheça a Patos de Milhas, seus cursos, consultorias e comunidades para acumular, usar e aproveitar melhor suas milhas.';
  return `${header()}<main>
    <section class="hero">
      <div class="hero-grain"></div><div class="hero-content container">
        <div class="hero-left"><div class="hero-kicker intro-item"><span class="kicker-line"></span> INTELIGÊNCIA PARA IR MAIS LONGE</div>
          <h1 class="hero-title intro-item">O mundo cabe<br>nos seus <em>planos.</em></h1>
          <p class="hero-description intro-item">Milhas são mais do que pontos. São caminhos para viver experiências que antes pareciam distantes.</p>
          <div class="hero-actions intro-item"><a class="button button-gold magnetic" href="#produtos">Explore as possibilidades ${arrow}</a><a class="text-link" href="#sobre">Conheça nossa história <span>↓</span></a></div>
          <div class="hero-foot intro-item"><span>CURSOS · CONSULTORIA · COMUNIDADE</span><span>DESÇA PARA EXPLORAR ↓</span></div>
        </div>
        <div class="hero-visual intro-item"><div class="hero-image-wrap"><img src="${photo('fundadores-paris.jpg')}" alt="Diego e Francielle em Paris" fetchpriority="high"><div class="image-shade"></div></div><div class="hero-stamp"><span>DESCUBRA<br>O MUNDO<br>ATRAVÉS DAS<br><strong>MILHAS</strong></span><span class="stamp-arrow">↗</span></div><span class="hero-image-caption">DIEGO & FRANCIELLE · FUNDADORES</span></div>
      </div>
      <div class="hero-bottom-line"></div>
    </section>
    <div class="ticker" aria-hidden="true"><div class="ticker-track">VIAJAR MELHOR <span>✦</span> ACUMULAR COM INTENÇÃO <span>✦</span> IR ALÉM <span>✦</span> VIAJAR MELHOR <span>✦</span> ACUMULAR COM INTENÇÃO <span>✦</span> IR ALÉM <span>✦</span></div></div>
    <section class="intro-section section" id="sobre"><div class="container intro-grid">
      <div class="intro-photo reveal"><img src="${photo('casal-torre-eiffel.jpeg')}" alt="Diego e Francielle em uma viagem à França" loading="lazy"><span class="photo-index">01 / SOBRE NÓS</span></div>
      <div class="intro-text"><div class="eyebrow reveal">A história por trás das milhas</div><h2 class="section-title reveal">Uma paixão por viagens. <em>Um jeito novo de chegar lá.</em></h2><p class="lead reveal">Somos Diego e Francielle, pais de duas filhas e apaixonados por descobrir o mundo juntos.</p><p class="reveal">Aprendemos a transformar escolhas do dia a dia em experiências de viagem. Hoje, compartilhamos esse conhecimento para ajudar mais pessoas a planejar, acumular e usar milhas com clareza.</p><a class="inline-link reveal" href="#metodo">Conheça nosso jeito de trabalhar <span>↗</span></a></div>
    </div></section>
    <section class="manifesto section" id="metodo"><div class="container"><div class="manifesto-header"><span class="eyebrow reveal">O que nos move</span><span class="section-count reveal">02 / NOSSO JEITO</span></div><h2 class="manifesto-title reveal">Cada ponto pode abrir <em>um novo caminho.</em></h2><div class="manifesto-grid"><p class="reveal">Acreditamos em decisões inteligentes, conteúdo direto e estratégias que façam sentido para a sua vida — seja para aprender, delegar ou acompanhar oportunidades.</p><div class="manifesto-list"><div class="manifesto-row reveal"><span>01</span><h3>Aprender</h3><p>Conhecimento prático para sair do zero ou aprofundar sua estratégia.</p></div><div class="manifesto-row reveal"><span>02</span><h3>Planejar</h3><p>Escolhas alinhadas aos seus objetivos, rotina e próximos destinos.</p></div><div class="manifesto-row reveal"><span>03</span><h3>Viver</h3><p>Mais possibilidades para transformar milhas em experiências reais.</p></div></div></div></div></section>
    <section class="products-section section" id="produtos"><div class="container"><div class="products-heading"><div><span class="eyebrow reveal">Encontre seu próximo passo</span><h2 class="section-title reveal">Uma vitrine de <em>possibilidades.</em></h2></div><p class="reveal">Do primeiro contato com milhas ao acompanhamento personalizado: escolha a experiência que combina com você.</p></div><div class="filters reveal" role="group" aria-label="Filtrar produtos"><button class="filter active" data-filter="Todos" aria-pressed="true">Todos <span>09</span></button><button class="filter" data-filter="Cursos" aria-pressed="false">Cursos</button><button class="filter" data-filter="Consultoria" aria-pressed="false">Consultoria</button><button class="filter" data-filter="Comunidade" aria-pressed="false">Comunidade</button></div><div class="product-grid">${products.map(card).join('')}</div></div></section>
    <section class="quote-section section"><div class="container quote-grid"><div class="quote-copy"><span class="eyebrow reveal">Mais do que uma passagem</span><h2 class="quote-title reveal">O destino importa.<br><em>O caminho também.</em></h2><p class="reveal">Nossos produtos foram pensados para que você entenda suas opções e siga com confiança, no seu próprio ritmo.</p><a class="button button-outline magnetic reveal" href="#produtos">Ver todas as experiências ${arrow}</a></div><div class="quote-image reveal"><img src="${photo('casal-louvre.jpeg')}" alt="Diego e Francielle durante uma viagem a Paris" loading="lazy"><span>PLANOS QUE VIRAM MEMÓRIAS</span></div></div></section>
    <section class="faq-section section" id="duvidas"><div class="container faq-grid"><div><span class="eyebrow reveal">Dúvidas frequentes</span><h2 class="section-title reveal">Antes de embarcar.</h2><p class="reveal">Algumas respostas para você escolher o próximo passo com tranquilidade.</p></div><div class="faq-list reveal"><details><summary>Preciso ter cartão de crédito para começar? <span>+</span></summary><p>Não necessariamente. Existem formas de acumular milhas em diferentes programas e compras do dia a dia. O melhor caminho depende do seu perfil.</p></details><details><summary>Qual produto é ideal para iniciantes? <span>+</span></summary><p>Os cursos gravados são uma boa porta de entrada. Se prefere orientação próxima, converse com a equipe sobre a consultoria.</p></details><details><summary>Os cursos são ao vivo ou gravados? <span>+</span></summary><p>Há opções gravadas, uma imersão presencial e a consultoria com encontros online ao vivo. Cada página explica seu formato.</p></details><details><summary>Como confirmar valores e inscrições? <span>+</span></summary><p>As condições podem mudar. Na página de cada produto você encontra o checkout disponível ou um contato direto para confirmar a oferta atual.</p></details></div></div></section>
  </main>${footer()}${cursor()}`;
}

function cursor() { return '<div class="cursor" aria-hidden="true"><div class="cursor-dot"></div><div class="cursor-ring"></div></div>'; }

function detail(item) {
  document.title = `${item.title} | Patos de Milhas`;
  document.querySelector('meta[name="description"]').content = item.summary;
  const action = item.checkout || contactHref(item);
  const actionText = item.checkout ? 'Acessar inscrição' : 'Consultar matrícula';
  return `${header()}<main class="detail-main">
    <section class="detail-hero"><div class="container detail-hero-grid"><div class="detail-hero-copy"><a class="back-link intro-item" href="/#produtos">← Voltar às experiências</a><div class="detail-tag intro-item"><span>${item.number} / 09</span> ${item.type}</div><h1 class="detail-title intro-item">${item.title}</h1><p class="detail-summary intro-item">${item.summary}</p><div class="detail-actions intro-item"><a class="button button-gold magnetic" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a><a class="text-link" href="#conheca">Conheça por dentro ↓</a></div></div><div class="detail-hero-image intro-item"><img src="${photo(item.photo)}" alt="Viagem e experiências da Patos de Milhas" fetchpriority="high"><span class="detail-image-label">PATOS DE MILHAS · ${item.eyebrow.toUpperCase()}</span></div></div></section>
    <section class="detail-overview section" id="conheca"><div class="container overview-grid"><div><span class="eyebrow reveal">A experiência</span><h2 class="section-title reveal">${item.eyebrow}<em>.</em></h2></div><div><p class="lead reveal">${item.description}</p><div class="overview-note reveal">Conteúdo, disponibilidade e condições de compra devem ser confirmados no canal de inscrição.</div></div></div></section>
    <section class="detail-includes section"><div class="container"><div class="split-heading"><span class="eyebrow reveal">O que está previsto</span><h2 class="section-title reveal">Por dentro da <em>experiência.</em></h2></div><div class="include-grid">${item.highlights.map((line,index)=>`<div class="include-item reveal"><span class="include-number">0${index+1}</span><h3>${line}</h3><span class="include-plus">↗</span></div>`).join('')}</div></div></section>
    <section class="detail-fit section"><div class="container fit-grid"><div class="fit-image reveal"><img src="${photo(item.photo)}" alt="Viagem com a Patos de Milhas" loading="lazy"></div><div class="fit-copy"><span class="eyebrow reveal">Faz sentido para você?</span><h2 class="section-title reveal">É para quem quer <em>ir além.</em></h2><div class="fit-list">${item.forWho.map((line,index)=>`<div class="fit-row reveal"><span>0${index+1}</span><p>${line}</p></div>`).join('')}</div></div></div></section>
    <section class="journey section"><div class="container"><div class="journey-head"><span class="eyebrow reveal">Sua jornada</span><h2 class="section-title reveal">Do interesse à <em>ação.</em></h2></div><div class="journey-grid">${item.steps.map((line,index)=>`<div class="journey-step reveal"><span class="journey-number">0${index+1}</span><p>${line}</p></div>`).join('')}</div></div></section>
    <section class="detail-cta section"><div class="container detail-cta-inner"><span class="eyebrow reveal">Seu próximo passo</span><h2 class="reveal">Pronto para abrir <em>novos caminhos?</em></h2><p class="reveal">Fale com a equipe, confirme as condições atuais e escolha como começar.</p><a class="button button-dark magnetic reveal" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div></section>
    <section class="related section"><div class="container"><div class="related-head"><span class="eyebrow">Continue explorando</span><a class="inline-link" href="/#produtos">Ver todos os produtos <span>↗</span></a></div><div class="related-grid">${products.filter(p=>p.slug!==item.slug).slice(0,3).map(card).join('')}</div></div></section>
  </main>${footer()}${cursor()}`;
}

root.innerHTML = product ? detail(product) : home();

const menuButton = document.querySelector('.menu-toggle');
menuButton?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => document.body.classList.remove('menu-open')));

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(filter => { filter.classList.remove('active'); filter.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed', 'true');
  document.querySelectorAll('.product-grid .product-card').forEach(card => { card.hidden = button.dataset.filter !== 'Todos' && card.dataset.group !== button.dataset.filter; });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}));

const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!mediaMotion && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.intro-item', { opacity:0, y:34, duration:1.05, stagger:0.12, ease:'power3.out', delay:0.15 });
  document.querySelectorAll('.reveal').forEach(el => {
    gsap.from(el, { scrollTrigger:{ trigger:el, start:'top 89%', once:true }, opacity:0, y:34, duration:0.85, ease:'power2.out', clearProps:'transform,opacity' });
  });
  gsap.to('.hero-image-wrap img', { yPercent:11, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true} });
  gsap.to('.quote-image img', { yPercent:8, ease:'none', scrollTrigger:{trigger:'.quote-section', start:'top bottom', end:'bottom top', scrub:true} });
  const cursorElement = document.querySelector('.cursor');
  if (window.matchMedia('(pointer:fine)').matches && cursorElement) {
    document.addEventListener('mousemove', event => { gsap.to('.cursor-dot', { x:event.clientX, y:event.clientY, duration:0.12, ease:'power2.out' }); gsap.to('.cursor-ring', { x:event.clientX, y:event.clientY, duration:0.34, ease:'power2.out' }); cursorElement.classList.add('cursor-visible'); });
    document.querySelectorAll('a, button, summary').forEach(el => { el.addEventListener('mouseenter',()=>cursorElement.classList.add('cursor-hover')); el.addEventListener('mouseleave',()=>cursorElement.classList.remove('cursor-hover')); });
  }
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', event => { const box=el.getBoundingClientRect(); gsap.to(el,{x:(event.clientX-box.left-box.width/2)*0.12,y:(event.clientY-box.top-box.height/2)*0.12,duration:0.3,ease:'power2.out'}); });
    el.addEventListener('mouseleave',()=>gsap.to(el,{x:0,y:0,duration:0.45,ease:'power3.out'}));
  });
}

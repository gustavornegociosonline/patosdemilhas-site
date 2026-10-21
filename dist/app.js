import { products, productHref, contactHref, whatsapp } from './data.js?v=9e73f8e3fd';

const root = document.querySelector('#app');
const slug = location.pathname.match(/^\/produtos\/([^/]+)\/?$/)?.[1];
const product = products.find(item => item.slug === slug);
const arrow = '<span aria-hidden="true">↗</span>';
const contact = whatsapp + '?text=' + encodeURIComponent('Olá! Vim pelo site da Patos de Milhas e gostaria de conhecer os produtos.');
const productPhotos = {
  'arte-das-milhas': 'fundadores-encontro.webp',
  'consultoria-executiva-premium': 'fundadores-consultoria.webp',
  'renovacao-consultoria': 'fundadores-vinho.webp',
  'gestao-de-milhas': 'fundadores-mala.webp',
  'all-accor': 'fundadores-cafe.webp',
  'alerta-de-emissoes': 'fundadores-cidade.webp',
  'milhas-em-primeira-mao': 'fundadores-cafe.webp',
  'alem-das-milhas': 'fundadores-evento.webp',
  'o-ceu-e-o-limite': 'fundadores-encontro.webp',
};
const detailPhoto = item => '/assets/' + (productPhotos[item.slug] || 'fundadores-retrato.webp');

function header() {
  return `<header class="header-shell" id="topo"><div class="site-header">
    <a class="brand" href="/" aria-label="Patos de Milhas, início"><strong>PATOS <span>DE</span> MILHAS</strong><small>Milhas & Aéreas</small></a>
    <nav class="nav" aria-label="Navegação principal">
      <a href="/#sobre">Quem somos</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a>
      <a class="nav-cta" href="${contact}" target="_blank" rel="noopener">Fale com a equipe ${arrow}</a>
    </nav>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid">
    <div><div class="footer-label">PATOS DE MILHAS</div><h2>Descubra o mundo<br>através das milhas.</h2><a class="button button-gold" href="${contact}" target="_blank" rel="noopener">Conversar pelo WhatsApp ${arrow}</a></div>
    <div class="footer-right"><div><span>EXPLORE</span><a href="/">Início</a><a href="/#sobre">Quem somos</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a></div><div><span>CONTATO</span><a href="tel:+5534988865366">(34) 98886-5366</a><a href="https://www.instagram.com/patosdemilhas/" target="_blank" rel="noopener">@patosdemilhas ↗</a></div></div>
  </div><div class="container footer-base"><small>© ${new Date().getFullYear()} Patos de Milhas</small><a href="#topo">Voltar ao topo ↑</a></div></footer>`;
}

function card(item, index) {
  return `<article class="product-card reveal" data-group="${item.group}">
    <a class="product-card-link" href="${productHref(item)}" aria-label="Conhecer ${item.title}">
      <div class="card-top"><span class="card-index">${String(index + 1).padStart(2,'0')}</span><span class="card-type">${item.type}</span></div>
      <div class="card-body"><div class="card-rule"></div><h3>${item.title}</h3><p>${item.summary}</p></div>
      <div class="card-bottom"><span>${item.format}</span><strong>Explorar ${arrow}</strong></div>
    </a>
  </article>`;
}

function home() {
  document.title = 'Patos de Milhas | Cursos, consultoria e milhas';
  document.querySelector('meta[name="description"]').content = 'Conheça Diego e Francielle, os cursos, a consultoria e os grupos da Patos de Milhas.';
  return `${header()}<main>
    <section class="hero photo-section">
      <div class="photo-layer"><img src="/assets/fundadores-retrato.webp" alt="" fetchpriority="high" decoding="async"></div>
      <div class="container hero-content">
        <p class="eyebrow intro-item">PATOS DE MILHAS · CURSOS E CONSULTORIA</p>
        <h1 class="intro-item">Descubra o mundo <span>através das milhas.</span></h1>
        <p class="hero-text intro-item">Aprenda a viajar com milhas, conheça a consultoria e acompanhe oportunidades com a Patos de Milhas.</p>
        <div class="hero-actions intro-item"><a class="button button-gold" href="#produtos">Conhecer os produtos ${arrow}</a><a class="secondary-link" href="#sobre">Conheça Diego e Francielle <span>↓</span></a></div>
      </div>
      <div class="container hero-bottom"><span>Diego e Francielle · Patos de Milhas</span><span>Role para explorar ↓</span></div>
    </section>

    <section class="about photo-section" id="sobre">
      <div class="photo-layer"><img src="/assets/fundadores-mala.webp" alt="" loading="lazy" decoding="async"></div>
      <div class="container about-content">
        <span class="eyebrow reveal" data-motion="left">QUEM SOMOS</span>
        <h2 class="reveal" data-motion="left">Diego, Francielle<br>e a Patos de Milhas.</h2>
        <p class="lead reveal" data-motion="left">Somos Diego e Francielle, pais de duas filhas e amantes de viagens.</p>
        <p class="reveal" data-motion="left">Na Patos de Milhas, compartilhamos conhecimento sobre milhas por meio de cursos, consultoria, gestão e grupos de oportunidades.</p>
        <a class="text-action reveal" data-motion="left" href="#produtos">Conheça os produtos ${arrow}</a>
      </div>
    </section>

    <section class="offer-intro section-grid"><div class="container offer-intro-grid">
      <figure class="offer-photo reveal"><img src="/assets/fundadores-cafe.webp" alt="Diego e Francielle sentados à mesa durante uma viagem" loading="lazy" decoding="async"><figcaption>Diego e Francielle · Patos de Milhas</figcaption></figure>
      <div class="reveal"><span class="eyebrow">APRENDA · PLANEJE · ACOMPANHE</span><h2>Seu caminho no universo das milhas.</h2><p>Aprenda no seu ritmo com os cursos, participe da consultoria, conte com a gestão de milhas ou acompanhe as oportunidades nos grupos VIP.</p><a class="button button-outline" href="#produtos">Explorar os produtos ${arrow}</a></div>
    </div></section>

    <section class="products section-grid" id="produtos"><div class="container">
      <div class="products-heading"><div class="reveal"><span class="eyebrow">CURSOS E SERVIÇOS</span><h2>Conheça os produtos.</h2></div><p class="reveal">Cursos, consultoria, gestão de milhas e grupos de oportunidades. Explore cada produto e veja o que ele inclui.</p></div>
      <div class="filter-bar reveal" role="group" aria-label="Filtrar produtos">
        <button class="filter active" data-filter="Todos" aria-pressed="true">Todos <span>${products.length}</span></button>
        <button class="filter" data-filter="Cursos" aria-pressed="false">Cursos</button>
        <button class="filter" data-filter="Consultoria" aria-pressed="false">Consultoria e gestão</button>
        <button class="filter" data-filter="Grupos" aria-pressed="false">Grupos VIP</button>
      </div>
      <div class="product-grid">${products.map(card).join('')}</div>
    </div></section>

    <section class="premium photo-section"><div class="photo-layer"><img src="/assets/fundadores-consultoria.webp" alt="" loading="lazy" decoding="async"></div><div class="container premium-grid">
      <div class="premium-copy reveal"><span class="eyebrow">CONSULTORIA EXECUTIVA PREMIUM</span><h2>Aprendizado guiado, suporte e troca de experiências.</h2><p>A consultoria reúne encontros online mensais em grupo, material didático e suporte no WhatsApp.</p><a class="button button-gold" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
      <div class="premium-panel reveal" data-motion="right"><span>O QUE ESTÁ INCLUÍDO</span><div><strong>01</strong><p>Encontro online e ao vivo todo mês, em grupo, com duração de 2 horas</p></div><div><strong>02</strong><p>Material Premium Didático</p></div><div><strong>03</strong><p>Suporte e consultoria online no grupo de WhatsApp</p></div></div>
    </div></section>

    <section class="club section-grid" id="clube"><div class="container club-grid">
      <div class="reveal"><span class="eyebrow">CLUBE DE VANTAGENS</span><h2>Um benefício da Consultoria Executiva Premium.</h2></div><div class="reveal"><p>Alunos ativos da Consultoria Executiva Premium têm acesso ao Clube de Vantagens, uma rede de profissionais e estabelecimentos com descontos e consultorias especializadas.</p><a class="text-action" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
    </div></section>
  </main>${footer()}${cursor()}`;
}

function detail(item) {
  document.title = item.title + ' | Patos de Milhas';
  document.querySelector('meta[name="description"]').content = item.summary;
  const action = item.checkout || contactHref(item);
  const actionText = item.checkout ? 'Acessar link de compra' : 'Solicitar link de compra';
  return `${header()}<main class="detail-main">
    <section class="detail-hero photo-section"><div class="photo-layer"><img src="${detailPhoto(item)}" alt="" fetchpriority="high" decoding="async"></div><div class="container detail-hero-content">
      <a class="back-link intro-item" href="/#produtos">← Voltar aos produtos</a>
      <span class="eyebrow intro-item">${item.type.toUpperCase()}</span>
      <h1 class="intro-item">${item.title}</h1>
      <p class="detail-lead intro-item">${item.summary}</p>
      <div class="detail-actions intro-item"><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a><a class="secondary-link" href="#sobre-produto">Conheça por dentro ↓</a></div>
    </div></section>
    <section class="detail-overview section-grid" id="sobre-produto"><div class="container detail-overview-grid"><div class="reveal"><span class="eyebrow">SOBRE O PRODUTO</span><h2>O que você encontra aqui.</h2></div><div class="reveal"><p class="lead">${item.description}</p><div class="meta-pair"><span>FORMATO</span><strong>${item.format}</strong></div><div class="meta-pair"><span>ACESSO</span><strong>${item.access}</strong></div></div></div></section>
    <section class="detail-includes section-grid"><div class="container"><div class="reveal"><span class="eyebrow">CONTEÚDO E BENEFÍCIOS</span><h2>Por dentro da oferta.</h2></div><div class="include-list">${item.highlights.map((line,index)=>`<div class="include-row reveal"><span>${String(index+1).padStart(2,'0')}</span><p>${line}</p></div>`).join('')}</div></div></section>
    <section class="detail-contact section-grid"><div class="container detail-contact-grid"><div class="reveal"><span class="eyebrow">PRÓXIMO PASSO</span><h2>${item.checkout ? 'Acesse a página de compra.' : 'Peça seu link de compra.'}</h2><p>${item.checkout ? 'Confira os detalhes finais da inscrição no checkout.' : 'Converse com a equipe para receber o link de compra e confirmar disponibilidade e condições atuais.'}</p><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div><div class="detail-contact-side reveal"><span>OUTROS PRODUTOS</span><a href="/#produtos">Voltar à vitrine ${arrow}</a></div></div></section>
  </main>${footer()}${cursor()}`;
}

function cursor(){ return '<div class="cursor" aria-hidden="true"><span class="cursor-dot"></span><span class="cursor-ring"></span></div>'; }
root.innerHTML = product ? detail(product) : home();

const menuButton = document.querySelector('.menu-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis;
if (!reducedMotion && window.Lenis && window.gsap && window.ScrollTrigger) {
  lenis = new Lenis({ duration: 1.08, anchors: true, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
}
menuButton?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (lenis) {
    if (open) lenis.stop();
    else lenis.start();
  }
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
  lenis?.start();
}));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(filter => { filter.classList.remove('active'); filter.setAttribute('aria-pressed','false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed','true');
  document.querySelectorAll('.product-grid .product-card').forEach(card => { card.hidden = button.dataset.filter !== 'Todos' && card.dataset.group !== button.dataset.filter; });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}));

if (!reducedMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const compactMotion = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  gsap.from('.intro-item', {
    autoAlpha: 0, y: 24, ...(compactMotion ? {} : { filter: 'blur(6px)' }), duration: 0.7,
    stagger: 0.075, ease: 'power3.out', delay: 0.05, clearProps: 'filter'
  });
  document.querySelectorAll('.reveal').forEach((el, index) => {
    const direction = el.dataset.motion || (el.classList.contains('product-card') ? ['left', 'up', 'right'][index % 3] : ['up', 'left', 'right'][index % 3]);
    const useBlur = !compactMotion && !el.classList.contains('product-card') && !el.classList.contains('include-row');
    const from = {
      autoAlpha: 0, x: direction === 'left' ? -28 : direction === 'right' ? 28 : 0,
      y: direction === 'down' ? -24 : direction === 'up' ? 24 : 0,
      ...(useBlur ? { filter: 'blur(5px)' } : {})
    };
    gsap.fromTo(el, from, {
      autoAlpha: 1, x: 0, y: 0, ...(useBlur ? { filter: 'blur(0px)' } : {}), duration: 0.5,
      ease: 'power3.out', clearProps: 'transform,filter,opacity,visibility',
      scrollTrigger: { trigger: el, start: 'top 105%', once: true }
    });
  });
  if (!compactMotion) document.querySelectorAll('.photo-section').forEach(section => {
    const image = section.querySelector('.photo-layer img');
    if (!image) return;
    gsap.fromTo(image, { yPercent: -2, scale: 1.025 }, {
      yPercent: 2, scale: 1.025, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  });
  if (!compactMotion && document.querySelector('.hero-content')) {
    gsap.to('.hero-content', {
      yPercent: -4, autoAlpha: 0.8, filter: 'blur(2px)', ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'bottom 75%', end: 'bottom top', scrub: 0.8 }
    });
  }
  if (!compactMotion && document.querySelector('.offer-intro h2')) {
    gsap.to('.offer-intro h2', {
      x: -26, ease: 'none',
      scrollTrigger: { trigger: '.offer-intro', start: 'bottom 85%', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.offer-photo', {
      y: 12, ease: 'none',
      scrollTrigger: { trigger: '.offer-intro', start: 'bottom 85%', end: 'bottom top', scrub: 1 }
    });
  }
  if (!compactMotion && document.querySelector('.premium-panel')) {
    gsap.to('.premium-panel', {
      x: 28, y: 12, ease: 'none',
      scrollTrigger: { trigger: '.premium', start: 'bottom 85%', end: 'bottom top', scrub: 1 }
    });
  }
  if (matchMedia('(pointer:fine)').matches) {
    const customCursor=document.querySelector('.cursor');
    const moveDotX = gsap.quickTo('.cursor-dot', 'x', { duration: 0.1, ease: 'power2.out' });
    const moveDotY = gsap.quickTo('.cursor-dot', 'y', { duration: 0.1, ease: 'power2.out' });
    const moveRingX = gsap.quickTo('.cursor-ring', 'x', { duration: 0.28, ease: 'power2.out' });
    const moveRingY = gsap.quickTo('.cursor-ring', 'y', { duration: 0.28, ease: 'power2.out' });
    document.addEventListener('mousemove',event=>{
      moveDotX(event.clientX);
      moveDotY(event.clientY);
      moveRingX(event.clientX);
      moveRingY(event.clientY);
      customCursor.classList.add('visible');
    });
    document.querySelectorAll('a,button').forEach(el=>{
      el.addEventListener('mouseenter',()=>customCursor.classList.add('active'));
      el.addEventListener('mouseleave',()=>customCursor.classList.remove('active'));
    });
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}


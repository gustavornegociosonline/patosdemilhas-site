import { products, productHref, contactHref, whatsapp } from './data.js?v=6b69f8d0ce';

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
const logo = `<span class="brand-mark"><img src="/assets/mascote-patos-de-milhas.webp" alt="" width="48" height="48"></span><span class="brand-name"><strong>PATOS DE MILHAS</strong><small>MILHAS AÉREAS</small></span>`;

function header() {
  return `<header class="header-shell" id="topo"><div class="site-header">
    <a class="brand" href="/" aria-label="Patos de Milhas, início">${logo}</a>
    <nav class="nav" aria-label="Navegação principal">
      <a href="/#sobre">Quem somos</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a>
      <a class="nav-cta" href="${contact}" target="_blank" rel="noopener">Fale com a equipe ${arrow}</a>
    </nav>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid">
    <div><div class="footer-label">PATOS DE MILHAS / PRÓXIMO PASSO</div><h2>Seu próximo destino começa com conhecimento.</h2><a class="button button-gold" href="${contact}" target="_blank" rel="noopener">Conversar pelo WhatsApp ${arrow}</a></div>
    <div class="footer-right"><div><span>EXPLORE</span><a href="/">Início</a><a href="/#sobre">Quem somos</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a></div><div><span>CONTATO</span><a href="tel:+5534988865366">(34) 98886-5366</a><a href="https://www.instagram.com/patosdemilhas/" target="_blank" rel="noopener">@patosdemilhas ↗</a></div></div>
  </div><div class="container footer-base"><a class="brand" href="/" aria-label="Patos de Milhas, início">${logo}</a><small>© ${new Date().getFullYear()} Patos de Milhas</small><a href="#topo">Voltar ao topo ↑</a></div></footer>`;
}

function card(item, index) {
  return `<article class="product-card reveal" data-group="${item.group}">
    <a class="product-card-link" href="${productHref(item)}" aria-label="Conhecer ${item.title}">
      <span class="card-index">${String(index + 1).padStart(2,'0')}</span>
      <span class="card-photo"><img src="${detailPhoto(item)}" alt="" loading="lazy" decoding="async"></span>
      <span class="card-copy"><small>${item.type} / ${item.format}</small><strong>${item.title}</strong><span>${item.summary}</span></span>
      <span class="card-arrow" aria-hidden="true">↗</span>
    </a>
  </article>`;
}

function home() {
  document.title = 'Patos de Milhas | Cursos, consultoria e milhas';
  document.querySelector('meta[name="description"]').content = 'Conheça Diego e Francielle, os cursos, a consultoria e os grupos da Patos de Milhas.';
  return `${header()}<main>
    <section class="hero photo-section">
      <div class="container hero-grid"><div class="hero-content">
        <span class="section-number intro-item">01 / UMA NOVA FORMA DE VIAJAR</span>
        <p class="eyebrow intro-item">COM DIEGO E FRANCIELLE</p>
        <h1 class="intro-item">Descubra o mundo <em>através das milhas.</em></h1>
        <p class="hero-text intro-item">Cursos, consultoria e oportunidades para transformar conhecimento sobre milhas em novas possibilidades de viagem.</p>
        <div class="hero-actions intro-item"><a class="button button-gold" href="#produtos">Explore os produtos ${arrow}</a><a class="secondary-link" href="#sobre">Conheça a Patos de Milhas <span>↓</span></a></div>
      </div><figure class="hero-visual"><img src="/assets/fundadores-retrato.webp" alt="Diego e Francielle, fundadores da Patos de Milhas" fetchpriority="high" decoding="async"><figcaption><span>OS FUNDADORES</span><strong>Diego & Francielle</strong></figcaption></figure></div>
      <div class="container hero-bottom"><span>PATOS DE MILHAS · CURSOS E CONSULTORIA</span><span>ROLE PARA DESCOBRIR ↓</span></div>
    </section>
    <div class="path-strip" aria-label="Áreas de atuação"><div class="container"><span>APRENDA</span><i></i><span>PLANEJE</span><i></i><span>VIAJE</span><i></i><span>COMPARTILHE</span></div></div>

    <section class="about section-space" id="sobre"><div class="container about-grid">
      <figure class="about-photo reveal" data-motion="left"><img src="/assets/fundadores-mala.webp" alt="Diego e Francielle com uma mala de viagem" loading="lazy" decoding="async"><figcaption>DIEGO & FRANCIELLE</figcaption></figure>
      <div class="about-copy"><span class="section-number reveal">02 / QUEM SOMOS</span><p class="eyebrow reveal">A PATOS DE MILHAS</p><h2 class="reveal">A experiência de viajar começa <em>muito antes do embarque.</em></h2><p class="lead reveal">Somos Diego e Francielle, pais de duas filhas e amantes de viagens.</p><p class="reveal">Na Patos de Milhas, compartilhamos conhecimento sobre milhas por meio de cursos, consultoria, gestão e grupos de oportunidades.</p><a class="text-action reveal" href="#produtos">Conheça nossos produtos ${arrow}</a></div>
    </div></section>

    <section class="offer-intro section-space"><div class="container"><div class="section-heading reveal"><span class="section-number">03 / CAMINHOS POSSÍVEIS</span><div><p class="eyebrow">ESCOLHA SEU CAMINHO</p><h2>O universo das milhas <em>tem mais de uma porta de entrada.</em></h2></div></div>
      <div class="ways-grid"><a class="way reveal" href="#produtos"><span>01 / APRENDER</span><h3>Cursos</h3><p>Aulas gravadas ou experiências presenciais para estudar e colocar o conhecimento em prática.</p><strong>Ver cursos ↗</strong></a><a class="way reveal" href="/produtos/consultoria-executiva-premium/"><span>02 / TER ACOMPANHAMENTO</span><h3>Consultoria e gestão</h3><p>Orientação em grupo ou gestão das suas milhas, conforme a forma de acompanhamento que você procura.</p><strong>Conhecer as opções ↗</strong></a><a class="way reveal" href="#produtos"><span>03 / ACOMPANHAR</span><h3>Grupos VIP</h3><p>Informações selecionadas sobre oportunidades de emissão e sobre o mercado de milhas.</p><strong>Explorar grupos ↗</strong></a></div>
    </div></section>

    <section class="feature section-space"><div class="container feature-grid"><div class="feature-copy reveal"><span class="section-number">04 / CURSO EM DESTAQUE</span><p class="eyebrow">A A.R.T.E DAS MILHAS</p><h2>Aprender no seu ritmo. <em>Aplicar no seu caminho.</em></h2><p>Um curso gravado em módulos claros e objetivos para quem quer aprender a lucrar ou viajar com milhas sem perder tempo.</p><div class="feature-meta"><span>ONLINE E GRAVADO</span><span>ACESSO POR 3 MESES</span></div><a class="button button-dark" href="/produtos/arte-das-milhas/">Conhecer o curso ${arrow}</a></div><figure class="feature-photo reveal" data-motion="right"><img src="/assets/fundadores-cafe.webp" alt="Diego e Francielle durante uma viagem" loading="lazy" decoding="async"><figcaption>CONHECIMENTO PARA IR MAIS LONGE</figcaption></figure></div></section>

    <section class="products section-space" id="produtos"><div class="container">
      <div class="section-heading reveal"><span class="section-number">05 / O QUE OFERECEMOS</span><div><p class="eyebrow">CURSOS E SERVIÇOS</p><h2>Encontre o formato <em>certo para você.</em></h2><p>Explore cada produto para ver conteúdo, formato e benefícios.</p></div></div>
      <div class="filter-bar reveal" role="group" aria-label="Filtrar produtos">
        <button class="filter active" data-filter="Todos" aria-pressed="true">Todos <span>${products.length}</span></button>
        <button class="filter" data-filter="Cursos" aria-pressed="false">Cursos</button>
        <button class="filter" data-filter="Consultoria" aria-pressed="false">Consultoria e gestão</button>
        <button class="filter" data-filter="Grupos" aria-pressed="false">Grupos VIP</button>
      </div>
      <div class="product-grid">${products.map(card).join('')}</div>
    </div></section>

    <section class="premium photo-section"><div class="photo-layer"><img src="/assets/fundadores-consultoria.webp" alt="" loading="lazy" decoding="async"></div><div class="container premium-grid">
      <div class="premium-copy reveal"><span class="section-number">06 / CONSULTORIA EXECUTIVA PREMIUM</span><p class="eyebrow">APRENDIZADO COM ACOMPANHAMENTO</p><h2>Estratégia, suporte e <em>troca de experiências.</em></h2><p>A consultoria reúne encontros online mensais em grupo, material didático e suporte no WhatsApp.</p><a class="button button-gold" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
      <div class="premium-panel reveal" data-motion="right"><span>O QUE ESTÁ INCLUÍDO</span><div><strong>01</strong><p>Encontro online e ao vivo todo mês, em grupo, com duração de 2 horas</p></div><div><strong>02</strong><p>Material Premium Didático</p></div><div><strong>03</strong><p>Suporte e consultoria online no grupo de WhatsApp</p></div></div>
    </div></section>

    <section class="club section-space" id="clube"><div class="container club-grid">
      <div class="reveal"><span class="section-number">07 / CLUBE DE VANTAGENS</span><p class="eyebrow">BENEFÍCIO PARA ALUNOS ATIVOS</p><h2>Mais conexões. <em>Mais possibilidades.</em></h2></div><div class="reveal"><p>Alunos ativos da Consultoria Executiva Premium têm acesso ao Clube de Vantagens, uma rede de profissionais e estabelecimentos com descontos e consultorias especializadas.</p><a class="button button-dark" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
    </div></section>
  </main>${footer()}`;
}

function detail(item) {
  document.title = item.title + ' | Patos de Milhas';
  document.querySelector('meta[name="description"]').content = item.summary;
  const action = item.checkout || contactHref(item);
  const actionText = item.checkout ? 'Acessar link de compra' : 'Solicitar link de compra';
  return `${header()}<main class="detail-main">
    <section class="detail-hero photo-section"><div class="container detail-hero-grid"><div class="detail-hero-content">
      <a class="back-link intro-item" href="/#produtos">← Voltar aos produtos</a>
      <span class="eyebrow intro-item">${item.type.toUpperCase()}</span>
      <h1 class="intro-item">${item.title}</h1>
      <p class="detail-lead intro-item">${item.summary}</p>
      <div class="detail-actions intro-item"><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a><a class="secondary-link" href="#sobre-produto">Conheça por dentro ↓</a></div>
    </div><figure class="detail-visual"><img src="${detailPhoto(item)}" alt="Diego e Francielle, da Patos de Milhas" fetchpriority="high" decoding="async"><figcaption>PATOS DE MILHAS / ${item.type.toUpperCase()}</figcaption></figure></div></section>
    <section class="detail-overview section-space" id="sobre-produto"><div class="container detail-overview-grid"><div class="reveal"><span class="section-number">01 / SOBRE O PRODUTO</span><p class="eyebrow">O QUE VOCÊ VAI ENCONTRAR</p><h2>Uma proposta feita para <em>o seu momento.</em></h2></div><div class="reveal"><p class="lead">${item.description}</p><div class="meta-pair"><span>FORMATO</span><strong>${item.format}</strong></div><div class="meta-pair"><span>ACESSO</span><strong>${item.access}</strong></div></div></div></section>
    <section class="detail-includes section-space"><div class="container"><div class="section-heading reveal"><span class="section-number">02 / CONTEÚDO E BENEFÍCIOS</span><div><p class="eyebrow">POR DENTRO DA OFERTA</p><h2>O que faz parte <em>da experiência.</em></h2></div></div><div class="include-list">${item.highlights.map((line,index)=>`<div class="include-row reveal"><span>${String(index+1).padStart(2,'0')}</span><p>${line}</p><b>↗</b></div>`).join('')}</div></div></section>
    <section class="detail-contact section-space"><div class="container detail-contact-grid"><div class="reveal"><span class="section-number">03 / PRÓXIMO PASSO</span><h2>${item.checkout ? 'Seu próximo passo começa aqui.' : 'Converse com a equipe.'}</h2><p>${item.checkout ? 'Confira os detalhes finais da inscrição na página de compra.' : 'Peça o link de compra e confirme disponibilidade e condições atuais.'}</p><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div><div class="detail-contact-side reveal"><span>CONTINUE EXPLORANDO</span><a href="/#produtos">Ver todos os produtos ${arrow}</a></div></div></section>
  </main>${footer()}`;
}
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
  gsap.from('.intro-item', { autoAlpha: 0, y: 22, duration: 0.62, stagger: 0.06, ease: 'power3.out', delay: 0.04 });
  document.querySelectorAll('.reveal').forEach((el, index) => {
    const direction = el.dataset.motion || (index % 2 ? 'right' : 'left');
    gsap.fromTo(el, { autoAlpha: 0, x: compactMotion ? 0 : direction === 'left' ? -24 : 24, y: compactMotion ? 18 : 0 }, {
      autoAlpha: 1, x: 0, y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: el, start: 'top 108%', once: true }
    });
  });
  if (!compactMotion) document.querySelectorAll('.premium.photo-section').forEach(section => {
    const image = section.querySelector('.photo-layer img');
    if (!image) return;
    gsap.fromTo(image, { yPercent: -2, scale: 1.03 }, {
      yPercent: 2, scale: 1.03, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  });
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}


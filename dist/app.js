import { products, productHref, contactHref, whatsapp } from './data.js?v=dedeb1fd24';

const root = document.querySelector('#app');
const slug = location.pathname.match(/^\/produtos\/([^/]+)\/?$/)?.[1];
const product = products.find(item => item.slug === slug);
const arrow = '<span aria-hidden="true">↗</span>';
const contact = whatsapp + '?text=' + encodeURIComponent('Olá! Vim pelo site da Patos de Milhas e gostaria de conhecer os produtos.');
const productPhotos = {
  'arte-das-milhas': 'curso-arte-milhas.webp',
  'consultoria-executiva-premium': 'curso-consultoria.webp',
  'renovacao-consultoria': 'travel-experiencia.webp',
  'gestao-de-milhas': 'curso-gestao-milhas.webp',
  'all-accor': 'curso-all-accor.webp',
  'alerta-de-emissoes': 'grupo-alerta-emissoes.webp',
  'milhas-em-primeira-mao': 'grupo-alerta-emissoes.webp',
  'alem-das-milhas': 'curso-alem-das-milhas.webp',
  'o-ceu-e-o-limite': 'curso-ceu-limite.webp',
};
const photo = item => '/assets/' + (productPhotos[item.slug] || 'fundadores-retrato.webp');
function flightDivider() {
  return `<div class="flight-divider" aria-hidden="true"><svg class="flight-route" viewBox="0 0 1000 120" preserveAspectRatio="none"><path class="flight-route__path" d="M 64 74 C 205 18, 280 110, 420 66 S 650 18, 780 61 S 880 98, 936 42" /></svg><svg class="scroll-plane" viewBox="0 0 42 42"><path d="M21 2.4c-.95 0-1.7.76-1.7 1.7v9.15L5.2 20.7v3.1l14.1-3.3v8.8l-4.4 3.05v2.45l6.1-1.55 6.1 1.55v-2.45l-4.4-3.05v-8.8l14.1 3.3v-3.1L22.7 13.25V4.1c0-.94-.75-1.7-1.7-1.7Z"/></svg></div>`;
}

function header() {
  return `<header class="header-shell" id="topo"><div class="site-header">
    <a class="brand" href="/" aria-label="Patos de Milhas, início"><img src="/assets/mascote-patos-de-milhas.webp" alt=""><strong>PATOS <span>DE</span> MILHAS</strong></a>
    <nav class="nav" aria-label="Navegação principal"><a href="/#sobre">Quem somos</a><a href="/#caminhos">Como funciona</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a><a class="nav-cta" href="${contact}" target="_blank" rel="noopener">Fale com a equipe ${arrow}</a></nav>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid"><div><span class="footer-label">PATOS DE MILHAS</span><h2>O mundo está mais perto do que você imagina.</h2><a class="button button-gold" href="${contact}" target="_blank" rel="noopener">Conversar pelo WhatsApp ${arrow}</a></div><div class="footer-right"><div><span>EXPLORE</span><a href="/">Início</a><a href="/#sobre">Quem somos</a><a href="/#produtos">Cursos e serviços</a><a href="/#clube">Clube de Vantagens</a></div><div><span>CONTATO</span><a href="tel:+5534988865366">(34) 98886-5366</a><a href="https://www.instagram.com/patosdemilhas/" target="_blank" rel="noopener">@patosdemilhas ↗</a></div></div></div><div class="container footer-base"><small>© ${new Date().getFullYear()} Patos de Milhas</small><a href="#topo">Voltar ao topo ↑</a></div></footer>`;
}

function card(item, index) {
  return `<article class="product-card reveal" data-group="${item.group}"><a href="${productHref(item)}" aria-label="Conhecer ${item.title}"><div class="product-photo"><img src="${photo(item)}" alt="" loading="lazy" decoding="async"><span>${String(index + 1).padStart(2, '0')} / ${item.type}</span></div><div class="product-info"><h3>${item.title}</h3><p>${item.summary}</p><div class="product-bottom"><span>${item.format}</span><strong>Conhecer ${arrow}</strong></div></div></a></article>`;
}

const testimonials = [
  { name: 'Aline Estefane', label: 'Aluna dos cursos', quote: 'Indico a Patos de Milhas de olhos fechados. Um dos melhores investimentos que já fiz. Diego e Francielle são extremamente atenciosos e competentes, transmitem confiança e conhecimento, além de oferecer todo o suporte necessário.' },
  { name: 'Chrystian & Gabriela', label: 'Alunos da mentoria', quote: 'Após alguns meses conseguimos dobrar a nossa pontuação que gastamos 2 anos para adquirir. Acumular milhas vai muito além de ter um bom cartão: é saber a hora certa de fazer as compras e aproveitar as promoções bonificadas.' },
  { name: 'Layze Melo', label: 'Aluna do curso de milhas', quote: 'A Patos de Milhas me proporcionou uma experiência diferente, desmistificou essa crença e me ensinou de uma forma descomplicada o amplo mundo das milhas e os benefícios que ele pode me proporcionar.' },
  { name: 'André, Poliana & Laura', label: 'Alunos dos cursos', quote: 'Em menos de duas semanas, por intermédio dos cursos, já foi possível começarmos a emitir passagens com condições muito abaixo das tabelas de mercado, podendo chegar a custo zero.' },
  { name: 'Bruna', label: 'Aluna do curso de milhas', quote: 'Fiz o curso em outubro e, de verdade, foi o melhor investimento que fiz na vida! O suporte no grupo é extraordinário: sempre conectados, respondendo com agilidade e nos atualizando de tudo.' },
];

function testimonialCard(item) {
  return `<article class="testimonial-card"><span class="testimonial-mark" aria-hidden="true">“</span><blockquote>${item.quote}</blockquote><div class="testimonial-author"><span class="testimonial-avatar" aria-hidden="true">${item.name.split(/[ &]/).filter(Boolean).map(part => part[0]).slice(0, 2).join('')}</span><span><strong>${item.name}</strong><small>${item.label}</small></span></div><span class="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</span></article>`;
}

function home() {
  document.title = 'Patos de Milhas | Cursos, consultoria e milhas';
  document.querySelector('meta[name="description"]').content = 'Conheça Diego e Francielle, os cursos, a consultoria e os grupos da Patos de Milhas.';
  return `${header()}<main>
    <section class="sky-hero" aria-labelledby="hero-title"><div class="sky-bg sky-bg-home" aria-hidden="true"></div><div class="container hero-grid"><div class="hero-copy"><h1 class="intro-item" id="hero-title">O mundo fica mais perto <em>com as milhas certas.</em></h1><p class="intro-item">Cursos, consultoria e oportunidades para transformar conhecimento sobre milhas em novas possibilidades de viagem.</p><div class="hero-actions intro-item"><a class="button button-gold" href="#produtos">Conhecer os produtos ${arrow}</a><a class="button button-glass" href="#sobre">Conheça a Patos de Milhas <span aria-hidden="true">↓</span></a></div></div></div></section>

    <section class="flight-intro" id="sobre">${flightDivider()}<div class="container flight-grid"><div class="flight-copy reveal" data-motion="left"><span class="pill pill-light"><span class="pill-icon" aria-hidden="true">✈</span> UMA NOVA FORMA DE VIAJAR</span><h2>O próximo destino começa <em>muito antes do embarque.</em></h2><p>Somos Diego e Francielle, pais de duas filhas e amantes de viagens. Na Patos de Milhas, compartilhamos conhecimento por meio de cursos, consultoria, gestão de milhas e grupos de oportunidades.</p><a class="button button-dark" href="#caminhos">Descubra seu caminho ${arrow}</a></div><div class="flight-art" aria-hidden="true"><img class="flight-photo" src="/assets/aeroporto-pexels-kelly.webp" alt=""></div></div></section>

    <section class="travel-story" aria-labelledby="travel-story-title"><div class="container travel-story-heading reveal"><span class="pill pill-light">VIAGENS QUE VIRAM HISTÓRIA</span><h2 id="travel-story-title">A próxima lembrança <em>começa com um plano.</em></h2><p>Deslize pela jornada: conhecimento, escolhas inteligentes e mais espaço para viver cada destino.</p></div><div class="travel-story-stage"><div class="travel-story-track">
      <article class="travel-story-card"><img src="/assets/travel-experiencia.webp" alt="Casal caminhando pelo aeroporto em direção ao embarque" loading="lazy" decoding="async"><div class="travel-story-card__shade"></div><div class="travel-story-card__copy"><span>01 — O PRIMEIRO PASSO</span><h3>Entender as milhas<br><em>muda o jeito de planejar.</em></h3><p>Aprenda a transformar pontos e oportunidades em escolhas melhores.</p></div></article>
      <article class="travel-story-card"><img src="/assets/fundadores-cidade.webp" alt="Diego e Francielle explorando uma cidade durante uma viagem" loading="lazy" decoding="async"><div class="travel-story-card__shade"></div><div class="travel-story-card__copy"><span>02 — O CAMINHO</span><h3>Mais possibilidades<br><em>para chegar mais longe.</em></h3><p>Planeje cada etapa com estratégia, informação e tranquilidade.</p></div></article>
      <article class="travel-story-card"><img src="/assets/fundadores-cafe.webp" alt="Diego e Francielle aproveitando uma pausa em uma viagem" loading="lazy" decoding="async"><div class="travel-story-card__shade"></div><div class="travel-story-card__copy"><span>03 — A LEMBRANÇA</span><h3>Viajar melhor é<br><em>viver o destino.</em></h3><p>O valor da viagem está também nos momentos que você leva com você.</p></div></article>
    </div><div class="travel-story-progress" aria-hidden="true"><span>01</span><i><b></b></i><span>03</span></div></div></section>

    <section class="testimonials" aria-labelledby="testimonials-title"><div class="container testimonials-heading"><span class="pill pill-light">QUEM VIAJOU COM A GENTE</span><h2 id="testimonials-title">Histórias que <em>inspiram novas viagens.</em></h2><p>Palavras de quem já começou a aproveitar melhor o universo das milhas.</p></div><div class="testimonial-marquee" role="region" aria-label="Depoimentos de alunos. A faixa se move continuamente; passe o cursor ou foque um card para pausar."><div class="testimonial-track"><div class="testimonial-set">${testimonials.map(testimonialCard).join('')}</div><div class="testimonial-set" aria-hidden="true">${testimonials.map(testimonialCard).join('')}</div></div></div></section>

    <section class="window-journey" aria-labelledby="window-journey-title"><div class="window-journey__sticky"><div class="window-journey__sky" aria-hidden="true"><img class="window-cloud window-cloud--left" src="/assets/nuvem-1-1024x506.webp" alt=""><img class="window-cloud window-cloud--right" src="/assets/nuvem-1024x635.webp" alt=""></div><div class="plane-window__portal" aria-hidden="true"><div class="plane-window__view"></div></div><div class="plane-window__frame" aria-hidden="true"><span></span></div><div class="plane-window__copy"><span class="pill">O PRÓXIMO DESTINO</span><h2 id="window-journey-title">O mundo fica mais perto <em>quando você sabe como chegar.</em></h2><p>Descubra cursos, consultoria e oportunidades para planejar sua próxima viagem com mais estratégia.</p><a class="button button-gold" href="#produtos">Encontrar meu caminho ${arrow}</a></div><div class="window-journey__hint" aria-hidden="true"><span>CONTINUE DESCENDO</span><i>↓</i></div></div></section>

    <section class="pathways" id="caminhos"><div class="container"><div class="section-heading reveal"><span class="pill pill-light">SIMPLES DE COMEÇAR</span><h2>Escolha a forma de <em>seguir viagem.</em></h2><p>Há diferentes maneiras de aproveitar o universo das milhas. Encontre a que faz sentido para o seu momento.</p></div><div class="pathway-grid"><a class="pathway reveal" href="#produtos"><span>01 / APRENDER</span><div class="path-icon" aria-hidden="true">↗</div><h3>Cursos</h3><p>Aulas gravadas e experiências presenciais para estudar e aplicar o conhecimento.</p><strong>Ver cursos ↗</strong></a><a class="pathway reveal" href="/produtos/consultoria-executiva-premium/"><span>02 / TER ACOMPANHAMENTO</span><div class="path-icon" aria-hidden="true">✧</div><h3>Consultoria e gestão</h3><p>Orientação em grupo ou gestão das suas milhas, conforme a forma de apoio que você procura.</p><strong>Conhecer opções ↗</strong></a><a class="pathway reveal" href="#produtos"><span>03 / ACOMPANHAR</span><div class="path-icon" aria-hidden="true">✈</div><h3>Grupos VIP</h3><p>Informações selecionadas e oportunidades para acompanhar no seu dia a dia.</p><strong>Ver grupos ↗</strong></a></div></div></section>

    <section class="products-sky" id="produtos"><div class="products-bg" aria-hidden="true"></div><img class="product-cloud product-cloud-one" src="/assets/nuvem-1-1024x506.webp" alt="" aria-hidden="true"><img class="product-cloud product-cloud-two" src="/assets/nuvem-1024x635.webp" alt="" aria-hidden="true"><div class="container products-inner"><div class="products-heading reveal"><span class="pill">CURSOS E SERVIÇOS</span><h2>Seu próximo destino <em>começa aqui.</em></h2><p>Explore as opções da Patos de Milhas. Cada página explica o formato, o conteúdo e o próximo passo para participar.</p></div><div class="filter-bar reveal" role="group" aria-label="Filtrar produtos"><button class="filter active" data-filter="Todos" aria-pressed="true">Todos <span>${products.length}</span></button><button class="filter" data-filter="Cursos" aria-pressed="false">Cursos</button><button class="filter" data-filter="Consultoria" aria-pressed="false">Consultoria e gestão</button><button class="filter" data-filter="Grupos" aria-pressed="false">Grupos VIP</button></div><div class="product-grid">${products.map(card).join('')}</div></div></section>

    <section class="premium-feature"><div class="container premium-grid"><div class="premium-copy reveal"><span class="pill pill-light">CONSULTORIA EXECUTIVA PREMIUM</span><h2>Aprendizado guiado para <em>ir mais longe.</em></h2><p>A consultoria reúne encontros online mensais em grupo, material didático e suporte no WhatsApp. É um espaço para aprender, tirar dúvidas e trocar experiências.</p><a class="button button-dark" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div><div class="premium-photo reveal" data-motion="right"><img src="/assets/curso-consultoria.webp" alt="Encontro online de consultoria sobre planejamento de milhas" loading="lazy" decoding="async"><div class="premium-note"><span>CONSULTORIA EXECUTIVA PREMIUM</span><strong>Aprenda com acompanhamento</strong></div></div></div></section>

    <section class="club" id="clube"><div class="container club-grid"><div class="reveal"><span class="pill">CLUBE DE VANTAGENS</span><h2>Mais benefícios <em>em cada etapa.</em></h2></div><div class="reveal"><p>Alunos ativos da Consultoria Executiva Premium têm acesso ao Clube de Vantagens, uma rede de profissionais e estabelecimentos com descontos e consultorias especializadas.</p><a class="button button-gold" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div></div></section>
  </main>${footer()}`;
}

function detail(item) {
  document.title = item.title + ' | Patos de Milhas';
  document.querySelector('meta[name="description"]').content = item.summary;
  const action = item.checkout || contactHref(item);
  const actionText = item.checkout ? 'Ver oferta e inscrição' : 'Consultar condições';
  const prices = item.offer.pix || item.offer.card
    ? `<div class="offer-prices">${item.offer.pix ? `<div class="offer-price"><span>PIX</span><strong>${item.offer.pix}</strong></div>` : ''}${item.offer.card ? `<div class="offer-price"><span>CARTÃO</span><strong>${item.offer.card}</strong></div>` : ''}</div>`
    : `<div class="offer-price offer-price--consult"><span>VALORES E DISPONIBILIDADE</span><strong>${item.offer.priceLabel}</strong></div>`;
  const testimonialsBlock = `<section class="testimonials detail-testimonials" aria-labelledby="product-testimonials-title"><div class="container testimonials-heading"><span class="pill pill-light">EXPERIÊNCIAS DE ALUNOS</span><h2 id="product-testimonials-title">O que alunos contam sobre <em>a Patos de Milhas.</em></h2><p>Relatos de participantes dos cursos e da mentoria, compartilhados pelos próprios alunos.</p></div><div class="testimonial-marquee" role="region" aria-label="Depoimentos de alunos. A faixa se move continuamente; passe o cursor ou foque um card para pausar."><div class="testimonial-track"><div class="testimonial-set">${testimonials.map(testimonialCard).join('')}</div><div class="testimonial-set" aria-hidden="true">${testimonials.map(testimonialCard).join('')}</div></div></div></section>`;
  return `${header()}<main class="detail-main detail-page detail-page--${item.slug}">
    <section class="detail-hero"><div class="sky-bg" aria-hidden="true" style="--detail-image:url('${photo(item)}')"></div><div class="container detail-grid"><div class="detail-copy"><a class="back-link intro-item" href="/#produtos">← Voltar aos produtos</a><span class="pill intro-item">${item.type.toUpperCase()}</span><h1 class="intro-item">${item.headline}</h1><p class="intro-item">${item.summary}</p><div class="detail-actions intro-item"><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a><a class="button button-glass" href="#oferta">Ver o que está incluído <span aria-hidden="true">↓</span></a></div><div class="detail-hero-facts intro-item"><span>${item.format}</span><span>${item.access}</span></div></div></div><span class="detail-hero-index" aria-hidden="true">PATOS DE MILHAS · ${item.type.toUpperCase()}</span></section>
    <section class="detail-overview" id="sobre-produto"><div class="container detail-overview-grid"><div class="reveal"><span class="pill pill-light">SOBRE A EXPERIÊNCIA</span><h2>Um caminho pensado para <em>seu próximo passo.</em></h2><p class="detail-audience"><strong>Faz sentido para:</strong> ${item.audience}</p></div><div class="reveal"><p class="lead">${item.description}</p><div class="meta-pair"><span>FORMATO</span><strong>${item.format}</strong></div><div class="meta-pair"><span>ACESSO</span><strong>${item.access}</strong></div></div></div></section>
    <section class="detail-benefits"><div class="container"><div class="detail-section-heading reveal"><span class="pill">POR QUE ESCOLHER</span><h2>Aprendizado e apoio que <em>fazem diferença.</em></h2></div><div class="detail-benefit-grid">${item.benefits.map(([title, text], index) => `<article class="detail-benefit reveal"><span class="detail-benefit-number">${String(index + 1).padStart(2, '0')}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div></div></section>
    <section class="detail-includes" id="conteudo"><div class="container"><div class="detail-section-heading reveal"><span class="pill pill-light">O QUE ESTÁ INCLUÍDO</span><h2>Por dentro da <em>experiência.</em></h2><p>Confira os itens apresentados para esta oferta e tire suas dúvidas com a equipe antes de contratar.</p></div><div class="include-grid">${item.inside.map((line,index)=>`<article class="include-card reveal"><span>${String(index+1).padStart(2,'0')}</span><p>${line}</p></article>`).join('')}</div></div></section>
    ${testimonialsBlock}
    <section class="detail-offer" id="oferta"><div class="container detail-offer-grid"><div class="detail-offer-copy reveal"><span class="pill pill-light">PRÓXIMO PASSO</span><h2>${item.offer.title}</h2><p>${item.offer.note}</p><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div><div class="offer-card reveal"><span class="offer-card-label">${item.title}</span><h3>${item.offer.priceLabel}</h3>${prices}<p class="offer-note">${item.offer.note}</p><a class="offer-link" href="${action}" target="_blank" rel="noopener">${item.checkout ? 'Ir para o checkout' : 'Receber informações no WhatsApp'} ${arrow}</a></div></div></section>
    <section class="detail-policy"><div class="container detail-policy-inner reveal"><span class="policy-icon" aria-hidden="true">✓</span><div><span class="pill">GARANTIA E TRANSPARÊNCIA</span><h2>Saiba as condições antes de decidir.</h2><p>As regras de garantia, cancelamento e acesso variam conforme a oferta. Consulte os termos no checkout ou peça à equipe as condições atualizadas por escrito antes de concluir a compra.</p></div></div></section>
    <section class="detail-faq" id="duvidas"><div class="container detail-faq-grid"><div class="detail-section-heading reveal"><span class="pill">DÚVIDAS FREQUENTES</span><h2>Antes de <em>seguir viagem.</em></h2><p>Se ainda restar alguma dúvida, fale com a equipe pelo WhatsApp.</p><a class="text-action" href="${contactHref(item)}" target="_blank" rel="noopener">Tirar uma dúvida ${arrow}</a></div><div class="faq-list reveal">${item.faqs.map(([question, answer], index) => `<details class="faq-item" ${index === 0 ? 'open' : ''}><summary>${question}<span aria-hidden="true">+</span></summary><p>${answer}</p></details>`).join('')}</div></div></section>
    <section class="detail-contact"><div class="container detail-contact-grid"><div class="reveal"><span class="pill">FALE COM A EQUIPE</span><h2>Seu próximo passo começa com uma conversa.</h2><p>Confirme disponibilidade, conteúdo, investimento e condições vigentes antes de se inscrever.</p><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div><div class="detail-contact-side reveal"><span>CONTINUE EXPLORANDO</span><a href="/#produtos">Ver outros produtos ${arrow}</a><a href="/#sobre">Conhecer a Patos de Milhas ${arrow}</a></div></div></section></main>${footer()}`;
}

root.innerHTML = product ? detail(product) : home();
const menuButton = document.querySelector('.menu-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pageRoot = document.documentElement;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const pageLoaded = document.readyState === 'complete'
  ? Promise.resolve()
  : new Promise(resolve => window.addEventListener('load', resolve, { once: true }));

if (reducedMotion) {
  pageRoot.classList.remove('is-preloading', 'incoming-transition');
} else if (pageRoot.classList.contains('incoming-transition')) {
  Promise.race([pageLoaded, wait(1800)]).then(() => {
    pageRoot.classList.add('is-entering');
    setTimeout(() => pageRoot.classList.remove('incoming-transition', 'is-entering'), 1050);
  });
} else {
  Promise.all([wait(500), Promise.race([pageLoaded, wait(1800)])]).then(() => {
    pageRoot.classList.add('is-ready');
    setTimeout(() => pageRoot.classList.remove('is-preloading', 'is-ready'), 380);
  });
}

let navigating = false;
document.addEventListener('click', event => {
  if (reducedMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin || !/^https?:$/.test(destination.protocol)) return;
  if (destination.pathname === location.pathname && destination.search === location.search) return;
  event.preventDefault();
  if (navigating) return;
  navigating = true;
  try { sessionStorage.setItem('patos:page-transition', '1'); } catch (_) {}
  pageRoot.classList.add('is-transitioning');
  lenis?.stop();
  setTimeout(() => location.assign(destination.href), 990);
});
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  pageRoot.classList.remove('is-transitioning', 'incoming-transition', 'is-entering', 'is-preloading', 'is-ready');
  navigating = false;
  lenis?.start();
});
let lenis;
if (!reducedMotion && window.Lenis && window.gsap && window.ScrollTrigger) {
  lenis = new Lenis({ duration: 1.05, anchors: true, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
menuButton?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (open) lenis?.stop(); else lenis?.start();
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
  lenis?.start();
}));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(filter => { filter.classList.remove('active'); filter.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed', 'true');
  document.querySelectorAll('.product-card').forEach(card => { card.hidden = button.dataset.filter !== 'Todos' && card.dataset.group !== button.dataset.filter; });
  window.ScrollTrigger?.refresh();
}));

if (!reducedMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const compact = matchMedia('(max-width: 800px), (pointer: coarse)').matches;
  gsap.from('.intro-item', { autoAlpha: 0, y: 24, duration: .7, stagger: .08, ease: 'power2.out', delay: .04 });
  document.querySelectorAll('.reveal:not(.product-card)').forEach(el => {
    const x = compact ? 0 : el.dataset.motion === 'left' ? -26 : el.dataset.motion === 'right' ? 26 : 0;
    gsap.fromTo(el, { autoAlpha: .18, x, y: 30 }, { autoAlpha: 1, x: 0, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 94%', end: 'top 62%', scrub: .55 } });
  });
  const cards = document.querySelector('.product-grid');
  if (cards) gsap.fromTo(cards.querySelectorAll('.product-card'), { autoAlpha: .35, y: 28 }, { autoAlpha: 1, y: 0, ease: 'none', stagger: .08, scrollTrigger: { trigger: cards, start: 'top 88%', end: 'top 55%', scrub: .5 } });
  const progress = document.querySelector('.scroll-progress span');
  if (progress) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => gsap.set(progress, { scaleX: self.progress }) });
  document.querySelectorAll('.flight-divider').forEach(divider => {
    const path = divider.querySelector('.flight-route__path');
    const plane = divider.querySelector('.scroll-plane');
    if (!path || !plane) return;
    const length = path.getTotalLength();
    const pointAt = distance => {
      const point = path.getPointAtLength(distance);
      const matrix = path.getScreenCTM();
      return new DOMPoint(point.x, point.y).matrixTransform(matrix);
    };
    const placePlane = progress => {
      const distance = length * progress;
      const point = pointAt(distance);
      const before = pointAt(Math.max(0, distance - 2));
      const after = pointAt(Math.min(length, distance + 2));
      const bounds = divider.getBoundingClientRect();
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      gsap.set(plane, { x: point.x - bounds.left - 21, y: point.y - bounds.top - 21, rotation: angle + 90 });
    };
    document.body.append(divider);
    gsap.set(divider, { autoAlpha: 0 });
    placePlane(0);
    const flightSection = document.querySelector('.flight-intro');
    ScrollTrigger.create({
      trigger: flightSection, start: 'top bottom', end: 'top 68%', scrub: .55, invalidateOnRefresh: true,
      onEnter: () => gsap.set(divider, { autoAlpha: 1 }),
      onEnterBack: () => gsap.set(divider, { autoAlpha: 1 }),
      onLeave: () => gsap.set(divider, { autoAlpha: 0 }),
      onLeaveBack: () => gsap.set(divider, { autoAlpha: 0 }),
      onUpdate: self => { gsap.set(divider, { autoAlpha: self.isActive ? 1 : 0 }); placePlane(self.progress); },
      onRefresh: self => { gsap.set(divider, { autoAlpha: self.isActive ? 1 : 0 }); placePlane(self.progress); }
    });
  });
  const story = document.querySelector('.travel-story');
  const storyStage = story?.querySelector('.travel-story-stage');
  const storyTrack = story?.querySelector('.travel-story-track');
  const storyProgress = story?.querySelector('.travel-story-progress b');
  if (story && storyStage && storyTrack && !compact) {
    const travelDistance = () => {
      const style = getComputedStyle(storyStage);
      const sideInset = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      return Math.max(0, storyTrack.scrollWidth - storyStage.clientWidth + sideInset);
    };
    gsap.to(storyTrack, { x: () => -travelDistance(), ease: 'none', scrollTrigger: {
      trigger: storyStage, start: 'top top', end: () => `+=${Math.max(window.innerHeight * 1.35, travelDistance())}`,
      pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: self => { if (storyProgress) gsap.set(storyProgress, { scaleX: self.progress }); }
    }});
  }
  const windowJourney = document.querySelector('.window-journey');
  const planePortal = windowJourney?.querySelector('.plane-window__portal');
  const planeFrame = windowJourney?.querySelector('.plane-window__frame');
  const planeView = windowJourney?.querySelector('.plane-window__view');
  const windowCopy = windowJourney?.querySelector('.plane-window__copy');
  const windowHint = windowJourney?.querySelector('.window-journey__hint');
  if (windowJourney && planePortal) {
    const windowTimeline = gsap.timeline({ scrollTrigger: {
      trigger: windowJourney, start: 'top top', end: 'bottom bottom', scrub: .65, invalidateOnRefresh: true
    }});
    const windowZoom = () => Math.max(window.innerWidth / planePortal.offsetWidth, window.innerHeight / planePortal.offsetHeight) * 1.12;
    windowTimeline.to(planePortal, { scale: windowZoom, ease: 'none', duration: .74 }, 0);
    if (planeFrame) windowTimeline.to(planeFrame, { scale: windowZoom, autoAlpha: 0, ease: 'none', duration: .62 }, 0);
    if (planeView) windowTimeline.fromTo(planeView, { scale: 1.08 }, { scale: 1.34, ease: 'none', duration: .74 }, 0);
    if (windowCopy) windowTimeline.fromTo(windowCopy, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, ease: 'none', duration: .25 }, .67);
    if (windowHint) windowTimeline.to(windowHint, { autoAlpha: 0, y: -10, ease: 'none', duration: .14 }, .34);
    windowJourney.querySelectorAll('.window-cloud').forEach((cloud, index) => windowTimeline.to(cloud, { xPercent: index ? 30 : -28, yPercent: index ? -10 : 10, scale: 1.1, ease: 'none', duration: .74 }, 0));
  }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="custom-cursor__ring"></span><span class="custom-cursor__dot"></span>';
    document.body.append(cursor);
    document.documentElement.classList.add('has-custom-cursor');
    const moveX = gsap.quickTo(cursor, 'x', { duration: .16, ease: 'power3.out' });
    const moveY = gsap.quickTo(cursor, 'y', { duration: .16, ease: 'power3.out' });
    window.addEventListener('pointermove', event => {
      moveX(event.clientX - 18);
      moveY(event.clientY - 18);
      cursor.classList.add('is-visible');
    }, { passive: true });
    document.addEventListener('pointerover', event => cursor.classList.toggle('is-active', Boolean(event.target.closest?.('a,button,[role="button"]'))));
    document.addEventListener('pointerdown', () => cursor.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => cursor.classList.remove('is-pressed'));
    document.addEventListener('pointerout', event => { if (!event.relatedTarget) cursor.classList.remove('is-visible', 'is-active'); });
  }
  if (!compact) {
    const flight = document.querySelector('.flight-intro');
    if (flight) gsap.fromTo('.flight-photo', { yPercent: 3, scale: 1.08 }, { yPercent: -4, scale: 1, ease: 'none', scrollTrigger: { trigger: flight, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    document.querySelectorAll('.founders-image img, .premium-photo > img').forEach(image => gsap.fromTo(image, { yPercent: 4, scale: 1.08 }, { yPercent: -4, scale: 1, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .8 } }));
    document.querySelectorAll('.product-cloud').forEach((cloud, index) => gsap.to(cloud, { xPercent: index ? 12 : -12, yPercent: index ? 10 : -8, ease: 'none', scrollTrigger: { trigger: '.products-sky', start: 'top bottom', end: 'bottom top', scrub: 1 } }));
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

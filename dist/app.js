import { products, productHref, contactHref, whatsapp } from './data.js';

const root = document.querySelector('#app');
const slug = location.pathname.match(/^\/produtos\/([^/]+)\/?$/)?.[1];
const product = products.find(item => item.slug === slug);
const isDetail = Boolean(product);
const arrow = '<span aria-hidden="true">↗</span>';
const contact = whatsapp + '?text=' + encodeURIComponent('Olá! Vim pelo site da Patos de Milhas e gostaria de conhecer os produtos.');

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
  const legacy = item.source === 'Landing page atual';
  return `<article class="product-card reveal" data-group="${item.group}">
    <a class="product-card-link" href="${productHref(item)}" aria-label="Conhecer ${item.title}">
      <div class="card-top"><span class="card-index">${String(index + 1).padStart(2,'0')}</span><span class="card-type">${item.type}</span></div>
      <div class="card-body"><div class="card-rule"></div><h3>${item.title}</h3><p>${item.summary}</p></div>
      <div class="card-bottom"><span>${legacy ? 'Da landing page atual' : item.format}</span><strong>Explorar ${arrow}</strong></div>
    </a>
  </article>`;
}

function home() {
  document.title = 'Patos de Milhas | Cursos, consultoria e milhas';
  document.querySelector('meta[name="description"]').content = 'Conheça Diego e Francielle, os cursos, a consultoria e os grupos da Patos de Milhas.';
  return `${header()}<main>
    <section class="hero section-grid">
      <div class="hero-glow"></div><div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill eyebrow intro-item"><span class="pill-dot"></span> CURSOS · CONSULTORIA · GRUPOS VIP</p>
          <h1 class="intro-item">Descubra o mundo <span>através das milhas.</span></h1>
          <p class="hero-text intro-item">Aprenda a usar milhas para viajar, conheça a consultoria e acompanhe oportunidades com a Patos de Milhas.</p>
          <div class="hero-actions intro-item"><a class="button button-gold" href="#produtos">Conhecer os produtos ${arrow}</a><a class="secondary-link" href="#sobre">Quem está por trás <span>↓</span></a></div>
        </div>
        <div class="hero-visual intro-item">
          <div class="hero-photo"><img src="/assets/diego-francielle.jpg" alt="Diego e Francielle, fundadores da Patos de Milhas" fetchpriority="high"></div>
          <div class="floating-note note-one"><small>CURSO GRAVADO</small><strong>A A.R.T.E das Milhas</strong><span>Aprenda no seu ritmo</span></div>
          <div class="floating-note note-two"><small>CONSULTORIA</small><strong>Executiva Premium</strong><span>Encontros mensais em grupo</span></div>
          <div class="hero-photo-caption">DIEGO & FRANCIELLE <span>— FUNDADORES</span></div>
        </div>
      </div><div class="hero-bottom container"><span>01 / PATOS DE MILHAS</span><span>EXPLORE O SITE ↓</span></div>
    </section>

    <section class="about section-grid" id="sobre"><div class="container about-grid">
      <div class="section-heading reveal"><span class="eyebrow">QUEM SOMOS</span><h2>Milhas fazem parte da nossa história.</h2></div>
      <div class="about-copy reveal"><p class="lead">Somos Diego e Francielle, pais de duas filhas e amantes de viagens.</p><p>Na Patos de Milhas, compartilhamos conhecimento sobre milhas por meio de cursos, consultoria, gestão e grupos de oportunidades.</p><a class="text-action" href="#produtos">Veja as formas de aprender e participar ${arrow}</a></div>
      <div class="about-image reveal"><img src="/assets/casal-louvre.jpeg" alt="Diego e Francielle no Museu do Louvre" loading="lazy"><span>02 / DIEGO & FRANCIELLE</span></div>
    </div></section>

    <section class="offer-intro section-grid"><div class="container offer-intro-grid">
      <div class="offer-mascot reveal"><img src="/assets/mascote-patos-de-milhas.png" alt="Mascote oficial da Patos de Milhas" loading="lazy"></div>
      <div class="reveal"><span class="eyebrow">APRENDA · PLANEJE · ACOMPANHE</span><h2>Uma oferta para cada forma de viver as milhas.</h2><p>A apresentação da Patos de Milhas reúne cursos gravados e presenciais, consultoria, gestão de milhas e grupos VIP. Explore cada produto e veja o que ele inclui.</p><a class="button button-outline" href="#produtos">Explorar a vitrine ${arrow}</a></div>
    </div></section>

    <section class="products section-grid" id="produtos"><div class="container">
      <div class="products-heading"><div class="reveal"><span class="eyebrow">CURSOS E SERVIÇOS</span><h2>Conheça os produtos.</h2></div><p class="reveal">Informações organizadas a partir da apresentação enviada e da landing page atual. Abra um produto para ver o conteúdo completo.</p></div>
      <div class="filter-bar reveal" role="group" aria-label="Filtrar produtos">
        <button class="filter active" data-filter="Todos" aria-pressed="true">Todos <span>${products.length}</span></button>
        <button class="filter" data-filter="Cursos" aria-pressed="false">Cursos</button>
        <button class="filter" data-filter="Consultoria" aria-pressed="false">Consultoria e gestão</button>
        <button class="filter" data-filter="Grupos" aria-pressed="false">Grupos VIP</button>
      </div>
      <div class="product-grid">${products.map(card).join('')}</div>
    </div></section>

    <section class="premium section-grid"><div class="container premium-grid">
      <div class="premium-copy reveal"><span class="eyebrow">CONSULTORIA EXECUTIVA PREMIUM</span><h2>Aprendizado guiado, suporte e troca de experiências.</h2><p>A consultoria apresentada pela Patos de Milhas reúne encontros online mensais em grupo, material didático e suporte no WhatsApp.</p><a class="button button-gold" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
      <div class="premium-panel reveal"><span>NA APRESENTAÇÃO</span><div><strong>01</strong><p>Encontro online e ao vivo todo mês, em grupo, com duração de 2 horas</p></div><div><strong>02</strong><p>Material Premium Didático</p></div><div><strong>03</strong><p>Suporte e consultoria online no grupo de WhatsApp</p></div></div>
    </div></section>

    <section class="club section-grid" id="clube"><div class="container club-grid">
      <div class="reveal"><span class="eyebrow">CLUBE DE VANTAGENS</span><h2>Um benefício da Consultoria Executiva Premium.</h2></div><div class="reveal"><p>Segundo a apresentação, alunos ativos da Consultoria Executiva Premium têm acesso ao Clube de Vantagens, uma rede de profissionais e estabelecimentos com descontos e consultorias especializadas.</p><a class="text-action" href="/produtos/consultoria-executiva-premium/">Conhecer a consultoria ${arrow}</a></div>
    </div></section>
  </main>${footer()}${cursor()}`;
}

function detail(item) {
  document.title = item.title + ' | Patos de Milhas';
  document.querySelector('meta[name="description"]').content = item.summary;
  const action = item.checkout || contactHref(item);
  const actionText = item.checkout ? 'Acessar link de compra' : 'Solicitar link de compra';
  return `${header()}<main class="detail-main">
    <section class="detail-hero section-grid"><div class="container detail-hero-grid">
      <div class="detail-copy"><a class="back-link intro-item" href="/#produtos">← Voltar aos produtos</a><div class="pill eyebrow intro-item"><span class="pill-dot"></span> ${item.type.toUpperCase()}</div><h1 class="intro-item">${item.title}</h1><p class="detail-lead intro-item">${item.summary}</p><div class="detail-actions intro-item"><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a><a class="secondary-link" href="#sobre-produto">Conheça por dentro ↓</a></div></div>
      <div class="detail-art intro-item"><div class="detail-art-frame"><span>PATOS DE MILHAS</span><img src="/assets/mascote-patos-de-milhas.png" alt="Mascote da Patos de Milhas"><small>${item.format}</small></div></div>
    </div></section>
    <section class="detail-overview section-grid" id="sobre-produto"><div class="container detail-overview-grid"><div class="reveal"><span class="eyebrow">SOBRE O PRODUTO</span><h2>O que você encontra aqui.</h2></div><div class="reveal"><p class="lead">${item.description}</p><div class="meta-pair"><span>FORMATO</span><strong>${item.format}</strong></div><div class="meta-pair"><span>ACESSO</span><strong>${item.access}</strong></div></div></div></section>
    <section class="detail-includes section-grid"><div class="container"><div class="reveal"><span class="eyebrow">CONTEÚDO E BENEFÍCIOS</span><h2>Por dentro da oferta.</h2></div><div class="include-list">${item.highlights.map((line,index)=>`<div class="include-row reveal"><span>${String(index+1).padStart(2,'0')}</span><p>${line}</p></div>`).join('')}</div></div></section>
    <section class="detail-contact section-grid"><div class="container detail-contact-grid"><div class="reveal"><span class="eyebrow">PRÓXIMO PASSO</span><h2>${item.checkout ? 'Acesse a página de compra.' : 'Peça o link e confirme as condições atuais.'}</h2><p>${item.checkout ? 'O link abaixo leva ao checkout público exibido na landing page atual.' : 'A apresentação informa o produto, mas não fornece um checkout individual. A equipe da Patos de Milhas pode enviar o link e confirmar disponibilidade e valores.'}</p><a class="button button-gold" href="${action}" target="_blank" rel="noopener">${actionText} ${arrow}</a></div><div class="detail-contact-side reveal"><span>FONTE DO CONTEÚDO</span><strong>${item.source}</strong><span>OUTROS PRODUTOS</span><a href="/#produtos">Voltar à vitrine ${arrow}</a></div></div></section>
  </main>${footer()}${cursor()}`;
}

function cursor(){ return '<div class="cursor" aria-hidden="true"><span class="cursor-dot"></span><span class="cursor-ring"></span></div>'; }
root.innerHTML = product ? detail(product) : home();

const menuButton = document.querySelector('.menu-toggle');
menuButton?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => document.body.classList.remove('menu-open')));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(filter => { filter.classList.remove('active'); filter.setAttribute('aria-pressed','false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed','true');
  document.querySelectorAll('.product-grid .product-card').forEach(card => { card.hidden = button.dataset.filter !== 'Todos' && card.dataset.group !== button.dataset.filter; });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.intro-item', { opacity:0, y:32, duration:0.9, stagger:0.1, ease:'power3.out', delay:0.1 });
  document.querySelectorAll('.reveal').forEach(el => gsap.from(el, {
    scrollTrigger:{trigger:el,start:'top 91%',once:true}, opacity:0, y:30, duration:0.8, ease:'power2.out', clearProps:'opacity,transform'
  }));
  if (document.querySelector('.hero-photo img')) {
    gsap.to('.hero-photo img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  }
  if (matchMedia('(pointer:fine)').matches) {
    const customCursor=document.querySelector('.cursor');
    document.addEventListener('mousemove',event=>{
      gsap.to('.cursor-dot',{x:event.clientX,y:event.clientY,duration:0.1,ease:'power2.out'});
      gsap.to('.cursor-ring',{x:event.clientX,y:event.clientY,duration:0.28,ease:'power2.out'});
      customCursor.classList.add('visible');
    });
    document.querySelectorAll('a,button').forEach(el=>{
      el.addEventListener('mouseenter',()=>customCursor.classList.add('active'));
      el.addEventListener('mouseleave',()=>customCursor.classList.remove('active'));
    });
  }
}


"use client";

import { useEffect, useRef, useState } from "react";

const checkout = "https://pay.kiwify.com.br/Ufzpav7";
const whatsapp = "https://wa.me/5534988865366";

const benefits = [
  {
    number: "01",
    icon: "✦",
    title: "Experiências inesquecíveis",
    text: "Liberte-se da monotonia diária e abrace um mundo de experiências extraordinárias e memoráveis.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Tranquilidade financeira",
    text: "Desfrute da liberdade de escolher seu destino sem se preocupar com os altos custos das passagens e hospedagens.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Recordações preciosas",
    text: "Crie memórias inestimáveis com sua família e tenha a liberdade de fazer isso repetidas vezes ao longo do ano.",
  },
  {
    number: "04",
    icon: "↓",
    title: "Economia incrível",
    text: "Descubra passagens acessíveis para destinos no Brasil e no mundo, a custo zero ou bem próximo de zero.",
  },
];

const gallery = [
  ["/images/paris.jpg", "Paris"],
  ["/images/roma.jpg", "Roma"],
  ["/images/joao-pessoa.jpg", "João Pessoa"],
  ["/images/disney.jpg", "Disney"],
  ["/images/veneza.jpg", "Veneza"],
  ["/images/fernando-noronha.jpg", "Fernando de Noronha"],
];

const products = [
  {
    tag: "Formação completa",
    title: "Curso “O céu é o limite”",
    image: "/images/produto-curso.jpeg",
    text: "Aprenda a transformar compras do dia a dia em viagens dos sonhos. Acumule, gerencie e maximize suas milhas com estratégias que cabem na sua rotina.",
    href: checkout,
  },
  {
    tag: "Estratégia individual",
    title: "Mentoria premium",
    image: "/images/produto-mentoria.jpeg",
    text: "Materiais premium, análise personalizada do seu cartão, plano de ação, suporte individual e em grupo, comunidade e acesso ao banco de milhas.",
    href: whatsapp,
  },
  {
    tag: "Oportunidades reais",
    title: "Emissões premium",
    image: "/images/produto-emissoes.jpg",
    text: "Emissões exclusivas e alertas instantâneos sobre oportunidades com milhas super descontadas, selecionadas para você economizar tempo e pontos.",
    href: whatsapp,
  },
  {
    tag: "Informação em primeira mão",
    title: "Grupo VIP Telegram",
    image: "/images/produto-telegram.jpg",
    text: "Passagens promocionais, compras e transferências bonificadas, novidades e oportunidades de cartões reunidas em um canal direto e prático.",
    href: whatsapp,
  },
];

const faqs = [
  [
    "É necessário possuir renda alta para acumular milhas?",
    "Certamente não. Nossas ações do dia a dia podem se transformar em milhas, desde a compra do pão na padaria até as compras de supermercado, mesmo sem usar cartão de crédito.",
  ],
  [
    "Estou negativado e não tenho cartão de crédito. Ainda é possível?",
    "Sim. Para acumular milhas, o cartão de crédito não é imprescindível: ele representa, no máximo, 20% das possibilidades de acúmulo.",
  ],
  [
    "Tenho pontos no cartão. É a mesma coisa que milhas?",
    "Pontos e milhas são semelhantes, mas têm funções diferentes. Os pontos nascem nos bancos e podem ser enviados para companhias aéreas; as milhas ficam nos programas dessas companhias. Entender essa diferença amplia suas opções de uso e resgate.",
  ],
  [
    "Milhas são só para passagens aéreas?",
    "Não. Além de passagens, elas podem render upgrades de classe, acesso a salas VIP, hospedagens, aluguel de carros e produtos ou serviços de parceiros.",
  ],
  [
    "O que eu preciso para juntar milhas?",
    "Você pode começar se cadastrando em programas de fidelidade de companhias aéreas, bancos e empresas parceiras. Com conhecimento e estratégia, esse acúmulo deixa de ser lento e passa a ser rápido, prático e em grande volume.",
  ],
  [
    "Quais produtos a Patos de Milhas oferece?",
    "Cursos ao vivo e gravados, mentoria individual, treinamentos personalizados para empresas, gestão de milhas e outros recursos educacionais.",
  ],
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand--light" : ""}`} href="#inicio" aria-label="Milhas — início">
      <span className="brand__route" aria-hidden="true">⌁</span>
      <span className="brand__name">MILHAS</span>
      <span className="brand__line">Mais milhas. Mais liberdade.</span>
    </a>
  );
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cleanup = () => {};

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);

      gsap.registerPlugin(ScrollTrigger);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const lenis = new Lenis({ duration: 1.05, smoothWheel: !reduced });
      let rafId = 0;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      const ctx = gsap.context(() => {
        setReady(true);
        if (reduced) return;

        gsap.from(".hero-copy > *", {
          y: 34,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
        });
        gsap.from(".hero-visual", {
          x: 70,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });
        gsap.to(".hero-mascot", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
        });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.from(element, {
            y: 54,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".image-reveal img").forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1.14 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.9 },
            },
          );
        });
        gsap.to(".route-plane", {
          x: () => Math.min(window.innerWidth * 0.66, 820),
          rotation: 8,
          ease: "none",
          scrollTrigger: { trigger: ".method-section", start: "top 75%", end: "bottom 25%", scrub: 1 },
        });

        if (!coarse) {
          const dot = document.querySelector<HTMLElement>(".cursor-dot");
          const ring = document.querySelector<HTMLElement>(".cursor-ring");
          if (dot && ring) {
            const dotX = gsap.quickTo(dot, "x", { duration: 0.18, ease: "power3" });
            const dotY = gsap.quickTo(dot, "y", { duration: 0.18, ease: "power3" });
            const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
            const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
            const onMove = (event: MouseEvent) => {
              dotX(event.clientX);
              dotY(event.clientY);
              ringX(event.clientX);
              ringY(event.clientY);
            };
            window.addEventListener("mousemove", onMove);
            cleanup = () => window.removeEventListener("mousemove", onMove);
          }
        }
      }, root);

      return () => {
        ctx.revert();
        lenis.destroy();
        cancelAnimationFrame(rafId);
      };
    };

    let animationCleanup: (() => void) | undefined;
    init().then((result) => {
      animationCleanup = result;
    });

    return () => {
      cleanup();
      animationCleanup?.();
    };
  }, []);

  return (
    <div ref={root} className={ready ? "site is-ready" : "site"}>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />

      <header className="site-header">
        <Brand light />
        <nav aria-label="Navegação principal">
          <a href="#metodo">Método</a>
          <a href="#produtos">Produtos</a>
          <a href="#historias">Histórias</a>
          <a href="#faq">Dúvidas</a>
        </nav>
        <a className="header-cta" href={checkout} target="_blank" rel="noreferrer">
          Quero aprender <Arrow />
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow hero-glow--one" />
          <div className="hero-glow hero-glow--two" />
          <div className="hero-copy">
            <p className="eyebrow"><span>✦</span> Método Patos de Milhas</p>
            <h1>Conheça o método passo a passo para <em>acumular milhas</em> e trocar por viagens inesquecíveis.</h1>
            <p className="hero-lead">Descubra as técnicas, estratégias e promoções que estão fazendo com que pessoas comuns, assim como você, viajem praticamente de graça todos os anos.</p>
            <div className="hero-actions">
              <a className="button button--gold" href={checkout} target="_blank" rel="noreferrer">Quero aprender mais <Arrow /></a>
              <a className="text-link" href="#metodo">Conhecer o método <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-proof" aria-label="Resultados do método">
              <div><strong>7</strong><span>anos aperfeiçoando o método</span></div>
              <div><strong>46</strong><span>viagens realizadas com milhas</span></div>
              <div><strong>90%</strong><span>dos alunos concluem o curso</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Mascote oficial Milhas">
            <div className="orbit orbit--one" />
            <div className="orbit orbit--two" />
            <p className="hero-stamp"><span>VIAJE</span><strong>MAIS</strong><small>com estratégia</small></p>
            <img className="hero-mascot" src="/images/mascote-patos-de-milhas.png" alt="Mascote da Milhas segurando um cartão de embarque" />
            <div className="flight-chip"><span>Origem</span><strong>SEUS GASTOS</strong><i>→</i><span>Destino</span><strong>O MUNDO</strong></div>
          </div>
          <a className="scroll-cue" href="#sonhos"><span /> Explore a jornada</a>
        </section>

        <section className="dreams" id="sonhos">
          <div className="section-intro reveal">
            <p className="eyebrow eyebrow--dark"><span>01</span> O ponto de partida</p>
            <h2>Chega de adiar <em>os seus sonhos.</em></h2>
          </div>
          <div className="dreams-grid">
            <div className="dreams-copy reveal">
              <p>Imagine todas as vezes que você deixou seu sonho de explorar lugares incríveis para depois, convencido de que não era possível para você.</p>
              <p>E aquelas ocasiões em que desejou visitar alguém querido, mas a viagem estava totalmente fora do seu alcance financeiro.</p>
              <p className="accent-copy">Esses momentos são preciosos, únicos e capazes de enriquecer nossas vidas de uma maneira inigualável.</p>
              <p>A boa notícia é que transformar esses desejos em realidade e preencher sua vida com experiências emocionantes e significativas é totalmente possível.</p>
            </div>
            <div className="dreams-images image-reveal reveal">
              <img src="/images/diego-francielle-hero.jpg" alt="Família viajando na neve" />
              <div className="dreams-note"><strong>O mundo</strong><span>cabe no seu planejamento.</span></div>
            </div>
          </div>
        </section>

        <section className="benefits-section">
          <div className="section-intro section-intro--center reveal">
            <p className="eyebrow eyebrow--dark"><span>02</span> Se você deseja</p>
            <h2>Mais liberdade para <em>viver o que importa.</em></h2>
          </div>
          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card reveal" key={benefit.title}>
                <div className="benefit-card__top"><span>{benefit.number}</span><i>{benefit.icon}</i></div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="method-section" id="metodo">
          <div className="route-line" aria-hidden="true"><span className="route-plane">✈</span></div>
          <div className="method-heading reveal">
            <p className="eyebrow"><span>03</span> O método</p>
            <h2>Curso de Milhas e <em>inteligência financeira.</em></h2>
            <p>Aprenda os segredos para acumular milhas e conhecer o mundo a custo zero — ou quase — em suas viagens.</p>
          </div>
          <div className="method-story">
            <div className="method-visual image-reveal reveal">
              <img src="/images/viagem-01.jpg" alt="Viagem realizada com milhas" />
              <div className="method-badge"><strong>46</strong><span>viagens desde 2018 usando apenas milhas</span></div>
            </div>
            <div className="method-copy reveal">
              <p className="mini-label">Para nossa surpresa</p>
              <h3>Descobrimos que era possível ganhar muitas milhas <em>sem gastar mais dinheiro.</em></h3>
              <p>Aprendemos a transformar aquilo que já gastávamos em milhas aéreas. Nosso curso foi cuidadosamente criado para abrir as portas do mundo das viagens para mais pessoas, ensinando do zero como acumular e usar milhas da melhor forma.</p>
              <p>O segredo está em dominar as estratégias certas para <strong>acumular</strong>, <strong>resgatar</strong> passagens e <strong>hospedar</strong> com inteligência, economizando consideravelmente.</p>
              <a className="button button--outline" href={checkout} target="_blank" rel="noreferrer">Aprender o método <Arrow /></a>
            </div>
          </div>
          <div className="myths-grid">
            <article className="myth reveal"><span>01</span><h3>Sem cálculos mirabolantes</h3><p>Você não precisa quebrar a cabeça com contas complicadas.</p></article>
            <article className="myth reveal"><span>02</span><h3>Sem cartão premium</h3><p>Não é preciso gastar rios de dinheiro — nem mesmo ter cartão de crédito.</p></article>
            <article className="myth reveal"><span>03</span><h3>Sem precisar ser rico</h3><p>Milhas são estratégia, não privilégio, e podem levar você a viagens maravilhosas.</p></article>
          </div>
        </section>

        <section className="journeys" id="historias">
          <div className="journeys-heading reveal">
            <p className="eyebrow eyebrow--dark"><span>04</span> Histórias que já decolaram</p>
            <h2>O conhecimento certo <em>encurta distâncias.</em></h2>
            <p>Sete anos de dedicação, 46 viagens desde 2018 e um repertório real de estratégias testadas em cada embarque.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map(([src, label], index) => (
              <figure className={`gallery-card image-reveal reveal gallery-card--${index + 1}`} key={src}>
                <img src={src} alt={`Viagem para ${label}`} />
                <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="audience-section">
          <div className="audience-card reveal">
            <div>
              <p className="eyebrow"><span>05</span> Feito para começar do seu ponto</p>
              <h2>O curso é para você que:</h2>
            </div>
            <ul>
              <li>Nunca viajou de avião e ainda não entende nada sobre milhas aéreas.</li>
              <li>Trabalha o ano todo, mas ainda não consegue realizar a viagem dos sonhos.</li>
              <li>Quer encontrar o primeiro cartão que pontue bem e ofereça acesso a salas VIP.</li>
              <li>Já compra no cartão, mas quer aprender a pontuar até 25 vezes mais.</li>
              <li>Busca uma fonte de renda extra e não sabe por onde começar.</li>
            </ul>
          </div>
          <div className="audience-promise reveal">
            <p className="mini-label">Você está pronto?</p>
            <h3>Conquiste momentos incríveis e viaje muito mais.</h3>
            <p>Crie memórias, celebre datas especiais em destinos deslumbrantes e economize em passagens, hospedagem, alimentação, transporte e aluguel de carro.</p>
            <p>Tenha mais liberdade para aproveitar a culinária, a história e os lugares — e até gerar renda extra com suas milhas de forma simples e validada.</p>
          </div>
        </section>

        <section className="products-section" id="produtos">
          <div className="section-intro section-intro--center reveal">
            <p className="eyebrow eyebrow--dark"><span>06</span> Ecossistema Milhas</p>
            <h2>O mundo das milhas <em>na palma das mãos.</em></h2>
          </div>
          <div className="products-grid">
            {products.map((product, index) => (
              <article className="product-card reveal" key={product.title}>
                <div className="product-card__image image-reveal">
                  <img src={product.image} alt={product.title} />
                  <span>0{index + 1}</span>
                </div>
                <div className="product-card__body">
                  <p className="mini-label">{product.tag}</p>
                  <h3>{product.title}</h3>
                  <p>{product.text}</p>
                  <a href={product.href} target="_blank" rel="noreferrer">Quero saber mais <Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials-section">
          <div className="testimonials-copy reveal">
            <p className="eyebrow"><span>07</span> Resultados reais</p>
            <h2>O próximo depoimento <em>pode ser o seu.</em></h2>
            <p>Junte-se às milhares de pessoas que hoje viajam pelo menos cinco vezes mais aplicando o método.</p>
            <a className="button button--gold" href={checkout} target="_blank" rel="noreferrer">Começar minha jornada <Arrow /></a>
          </div>
          <div className="testimonials-stack reveal" aria-label="Depoimentos de alunos">
            {["/images/depoimento-01.jpg", "/images/depoimento-02.jpg", "/images/depoimento-03.jpg"].map((src, index) => (
              <figure className={`testimonial testimonial--${index + 1}`} key={src}>
                <img src={src} alt={`Depoimento de aluno ${index + 1}`} />
              </figure>
            ))}
          </div>
        </section>

        <section className="offer-section" id="oferta">
          <div className="bonus-card reveal">
            <div className="bonus-copy">
              <p className="eyebrow eyebrow--dark"><span>🎁</span> Bônus exclusivo</p>
              <h2>Clube de benefícios</h2>
              <p>Alunos da Patos de Milhas têm acesso a descontos em seguros, cashback, sorteios, suporte de advogados especializados em direito dos passageiros, vantagens em serviços e muito mais.</p>
            </div>
            <img src="/images/clube-beneficios.png" alt="Benefícios exclusivos para alunos" />
          </div>

          <div className="offer-grid">
            <div className="course-details reveal">
              <p className="eyebrow"><span>✦</span> O céu é o limite</p>
              <h2>Estratégia para uma vida inteira de viagens.</h2>
              <p>Aulas breves, práticas e objetivas, pensadas para agendas ocupadas. Mais de 90% dos alunos conseguem completar o curso mesmo trabalhando em período integral.</p>
              <ul>
                <li>Acúmulo inteligente com os gastos do dia a dia</li>
                <li>Gestão e maximização de pontos e milhas</li>
                <li>Resgates estratégicos de passagens e hospedagens</li>
                <li>90 dias de acesso integral ao curso</li>
              </ul>
            </div>
            <aside className="price-card reveal">
              <p>Oferta exclusiva</p>
              <span>de <s>R$ 997</s></span>
              <div className="price"><small>12x</small><strong>29<sup>,91</sup></strong></div>
              <span>ou R$ 297,90 à vista</span>
              <a className="button button--gold button--full" href={checkout} target="_blank" rel="noreferrer">Quero me inscrever <Arrow /></a>
              <small>Pagamento seguro • acesso imediato</small>
            </aside>
          </div>

          <div className="other-offers reveal" aria-label="Outras ofertas">
            <article><span>Grupo VIP Telegram</span><strong>12x R$ 19,91</strong><small>ou R$ 225,90 à vista</small><a href={whatsapp} target="_blank" rel="noreferrer">Quero me inscrever <Arrow /></a></article>
            <article><span>Mentoria Premium</span><strong>12x R$ 79,90</strong><small>ou R$ 749,90 à vista</small><a href={whatsapp} target="_blank" rel="noreferrer">Quero me inscrever <Arrow /></a></article>
          </div>
        </section>

        <section className="guarantee-section">
          <div className="guarantee-seal reveal"><img src="/images/garantia-7-dias.png" alt="Garantia de sete dias" /></div>
          <div className="guarantee-copy reveal">
            <p className="eyebrow eyebrow--dark"><span>08</span> Risco zero</p>
            <h2>Você 100% satisfeito ou seu dinheiro de volta.</h2>
            <p>Nosso método conta com garantia de satisfação. Você tem sete dias para acessar o conteúdo e, se ainda achar que ele não é para você, basta pedir o reembolso: devolveremos o valor integralmente. O risco é todo nosso.</p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-image image-reveal reveal"><img src="/images/quem-somos.jpg" alt="Diego e Francielle, fundadores da Patos de Milhas" /></div>
          <div className="about-copy reveal">
            <p className="eyebrow"><span>09</span> Quem somos</p>
            <h2>Diego e Francielle — pais, viajantes e especialistas em transformar planos em embarques.</h2>
            <p>Somos pais de duas filhas e amantes de viagens. Descobrimos uma paixão em comum: ajudar pessoas a explorarem o mundo de maneira acessível e significativa.</p>
            <p>Acreditamos que viajar enriquece a vida, conecta culturas, cria memórias e expande horizontes. Nossa jornada provou que, com planejamento inteligente e estratégias adequadas, é possível transformar gastos diários em sonhos que antes pareciam intocáveis.</p>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-heading reveal">
            <p className="eyebrow eyebrow--dark"><span>10</span> Perguntas frequentes</p>
            <h2>Antes de decolar, <em>tire suas dúvidas.</em></h2>
            <p>Ainda quer conversar? Fale diretamente com a equipe e descubra o melhor caminho para o seu momento.</p>
            <a className="text-link text-link--dark" href={whatsapp} target="_blank" rel="noreferrer">Falar no WhatsApp <Arrow /></a>
          </div>
          <div className="faq-list reveal">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i>+</i></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta__glow" />
          <img src="/images/mascote-patos-de-milhas.png" alt="Mascote Milhas" />
          <div className="final-cta__copy reveal">
            <p className="eyebrow"><span>✦</span> Sua próxima história começa aqui</p>
            <h2>Mais milhas.<br /><em>Mais liberdade.</em></h2>
            <p>O mundo não precisa continuar esperando. Aprenda a viajar mais, melhor e com estratégia.</p>
            <a className="button button--gold" href={checkout} target="_blank" rel="noreferrer">Quero aprender mais <Arrow /></a>
          </div>
        </section>
      </main>

      <footer>
        <Brand light />
        <p>© Patos de Milhas 2026 — Todos os direitos reservados.</p>
        <div><a href="#">Política de privacidade</a><a href="#">Termos de uso</a></div>
      </footer>
    </div>
  );
}

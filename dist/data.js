export const whatsapp = 'https://wa.me/5534988865366';

// Ofertas 1–8: apresentação enviada pelo cliente. Oferta 9: landing page atual.
export const products = [
  {
    slug:'arte-das-milhas', title:'A A.R.T.E das Milhas', type:'Curso gravado', group:'Cursos', source:'Apresentação',
    summary:'Módulos gravados, claros e objetivos, para aprender a lucrar ou viajar com milhas no próprio ritmo.',
    description:'O curso foi desenvolvido para profissionais ocupados, empreendedores e viajantes que procuram um método direto e eficiente. As aulas gravadas permitem flexibilidade nos estudos.',
    highlights:['Aulas gravadas em módulos','Conteúdo prático e de fácil entendimento','Acesso ao curso gravado por 3 meses'],
    format:'Online, gravado', access:'3 meses'
  },
  {
    slug:'consultoria-executiva-premium', title:'Consultoria Executiva Premium', type:'Consultoria', group:'Consultoria', source:'Apresentação',
    summary:'Aprendizado guiado, suporte e networking para lucrar ou economizar com milhas de forma estratégica.',
    description:'A consultoria combina encontros em grupo, material didático e suporte. É apresentada para quem quer viajar mais, reduzir custos ou transformar milhas em renda com acompanhamento especializado.',
    highlights:['Encontro online ao vivo mensal, em grupo, com duração de 2 horas e gravação disponível','Acesso ao Material Premium Didático','Suporte e consultoria no grupo de WhatsApp','Curso A A.R.T.E das Milhas e Clube de Vantagens como bônus informados na apresentação'],
    format:'Consultoria online em grupo', access:'Consulte as condições atuais'
  },
  {
    slug:'renovacao-consultoria', title:'Renovação da Consultoria Executiva Premium', type:'Renovação', group:'Consultoria', source:'Apresentação',
    summary:'Continuidade dos encontros, do suporte e dos benefícios para quem já participa da consultoria.',
    description:'Criada para integrantes da Consultoria Executiva Premium que desejam continuar participando dos grupos e aproveitando os benefícios apresentados pela Patos de Milhas.',
    highlights:['Encontro online ao vivo mensal, em grupo, com duração de 2 horas','Acesso ao Material Premium Didático','Suporte e consultoria no grupo de WhatsApp'],
    format:'Renovação da consultoria', access:'Consulte as condições atuais'
  },
  {
    slug:'gestao-de-milhas', title:'Administração / Gestão de Milhas', type:'Serviço', group:'Consultoria', source:'Apresentação',
    summary:'A equipe organiza e otimiza pontos e milhas de quem quer aproveitar os benefícios sem estudar o tema por conta própria.',
    description:'A apresentação descreve um serviço para pessoas sem tempo de acompanhar o universo das milhas. A equipe analisa os objetivos, os pontos ou milhas necessários e os cartões de crédito do cliente.',
    highlights:['Primeiro encontro de 2 horas para análise de objetivos, pontos, milhas e cartões','Grupo de WhatsApp com a equipe para dúvidas e acompanhamento','Encontro presencial de 1 hora e 30 minutos a cada 3 meses'],
    format:'Gestão com encontros e acompanhamento', access:'Contrato de 12 meses, conforme a apresentação'
  },
  {
    slug:'all-accor', title:'All Accor', type:'Curso gravado', group:'Cursos', source:'Apresentação',
    summary:'Curso em módulos sobre como aproveitar a hotelaria de luxo usando milhas aéreas nas hospedagens.',
    description:'O curso All Accor é apresentado para quem deseja aproveitar melhor a hotelaria de luxo. É gravado em módulos objetivos e de fácil entendimento para assistir no próprio tempo.',
    highlights:['Curso gravado em módulos','Conteúdo sobre hotelaria e hospedagens com milhas','Acesso ao curso por 3 meses'],
    format:'Online, gravado', access:'3 meses'
  },
  {
    slug:'alerta-de-emissoes', title:'Alerta de Emissões', type:'Grupo VIP', group:'Grupos', source:'Apresentação',
    summary:'Grupo fechado no Telegram com oportunidades para emitir passagens nacionais e internacionais.',
    description:'Criado para quem procura economia e eficiência na emissão de passagens com milhas ou dinheiro. A apresentação informa que oportunidades nacionais e internacionais são publicadas diariamente.',
    highlights:['Grupo fechado no Telegram','Publicações diárias de oportunidades de emissão','Passagens nacionais e internacionais, com milhas ou dinheiro'],
    format:'Grupo no Telegram', access:'Acesso mensal'
  },
  {
    slug:'milhas-em-primeira-mao', title:'Milhas em Primeira Mão', type:'Grupo VIP', group:'Grupos', source:'Apresentação',
    summary:'Informações selecionadas sobre transferências, compras bonificadas, cartões e promoções de milhas.',
    description:'Grupo fechado no Telegram para acompanhar oportunidades do universo das milhas. A equipe informa que seleciona e compartilha diariamente novidades sobre transferências, compras bonificadas, cartões e promoções.',
    highlights:['Grupo fechado no Telegram','Informações publicadas diariamente','Transferências e compras bonificadas, cartões e promoções'],
    format:'Grupo no Telegram', access:'Acesso mensal'
  },
  {
    slug:'alem-das-milhas', title:'Além das Milhas', type:'Curso presencial', group:'Cursos', source:'Apresentação',
    summary:'Imersão presencial de 4 horas com aulas e conversa sobre acumular, utilizar e lucrar com milhas.',
    description:'O curso presencial acontece em datas programadas pela equipe. A proposta é ir além do básico, com aulas completas, troca de experiências e discussões aprofundadas.',
    highlights:['Imersão presencial com duração de 4 horas','Aulas completas e bate-papo','Discussões sobre acumular, utilizar e lucrar com milhas'],
    format:'Presencial', access:'Datas e local informados pela equipe'
  },
  {
    slug:'o-ceu-e-o-limite', title:'O Céu é o Limite', type:'Curso online', group:'Cursos', source:'Landing page atual',
    summary:'Curso online apresentado na landing page atual para começar a acumular, gerenciar e usar milhas.',
    description:'A landing page atual apresenta o curso como uma introdução prática ao universo das milhas, com aulas objetivas e acesso por 90 dias.',
    highlights:['Aulas online práticas e objetivas','Conteúdo introdutório sobre acúmulo, gestão e uso de milhas','Acesso por 90 dias, conforme a landing page atual'],
    format:'Online', access:'90 dias, conforme a landing page atual', checkout:'https://pay.kiwify.com.br/Ufzpav7'
  }
];

export const productHref = product => '/produtos/' + product.slug + '/';
export function contactHref(product) {
  return whatsapp + '?text=' + encodeURIComponent('Olá! Vim pelo site da Patos de Milhas e gostaria de receber o link de compra e as condições atuais de ' + product.title + '.');
}

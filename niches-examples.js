/* ==================================================================================
   EXEMPLOS DE CONFIGURAÇÃO PARA OUTROS NICHOS
   Para usar: copie um destes objetos e cole no lugar de `landingConfig`
   dentro do index.html (substituindo o bloco inteiro, mantendo o mesmo nome
   de variável `landingConfig`). Depois ajuste imagens, WhatsApp e textos reais.
   Todos os depoimentos e números abaixo são DEMONSTRATIVOS.
   ================================================================================== */

// ------------------------------------------------------------------
// 1. ENERGIA SOLAR
// ------------------------------------------------------------------
const nicheEnergiaSolar = {
  niche: "Energia Solar",
  theme: "corporate",
  companyName: "SolarMax Energia",
  logo: "", favicon: "",
  primaryColor: "#0B2545", secondaryColor: "#ffffff",
  accentColor: "#F5A623", accentColorRgb: "245,166,35", accentColor2: "#2DD4BF",
  nav: [
    { label: "Início", href: "#hero" }, { label: "Benefícios", href: "#benefits" },
    { label: "Como funciona", href: "#how-it-works" }, { label: "Planos", href: "#pricing" },
    { label: "FAQ", href: "#faq" }, { label: "Contato", href: "#contact" },
  ],
  hero: {
    badge: "Energia limpa, conta de luz até 95% menor",
    title: "Reduza sua conta de luz",
    highlight: "com energia solar própria",
    description: "Projeto, instalação e homologação completos. Economize todos os meses com um sistema que se paga em poucos anos.",
    primaryButton: "Quero minha economia", secondaryButton: "Simular economia",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
  },
  socialProof: { stats: [ { value:"3.200+", label:"projetos instalados" }, { value:"95%", label:"de economia média" }, { value:"12 anos", label:"de mercado" }, { value:"25 anos", label:"de garantia nos painéis" } ] },
  problems: {
    kicker: "O problema", title: "A conta de luz não para de subir — e você não tem controle sobre isso",
    subtitle: "Tarifas reajustadas todo ano, bandeiras vermelhas e um gasto que só cresce.",
    items: [
      { title: "Reajustes constantes", description: "A tarifa de energia sobe todos os anos, mesmo com o mesmo consumo." },
      { title: "Dependência total da concessionária", description: "Você paga o que for cobrado, sem alternativa." },
      { title: "Nenhum retorno sobre o gasto", description: "O dinheiro da conta de luz não gera nenhum patrimônio." },
      { title: "Desperdício de um recurso gratuito", description: "O sol está disponível todos os dias e não está sendo aproveitado." },
    ]
  },
  solution: {
    kicker: "A solução", title: "Um sistema solar que se paga e depois só gera economia",
    text: "Fazemos todo o processo: visita técnica, projeto personalizado, instalação por equipe própria e homologação junto à concessionária. Você só acompanha a economia crescer mês a mês.",
    benefits: ["Projeto personalizado para seu consumo","Instalação por equipe própria certificada","Homologação incluída","Monitoramento da geração pelo app"],
    cta: "Quero simular minha economia",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop",
  },
  benefits: [
    { icon:"bolt", title:"Economia de até 95%", description:"Reduza drasticamente o valor da sua conta de luz todo mês." },
    { icon:"shield", title:"Garantia estendida", description:"Painéis com até 25 anos de garantia de geração." },
    { icon:"chip", title:"Monitoramento em tempo real", description:"Acompanhe a geração de energia direto do celular." },
    { icon:"clock", title:"Instalação rápida", description:"Projeto e instalação completos em poucas semanas." },
    { icon:"heart", title:"Valorização do imóvel", description:"Sistemas solares aumentam o valor de mercado do seu imóvel." },
    { icon:"map", title:"Atendimento em todo o estado", description:"Equipe própria para instalação e manutenção." },
  ],
  services: [
    { name:"Sistema Residencial", description:"Ideal para reduzir a conta de luz da sua casa.", price:"sob consulta", cta:"Simular", image:"https://images.unsplash.com/photo-1592833167665-020de10a5c40?q=80&w=1000&auto=format&fit=crop" },
    { name:"Sistema Comercial", description:"Para empresas que querem reduzir custos operacionais.", price:"sob consulta", cta:"Solicitar proposta", image:"https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop" },
    { name:"Manutenção e Monitoramento", description:"Cuidamos do seu sistema para garantir performance máxima.", price:"a partir de R$ 99/mês", cta:"Contratar", image:"https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1000&auto=format&fit=crop" },
  ],
  differentials: [
    { icon:"shield", title:"Equipe própria", description:"Sem terceirização na instalação." },
    { icon:"clock", title:"Homologação incluída", description:"Cuidamos de toda a burocracia." },
    { icon:"heart", title:"Suporte pós-venda", description:"Acompanhamento mesmo depois da instalação." },
    { icon:"bolt", title:"Equipamentos Tier 1", description:"Painéis e inversores de marcas reconhecidas." },
  ],
  steps: [
    { title:"Solicite uma simulação", description:"Envie sua conta de luz e receba uma proposta personalizada." },
    { title:"Aprove o projeto", description:"Nossa equipe técnica desenha o sistema ideal para seu consumo." },
    { title:"Instalação e homologação", description:"Cuidamos de tudo, incluindo a documentação junto à concessionária." },
    { title:"Comece a economizar", description:"Acompanhe a geração de energia pelo app, todos os dias." },
  ],
  testimonials: [
    { name:"Carlos M.", role:"Cliente residencial (demonstração)", text:"Minha conta caiu de R$ 480 para R$ 35 por mês. Investimento que valeu muito a pena.", rating:5 },
    { name:"Empório Boa Vista", role:"Cliente comercial (demonstração)", text:"Reduzimos o custo operacional da loja de forma significativa.", rating:5 },
    { name:"Juliana P.", role:"Cliente residencial (demonstração)", text:"Atendimento excelente do início ao fim, super recomendo.", rating:5 },
  ],
  gallery: { enabled: true, title: "Projetos instalados", images: [
    { src:"https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=600&auto=format&fit=crop", alt:"Instalação residencial" },
    { src:"https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=600&auto=format&fit=crop", alt:"Painéis solares em telhado" },
    { src:"https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=600&auto=format&fit=crop", alt:"Sistema comercial" },
    { src:"https://images.unsplash.com/photo-1592833167665-020de10a5c40?q=80&w=600&auto=format&fit=crop", alt:"Equipe de instalação" },
  ]},
  pricing: { enabled: true, title:"Planos de economia", hidePrice: true, plans: [
    { name:"Residencial", description:"Para reduzir a conta de casa.", benefits:["Projeto personalizado","Instalação completa","Homologação incluída"], cta:"Simular" },
    { name:"Comercial", featured:true, description:"Para empresas de qualquer porte.", benefits:["Tudo do plano Residencial","Monitoramento avançado","Suporte prioritário"], cta:"Solicitar proposta" },
    { name:"Rural / Agro", description:"Para propriedades rurais e agronegócio.", benefits:["Projetos de grande porte","Financiamento facilitado","Manutenção periódica"], cta:"Falar com especialista" },
  ]},
  faq: [
    { question:"Em quanto tempo o sistema se paga?", answer:"Normalmente entre 3 e 6 anos, dependendo do seu consumo e da região." },
    { question:"Qual o prazo de instalação?", answer:"Do projeto à instalação completa, o prazo médio é de 30 a 60 dias." },
    { question:"Quanto custa um sistema solar?", answer:"O valor varia conforme o consumo. Enviamos uma simulação gratuita e personalizada." },
    { question:"Como contratar?", answer:"Envie sua conta de luz pelo WhatsApp e nossa equipe prepara uma proposta sem compromisso." },
    { question:"Vocês atendem minha região?", answer:"Atendemos em diversas cidades do estado. Confirme sua localização com um de nossos consultores." },
  ],
  finalCta: { title:"Pronto para economizar todos os meses?", text:"Envie sua conta de luz e receba uma simulação gratuita e personalizada.", cta:"Simular minha economia" },
  contact: { whatsapp:"5548999999999", phone:"(48) 99999-9999", email:"contato@solarmax.com.br", address:"Santa Catarina, SC" },
  social: { instagram:"https://instagram.com", facebook:"https://facebook.com" },
  whatsappMessage: "Olá! Quero simular minha economia com energia solar.", whatsappLabel: "Simular economia",
  seo: { title:"SolarMax Energia — Energia Solar Residencial e Comercial", description:"Reduza sua conta de luz em até 95% com energia solar. Projeto, instalação e homologação completos.", keywords:"energia solar, painéis solares, economia de energia", ogImage:"" },
  tracking: { googleAnalytics:"", metaPixel:"", googleTagManager:"", tiktokPixel:"" },
  sectionsOrder: ["hero","socialProof","problems","solution","benefits","services","differentials","steps","testimonials","gallery","pricing","faq","contact"],
};

// ------------------------------------------------------------------
// 2. CLÍNICA ODONTOLÓGICA
// ------------------------------------------------------------------
const nicheOdontologia = {
  niche: "Clínica Odontológica",
  theme: "premium",
  companyName: "Sorriso & Cia Odontologia",
  logo: "", favicon: "",
  primaryColor: "#0E0D0B", secondaryColor: "#F3EEE4",
  accentColor: "#2DD4BF", accentColorRgb: "45,212,191", accentColor2: "#F5A623",
  nav: [
    { label:"Início", href:"#hero" }, { label:"Tratamentos", href:"#services" },
    { label:"Diferenciais", href:"#differentials" }, { label:"Depoimentos", href:"#testimonials" },
    { label:"FAQ", href:"#faq" }, { label:"Contato", href:"#contact" },
  ],
  hero: {
    badge: "Odontologia humanizada e de alta tecnologia",
    title: "Um sorriso saudável",
    highlight: "começa com o cuidado certo",
    description: "Tratamentos completos em um ambiente acolhedor, com tecnologia de ponta e uma equipe que cuida de cada detalhe.",
    primaryButton: "Agendar avaliação", secondaryButton: "Conhecer tratamentos",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
  },
  socialProof: { stats: [ { value:"18 anos", label:"de experiência" }, { value:"15 mil+", label:"pacientes atendidos" }, { value:"4.9/5", label:"avaliação dos pacientes" }, { value:"7", label:"especialidades" } ] },
  problems: {
    kicker:"Entendemos você", title:"O medo do dentista não pode ser motivo para adiar seu tratamento",
    subtitle:"Sabemos que ir ao dentista pode gerar ansiedade — por isso pensamos em cada detalhe da experiência.",
    items: [
      { title:"Medo e ansiedade", description:"Muitas pessoas adiam tratamentos por desconforto com consultas anteriores." },
      { title:"Falta de tempo", description:"Encontrar horários compatíveis com a rotina pode ser difícil." },
      { title:"Custo elevado", description:"Tratamentos completos parecem inacessíveis sem planejamento." },
      { title:"Falta de acompanhamento", description:"Sem retorno adequado, pequenos problemas se tornam grandes." },
    ]
  },
  solution: {
    kicker:"Nossa proposta", title:"Atendimento humanizado, do primeiro contato ao pós-tratamento",
    text:"Nossa equipe multidisciplinar acompanha cada etapa do seu tratamento, com tecnologia de ponta e foco total no seu conforto — para que ir ao dentista deixe de ser um problema.",
    benefits:["Avaliação completa e sem pressa","Planejamento de tratamento personalizado","Tecnologia digital de diagnóstico","Acompanhamento contínuo"],
    cta:"Quero agendar minha avaliação",
    image:"https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop",
  },
  benefits: [
    { icon:"heart", title:"Atendimento humanizado", description:"Equipe treinada para acolher pacientes ansiosos." },
    { icon:"chip", title:"Tecnologia digital", description:"Diagnóstico por imagem de última geração." },
    { icon:"shield", title:"Ambiente seguro", description:"Protocolos rígidos de biossegurança em todas as etapas." },
    { icon:"clock", title:"Horários flexíveis", description:"Agenda estendida para encaixar na sua rotina." },
    { icon:"star", title:"Equipe especializada", description:"Profissionais com especialização em cada área da odontologia." },
    { icon:"map", title:"Localização acessível", description:"Fácil acesso e estacionamento no local." },
  ],
  services: [
    { name:"Avaliação e Limpeza", description:"Consulta completa com profilaxia profissional.", price:"a partir de R$ 150", cta:"Agendar", image:"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop" },
    { name:"Ortodontia", description:"Aparelhos fixos, removíveis e alinhadores estéticos.", price:"sob consulta", cta:"Agendar avaliação", image:"https://images.unsplash.com/photo-1595003500447-88e0dabc6d2f?q=80&w=1000&auto=format&fit=crop" },
    { name:"Implantes e Estética", description:"Reabilitação oral completa e harmonização do sorriso.", price:"sob consulta", cta:"Agendar avaliação", image:"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1000&auto=format&fit=crop" },
  ],
  differentials: [
    { icon:"shield", title:"Biossegurança rígida", description:"Protocolos completos de higienização." },
    { icon:"chip", title:"Diagnóstico digital", description:"Raio-x digital de baixa radiação." },
    { icon:"heart", title:"Atendimento sem pressa", description:"Tempo dedicado a cada paciente." },
    { icon:"star", title:"Equipe premiada", description:"Profissionais reconhecidos na região." },
  ],
  steps: [
    { title:"Agende sua avaliação", description:"Marque um horário pelo WhatsApp ou telefone." },
    { title:"Avaliação completa", description:"Exame clínico e, se necessário, exames de imagem." },
    { title:"Plano de tratamento", description:"Você recebe um plano detalhado e transparente." },
    { title:"Início do tratamento", description:"Acompanhamento contínuo até o resultado final." },
  ],
  testimonials: [
    { name:"Renata S.", role:"Paciente (demonstração)", text:"Perdi o medo de dentista depois que comecei a tratar aqui. Equipe incrível.", rating:5 },
    { name:"Paulo H.", role:"Paciente (demonstração)", text:"Fiz meu tratamento ortodôntico e o resultado superou as expectativas.", rating:5 },
    { name:"Camila T.", role:"Paciente (demonstração)", text:"Atendimento rápido, ambiente limpo e profissionais muito atenciosos.", rating:5 },
  ],
  gallery: { enabled:true, title:"Nossa estrutura", images: [
    { src:"https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop", alt:"Consultório" },
    { src:"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop", alt:"Recepção" },
    { src:"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop", alt:"Sala de atendimento" },
    { src:"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=600&auto=format&fit=crop", alt:"Equipamento" },
  ]},
  pricing: { enabled:false, title:"", hidePrice:true, plans:[] },
  faq: [
    { question:"Vocês atendem convênio?", answer:"Atendemos alguns convênios e também consultas particulares com condições facilitadas." },
    { question:"Qual o prazo de um tratamento ortodôntico?", answer:"Varia por caso, mas em média entre 18 e 24 meses, avaliado na consulta inicial." },
    { question:"Quanto custa uma avaliação?", answer:"A avaliação inicial tem valor acessível e é o ponto de partida para montar seu plano de tratamento." },
    { question:"Como agendar uma consulta?", answer:"Basta chamar no WhatsApp e nossa recepção agenda o melhor horário para você." },
    { question:"Atendem emergências?", answer:"Sim, temos encaixe para atendimentos de urgência durante o horário de funcionamento." },
  ],
  finalCta: { title:"Seu sorriso merece o melhor cuidado", text:"Agende agora sua avaliação e dê o primeiro passo para um sorriso saudável.", cta:"Agendar avaliação" },
  contact: { whatsapp:"5548999999999", phone:"(48) 99999-9999", email:"contato@sorrisoecia.com.br", address:"Tubarão, SC" },
  social: { instagram:"https://instagram.com", facebook:"https://facebook.com" },
  whatsappMessage:"Olá! Quero agendar uma avaliação odontológica.", whatsappLabel:"Agendar avaliação",
  seo: { title:"Sorriso & Cia Odontologia — Tratamentos Completos", description:"Odontologia humanizada com tecnologia de ponta. Agende sua avaliação.", keywords:"dentista, clínica odontológica, ortodontia, implantes", ogImage:"" },
  tracking: { googleAnalytics:"", metaPixel:"", googleTagManager:"", tiktokPixel:"" },
  sectionsOrder: ["hero","socialProof","problems","solution","benefits","services","differentials","steps","testimonials","gallery","faq","contact"],
};

// ------------------------------------------------------------------
// 3. IMOBILIÁRIA
// ------------------------------------------------------------------
const nicheImobiliaria = {
  niche: "Imobiliária",
  theme: "corporate",
  companyName: "Habitat Imóveis",
  logo: "", favicon: "",
  primaryColor: "#101828", secondaryColor: "#ffffff",
  accentColor: "#2563EB", accentColorRgb: "37,99,235", accentColor2: "#F5A623",
  nav: [
    { label:"Início", href:"#hero" }, { label:"Imóveis", href:"#services" },
    { label:"Diferenciais", href:"#differentials" }, { label:"Depoimentos", href:"#testimonials" },
    { label:"FAQ", href:"#faq" }, { label:"Contato", href:"#contact" },
  ],
  hero: {
    badge: "Mais de 500 imóveis disponíveis na região",
    title: "Encontre o imóvel ideal",
    highlight: "com quem realmente entende do mercado",
    description: "Compra, venda e locação com assessoria completa do início ao fim — para você fechar negócio com segurança.",
    primaryButton: "Quero encontrar meu imóvel", secondaryButton: "Anunciar meu imóvel",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
  },
  socialProof: { stats: [ { value:"500+", label:"imóveis na carteira" }, { value:"20 anos", label:"de mercado" }, { value:"98%", label:"clientes satisfeitos" }, { value:"1.200+", label:"negócios fechados" } ] },
  problems: {
    kicker:"O desafio", title:"Comprar ou alugar um imóvel não precisa ser complicado",
    subtitle:"Burocracia, insegurança jurídica e falta de opções são as maiores dores de quem procura um imóvel.",
    items: [
      { title:"Excesso de burocracia", description:"Documentação e contratos parecem impossíveis de entender sozinho." },
      { title:"Insegurança na negociação", description:"Medo de pagar mais caro ou cair em armadilhas contratuais." },
      { title:"Poucas opções reais", description:"Anúncios desatualizados ou imóveis que já foram vendidos." },
      { title:"Falta de acompanhamento", description:"Ausência de suporte durante financiamento e vistoria." },
    ]
  },
  solution: {
    kicker:"Nossa proposta", title:"Assessoria completa, da visita à assinatura do contrato",
    text:"Nossa equipe acompanha cada etapa da negociação, com curadoria de imóveis atualizados e suporte jurídico especializado — para você decidir com segurança.",
    benefits:["Carteira de imóveis verificada e atualizada","Assessoria jurídica em todas as etapas","Apoio para financiamento","Acompanhamento até a entrega das chaves"],
    cta:"Quero atendimento personalizado",
    image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  benefits: [
    { icon:"shield", title:"Segurança jurídica", description:"Toda documentação verificada por especialistas." },
    { icon:"map", title:"Curadoria local", description:"Conhecimento profundo dos melhores bairros da região." },
    { icon:"heart", title:"Atendimento próximo", description:"Um corretor dedicado do início ao fim do processo." },
    { icon:"bolt", title:"Agilidade", description:"Processos otimizados para fechar negócio mais rápido." },
    { icon:"chip", title:"Tour virtual", description:"Conheça imóveis remotamente antes da visita presencial." },
    { icon:"star", title:"Reputação consolidada", description:"Anos de mercado com avaliações excelentes." },
  ],
  services: [
    { name:"Compra de Imóveis", description:"Encontramos o imóvel certo para o seu perfil e orçamento.", price:"", cta:"Buscar imóveis", image:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop" },
    { name:"Locação", description:"Imóveis para alugar com contrato seguro e sem burocracia.", price:"", cta:"Ver disponíveis", image:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop" },
    { name:"Venda do seu Imóvel", description:"Anuncie com quem tem alcance real de compradores.", price:"", cta:"Anunciar agora", image:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1000&auto=format&fit=crop" },
  ],
  differentials: [
    { icon:"shield", title:"Assessoria jurídica", description:"Segurança em todo o processo." },
    { icon:"map", title:"Ampla carteira", description:"Centenas de imóveis disponíveis." },
    { icon:"heart", title:"Atendimento dedicado", description:"Um corretor só seu durante a negociação." },
    { icon:"bolt", title:"Agilidade no fechamento", description:"Processos rápidos e transparentes." },
  ],
  steps: [
    { title:"Conte o que você procura", description:"Nos diga seu perfil, orçamento e região de interesse." },
    { title:"Curadoria de opções", description:"Selecionamos os imóveis que realmente fazem sentido para você." },
    { title:"Visitas e negociação", description:"Acompanhamos as visitas e conduzimos a negociação." },
    { title:"Fechamento seguro", description:"Cuidamos da documentação até a entrega das chaves." },
  ],
  testimonials: [
    { name:"Ricardo F.", role:"Comprou um apartamento (demonstração)", text:"Processo super transparente, me senti seguro do início ao fim.", rating:5 },
    { name:"Ana Paula M.", role:"Alugou uma casa (demonstração)", text:"Rápido e sem burocracia, recomendo para quem procura imóvel na região.", rating:5 },
    { name:"Eduardo N.", role:"Vendeu seu imóvel (demonstração)", text:"Vendi meu apartamento em poucas semanas, ótimo trabalho da equipe.", rating:5 },
  ],
  gallery: { enabled:false, title:"", images: [] },
  pricing: { enabled:false, title:"", hidePrice:true, plans:[] },
  faq: [
    { question:"Como funciona a visita a um imóvel?", answer:"Agendamos com o proprietário e um corretor acompanha você durante toda a visita." },
    { question:"Qual o prazo médio para fechar negócio?", answer:"Varia por caso, mas nossa assessoria busca sempre agilizar o processo ao máximo." },
    { question:"Vocês ajudam com financiamento?", answer:"Sim, orientamos e acompanhamos todo o processo de financiamento junto aos bancos parceiros." },
    { question:"Como anunciar meu imóvel?", answer:"Envie fotos e informações pelo WhatsApp que preparamos o anúncio completo." },
    { question:"Atendem toda a região?", answer:"Atendemos a cidade e região metropolitana. Confirme sua localização com nossa equipe." },
  ],
  finalCta: { title:"Vamos encontrar o imóvel certo para você?", text:"Fale agora com um de nossos corretores e comece sua busca sem complicação.", cta:"Falar com um corretor" },
  contact: { whatsapp:"5548999999999", phone:"(48) 99999-9999", email:"contato@habitatimoveis.com.br", address:"Tubarão, SC" },
  social: { instagram:"https://instagram.com", facebook:"https://facebook.com" },
  whatsappMessage:"Olá! Estou procurando um imóvel e vim pelo site.", whatsappLabel:"Falar com corretor",
  seo: { title:"Habitat Imóveis — Compra, Venda e Locação", description:"Encontre o imóvel ideal com assessoria completa. Compra, venda e locação com segurança.", keywords:"imobiliária, comprar imóvel, alugar imóvel, apartamentos", ogImage:"" },
  tracking: { googleAnalytics:"", metaPixel:"", googleTagManager:"", tiktokPixel:"" },
  sectionsOrder: ["hero","socialProof","problems","solution","benefits","services","differentials","steps","testimonials","faq","contact"],
};

// ------------------------------------------------------------------
// 4. ACADEMIA
// ------------------------------------------------------------------
const nicheAcademia = {
  niche: "Academia",
  theme: "bold",
  companyName: "PowerFit Academia",
  logo: "", favicon: "",
  primaryColor: "#000000", secondaryColor: "#ffffff",
  accentColor: "#D7FF3D", accentColorRgb: "215,255,61", accentColor2: "#FF3D3D",
  nav: [
    { label:"Início", href:"#hero" }, { label:"Modalidades", href:"#services" },
    { label:"Planos", href:"#pricing" }, { label:"Resultados", href:"#testimonials" },
    { label:"FAQ", href:"#faq" }, { label:"Contato", href:"#contact" },
  ],
  hero: {
    badge: "Sua transformação começa hoje",
    title: "Treine com quem",
    highlight: "entende de resultado",
    description: "Musculação, funcional e treinos personalizados com uma equipe pronta para te levar até o seu objetivo.",
    primaryButton: "Quero treinar grátis", secondaryButton: "Ver planos",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
  },
  socialProof: { stats: [ { value:"3.000+", label:"alunos ativos" }, { value:"15", label:"modalidades" }, { value:"24h", label:"de funcionamento" }, { value:"4.8/5", label:"avaliação dos alunos" } ] },
  problems: {
    kicker:"Sem desculpas", title:"Falta de resultado geralmente não é falta de esforço — é falta de direção",
    subtitle:"A maioria desiste não por falta de vontade, mas por não ter acompanhamento adequado.",
    items: [
      { title:"Treinos sem orientação", description:"Sem acompanhamento, é fácil treinar errado e não ver resultado." },
      { title:"Falta de motivação", description:"Treinar sozinho torna mais fácil desistir nas primeiras semanas." },
      { title:"Horários incompatíveis", description:"Academias com horário restrito não cabem em rotinas cheias." },
      { title:"Estrutura limitada", description:"Poucos equipamentos tornam o treino repetitivo e menos eficiente." },
    ]
  },
  solution: {
    kicker:"Nossa proposta", title:"Estrutura completa + acompanhamento de verdade",
    text:"Você treina com equipamentos de ponta, professores disponíveis em todos os horários e um planejamento de treino feito para o seu objetivo — seja hipertrofia, perda de peso ou performance.",
    benefits:["Avaliação física completa no início","Treino personalizado por objetivo","Professores disponíveis em todos os horários","Acesso 24 horas, todos os dias"],
    cta:"Quero treinar grátis",
    image:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
  },
  benefits: [
    { icon:"bolt", title:"Resultado rápido", description:"Planejamento estratégico para acelerar seus objetivos." },
    { icon:"clock", title:"Acesso 24 horas", description:"Treine no horário que for melhor para você." },
    { icon:"heart", title:"Acompanhamento próximo", description:"Professores sempre disponíveis para ajustar seu treino." },
    { icon:"chip", title:"Estrutura completa", description:"Equipamentos modernos para todos os tipos de treino." },
    { icon:"star", title:"Comunidade motivadora", description:"Ambiente que estimula a evolução constante." },
    { icon:"shield", title:"Ambiente seguro", description:"Estrutura com monitoramento e equipe sempre presente." },
  ],
  services: [
    { name:"Musculação", description:"Treinos personalizados com acompanhamento profissional.", price:"", cta:"Conhecer", image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop" },
    { name:"Treino Funcional", description:"Aulas em grupo de alta intensidade e queima calórica.", price:"", cta:"Conhecer", image:"https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop" },
    { name:"Personal Trainer", description:"Acompanhamento individual para acelerar seus resultados.", price:"", cta:"Contratar", image:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop" },
  ],
  differentials: [
    { icon:"clock", title:"Aberto 24h", description:"Treine quando quiser." },
    { icon:"heart", title:"Professores sempre presentes", description:"Nunca fique sem orientação." },
    { icon:"chip", title:"Equipamentos modernos", description:"Estrutura completa e bem cuidada." },
    { icon:"star", title:"Comunidade forte", description:"Ambiente que motiva a evoluir." },
  ],
  steps: [
    { title:"Agende sua visita", description:"Conheça a estrutura e converse com nossa equipe." },
    { title:"Avaliação física", description:"Entendemos seu histórico e objetivo." },
    { title:"Treino personalizado", description:"Montamos um plano de treino sob medida." },
    { title:"Evolução contínua", description:"Reavaliações periódicas para ajustar sua jornada." },
  ],
  testimonials: [
    { name:"Bruno K.", role:"Aluno há 2 anos (demonstração)", text:"Perdi 18kg em 8 meses com acompanhamento real dos professores.", rating:5 },
    { name:"Larissa V.", role:"Aluna há 1 ano (demonstração)", text:"O ambiente motiva muito, virou parte da minha rotina.", rating:5 },
    { name:"Felipe D.", role:"Aluno há 3 anos (demonstração)", text:"Estrutura excelente e horário flexível, treino quando quero.", rating:4 },
  ],
  gallery: { enabled:true, title:"Nossa estrutura", images: [
    { src:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop", alt:"Área de musculação" },
    { src:"https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop", alt:"Aula funcional" },
    { src:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop", alt:"Treino personal" },
    { src:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop", alt:"Equipamentos" },
  ]},
  pricing: { enabled:true, title:"Escolha seu plano", hidePrice:false, plans: [
    { name:"Mensal", price:"R$ 99,90", description:"Sem fidelidade.", benefits:["Acesso 24h","Todas as modalidades","Avaliação física"], cta:"Quero esse plano" },
    { name:"Trimestral", price:"R$ 269,90", featured:true, description:"Economia de 10%.", benefits:["Tudo do plano Mensal","1 avaliação extra","Desconto em produtos"], cta:"Quero esse plano" },
    { name:"Anual", price:"R$ 899,90", description:"O melhor custo-benefício.", benefits:["Tudo do plano Trimestral","Personal incluso (2x/mês)","Prioridade em aulas"], cta:"Quero esse plano" },
  ]},
  faq: [
    { question:"Preciso de experiência para começar?", answer:"Não, nossa equipe monta um treino adaptado ao seu nível, seja você iniciante ou avançado." },
    { question:"Qual o horário de funcionamento?", answer:"Funcionamos 24 horas, todos os dias da semana." },
    { question:"Quanto custa a mensalidade?", answer:"Temos planos a partir de R$ 99,90/mês, sem fidelidade obrigatória." },
    { question:"Como faço matrícula?", answer:"Chame no WhatsApp e agende uma visita para conhecer a estrutura antes de decidir." },
    { question:"Tem aula experimental?", answer:"Sim, oferecemos um treino experimental gratuito para você conhecer a academia." },
  ],
  finalCta: { title:"Sua evolução começa com uma decisão", text:"Agende seu treino experimental gratuito e sinta a diferença.", cta:"Quero treinar grátis" },
  contact: { whatsapp:"5548999999999", phone:"(48) 99999-9999", email:"contato@powerfit.com.br", address:"Tubarão, SC" },
  social: { instagram:"https://instagram.com", facebook:"https://facebook.com" },
  whatsappMessage:"Olá! Quero agendar um treino experimental gratuito.", whatsappLabel:"Treino grátis",
  seo: { title:"PowerFit Academia — Musculação, Funcional e Personal", description:"Academia 24h com acompanhamento profissional. Agende seu treino experimental gratuito.", keywords:"academia, musculação, treino funcional, personal trainer", ogImage:"" },
  tracking: { googleAnalytics:"", metaPixel:"", googleTagManager:"", tiktokPixel:"" },
  sectionsOrder: ["hero","socialProof","problems","solution","benefits","services","differentials","steps","testimonials","gallery","pricing","faq","contact"],
};

/* Para usar qualquer um destes exemplos:
   1. Copie o objeto inteiro (ex: nicheEnergiaSolar)
   2. No index.html, substitua o conteúdo de `const landingConfig = {...}` por este objeto
   3. Ajuste imagens reais, número de WhatsApp e textos definitivos
   4. Salve e publique
*/

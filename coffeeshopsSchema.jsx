import { generateFAQSchema } from '../generators';

export const coffeeshopsFAQData = [
  {
    question: "Turistas podem entrar em coffeeshops em Amsterdam?",
    answer: "SIM! Turistas maiores de 18 anos são bem-vindos em coffeeshops. Você precisa levar passaporte ou ID válido. Coffeeshops são estabelecimentos legais e regulamentados onde cannabis é vendida sob a política de tolerância holandesa (gedoogbeleid). NUNCA compre cannabis na rua - é ilegal e perigoso. Sempre compre em coffeeshops oficiais."
  },
  {
    question: "Qual a diferença entre 'coffeeshop' e 'café' em Amsterdam?",
    answer: "COFFEESHOP (uma palavra) = estabelecimento que vende cannabis legalmente. CAFÉ ou KOFFIEHUIS = estabelecimento normal que vende café, torta de maçã e lanches. NÃO confunda! Se você quer apenas um café, procure por 'café' ou 'koffiehuis'. Em coffeeshops, você pode consumir cannabis mas geralmente não servem álcool."
  },
  {
    question: "Quais são as regras para usar coffeeshops em Amsterdam?",
    answer: "Regras principais: 1) Proibido para menores de 18 anos (ID obrigatório). 2) Proibido vender álcool na maioria. 3) Proibido tabaco dentro (lei antifumo) - use substitutos de ervas. 4) Máximo 5g por pessoa por compra. 5) NUNCA compre na rua. 6) Não pode usar em espaços públicos (tecnicamente ilegal, mas tolerado em alguns parques). 7) Respeite locais e outros clientes - seja discreto."
  },
  {
    question: "O que são 'space cakes' e quais os cuidados?",
    answer: "Space cakes são bolos/brownies com cannabis. CUIDADO: o efeito demora 1-2 HORAS para começar e é MUITO mais forte que fumar. Iniciantes DEVEM começar com 1/4 do bolo e esperar 2 horas completas antes de comer mais. Overdose não mata mas causa paranoia e ansiedade extrema (bad trip). Muitos turistas comem demais por achar que não fez efeito. Sempre peça conselhos ao budtender se for primeira vez."
  },
  {
    question: "O que é gedoogbeleid?",
    answer: "Gedoogbeleid é a política holandesa de tolerância pragmática. Cannabis não é legal na Holanda - é DESCRIMINALIZADA. Isso significa: uso pessoal em coffeeshops é tolerado e não processado, mas tecnicamente ainda é ilegal sob lei federal. É um equilíbrio único que permite regulamentação sem legalização completa. Por isso coffeeshops têm regras rígidas: não podem ter mais de 500g em estoque, não podem vender para menores, não podem fazer propaganda."
  },
  {
    question: "Quais são os melhores coffeeshops de Amsterdam?",
    answer: "Depende do que procura. Para AMBIENTE: Dampkring (filmado em Ocean's Twelve), Greenhouse (vencedor de prêmios), 't Doktertje (histórico e acolhedor). Para QUALIDADE: Boerejongens (top em genéticas), Amnesia (Cali weed premium), Grey Area (famoso entre conhecedores). Para INICIANTES: The Bulldog (turístico mas acessível), Coffeeshop Amsterdam (menu claro). Evite: coffeeshops muito próximos à Estação Central ou Dam Square - preços inflacionados e qualidade irregular."
  },
  {
    question: "Posso levar cannabis para fora da Holanda?",
    answer: "NÃO! É CRIME internacional. Atravessar qualquer fronteira com cannabis (mesmo pequenas quantidades) é tráfico internacional de drogas. Aeroportos têm cães farejadores. A tolerância holandesa termina na fronteira. Pena pode incluir prisão. Consuma tudo antes de sair ou descarte adequadamente. Isso vale para voos, trens, carros - qualquer meio de transporte."
  }
];

export const coffeeshopsSchema = generateFAQSchema(coffeeshopsFAQData);

export default coffeeshopsSchema;
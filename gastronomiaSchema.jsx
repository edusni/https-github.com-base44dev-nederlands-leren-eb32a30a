import { generateFAQSchema } from '../generators';

export const gastronomiaFAQData = [
  {
    question: "Qual é a comida de rua imperdível em Amsterdam?",
    answer: "Você não pode sair sem provar o Stroopwafel fresco (waffle recheado com caramelo), vendido nos mercados como Albert Cuypmarkt. Outras comidas de rua essenciais: Haring (arenque cru com cebola e picles), Bitterballen (bolinhos fritos recheados), Poffertjes (mini panquecas com açúcar de confeiteiro e manteiga), e Kibbeling (peixe frito empanado). Para encontrar as melhores versões, evite barracas turísticas perto da Dam Square e vá para mercados locais ou fish stalls tradicionais."
  },
  {
    question: "O que é o Rijsttafel e onde comer?",
    answer: "É a 'Mesa de Arroz' indonésia - herança colonial holandesa que se tornou prato nacional não oficial. Consiste em 15-20 pequenos pratos servidos simultaneamente ao redor de uma grande porção de arroz. Inclui satay, rendang, gado-gado, sambal, e muito mais. Melhores lugares: Restaurant Blauw (De Pijp), Sampurna (Centrum), Blue Pepper (Michelin star indonésio). Custa €25-40 por pessoa. Dica: vá com fome e peça para 2 pessoas - é MUITA comida."
  },
  {
    question: "Qual é a etiqueta dos Brown Cafés?",
    answer: "São os pubs históricos de Amsterdam com paredes marrons de décadas de fumaça de tabaco (agora proibido, mas a cor permanece). Etiqueta: vá ao balcão para pedir e pagar na hora (não espere garçom na mesa), não reserve mesa (sente onde há espaço), converse com locais (faz parte da experiência), peça cerveja local (Amstel, Heineken, ou craft beer holandesa). Não tire fotos invasivas - são lugares de convívio local, não atrações turísticas. Melhores: Café Hoppe, 't Smalle, De Twee Zwaantjes."
  },
  {
    question: "Quanto custa comer em Amsterdam?",
    answer: "Orçamento médio por refeição: Café da manhã €5-10 (padaria), Almoço casual €10-15 (broodje/sanduíche), Jantar restaurante médio €20-35, Jantar high-end €50-100+. Comida de rua €3-8. Cerveja no bar €5-7. Supermercado para cozinhar: €5-10/refeição. Dicas para economizar: almoço é mais barato que jantar (peça dagschotel/prato do dia), supermercados Albert Heijn e Jumbo têm refeições prontas por €3-5, evite restaurantes na Damrak e Leidseplein (turístico = caro), vá a bairros como De Pijp e Oud-West."
  },
  {
    question: "O que são os 'Albert Heijn' e vale a pena?",
    answer: "É a maior rede de supermercados da Holanda - está LITERALMENTE em cada esquina de Amsterdam. Vale MUITO a pena para: café da manhã barato (croissants frescos €1), lanches rápidos (sanduíches prontos €3-5), frutas, água, snacks. A linha 'AH to go' tem mini-lojas em estações de trem abertas 24h. Dica insider: produtos da marca própria AH são excelentes e baratos. Experimente: stroopwafels AH (€1,50), hagelslag (granulado de chocolate para pão, muito holandês), e Drop (alcaçuz holandês - amor ou ódio total)."
  },
  {
    question: "Amsterdam tem comida vegetariana/vegana?",
    answer: "Amsterdam é um PARAÍSO vegetariano/vegano - uma das melhores cidades da Europa para isso. Destaques: The Vegan Junkfood Bar (burgers e comfort food), Meatless District (fine dining vegano), TerraZen Centre (vegetariano asiático), Mr. & Mrs. Watson (cheese shop 100% vegano). Quase todo restaurante tem opções plant-based claramente marcadas no menu. Mercados como Foodhallen têm múltiplos stands veganos. Supermercados têm seções enormes de produtos veganos (Albert Heijn tem linha 'Veggie' excelente e barata)."
  },
  {
    question: "Quais pratos holandeses tradicionais eu PRECISO experimentar?",
    answer: "Obrigatórios: Stamppot (purê de batata com vegetais e linguiça), Haring (arenque cru - prove em fish stall tradicional), Bitterballen (aperitivo frito com ragout), Erwtensoep/Snert (sopa de ervilha super espessa - tradicional no inverno), Poffertjes (mini panquecas fofas), Stroopwafel (waffle de caramelo - compre FRESCO no mercado), Appeltaart (torta de maçã holandesa - diferente da americana), e Patat (batata frita holandesa com maionese - sim, maionese, não ketchup). Para sobremesa: Tompouce (pastel rosa de creme). Evite: 'Dutch pancakes' em restaurantes turísticos (caros e medianos)."
  },
  {
    question: "Vale a pena reservar restaurantes com antecedência?",
    answer: "Depende. PRECISA reservar (1-2 meses antes): restaurantes Michelin, RIJKS (no Rijksmuseum), Cafe de Klos, The Duchess, qualquer lugar 'instagramável' famoso. RECOMENDADO reservar (1-2 semanas): restaurantes de bairro populares, restaurantes indonésios top, spots de brunch no fim de semana. NÃO precisa: Brown cafés, comida de rua, bares informais, restaurantes de almoco casual, padarias. Dica: muitos holandeses jantam cedo (18h-19h) - se você for depois das 20h30, consegue mesa sem reserva em vários lugares."
  }
];

export const gastronomiaSchema = generateFAQSchema(gastronomiaFAQData);

export default gastronomiaSchema;
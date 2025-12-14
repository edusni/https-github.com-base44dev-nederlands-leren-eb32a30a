import { generateFAQSchema, generateAttractionSchema, generateItemListSchema } from '../generators';

const BASE_URL = "https://amsterdu.com/o-que-fazer-amsterdam";

// ============= ATTRACTIONS LIST =============
export const attractionsList = [
  {
    name: "Rijksmuseum",
    description: "O maior museu da Holanda com obras-primas de Rembrandt, Vermeer e Van Gogh. A coleção permanente cobre 800 anos de história da arte holandesa, incluindo A Ronda Noturna de Rembrandt.",
    url: `${BASE_URL}#rijksmuseum`,
    streetAddress: "Museumstraat 1",
    postalCode: "1071 XX",
    latitude: "52.3600",
    longitude: "4.8852",
    priceRange: "€€"
  },
  {
    name: "Museu Van Gogh",
    description: "A maior coleção de obras de Vincent van Gogh do mundo, com mais de 200 pinturas, 500 desenhos e 750 cartas. Inclui obras-primas como Os Comedores de Batata, Girassóis e Amendoeiras em Flor.",
    url: `${BASE_URL}#van-gogh`,
    streetAddress: "Museumplein 6",
    postalCode: "1071 DJ",
    latitude: "52.3584",
    longitude: "4.8811",
    priceRange: "€€"
  },
  {
    name: "Casa de Anne Frank",
    description: "O esconderijo secreto onde Anne Frank escreveu seu famoso diário durante a Segunda Guerra Mundial. Uma experiência profundamente emocionante e educativa sobre o Holocausto.",
    url: `${BASE_URL}#anne-frank`,
    streetAddress: "Prinsengracht 263-267",
    postalCode: "1016 GV",
    latitude: "52.3752",
    longitude: "4.8840",
    priceRange: "€€"
  },
  {
    name: "Canais de Amsterdam",
    description: "Patrimônio Mundial da UNESCO, os canais do século XVII formam o cartão-postal da cidade. Passeios de barco oferecem perspectiva única da arquitetura e história amsterdamiana.",
    url: `${BASE_URL}#canais`,
    latitude: "52.3702",
    longitude: "4.8952",
    priceRange: "€-€€€"
  },
  {
    name: "Jordaan",
    description: "Bairro histórico e charmoso, repleto de galerias, cafés aconchegantes, mercados de rua e lojas vintage. O coração boêmio de Amsterdam com arquitetura do século XVII preservada.",
    url: `${BASE_URL}#jordaan`,
    latitude: "52.3789",
    longitude: "4.8844",
    priceRange: "Grátis"
  }
];

// ============= FAQ DATA =============
export const atracoesFAQData = [
  {
    question: "Como conseguir ingressos para os museus de Amsterdam?",
    answer: "Os ingressos esgotam meses antes, especialmente para Casa de Anne Frank, Rijksmuseum e Van Gogh. Reserve online no site oficial com 2-3 meses de antecedência. Evite comprar de revendedores. Para Anne Frank, os ingressos são liberados às terças-feiras às 10h (horário de Amsterdam) para visitas nas próximas 6 semanas. I Amsterdam City Card oferece entrada gratuita em vários museus e pode valer a pena."
  },
  {
    question: "O que são os Hofjes de Amsterdam?",
    answer: "São pátios secretos medievais, originalmente construídos como residências para viúvas e idosos. Hoje são joias escondidas no meio da cidade - pequenos oásis de tranquilidade com jardins e arquitetura histórica. A maioria ainda é residência privada, mas alguns permitem visitas respeitosas durante o dia. Begijnhof é o mais famoso e acessível."
  },
  {
    question: "Onde tirar a foto clássica dos canais de Amsterdam?",
    answer: "Vista das 15 Pontes: Reguliersgracht com a Herengracht oferece a vista icônica de múltiplas pontes alinhadas (melhor à noite com as pontes iluminadas). Ponte Magere Brug ao entardecer. Brouwersgracht com vista para torres da igreja. Prinsengracht perto da Torre Westerkerk. Para fotos de bicicletas e canais, qualquer ponte em Jordaan funciona perfeitamente."
  },
  {
    question: "Vale a pena comprar o I Amsterdam City Card?",
    answer: "Depende do seu estilo de viagem. Vale MUITO a pena se você planeja visitar 3+ museus e usar transporte público intensamente. Inclui entrada gratuita em Rijksmuseum, Van Gogh, Stedelijk, passeio de barco pelos canais e transporte ilimitado. Para 3 dias, o card se paga se você visitar 2 museus grandes + usar transporte. Não inclui Casa de Anne Frank (ingresso separado necessário)."
  },
  {
    question: "Qual a melhor época para visitar Amsterdam?",
    answer: "Abril-Maio (primavera) é mágico com tulipas e clima agradável, mas é alta temporada e caro. Setembro-Outubro (outono) tem menos turistas, clima bom e eventos culturais. Inverno (novembro-março) é frio mas charmoso, com preços mais baixos e Amsterdam mais autêntica. Evite King's Day (27 de abril) se não gosta de multidões extremas. Para tulipas no Keukenhof, vá entre março e maio."
  },
  {
    question: "Amsterdam é segura para turistas?",
    answer: "Sim, Amsterdam é muito segura. Crime violento é raro. Principais cuidados: batedores de carteira em áreas turísticas lotadas (Dam Square, trams, mercados), não deixe bicicleta sem cadeado resistente, evite Red Light District tarde da noite se sozinho. Cuide de seus pertences em estações de trem. No geral, usando senso comum, Amsterdam é um dos destinos mais seguros da Europa."
  }
];

// ============= GENERATED SCHEMAS =============
export const atracoesListSchema = generateItemListSchema(
  attractionsList.map(a => generateAttractionSchema(a))
);

export const atracoesFAQSchema = generateFAQSchema(atracoesFAQData);

// Combined export
export const atracoesSchema = [atracoesListSchema, atracoesFAQSchema].filter(Boolean);

export default atracoesSchema;
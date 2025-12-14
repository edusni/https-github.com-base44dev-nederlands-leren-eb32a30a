import { generateFAQSchema } from '../generators';

export const arredoresFAQData = [
  {
    question: "Vale a pena visitar Keukenhof? Quando está aberto?",
    answer: "SIM! Keukenhof é o jardim de tulipas mais impressionante da Europa com 7 milhões de flores. Abre apenas 8 semanas por ano (meados de março a meados de maio). O pico de floração é geralmente entre 15-25 de abril. Reserve ingressos online com antecedência. Como chegar: trem até Schiphol + ônibus direto Keukenhof Express (858), ou tours organizados de Amsterdam. Chegue na abertura (8h) para evitar multidões. Tempo necessário: 3-4 horas."
  },
  {
    question: "Qual a melhor cidade para bate-volta de Amsterdam: Haarlem, Utrecht ou Leiden?",
    answer: "Depende do seu interesse. HAARLEM (15 min de trem): 'mini-Amsterdam' mais tranquila, arquitetura medieval, ótima para meio-dia. UTRECHT (30 min): cidade universitária vibrante com canais únicos de dois níveis e terraços à beira d'água. LEIDEN (35 min): berço de Rembrandt, cidade mais antiga da Holanda, universidade prestigiada, menos turística. Para primeiro bate-volta: escolha Haarlem pela proximidade e charme."
  },
  {
    question: "Como visitar os moinhos de Zaanse Schans?",
    answer: "Zaanse Schans fica a 20 minutos de trem de Amsterdam Central (estação Zaandam Kogerveld + 15 min caminhada, ou Koog-Zaandijk + 10 min). GRATUITO para andar pela vila e ver moinhos por fora. Pago para entrar nos moinhos (€5-8 cada). Melhor horário: manhã cedo (8h-10h) antes dos grupos de turismo. Tempo necessário: 2-3 horas. Combine com visita a Zaandam (arquitetura moderna famosa - hotel Inntel). Evite fins de semana - MUITO lotado."
  },
  {
    question: "Dá para fazer bate-volta para Bruges ou Bruxelas de Amsterdam?",
    answer: "TECNICAMENTE sim, mas NÃO é recomendado. Bruges fica a 3h30 de trem (ida), Bruxelas a 2h50. Você gastará 5-7 horas só em transporte, sobrando poucas horas para explorar. Melhor estratégia: se for visitar Bélgica, reserve 2-3 noites separadas. Para bate-voltas de Amsterdam, foque em destinos a menos de 1h: Haarlem, Utrecht, Leiden, Delft, Rotterdam, Giethoorn."
  },
  {
    question: "O que é a rota Waterland de bicicleta?",
    answer: "É a rota secreta que 99% dos turistas não conhecem! Pegue a balsa GRATUITA de Amsterdam Central para Noord, alugue uma bike e pedale 20 minutos até a região de Waterland. Você encontrará a Holanda rural autêntica: campos abertos, vacas, diques, vilarejos históricos como Durgerdam (casas de madeira na beira do IJsselmeer), Ransdorp (igreja com torre que você pode subir) e Holysloot. Fotos incríveis, zero turistas, experiência única. Total: 2-4 horas de passeio."
  },
  {
    question: "Como visitar Giethoorn (a 'Veneza Holandesa')?",
    answer: "Giethoorn fica a 2 horas de Amsterdam (carro ou trem+ônibus). É uma vila sem ruas - só canais e passarelas. Alugue um barco elétrico (€20-30/hora, não precisa licença) ou faça passeio guiado. EVITE fins de semana e feriados - fica lotado de grupos de turismo asiáticos. Melhor época: primavera/verão para sol, outono para cores. Tempo necessário: meio dia a dia inteiro. Dica: durma uma noite para curtir de manhã cedo sem turistas."
  },
  {
    question: "Vale a pena ir a Rotterdam de Amsterdam?",
    answer: "SIM, especialmente se você curte arquitetura moderna. Rotterdam é o oposto de Amsterdam - reconstruída após WWII com prédios futuristas. Destaques: Casas Cubo (Kubuswoningen), Mercado Markthal, ponte Erasmusbrug, museu Boijmans. Trem direto: 40 minutos, €16 ida e volta. Combine com Delft (10 min de trem) para ver a cidade da porcelana azul e Vermeer. Tempo ideal: dia inteiro."
  }
];

export const arredoresSchema = generateFAQSchema(arredoresFAQData);

export default arredoresSchema;
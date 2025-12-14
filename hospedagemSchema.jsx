import { generateFAQSchema } from '../generators';

export const hospedagemFAQData = [
  {
    question: "Onde ficar em Amsterdam? Qual é o melhor bairro?",
    answer: "Depende do seu perfil: Jordaan é charmoso e central; De Pijp é vibrante com boa gastronomia; Centrum é conveniente mas turístico; Oud-West é autêntico e acessível. Para famílias, Amsterdam Noord oferece mais espaço. Evite ficar muito longe do centro ou em áreas sem transporte público próximo."
  },
  {
    question: "Quanto custa hospedagem em Amsterdam por noite?",
    answer: "Os preços variam muito: Albergues (€25-45/noite), Hotéis econômicos (€80-120), Hotéis médio (€120-200), Hotéis luxury (€200+). Airbnb pode ser mais barato para grupos, mas verifique a taxa turística de Amsterdam (7% sobre o valor da estadia)."
  },
  {
    question: "É seguro ficar em Amsterdam Noord?",
    answer: "Sim, Amsterdam Noord é seguro e está se tornando cada vez mais popular. A travessia de balsa gratuita conecta Noord ao centro em 5 minutos. É uma ótima opção para quem busca preços mais acessíveis sem abrir mão da proximidade com o centro."
  },
  {
    question: "Vale a pena ficar no Red Light District?",
    answer: "É conveniente pela localização central, mas pode ser barulhento à noite e muito turístico. Se você quer experiência autêntica de Amsterdam, considere bairros como Jordaan, De Pijp ou Oud-West."
  },
  {
    question: "Qual a diferença entre hotel e houseboat em Amsterdam?",
    answer: "Houseboats são barcos convertidos em acomodações flutuantes nos canais. Oferecem experiência única e autêntica, mas podem ser apertados e balançar levemente. Hotéis são mais convencionais e previsíveis. Para primeira visita, hotel é mais prático; para experiência diferenciada, houseboat é memorável."
  },
  {
    question: "Preciso reservar hospedagem com antecedência?",
    answer: "SIM, especialmente para: King's Day (27 abril), Eurovision, Amsterdam Dance Event, feriados europeus e alta temporada (abril-agosto). Reserve com 2-3 meses de antecedência nestas datas. Fora da alta temporada, 2-3 semanas é suficiente para a maioria dos hotéis."
  }
];

export const hospedagemSchema = generateFAQSchema(hospedagemFAQData);

export default hospedagemSchema;
import React from 'react';

/**
 * Schema JSON-LD para FAQ sobre Amsterdam
 * Melhora SEO e exibição em resultados de busca
 */
export default function BlogSchemaFAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qual a melhor época para visitar Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Abril a maio (primavera) e setembro a outubro (outono) são as melhores épocas. O clima é agradável, há menos turistas e os preços são mais baixos. A primavera tem tulipas florescendo, enquanto o outono oferece cores incríveis nos parques."
        }
      },
      {
        "@type": "Question",
        "name": "Quantos dias são necessários para conhecer Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Recomendamos 3-4 dias para conhecer as principais atrações. Com 5-7 dias, você pode explorar melhor os bairros e fazer day trips para Zaanse Schans, Haarlem ou Keukenhof (primavera)."
        }
      },
      {
        "@type": "Question",
        "name": "É necessário visto para brasileiros visitarem Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Não é necessário visto para estadias de até 90 dias no Espaço Schengen. Você precisa apenas de passaporte válido por pelo menos 6 meses, passagem de volta, comprovante de hospedagem e seguro viagem."
        }
      },
      {
        "@type": "Question",
        "name": "Como funciona o transporte público em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "O transporte público usa o sistema OV-chipkaart (cartão recarregável) ou OVpay (cartão de crédito contactless). Inclui trams, metrô, ônibus e balsas gratuitas. Muitos turistas alugam bicicletas para se locomover como os locais."
        }
      },
      {
        "@type": "Question",
        "name": "Qual o orçamento médio diário em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Budget: €50-70/dia (hostel, comida básica, transporte público). Médio: €100-150/dia (hotel 3*, restaurantes, atrações). Conforto: €200+/dia (hotel 4*+, restaurantes melhores, tours)."
        }
      },
      {
        "@type": "Question",
        "name": "Quais são as atrações imperdíveis de Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Rijksmuseum, Museu Van Gogh, Casa de Anne Frank, passeio pelos canais, Jordaan, Mercado de Flores, Red Light District, Vondelpark e NDSM (alternativo)."
        }
      },
      {
        "@type": "Question",
        "name": "É seguro andar de bicicleta em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim, mas exige atenção. As ciclovias são bem sinalizadas, mas o tráfego é intenso. Regras: sempre à direita, sinalize mudanças, cuidado com pedestres e trams. Não ande na ciclovia se for pedestre!"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
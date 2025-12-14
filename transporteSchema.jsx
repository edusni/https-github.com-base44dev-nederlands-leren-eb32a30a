/**
 * Schemas JSON-LD para Transporte em Amsterdam
 * Isolado para melhor organização e reutilização
 * 
 * Usado em: pages/Transporte.jsx
 */

export const transporteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qual é a regra mais importante ao andar em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NUNCA ande ou pare na ciclovia vermelha. Amsterdamers levam isso muito a sério e você pode causar acidentes graves. As ciclovias têm prioridade absoluta - até sobre pedestres. Se ouvir uma campainha, saia imediatamente. Sempre olhe para os dois lados antes de atravessar uma ciclovia, mesmo que esteja na faixa de pedestres."
        }
      },
      {
        "@type": "Question",
        "name": "Como funciona o pagamento do transporte público (OV-chipkaart e OVpay)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Use seu cartão contactless (crédito/débito) ou Apple/Google Pay - é o OVpay. Basta encostar no leitor azul ao entrar E ao sair (check-in/check-out). Se esquecer de fazer check-out, paga a tarifa máxima. Alternativamente, compre um OV-chipkaart anônimo (€7,50) e carregue crédito. Uma viagem de tram/metrô/ônibus custa €3,40 (1 hora). GVB Day Pass (€9) vale a pena se fizer 3+ viagens."
        }
      },
      {
        "@type": "Question",
        "name": "Qual o perigo dos trilhos do tram?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Se a roda da bike entrar no trilho do tram em ângulo errado, você CAI instantaneamente - é o acidente mais comum com turistas. Sempre atravesse trilhos em ângulo de 90 graus (perpendicular). Se precisar virar, faça isso ANTES ou DEPOIS dos trilhos, nunca em cima. O mesmo vale para pedestres com salto alto - o sapato pode prender no trilho."
        }
      },
      {
        "@type": "Question",
        "name": "Vale a pena alugar bicicleta em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Depende da sua experiência e confiança. Se você pedala bem e está confortável no trânsito urbano, é a melhor forma de explorar a cidade como um local. Custo: €10-15/dia. Pontos de atenção: trânsito intenso, regras rígidas, risco de roubo (sempre use dois cadeados), trilhos do tram perigosos. Se tem pouca experiência, considere bike elétrica ou tour guiado primeiro para aprender as regras."
        }
      },
      {
        "@type": "Question",
        "name": "Como ir do Aeroporto Schiphol para o centro de Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Trem é a melhor opção: 15-20 minutos direto para Amsterdam Centraal, sai a cada 10 minutos, custa €5-6. Compre na máquina automática (aceita cartão) ou use OVpay. Táxi custa €40-50 e leva 20-30 min. Uber/Bolt similar. Ônibus 397 (Amsterdam Airport Express) custa €6,50, leva 30 min, para em vários hotéis. Evite táxis ilegais na saída - use apenas táxis oficiais da fila."
        }
      },
      {
        "@type": "Question",
        "name": "O que é a Amsterdam Travel Ticket e vale a pena?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "É um passe que inclui viagem de ida E volta do aeroporto + transporte ilimitado em Amsterdam. Versões: 1 dia (€20), 2 dias (€26,50), 3 dias (€33). Vale a pena SE você vai usar transporte público 3+ vezes por dia E precisa ir/voltar do aeroporto. Se for ficar no centro e andar a pé, não compensa. Alternativa: OVpay (pague por viagem) é mais flexível."
        }
      },
      {
        "@type": "Question",
        "name": "Posso usar táxi/Uber em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim, mas é caro. Táxis oficiais são confiáveis mas caros (tarifa inicial €3 + €2,35/km). Uber e Bolt funcionam bem e são mais baratos que táxi tradicional. Útil para: volta de balada tarde da noite, quando está chovendo muito, trajetos com bagagem pesada, ou para lugares fora do centro sem transporte público. Para uso diário, bike ou transporte público são muito melhores."
        }
      },
      {
        "@type": "Question",
        "name": "É seguro andar de transporte público à noite em Amsterdam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim, muito seguro. Trams noturnos circulam até 00h30. Depois disso, há ônibus noturnos (N-routes) que cobrem toda a cidade. Metrô funciona até 00h30 em dias de semana, 01h30 sexta/sábado. Estações principais (Centraal, Dam) têm segurança 24h. Evite vagões completamente vazios tarde da noite, prefira ficar perto de outras pessoas. No geral, Amsterdam tem baixíssima criminalidade no transporte público."
        }
      }
    ]
  }
];
import { useEffect, useRef } from 'react';

/**
 * Componente SEO otimizado com cleanup adequado e meta tags modernas
 * Versão 2.0 - Corrigido memory leaks e meta tags obsoletas
 */

const SEO = ({ 
  title = "Amsterdu - Guia Completo de Amsterdam 2025 | Dicas, Roteiros e Segredos Locais",
  description = "O guia mais completo de Amsterdam em português brasileiro. Dicas testadas por quem mora na cidade: hospedagem, transporte, gastronomia, coffeeshops e atrações imperdíveis.",
  url = "https://amsterdu.com",
  image = "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/1c4a54bcb_imagem-otimizada.webp",
  type = "website",
  section = "home",
  breadcrumbs = [],
  articleData = null,
  faqData = null,
  customSchemas = [],
  themeColor = "#ff6600",
  preconnectUrls = [],
  lang = "pt"
}) => {
  // Ref para rastrear elementos criados dinamicamente para cleanup
  const createdElements = useRef(new Set());
  
  useEffect(() => {
    // Limpar elementos da renderização anterior
    createdElements.current.forEach(el => {
      if (el && el.parentNode === document.head) {
        document.head.removeChild(el);
      }
    });
    createdElements.current.clear();

    // ===== META TAGS CRÍTICAS =====
    document.title = title;
    
    const updateMetaTag = (name, content, isProperty = false) => {
      if (!content) return;
      
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
        createdElements.current.add(element);
      }
      
      element.setAttribute('content', content);
    };

    const addResourceHint = (rel, href, crossorigin = false) => {
      if (document.querySelector(`link[rel="${rel}"][href="${href}"]`)) return;
      
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (crossorigin) link.crossOrigin = 'anonymous';
      document.head.insertBefore(link, document.head.firstChild);
      createdElements.current.add(link);
    };

    // Preconnect para domínios externos críticos (default)
    const defaultPreconnects = [
      'https://qtrypzzcjebvfcihiynt.supabase.co',
      'https://base44.app'
    ];

    // Combinar preconnects padrão com os específicos da página
    [...defaultPreconnects, ...preconnectUrls].forEach(preconnectUrl => {
      addResourceHint('preconnect', preconnectUrl);
    });

    addResourceHint('dns-prefetch', 'https://www.googletagmanager.com');

    // ✅ THEME COLOR DINÂMICO
    updateMetaTag('theme-color', themeColor);
    updateMetaTag('msapplication-TileColor', themeColor);

    // ✅ VERIFICAÇÃO PINTEREST
    updateMetaTag('4a8405182598823', 'cb609bf2b8413d0a98f27e702f2a4218');

    // ===== TRUNCAMENTO INTELIGENTE (última palavra completa) =====
    const truncateDescription = (desc, maxLength = 160) => {
      if (desc.length <= maxLength) return desc;
      const truncated = desc.substring(0, maxLength);
      const lastSpace = truncated.lastIndexOf(' ');
      return (lastSpace > 100 ? truncated.substring(0, lastSpace) : truncated.substring(0, 157)) + '...';
    };

    const optimizedDescription = truncateDescription(description);
    
    // ===== META TAGS BÁSICAS (removidas obsoletas: keywords, revisit-after) =====
    updateMetaTag('description', optimizedDescription);
    updateMetaTag('author', 'Amsterdu - Amsterdam for You');
    updateMetaTag('content-language', lang === 'en' ? 'en' : 'pt-BR');
    updateMetaTag('geo.region', 'NL');
    updateMetaTag('geo.placename', 'Amsterdam');
    updateMetaTag('geo.position', '52.3676;4.9041');
    updateMetaTag('ICBM', '52.3676, 4.9041');
    updateMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMetaTag('googlebot', 'index, follow, max-image-preview:large, max-snippet:-1');
    updateMetaTag('referrer', 'origin-when-cross-origin');
    
    // ===== OPEN GRAPH =====
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', optimizedDescription, true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:image', image, true);
    if (image && image.startsWith('http:')) {
        updateMetaTag('og:image:secure_url', image.replace('http:', 'https:'), true);
    }
    updateMetaTag('og:image:width', '1200', true);
    updateMetaTag('og:image:height', '630', true);
    updateMetaTag('og:image:alt', title, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:site_name', 'Amsterdu', true);
    updateMetaTag('og:locale', lang === 'en' ? 'en_US' : 'pt_BR', true);
    updateMetaTag('og:locale:alternate', lang === 'en' ? 'pt_BR' : 'en_US', true);
    updateMetaTag('article:publisher', 'https://facebook.com/amsterdu', true);
    updateMetaTag('article:author', 'https://amsterdu.com/quem-e-o-du', true);
    
    // ===== TWITTER CARD =====
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', optimizedDescription);
    updateMetaTag('twitter:image', image);
    updateMetaTag('twitter:image:alt', title);
    updateMetaTag('twitter:site', '@amsterdu');
    updateMetaTag('twitter:creator', '@amsterdu');
    
    // ===== MOBILE & THEME =====
    updateMetaTag('mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');
    updateMetaTag('apple-mobile-web-app-title', 'Amsterdu');
    updateMetaTag('format-detection', 'telephone=no');
    
    // ===== CANONICAL URL =====
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    
    const canonicalUrl = url
      .replace(/^https?:\/\/(www\.)?/, 'https://')
      .replace(/\/$/, '');
    canonical.setAttribute('href', canonicalUrl);

    // ===== ALTERNATE HREFLANG (SEO internacional - corrigido duplicação) =====
    // Removido pt duplicado (pt-BR já cobre português)
    const hreflangTags = [
      { lang: 'pt-BR', href: canonicalUrl },
      { lang: 'en', href: canonicalUrl },
      { lang: 'x-default', href: canonicalUrl }
    ];
    
    hreflangTags.forEach(({ lang: hLang, href }) => {
      let hreflang = document.querySelector(`link[rel="alternate"][hreflang="${hLang}"]`);
      if (!hreflang) {
        hreflang = document.createElement('link');
        hreflang.setAttribute('rel', 'alternate');
        hreflang.setAttribute('hreflang', hLang);
        document.head.appendChild(hreflang);
        createdElements.current.add(hreflang);
      }
      hreflang.setAttribute('href', href);
    });

    // ===== JSON-LD STRUCTURED DATA =====
    const injectSchema = () => {
      const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        "@id": "https://amsterdu.com/#organization",
        "name": "Amsterdu",
        "alternateName": ["Amsterdam for You", "Guia Amsterdam"],
        "description": lang === 'en' 
          ? "Honest Amsterdam guide. Real tips, tested itineraries and local secrets."
          : "Guia honesto de Amsterdam. Dicas reais, roteiros testados e segredos locais.",
        "url": "https://amsterdu.com",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://amsterdu.com/#logo",
          "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp",
          "width": 640,
          "height": 108,
          "caption": "Logo Amsterdu - Guia de Amsterdam"
        },
        "image": {
          "@type": "ImageObject",
          "url": image,
          "width": 1200,
          "height": 630
        },
        "priceRange": "Grátis",
        "currenciesAccepted": "EUR",
        "foundingDate": "2024",
        "founder": {
          "@type": "Person",
          "name": "Du",
          "url": "https://amsterdu.com/quem-e-o-du"
        },
        "areaServed": {
          "@type": "City",
          "name": "Amsterdam",
          "containedIn": {
            "@type": "Country",
            "name": "Netherlands",
            "sameAs": "https://en.wikipedia.org/wiki/Netherlands"
          }
        },
        "knowsAbout": [
          "Amsterdam tourism",
          "Netherlands travel",
          "Coffeeshops Amsterdam",
          "Amsterdam transportation",
          "Amsterdam accommodation"
        ],
        "slogan": lang === 'en' ? "Amsterdam for You" : "Amsterdam para Você",
        "sameAs": [
          "https://instagram.com/amsterdu",
          "https://facebook.com/amsterdu",
          "https://twitter.com/amsterdu",
          "https://pinterest.com/amsterdu"
        ]
      };

      const newsMediaSchema = {
        "@context": "https://schema.org",
        "@type": "NewsMediaOrganization",
        "name": "Amsterdu - Guia de Amsterdam",
        "description": "Guia de viagem para Amsterdam. Informações práticas e honestas para turistas.",
        "url": "https://amsterdu.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp",
          "width": 640,
          "height": 108
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Amsterdam",
          "addressCountry": "NL"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "52.3676",
          "longitude": "4.9041"
        },
        "sameAs": [
          "https://instagram.com/amsterdu",
          "https://facebook.com/amsterdu",
          "https://twitter.com/amsterdu"
        ]
      };

      const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://amsterdu.com/#website",
        "name": "Amsterdu - Amsterdam for You",
        "alternateName": "Guia Amsterdam 2025",
        "url": "https://amsterdu.com",
        "description": optimizedDescription,
        "inLanguage": ["pt-BR", "en"],
        "publisher": {
          "@id": "https://amsterdu.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://amsterdu.com/search?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        },
        "copyrightYear": 2025,
        "copyrightHolder": {
          "@id": "https://amsterdu.com/#organization"
        }
      };

      const breadcrumbSchema = breadcrumbs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.url
        }))
      } : null;

      // ✅ Schema de FAQ (se fornecido via prop faqData)
      const faqSchema = faqData && faqData.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      } : null;

      // ✅ Lógica de Artigo melhorada
      let articleSchema = null;
      
      if (type === 'article' || (section !== 'home' && !section.includes('page'))) {
        const artTitle = articleData?.title || title;
        const artDesc = articleData?.description || optimizedDescription;
        const artImage = articleData?.image || image;
        const artDatePub = articleData?.publishedDate || "2025-01-01";
        const artDateMod = articleData?.modifiedDate || new Date().toISOString().split('T')[0];

        articleSchema = {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": artTitle,
          "description": artDesc,
          "image": {
            "@type": "ImageObject",
            "url": artImage,
            "width": 1200,
            "height": 630
          },
          "author": {
            "@type": "Person",
            "name": articleData?.author || "Du - Amsterdu",
            "url": "https://amsterdu.com/quem-e-o-du"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Amsterdu",
            "logo": {
              "@type": "ImageObject",
              "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp",
              "width": 640,
              "height": 108
            }
          },
          "datePublished": artDatePub,
          "dateModified": artDateMod,
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
          }
        };
      }

      const combinedSchema = {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          newsMediaSchema,
          websiteSchema,
          ...(breadcrumbSchema ? [breadcrumbSchema] : []),
          ...(articleSchema ? [articleSchema] : []),
          ...(faqSchema ? [faqSchema] : []),
          ...customSchemas
        ].filter(Boolean)
      };

      let jsonLdScript = document.getElementById('jsonld-seo');
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = 'jsonld-seo';
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(combinedSchema, null, 0);
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(injectSchema, { timeout: 2000 });
    } else {
      setTimeout(injectSchema, 50);
    }

    // Cleanup function para evitar memory leaks
    return () => {
      createdElements.current.forEach(el => {
        if (el && el.parentNode === document.head) {
          document.head.removeChild(el);
        }
      });
      createdElements.current.clear();
    };

  }, [title, description, url, image, type, section, breadcrumbs, articleData, faqData, customSchemas, themeColor, lang, preconnectUrls]);

  return null;
};

export default SEO;
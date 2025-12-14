import React, { useMemo, useCallback } from "react";
import { arredoresData } from "@/components/data/arredoresData";
import DayTripTopic from "./arredores/DayTripTopic";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Compass, Map as MapIcon } from "lucide-react";
import InteractiveMap from "../common/InteractiveMap";
import InternalLinks from "../common/InternalLinks";
import FAQSection from "../common/FAQSection";
import { arredoresFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { useLocale } from "../i18n/useLocale";
import { useArredoresData } from "./hooks/useArredoresData";
import { useImageSave } from "./hooks/useImageSave";

export default function ArredoresSection() {
  const { lang } = useLocale();
  
  // ✅ Custom hooks para separação de responsabilidades
  const { data: mergedData, isLoading, error } = useArredoresData(arredoresData);
  const { handleImageSave } = useImageSave('arredores');

  // ✅ Helper memoizado para localização
  const getL = useCallback((val) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val.pt || '';
  }, [lang]);

  // ✅ Scroll handler memoizado com offset dinâmico
  const scrollToSection = useCallback((anchor) => {
    const id = anchor.startsWith('#') ? anchor : `#${anchor}`;
    const element = document.querySelector(id);
    if (!element) return;
    
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 80;
    const offset = headerHeight + 20;
    
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: "smooth"
    });
    
    // ✅ Foco para acessibilidade
    element.setAttribute('tabindex', '-1');
    element.focus({ preventScroll: true });
    setTimeout(() => element.removeAttribute('tabindex'), 1000);
  }, []);

  // ✅ Dados do mapa memoizados
  const mapItems = useMemo(() => {
    if (!arredoresData.sections) return [];
    
    return arredoresData.sections.flatMap((s) => s.items).map((item) => ({
      title: getL(item.title),
      description: getL(item.content?.[0]?.text)?.substring(0, 100) + "...",
      coords: item.coords,
      image: item.gallery?.[0]?.src,
      link: `#${item.id}`
    }));
  }, [getL]);

  // ✅ Skeleton durante loading
  if (isLoading) {
    return (
      <div className="space-y-12 animate-pulse" aria-busy="true" aria-label="Carregando...">
        <div className="h-32 bg-slate-800 rounded-xl" />
        <div className="h-[400px] bg-slate-800 rounded-2xl" />
        <div className="h-24 bg-slate-800 rounded-xl" />
        <div className="h-[500px] bg-slate-800 rounded-2xl" />
      </div>
    );
  }

  // ✅ Error state
  if (error || !mergedData) {
    return (
      <div className="text-center p-8" role="alert">
        <h2 className="text-2xl text-red-400 mb-4">Erro ao carregar dados</h2>
        <p className="text-slate-400">{error?.message || 'Dados não disponíveis'}</p>
      </div>
    );
  }

  const { intro, navItems, sections, tips, faq } = mergedData;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* HERO INTRO */}
      <section aria-labelledby="arredores-hero-title" className="bg-slate-950 mb-12 text-center">
        <h1 id="arredores-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
          {getL(intro?.title)}
        </h1>
        <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto leading-relaxed">
          {getL(intro?.description)}
        </p>
      </section>

      {/* HERO IMAGE */}
      <div className="mb-12" role="img" aria-label={getL(intro?.heroAlt)}>
        <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#ff6600]">
          <img
            src={intro?.heroImage}
            alt={getL(intro?.heroAlt)}
            className="w-full h-full object-cover"
            loading="eager"
            fetchpriority="high"
            decoding="sync"
            width="1200"
            height="500"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8">
            <p className="text-white font-bold text-3xl mb-2">{getL(intro?.heroCaption)}</p>
          </div>
        </div>
      </div>

      {/* QUICK NAV */}
      <Card 
        className="bg-slate-900 border-2 border-orange-500/50 shadow-xl"
        role="navigation"
        aria-label="Navegação rápida por seções"
      >
        <CardContent className="bg-slate-950 p-4 md:p-6">
          <div className="flex flex-wrap justify-center gap-3">
            {navItems?.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                variant="outline"
                className="bg-slate-800 text-white border-orange-500 hover:bg-orange-500 hover:text-white transition-all text-sm md:text-base"
                aria-label={`Ir para ${getL(item.label)}`}
              >
                {getL(item.label)}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* MAPA INTERATIVO */}
      <Card 
        className="bg-slate-900 border-2 border-orange-500 shadow-2xl overflow-hidden"
        aria-labelledby="map-title"
      >
        <div className="bg-slate-950 pb-2 p-6">
          <div className="flex items-center gap-2 mb-2">
            <MapIcon className="w-6 h-6 text-[#ff6600]" aria-hidden="true" />
            <h2 id="map-title" className="text-2xl font-bold text-white">
              {lang === 'en' ? 'Day Trips Map' : 'Mapa de Bate-Voltas'}
            </h2>
          </div>
          <p className="text-white/80">
            {lang === 'en' ? 'See where each city is in relation to Amsterdam' : 'Veja onde fica cada cidade em relação a Amsterdam'}
          </p>
        </div>
        <div className="h-[400px] md:h-[500px]">
          <InteractiveMap
            items={mapItems}
            className="h-full rounded-none border-0"
          />
        </div>
      </Card>

      {/* SECTIONS */}
      <div className="space-y-16" role="region" aria-label="Destinos dos arredores">
        {sections?.map((section) => (
          <DayTripTopic key={section.id} section={section} onImageSave={handleImageSave} />
        ))}
        
        {/* TIPS & RANKING */}
        {tips && <DayTripTopic section={tips} onImageSave={handleImageSave} />}
      </div>

      {/* FAQ */}
      <Card 
        className="bg-slate-900 border-2 border-orange-500 shadow-2xl"
        aria-labelledby="faq-title"
      >
        <CardContent className="bg-slate-950 p-8">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Compass className="w-8 h-8 text-orange-500" aria-hidden="true" />
            <h2 id="faq-title" className="text-3xl font-bold text-white">
              {lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
            </h2>
          </div>
          <div className="grid gap-4" role="list">
            {faq?.map((item, idx) => (
              <Card key={`faq-${idx}`} className="bg-slate-950 border-2 border-orange-500/30" role="listitem">
                <CardContent className="p-6">
                  <h3 className="text-white font-bold text-lg mb-2">{getL(item.q)}</h3>
                  <p className="text-white/95">{getL(item.a)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* FAQ Expandido para SEO */}
      <FAQSection 
        faqs={getFAQsByLang(arredoresFAQs, lang)} 
        title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
      />

      {/* Internal Links */}
      <InternalLinks section="arredores" title={lang === 'en' ? "Keep Planning" : "Continue Planejando"} />
    </div>);

}
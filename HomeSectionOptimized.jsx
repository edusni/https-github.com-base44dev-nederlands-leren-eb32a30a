import React, { Suspense, lazy, memo } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Hotel, Train, Sparkles } from "lucide-react";
import { useLocale } from "../i18n/useLocale";
import { mainSections } from "../data/homeData";

// ✅ Componentes críticos - inline para LCP rápido
import HeroSimple from "./home/HeroSimple";

// ✅ Lazy load TUDO que não é above-the-fold
const NavigationCard = lazy(() => import("./home/NavigationCard"));
const LiveInfoBar = lazy(() => import("./home/LiveInfoBar"));
const TransportWidget = lazy(() => import("./home/TransportWidget"));
const HeroPanorama = lazy(() => import("./home/HeroPanorama"));

// ============= SKELETON SIMPLES =============
const CardSkeleton = () => (
  <div className="bg-slate-900/50 rounded-xl animate-pulse h-48 md:h-64" />
);

const SmallSkeleton = () => (
  <div className="bg-slate-900/50 rounded-xl animate-pulse h-32" />
);

// ============= CTA ITEMS =============
const CTA_ITEMS = [
  { icon: Calendar, titlePt: 'Primeira Viagem?', titleEn: 'First Trip?', descPt: 'Comece aqui', descEn: 'Start here', page: "planejamento-viagem" },
  { icon: Hotel, titlePt: 'Onde Ficar', titleEn: 'Where to Stay', descPt: 'Melhores bairros', descEn: 'Best neighborhoods', page: "onde-ficar-amsterdam" },
  { icon: Train, titlePt: 'Transporte', titleEn: 'Getting Around', descPt: 'Tram, bike, metrô', descEn: 'Tram, bike, metro', page: "transporte-amsterdam" }
];

// ============= NAVIGATION GRID (inline para carregar rápido) =============
const NavigationGrid = memo(({ lang }) => {
  const isEN = lang === 'en';
  
  // Versão simplificada inline
  const sections = mainSections.slice(0, 6); // Apenas os 6 primeiros
  
  return (
    <section className="contain-content">
      <h2 className="text-2xl md:text-4xl font-black text-white text-center mb-5 md:mb-8">
        {isEN ? "Explore the Guide" : "Explore o Guia"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Suspense fallback={<><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /></>}>
          {sections.map((section) => (
            <NavigationCard key={section.id} section={section} />
          ))}
        </Suspense>
      </div>
    </section>
  );
});
NavigationGrid.displayName = 'NavigationGrid';

// ============= QUICK CTA SECTION =============
const QuickCTA = memo(({ lang }) => {
  const isEN = lang === 'en';
  
  return (
    <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl">
      <CardContent className="p-5 md:p-8">
        <h2 className="text-xl md:text-3xl font-black text-white text-center mb-6">
          {isEN ? "Start Planning" : "Comece a Planejar"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CTA_ITEMS.map((item, idx) => (
            <Link 
              key={idx}
              to={createPageUrl(item.page)}
              className="block touch-manipulation active:scale-[0.98] transition-transform"
            >
              <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4 hover:border-orange-500/50 transition-colors h-full">
                <item.icon className="w-8 h-8 text-orange-400 mb-3" />
                <h3 className="text-orange-400 font-bold mb-1">
                  {isEN ? item.titleEn : item.titlePt}
                </h3>
                <p className="text-sm text-slate-300">
                  {isEN ? item.descEn : item.descPt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});
QuickCTA.displayName = 'QuickCTA';

// ============= COMPARE CTA =============
const CompareCTA = memo(({ lang }) => {
  const isEN = lang === 'en';
  
  return (
    <Card className="bg-slate-950/50 border-2 border-orange-500/50">
      <CardContent className="p-5 md:p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-[#ff6600]" />
          <h2 className="text-xl md:text-3xl font-black text-white">
            {isEN ? "Compare Cost of Living" : "Compare Custo de Vida"}
          </h2>
        </div>
        <p className="text-base md:text-lg text-white/95 mb-5 max-w-2xl mx-auto">
          {isEN 
            ? "How does Amsterdam compare to your city? Rent, groceries, transport..."
            : "Como Amsterdam se compara com sua cidade? Aluguel, mercado, transporte..."
          }
        </p>
        <Link to={createPageUrl("custo-vida-amsterdam")}>
          <Button className="bg-[#ff6600] hover:bg-[#ff8533] text-blue-950 font-black px-6 py-3 touch-manipulation">
            <Sparkles className="w-5 h-5 mr-2" />
            {isEN ? "Compare Cities" : "Comparar Cidades"}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
});
CompareCTA.displayName = 'CompareCTA';

// ============= LIVE INFO (Lazy) =============
const LiveInfoSection = memo(() => (
  <Suspense fallback={<SmallSkeleton />}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2">
        <LiveInfoBar />
      </div>
      <div className="lg:col-span-1">
        <TransportWidget />
      </div>
    </div>
  </Suspense>
));
LiveInfoSection.displayName = 'LiveInfoSection';

// ============= MAIN COMPONENT =============
export default function HomeSectionOptimized() {
  const { lang } = useLocale();

  return (
    <div className="space-y-6 md:space-y-10">
      {/* ABOVE THE FOLD - Carrega imediatamente */}
      <HeroSimple lang={lang} />
      
      {/* Hero image com carrossel - lazy */}
      <Suspense fallback={
        <div className="w-full aspect-video max-h-[180px] md:max-h-[400px] bg-slate-900 rounded-xl animate-pulse" />
      }>
        <Card className="bg-slate-950/50 border-2 border-orange-500/50 overflow-hidden">
          <CardContent className="p-0">
            <HeroPanorama lang={lang} />
          </CardContent>
        </Card>
      </Suspense>

      {/* Quick CTA - segundo bloco importante */}
      <QuickCTA lang={lang} />
      
      {/* Live Info - pode carregar depois */}
      <LiveInfoSection />
      
      {/* Navigation Grid */}
      <NavigationGrid lang={lang} />
      
      {/* Compare CTA */}
      <CompareCTA lang={lang} />
    </div>
  );
}
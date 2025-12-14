import React, { useMemo } from "react";
import { images } from "@/components/utils/imageUrls";
import OptimizedImage from "@/components/common/OptimizedImage";
import InternalLinks from "../common/InternalLinks";
import { useLocale } from "../i18n/useLocale";
import { planejePageData as pageData } from "../data/planejePageData";
import { usePlanningData } from "./hooks/usePlanningData";
import PlanningSection from "./planeje/PlanningSection";
import SafeHtml from "./planeje/SafeHtml";

// ============= SKELETONS =============
const PlanningSkeleton = () => (
  <div className="space-y-12 animate-pulse" aria-busy="true" aria-label="Carregando...">
    <div className="h-96 bg-slate-800 rounded-2xl" />
    {[...Array(6)].map((_, i) => (
      <div key={`skeleton-${i}`} className="bg-slate-900/80 p-8 rounded-2xl h-64" />
    ))}
  </div>
);

const PlanningError = ({ error }) => (
  <div className="text-center p-12 bg-red-950/30 border-2 border-red-500 rounded-2xl" role="alert">
    <h2 className="text-2xl text-red-400 mb-4">Erro ao carregar o planejamento</h2>
    <p className="text-slate-400 mb-6">{error?.message || 'Tente recarregar a página'}</p>
    <button onClick={() => window.location.reload()} className="px-6 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors">
      Recarregar página
    </button>
  </div>
);

export default function PlanejeSection() {
  const { lang } = useLocale();
  
  // ✅ Custom hook para dados
  const { sections, isLoading, error } = usePlanningData(lang);
  
  // ✅ Helper de localização memoizado
  const L = useMemo(() => (obj) => obj?.[lang] || obj?.pt || obj, [lang]);

  if (isLoading) return <PlanningSkeleton />;
  if (error) return <PlanningError error={error} />;

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* HERO */}
      <section className="text-center mb-12 space-y-6" aria-labelledby="hero-title">
        <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl mb-8 relative">
           <div className="absolute inset-0 bg-black/20 z-10" aria-hidden="true" />
           <OptimizedImage 
             src={images.planning.hero} 
             alt="Amsterdam Canal" 
             className="w-full h-full object-cover"
             width={1200}
             height={600}
             priority
           />
        </div>
        <h1 id="hero-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
          {L(pageData.heroTitle)}<br />
          <span className="text-[#ff6600]">{L(pageData.heroSubtitle)}</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/95 max-w-4xl mx-auto leading-relaxed">
          <SafeHtml html={L(pageData.heroDesc)} />
        </p>
      </section>

      {/* Sections */}
      <div className="space-y-8">
        {sections.map(section => (
          <PlanningSection key={section.id} section={section} lang={lang} />
        ))}
      </div>
      
      <InternalLinks section="planejamento" title={L(pageData.nextSteps)} />
    </div>
  );
}
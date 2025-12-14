import React, { lazy, Suspense } from "react";
import { useLocale } from "../i18n/useLocale";
import { atracoesPageData as texts } from "@/components/data/atracoesPageData";
import { atracoeseFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { useAtracoesData } from "./atracoes/useAtracoesData";

// ============= LAZY LOAD ALL SECTIONS =============
const HeroSection = lazy(() => import("./atracoes/sections/HeroSection"));
const RealitySection = lazy(() => import("./atracoes/sections/RealitySection"));
const ToolsSection = lazy(() => import("./atracoes/sections/ToolsSection"));
const SailSection = lazy(() => import("./atracoes/sections/SailSection"));
const ConclusionSection = lazy(() => import("./atracoes/sections/ConclusionSection"));
const FAQSection = lazy(() => import("../common/FAQSection"));
const InternalLinks = lazy(() => import("../common/InternalLinks"));

// Neighborhoods
const CentrumSection = lazy(() => import("./atracoes/neighborhoods/CentrumSection"));
const JordaanSection = lazy(() => import("./atracoes/neighborhoods/JordaanSection"));
const ZuidSection = lazy(() => import("./atracoes/neighborhoods/ZuidSection"));
const NoordSection = lazy(() => import("./atracoes/neighborhoods/NoordSection"));
const OostSection = lazy(() => import("./atracoes/neighborhoods/OostSection"));
const WestSection = lazy(() => import("./atracoes/neighborhoods/WestSection"));
const AmstelveenSection = lazy(() => import("./atracoes/neighborhoods/AmstelveeenSection"));

// ============= SKELETONS =============
const SectionSkeleton = ({ height = "h-64" }) => (
  <div className={`bg-slate-800 rounded-2xl ${height} animate-pulse`} aria-busy="true" />
);

const AtraçõesSkeleton = () => (
  <div className="space-y-12 animate-pulse" aria-label="Carregando...">
    <div className="h-48 bg-slate-800 rounded-2xl" />
    {[...Array(10)].map((_, i) => (
      <div key={`skel-${i}`} className="h-64 bg-slate-800 rounded-2xl" />
    ))}
  </div>
);

const AtraçõesError = ({ error }) => (
  <div className="text-center p-12 bg-red-950/30 border-2 border-red-500 rounded-2xl" role="alert">
    <h2 className="text-2xl text-red-400 mb-4">Erro ao carregar atrações</h2>
    <p className="text-slate-400 mb-6">{error?.message || 'Tente recarregar a página'}</p>
    <button onClick={() => window.location.reload()} className="px-6 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors">
      Recarregar página
    </button>
  </div>
);

// ============= MAIN COMPONENT =============
export default function AtracoesSection() {
  const { lang } = useLocale();
  const { L, getImageSrc, handleImageSave, isLoading } = useAtracoesData(lang);

  // Props compartilhadas
  const sharedProps = { texts, L, lang, getImageSrc, onImageSave: handleImageSave };

  if (isLoading) return <AtraçõesSkeleton />;

  return (
    <div className="space-y-12 animate-fade-in" key={`atracoes-${lang}`}>
      {/* Hero */}
      <Suspense fallback={<SectionSkeleton height="h-48" />}>
        <HeroSection 
          title={L(texts.heroTitle)} 
          subtitle={L(texts.heroSubtitle)} 
          description={L(texts.heroDesc)} 
        />
      </Suspense>

      {/* Realidade */}
      <Suspense fallback={<SectionSkeleton />}>
        <RealitySection texts={texts} L={L} />
      </Suspense>

      {/* Ferramentas Interativas */}
      <Suspense fallback={<SectionSkeleton />}>
        <ToolsSection texts={texts} L={L} />
      </Suspense>

      {/* Bairros */}
      <Suspense fallback={<SectionSkeleton />}>
        <CentrumSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <JordaanSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <ZuidSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <NoordSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <OostSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <WestSection {...sharedProps} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <AmstelveenSection {...sharedProps} />
      </Suspense>

      {/* SAIL 2025 */}
      <Suspense fallback={<SectionSkeleton />}>
        <SailSection {...sharedProps} />
      </Suspense>

      {/* Conclusão */}
      <Suspense fallback={<SectionSkeleton />}>
        <ConclusionSection texts={texts} L={L} />
      </Suspense>

      {/* FAQ */}
      <Suspense fallback={<SectionSkeleton />}>
        <FAQSection 
          faqs={getFAQsByLang(atracoeseFAQs, lang)} 
          title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
        />
      </Suspense>

      {/* Internal Links */}
      <Suspense fallback={null}>
        <InternalLinks section="atracoes" title={L(texts.nextSteps)} />
      </Suspense>
    </div>
  );
}
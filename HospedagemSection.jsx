import React, { lazy, Suspense } from "react";
import { useLocale } from "../i18n/useLocale";
import { images } from "@/components/utils/imageUrls";
import { hospedagemPageData as data } from "../data/hospedagemPageData";
import { hospedagemFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { useHospedagemData } from "./hospedagem/useHospedagemData";

// ============= LAZY LOAD COMPONENTS =============
const HeroSection = lazy(() => import("./hospedagem/HeroSection"));
const RealitySection = lazy(() => import("./hospedagem/RealitySection"));
const ToolsSection = lazy(() => import("./hospedagem/ToolsSection"));
const AlternativeSection = lazy(() => import("./hospedagem/AlternativeSection"));
const ConclusionSection = lazy(() => import("./hospedagem/ConclusionSection"));
const FAQSection = lazy(() => import("../common/FAQSection"));
const InternalLinks = lazy(() => import("../common/InternalLinks"));

// Neighborhoods
const CentrumSection = lazy(() => import("./hospedagem/neighborhoods/CentrumSection"));
const JordaanSection = lazy(() => import("./hospedagem/neighborhoods/JordaanSection"));
const DePijpSection = lazy(() => import("./hospedagem/neighborhoods/DePijpSection"));
const OudWestSection = lazy(() => import("./hospedagem/neighborhoods/OudWestSection"));
const ZuidSection = lazy(() => import("./hospedagem/neighborhoods/ZuidSection"));
const OostSection = lazy(() => import("./hospedagem/neighborhoods/OostSection"));
const NoordSection = lazy(() => import("./hospedagem/neighborhoods/NoordSection"));

// ============= SKELETONS =============
const SectionSkeleton = ({ height = "h-64" }) => (
  <div className={`bg-slate-800 rounded-2xl ${height} animate-pulse`} aria-busy="true" />
);

const HospedagemSkeleton = () => (
  <div className="space-y-12 animate-pulse" aria-label="Carregando...">
    <div className="h-96 bg-slate-800 rounded-2xl" />
    {[...Array(10)].map((_, i) => (
      <div key={`skel-${i}`} className="h-64 bg-slate-800 rounded-2xl" />
    ))}
  </div>
);

const HospedagemError = ({ error }) => (
  <div className="text-center p-12 bg-red-950/30 border-2 border-red-500 rounded-2xl" role="alert">
    <h2 className="text-2xl text-red-400 mb-4">Erro ao carregar hospedagem</h2>
    <p className="text-slate-400 mb-6">{error?.message || 'Tente recarregar a página'}</p>
    <button onClick={() => window.location.reload()} className="px-6 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors">
      Recarregar página
    </button>
  </div>
);

// ============= MAIN COMPONENT =============
export default function HospedagemSection() {
  const { lang } = useLocale();
  
  // ✅ Custom hook para gerenciar dados
  const { L, getImageSrc, handleImageSave, isLoading } = useHospedagemData(lang);

  // Props compartilhadas entre seções
  const sharedProps = { data, L, lang, getImageSrc, onImageSave: handleImageSave, images };

  if (isLoading) return <HospedagemSkeleton />;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero */}
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <HeroSection 
          imageSrc={getImageSrc('hospedagem_hero', images.hospedagemHero)}
          imageKey="hospedagem_hero"
          imageAlt={lang === 'en' ? "Hotels in Amsterdam" : "Hotéis em Amsterdam"}
          title={L(data.heroTitle)}
          subtitle={L(data.heroSubtitle)}
          description={L(data.heroDesc)}
          onImageSave={handleImageSave}
        />
      </Suspense>

      {/* Realidade Amsterdam */}
      <Suspense fallback={<SectionSkeleton />}>
        <RealitySection data={data} L={L} lang={lang} />
      </Suspense>

      {/* Ferramentas Interativas */}
      <Suspense fallback={<SectionSkeleton />}>
        <ToolsSection 
          title={L(data.toolsTitle)} 
          subtitle={L(data.toolsSubtitle)} 
        />
      </Suspense>

      {/* Bairros */}
      <Suspense fallback={<SectionSkeleton />}>
        <CentrumSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <JordaanSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <DePijpSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <OudWestSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <ZuidSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <OostSection {...sharedProps} />
      </Suspense>
      
      <Suspense fallback={<SectionSkeleton />}>
        <NoordSection {...sharedProps} />
      </Suspense>

      {/* Alternativas */}
      <Suspense fallback={<SectionSkeleton />}>
        <AlternativeSection {...sharedProps} />
      </Suspense>

      {/* Conclusão */}
      <Suspense fallback={<SectionSkeleton />}>
        <ConclusionSection data={data} L={L} />
      </Suspense>

      {/* FAQ */}
      <Suspense fallback={<SectionSkeleton />}>
        <FAQSection 
          faqs={getFAQsByLang(hospedagemFAQs, lang)} 
          title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
        />
      </Suspense>

      {/* Internal Links */}
      <Suspense fallback={null}>
        <InternalLinks section="hospedagem" title={L(data.keepPlanning)} />
      </Suspense>
    </div>
  );
}
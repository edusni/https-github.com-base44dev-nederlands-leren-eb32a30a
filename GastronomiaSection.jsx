import React, { useState, useCallback, useMemo } from "react";
import { UtensilsCrossed, AlertCircle, MapPin, Beer } from "lucide-react";
import { ContentCard, InfoBox } from "../common/ContentCard";
import GastronomyTopic from "@/components/blog/gastronomia/GastronomyTopic";
import { gastronomiaData } from "@/components/data/gastronomiaData";
import ImageModal from "./ImageModal";
import { images } from "@/components/utils/imageUrls";
import OptimizedImage from "@/components/common/OptimizedImage";
import InternalLinks from "../common/InternalLinks";
import FAQSection from "../common/FAQSection";
import { gastronomiaFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { useLocale } from "../i18n/useLocale";
import { useGastronomiaData } from "./hooks/useGastronomiaData";
import { useImageSave } from "./hooks/useImageSave";

export default function GastronomiaSection() {
  const { t, lang, localize } = useLocale();
  const [selectedImage, setSelectedImage] = useState(null);
  
  // ✅ Custom hooks para separação de responsabilidades
  const { data: mergedData, isLoading, error } = useGastronomiaData(gastronomiaData, lang);
  const { handleImageSave, isSaving } = useImageSave('gastronomia');

  // ✅ Handlers memoizados
  const handleImageClick = useCallback((imageUrl) => {
    setSelectedImage(imageUrl);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  // ✅ Skeleton durante loading
  if (isLoading) {
    return (
      <div className="space-y-12 animate-pulse" aria-busy="true" aria-label="Carregando...">
        <div className="h-64 md:h-96 bg-slate-800 rounded-2xl" />
        <div className="h-48 bg-slate-800 rounded-xl" />
        <div className="h-48 bg-slate-800 rounded-xl" />
        <div className="h-48 bg-slate-800 rounded-xl" />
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

  const { intro, streetFood, dinner, drinks, places, touristTraps, tips, faq } = mergedData;

  return (
    <div className="space-y-12 animate-fade-in">

      {/* HEADER */}
      <section aria-labelledby="gastronomy-hero-title" className="text-center mb-12">
        <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl mb-8 relative">
           <div className="absolute inset-0 bg-black/30 z-10" aria-hidden="true" />
           <OptimizedImage 
             src={images.gastronomyHero} 
             alt={lang === 'en' ? "Amsterdam Gastronomy" : "Gastronomia em Amsterdam"} 
             className="w-full h-full object-cover"
             width={1200}
             height={600}
             priority
           />
        </div>
        <h1 id="gastronomy-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
          {localize(intro?.title)}
        </h1>
        <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto">
          {localize(intro?.description)}
        </p>
      </section>

      {/* STREET FOOD */}
      <ContentCard
        id="comida-rua"
        icon={UtensilsCrossed}
        title={localize(streetFood?.title)}
        subtitle={localize(streetFood?.subtitle)}>
        
        {streetFood?.introBox && (
          <InfoBox variant="warning" title={streetFood.introBox.title} className="mb-6">
            <p className="text-white/95 text-lg" dangerouslySetInnerHTML={{ __html: localize(streetFood.introBox.text) }} />
          </InfoBox>
        )}

        <div className="space-y-8">
          {streetFood?.items?.map(item => (
            <GastronomyTopic key={item.id} item={item} onImageClick={handleImageClick} onImageSave={handleImageSave} />
          ))}
        </div>
      </ContentCard>

      {/* DINNER */}
      <ContentCard
        id="jantar"
        icon={UtensilsCrossed}
        title={localize(dinner?.title)}
        subtitle={localize(dinner?.subtitle)}>
        <div className="space-y-8">
          {dinner?.items?.map(item => (
            <GastronomyTopic key={item.id} item={item} onImageClick={handleImageClick} onImageSave={handleImageSave} />
          ))}
        </div>
      </ContentCard>

      {/* TOURIST TRAPS */}
      <ContentCard
        icon={AlertCircle}
        title={localize(touristTraps?.title)}
        subtitle={localize(touristTraps?.subtitle)}
        id="armadilhas">
        <div className="space-y-4">
          {touristTraps?.warnings?.map((warning, idx) => (
            <InfoBox key={`warning-${idx}`} variant="warning" title={warning.title}>
               <p className="text-red-100" dangerouslySetInnerHTML={{__html: localize(warning.text)}} />
            </InfoBox>
          ))}
        </div>
      </ContentCard>

      {/* DRINKS */}
      <ContentCard
        id="bebidas"
        icon={Beer}
        title={localize(drinks?.title)}
        subtitle={localize(drinks?.subtitle)}>
        <div className="space-y-8">
          {drinks?.items?.map(item => (
             <GastronomyTopic key={item.id} item={item} onImageClick={handleImageClick} onImageSave={handleImageSave} />
          ))}
        </div>
      </ContentCard>

      {/* PLACES (FOOD HALLS) */}
      <ContentCard
        id="lugares"
        icon={MapPin}
        title={localize(places?.title)}
        subtitle={localize(places?.subtitle)}>
         <div className="space-y-8">
          {places?.items?.map(item => (
             <GastronomyTopic key={item.id} item={item} onImageClick={handleImageClick} onImageSave={handleImageSave} />
          ))}
        </div>
      </ContentCard>

      {/* TIPS */}
      <ContentCard 
        id="dicas" 
        title={lang === 'en' ? "💡 Essential Tips" : "💡 Dicas Essenciais"} 
        className="bg-green-950 border-2 border-green-500 shadow-2xl"
        aria-labelledby="tips-title"
      >
        <div className="grid md:grid-cols-2 gap-4">
          {tips?.map((tip, idx) => (
            <InfoBox variant="success" key={`tip-${idx}`}>
              <p className="font-bold text-lg mb-2 text-white" dangerouslySetInnerHTML={{ __html: localize(tip.title) }} />
              <p className="text-base text-green-100" dangerouslySetInnerHTML={{ __html: localize(tip.text) }} />
            </InfoBox>
          ))}
        </div>
      </ContentCard>

      {/* FAQ */}
      <ContentCard title={lang === 'en' ? "❓ Frequently Asked Questions" : "❓ Perguntas Frequentes"}>
        <div className="space-y-4">
          {faq?.map((f, idx) => (
            <InfoBox key={`faq-${idx}`}>
              <h3 className="text-xl font-bold text-white mb-3" dangerouslySetInnerHTML={{ __html: localize(f.question || f.title) }} />
              <p className="text-base text-white/95" dangerouslySetInnerHTML={{ __html: localize(f.answer || f.text) }} />
            </InfoBox>
          ))}
        </div>
      </ContentCard>

      <ImageModal
        selectedImage={selectedImage}
        onClose={closeModal}
      />

      {/* FAQ Expandido para SEO */}
      <FAQSection 
        faqs={getFAQsByLang(gastronomiaFAQs, lang)} 
        title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
      />

      {/* Internal Links */}
      <InternalLinks section="gastronomia" title={t('gastronomiaSection.exploreMore')} />

    </div>
  );
}
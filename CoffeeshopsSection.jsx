import React, { useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { coffeeshopsData } from "@/components/data/coffeeshopsData";
import CoffeeshopTopic from "./coffeeshops/CoffeeshopTopic";
import ImageModal from "./ImageModal";
import { InfoBox, ContentCard } from "../common/ContentCard";
import { Info, ShieldCheck, AlertCircle, Compass, Brain } from "lucide-react";
import CoffeeshopExplorer from "../coffeeshops/CoffeeshopExplorer";
import CoffeeshopRecommendation from "../coffeeshops/CoffeeshopRecommendation";
import InternalLinks from "../common/InternalLinks";
import FAQSection from "../common/FAQSection";
import { coffeeshopsFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { useLocale } from "../i18n/useLocale";
import { useCoffeeshopsData } from "./hooks/useCoffeeshopsData";
import { useImageSave } from "./hooks/useImageSave";

export default function CoffeeshopsSection() {
  const { t, lang, localize } = useLocale();
  const [selectedImage, setSelectedImage] = useState(null);
  
  // ✅ Custom hooks para separação de responsabilidades
  const { data: mergedData, isLoading, error } = useCoffeeshopsData(coffeeshopsData, lang);
  const { handleImageSave } = useImageSave('coffeeshops');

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
        <div className="h-32 bg-slate-800 rounded-xl" />
        <div className="h-64 bg-slate-800 rounded-2xl" />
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

  const { intro, gedoogbeleid, rules, terminology, etiquette, edibles, neighborhoods, icons, lists, menu, locals, tools, glossary, faq } = mergedData;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* HEADER / INTRO */}
      <section aria-labelledby="coffeeshops-hero-title" className="text-center mb-12">
        <h1 id="coffeeshops-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
          {localize(intro?.title)}
        </h1>
        <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: localize(intro?.description) }} />
      </section>

      {/* Intro Hero Image */}
      <div className="mb-8" role="img" aria-label={localize(intro?.heroImageAlt)}>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#ff6600] aspect-video">
          <img
            src={intro?.heroImage}
            alt={localize(intro?.heroImageAlt)}
            className="w-full h-full object-cover"
            loading="eager"
            fetchpriority="high"
            width="1200"
            height="384"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
            <p className="text-white font-bold text-2xl">{localize(intro?.heroCaption)}</p>
            <p className="text-white/90 text-lg">{localize(intro?.heroSubCaption)}</p>
          </div>
        </div>
      </div>

      {/* Intro Content Block 1 (Intro Text) */}
      <Card className="bg-[#1e3a8a] border-2 border-[#ff6600] shadow-2xl">
        <CardContent className="bg-slate-950 p-8">
          <Info className="w-12 h-12 text-[#ff6600] mb-4" aria-hidden="true" />
          {intro?.introContent?.[0]?.content?.map((item, idx) => (
            <p key={`intro-${idx}`} className={`text-white/95 mb-3 ${item.className || 'text-lg'}`} dangerouslySetInnerHTML={{ __html: localize(item.text) }} />
          ))}
        </CardContent>
      </Card>

      {/* AI Recommendation */}
      <Card className="bg-gradient-to-br from-purple-900 to-blue-900 border-2 border-purple-400 shadow-2xl" aria-labelledby="ai-recommendation-title">
        <CardContent className="bg-slate-950 p-6 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="w-10 h-10 text-purple-400" aria-hidden="true" />
            <h2 id="ai-recommendation-title" className="text-3xl md:text-4xl font-black text-white">
              {t('coffeeshops.recommendation.title', 'Recomendação com IA')}
            </h2>
          </div>
          <p className="text-white/95 text-lg mb-8">
            {t('coffeeshops.recommendation.subtitle', 'Encontre o coffeeshop perfeito para você usando nossa IA especializada.')}
          </p>
          <CoffeeshopRecommendation />
        </CardContent>
      </Card>

      {/* Explorer Tool */}
      <Card className="bg-[#1e3a8a] border-2 border-yellow-400 shadow-2xl" aria-labelledby="explorer-title">
        <CardContent className="bg-slate-950 p-6 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Compass className="w-10 h-10 text-yellow-400" aria-hidden="true" />
            <h2 id="explorer-title" className="text-3xl md:text-4xl font-black text-white">
              {t('coffeeshops.explorer.title', 'Explorador de Coffeeshops')}
            </h2>
          </div>
          <p className="text-white/95 text-lg mb-8">
            {t('coffeeshops.explorer.subtitle', 'Busque por nome, bairro, especialidade ou preço.')}
          </p>
          <CoffeeshopExplorer />
        </CardContent>
      </Card>

      {/* Intro Content Block 2 (Tourist Access) */}
      {intro?.introContent?.[1] && (
        <ContentCard
          icon={ShieldCheck}
          title={localize(intro.introContent[1].title)}
          subtitle={localize(intro.introContent[1].subtitle)}
        >
          {intro.introContent[1].items?.map((item, idx) => (
            <InfoBox key={`tourist-${idx}`} variant={item.variant} title={localize(item.title)} className="mb-6">
              {item.text && <p className="text-lg text-white/95" dangerouslySetInnerHTML={{ __html: localize(item.text) }} />}
              {item.children && (
                <div className="space-y-3">
                  {item.children.map((child, cIdx) => (
                    <div key={`child-${cIdx}`} className={`bg-slate-950 p-4 rounded-lg border-2 ${child.className?.split(' ').filter(c => c.startsWith('border-')).join(' ') || 'border-blue-600/50'}`}>
                      <p className={`font-bold text-lg mb-2 ${child.titleColor || 'text-white'}`}>{localize(child.title)}</p>
                      <p className="text-base text-white/95" dangerouslySetInnerHTML={{ __html: localize(child.text) }} />
                    </div>
                  ))}
                </div>
              )}
            </InfoBox>
          ))}
        </ContentCard>
      )}

      {/* Main Topics */}
      <section aria-label="Tópicos principais sobre coffeeshops">
        <CoffeeshopTopic section={gedoogbeleid} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={rules} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={terminology} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={etiquette} onImageSave={handleImageSave} />
      </section>
      
      {/* Edibles Section Special Layout */}
      {edibles && (
        <ContentCard
          icon={edibles.icon === 'AlertCircle' ? AlertCircle : Info}
          title={localize(edibles.title)}
          subtitle={localize(edibles.subtitle)}
          id={edibles.id}
        >
          <div className="mb-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#ff6600] aspect-video">
              <img src={edibles.heroImage} alt={localize(edibles.heroImageAlt)} className="w-full h-full object-cover" loading="lazy" width="1200" height="384" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                <p className="text-white font-bold text-lg">{localize(edibles.heroCaption)}</p>
                <p className="text-white/90 text-sm">{localize(edibles.heroSubCaption)}</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            {edibles.items?.map((item, idx) => (
              <InfoBox key={`edible-${idx}`} variant={item.variant} title={localize(item.title)}>
                {item.children && (
                  <div className="space-y-3">
                    {item.children.map((c, cIdx) => (
                      <div key={`edible-child-${cIdx}`} className={`bg-slate-950 p-4 rounded-lg border-2 ${c.className?.split(' ').filter(cl => cl.startsWith('border-')).join(' ') || 'border-blue-600/50'}`}>
                        {c.title && <p className="font-bold text-lg mb-2 text-white" dangerouslySetInnerHTML={{ __html: localize(c.title) }} />}
                        {c.text && <p className="text-base text-white/95 mb-3" dangerouslySetInnerHTML={{ __html: localize(c.text) }} />}
                        {c.list && (
                          <ul className={`text-base space-y-2 text-white/90 ${c.ordered ? 'list-decimal list-inside' : 'list-disc list-inside'}`}>
                            {c.list.map((l, lIdx) => <li key={`list-${lIdx}`} dangerouslySetInnerHTML={{ __html: localize(l) }} />)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </InfoBox>
            ))}
          </div>
        </ContentCard>
      )}

      {/* More Topics */}
      <section aria-label="Mais tópicos sobre coffeeshops">
        <CoffeeshopTopic section={neighborhoods} onImageClick={handleImageClick} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={icons} onImageClick={handleImageClick} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={lists} onImageClick={handleImageClick} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={menu} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={locals} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={tools} onImageSave={handleImageSave} />
        <CoffeeshopTopic section={glossary} onImageSave={handleImageSave} />
      </section>

      {/* FAQ SECTION */}
      <Card className="bg-[#1e40af] border-2 border-orange-500 shadow-2xl" aria-labelledby="faq-title">
        <CardContent className="bg-slate-950 p-8">
          <h2 id="faq-title" className="text-4xl font-bold text-white mb-6">{t('coffeeshops.faq.title', 'Perguntas Frequentes')}</h2>
          <div className="space-y-4" role="list">
            {faq?.map((f, idx) => (
              <Card key={`faq-${idx}`} className="bg-[#2563eb] border-2 border-[#ff6600]" role="listitem">
                <CardContent className="bg-slate-950 p-6">
                  <h3 className="text-xl font-bold text-white mb-3" dangerouslySetInnerHTML={{ __html: localize(f.question || f.title) }} />
                  <p className="text-base text-white/95" dangerouslySetInnerHTML={{ __html: localize(f.answer || f.text) }} />
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <ImageModal
        selectedImage={selectedImage}
        onClose={closeModal}
      />

      {/* FAQ Expandido para SEO */}
      <FAQSection 
        faqs={getFAQsByLang(coffeeshopsFAQs, lang)} 
        title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
      />

      {/* Internal Links */}
      <InternalLinks section="coffeeshops" title={t('coffeeshops.exploreMore', 'O Que Mais Ver')} />

    </div>
  );
}
import React, { useMemo, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import TransportTopic from "./transporte/TransportTopic";
import { transporteData } from "@/components/data/transporteData";
import { InfoBox, ContentCard } from "../common/ContentCard";
import InternalLinks from "../common/InternalLinks";
import FAQSection from "../common/FAQSection";
import { transporteFAQs, getFAQsByLang } from "../data/expandedFAQs";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocale } from "../i18n/useLocale";
import { toast } from "sonner";

export default function TransporteSection() {
  const { t, lang, localize } = useLocale();
  const queryClient = useQueryClient();

  // ✅ Mutation com error handling
  const saveImageMutation = useMutation({
    mutationFn: async ({ url, imageKey }) => {
      const existing = await base44.entities.SiteImage.filter({ image_key: imageKey });
      if (existing.length > 0) {
        return base44.entities.SiteImage.update(existing[0].id, { url });
      } else {
        return base44.entities.SiteImage.create({ image_key: imageKey, url, category: 'transporte' });
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['site-images', variables.imageKey] });
      toast.success('Imagem atualizada!');
    },
    onError: (error) => {
      console.error('Erro ao salvar imagem:', error);
      toast.error('Erro ao salvar imagem. Tente novamente.');
    }
  });

  // ✅ Handler memoizado
  const handleImageSave = useCallback(async (url, imageKey) => {
    await saveImageMutation.mutateAsync({ url, imageKey });
  }, [saveImageMutation]);
  
  // ✅ Query com cache otimizado
  const { data: dbSections = [], isLoading } = useQuery({
    queryKey: ['transporte-sections'],
    queryFn: () => base44.entities.TransporteSection.filter({ published: true }, 'order'),
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false
  });

  // ✅ Mapa de seções memoizado
  const dbSectionMap = useMemo(() => {
    return dbSections.reduce((acc, s) => {
      acc[s.section_id] = s;
      return acc;
    }, {});
  }, [dbSections]);

  // ✅ Função de merge memoizada
  const mergeWithDb = useCallback((staticData, sectionId) => {
    const dbData = dbSectionMap[sectionId];
    if (!dbData || !dbData.image_url) return staticData;
    return {
      ...staticData,
      image: dbData.image_url,
    };
  }, [dbSectionMap]);

  // ✅ Dados mesclados memoizados
  const mergedSections = useMemo(() => {
    const { pyramid, ovpay, bikes, gvb, trains, pedestrian, apps, taxi } = transporteData;
    return {
      pyramid: mergeWithDb(pyramid, 'pyramid'),
      ovpay: mergeWithDb(ovpay, 'ovpay'),
      bikes: mergeWithDb(bikes, 'bikes'),
      gvb: mergeWithDb(gvb, 'gvb'),
      trains: mergeWithDb(trains, 'trains'),
      pedestrian,
      apps,
      taxi
    };
  }, [mergeWithDb]);

  const { checklist, faq } = transporteData;

  // ✅ Checklist localizado memoizado
  const localizedChecklist = useMemo(() => {
    const getList = (list) => {
      if (!list) return [];
      if (Array.isArray(list)) return list;
      return list[lang] || list.pt || [];
    };
    return {
      do: getList(checklist?.do),
      dont: getList(checklist?.dont)
    };
  }, [checklist, lang]);

  // ✅ Skeleton durante loading
  if (isLoading) {
    return (
      <div className="space-y-12 animate-pulse" aria-busy="true" aria-label="Carregando...">
        <div className="h-16 bg-slate-800 rounded w-3/4 mx-auto" />
        <div className="h-48 bg-slate-800 rounded" />
        <div className="h-64 bg-slate-800 rounded" />
      </div>
    );
  }
  
  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <section aria-labelledby="transport-hero-title" className="text-center mb-12">
        <h1 
          id="transport-hero-title"
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6"
        >
          {t('transportSection.heroTitle')}
        </h1>
        <p 
          className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto" 
          dangerouslySetInnerHTML={{ __html: t('transportSection.heroDesc') }} 
        />
      </section>

      {/* Alert Card */}
      <Card 
        className="bg-red-950 border-2 border-red-500 shadow-2xl"
        role="alert"
        aria-labelledby="transport-alert-title"
      >
        <CardContent className="p-8">
          <AlertCircle className="w-12 h-12 text-white mb-4" aria-hidden="true" />
          <h2 id="transport-alert-title" className="text-white font-bold mb-2 text-2xl">
            {t('transportSection.hierarchyTitle')}
          </h2>
          <p className="text-white text-3xl font-black mb-4">
            {t('transportSection.hierarchyRule')}
          </p>
          <p className="text-white/95 text-lg">
            {t('transportSection.hierarchyDesc')}
          </p>
        </CardContent>
      </Card>

      {/* Transport Topics */}
      <section aria-label="Tópicos de transporte">
        <TransportTopic item={mergedSections.pyramid} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.ovpay} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.bikes} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.gvb} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.trains} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.pedestrian} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.apps} onImageSave={handleImageSave} />
        <TransportTopic item={mergedSections.taxi} onImageSave={handleImageSave} />
      </section>

      {/* Checklist */}
      <Card 
        className="bg-slate-900 border-2 border-orange-500/50 shadow-2xl"
        aria-labelledby="transport-checklist-title"
      >
        <CardContent className="bg-slate-950 p-8">
          <h2 id="transport-checklist-title" className="text-3xl font-bold mb-6 text-white">
            {t('transportSection.checklistTitle')}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div 
              className="bg-green-950 p-5 rounded-xl border-2 border-green-600"
              role="region"
              aria-label="Recomendações"
            >
              <h3 className="font-bold text-lg mb-3 text-white">{t('transportSection.doTitle')}</h3>
              <ul className="text-base space-y-2 text-green-100">
                {localizedChecklist.do.map((item, idx) => (
                  <li key={`do-${idx}`}>✅ {item}</li>
                ))}
              </ul>
            </div>
            <div 
              className="bg-red-950 p-5 rounded-xl border-2 border-red-600"
              role="region"
              aria-label="O que evitar"
            >
              <h3 className="font-bold text-lg mb-3 text-white">{t('transportSection.dontTitle')}</h3>
              <ul className="text-base space-y-2 text-red-100">
                {localizedChecklist.dont.map((item, idx) => (
                  <li key={`dont-${idx}`}>❌ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Básico */}
      <ContentCard title={t('transportSection.faqTitle')}>
        <div className="space-y-4">
          {faq.map((f, idx) => (
            <InfoBox key={`faq-${idx}`}>
              <h3 className="text-xl font-bold text-white mb-3">{localize(f.question)}</h3>
              <p className="text-base text-white/95">{localize(f.answer)}</p>
            </InfoBox>
          ))}
        </div>
      </ContentCard>

      {/* FAQ Expandido para SEO */}
      <FAQSection 
        faqs={getFAQsByLang(transporteFAQs, lang)} 
        title={lang === 'en' ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
      />

      {/* Internal Links */}
      <InternalLinks section="transporte" title={t('transportSection.continueExploring')} />
    </div>
  );
}
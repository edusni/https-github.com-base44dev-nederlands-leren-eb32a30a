import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { InfoBox, ContentCard } from "../../common/ContentCard";
import GalleryImageCard from "./GalleryImageCard";
import { Wind, Castle, Building2, Bike, CheckCircle2, Info } from "lucide-react";
import { useLocale } from "../../i18n/useLocale";
import EditableImage from "../../common/EditableImage";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

// Helper to get string from bilingual object safely
const getStrValue = (val) => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null) {
    return val.pt || val.en || '';
  }
  return String(val);
};

const SafeHtml = ({ html }) => {
  const str = getStrValue(html);
  return <span dangerouslySetInnerHTML={{ __html: str }} />;
};


const iconMap = {
  Wind,
  Castle,
  Building2,
  Bike,
  CheckCircle2,
  Info
};

// Helper to get localized value
const getL = (val, lang) => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null) {
    return val[lang] || val.pt || val.en || '';
  }
  return String(val);
};

// Helper for arrays
const getListL = (val, lang) => {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val.map(item => getL(item, lang));
  }
  if (typeof val === 'object' && val !== null) {
    return val[lang] || val.pt || [];
  }
  return [];
};

export default function DayTripTopic({ section, onImageSave }) {
  const { lang } = useLocale();
  const Icon = iconMap[section.icon] || Info;

  // Buscar imagens do banco
  const { data: dbImages = [] } = useQuery({
    queryKey: ['site-images', 'arredores'],
    queryFn: () => base44.entities.SiteImage.filter({ category: 'arredores' }),
    staleTime: 5 * 60 * 1000,
  });

  // Priorizar imagem do banco, fallback para original
  const getImageSrc = (imageKey, originalSrc) => {
    if (!imageKey) return originalSrc;
    const dbImage = dbImages.find(img => img.image_key === imageKey);
    if (dbImage?.url) return dbImage.url;
    return originalSrc;
  };

  return (
    <ContentCard
      icon={Icon}
      title={getL(section.title, lang)}
      subtitle={getL(section.subtitle, lang)}
      id={section.id}>

      <div className="space-y-8">
        {section.items && section.items.map((item, idx) =>
        <Card key={idx} id={item.id} className="bg-slate-900/80 border-2 border-slate-700 scroll-mt-24 shadow-xl">
            <CardContent className="bg-slate-950 p-6 md:p-8">
              {item.title && <h3 className="text-2xl md:text-3xl font-black mb-6 text-white"><SafeHtml html={getL(item.title, lang)} /></h3>}

              {/* Gallery */}
              {item.gallery &&
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {item.gallery.map((img, imgIdx) => {
                    const imageKey = img.imageKey || `${section.id}-${item.id || imgIdx}-${imgIdx}`;
                    const finalSrc = getImageSrc(imageKey, img.src);
                    return (
              <EditableImage
                key={imgIdx}
                src={finalSrc}
                imageKey={imageKey}
                onSave={onImageSave}
                className="w-full"
              >
                <GalleryImageCard item={{...img, src: finalSrc, title: getL(img.title, lang), alt: getL(img.alt, lang), description: getL(img.description, lang)}} className="aspect-video h-auto w-full" />
              </EditableImage>
                    );
                  })}
                </div>
            }

              {/* Content Blocks */}
              <div className="space-y-4">
                {item.content && item.content.map((block, bIdx) =>
              <InfoBox
                key={bIdx}
                variant={block.type || "info"}
                title={block.title && <SafeHtml html={getL(block.title, lang)} />}
                className={block.className}>

                    {block.text && <p className={`text-base ${block.textColor || 'text-white/95'}`}><SafeHtml html={getL(block.text, lang)} /></p>}
                    
                    {block.list &&
                <ul className="text-base space-y-2 mt-2 text-white/90">
                        {getListL(block.list, lang).map((li, lIdx) => <li key={lIdx}><SafeHtml html={li} /></li>)}
                      </ul>
                }

                    {block.children &&
                <div className="space-y-3 mt-3">
                        {block.children.map((child, cIdx) =>
                  <div key={cIdx} className="bg-slate-950 p-4 rounded-lg border-2 border-slate-700">
                            {child.title && <p className="font-bold text-base mb-2 text-white"><SafeHtml html={getL(child.title, lang)} /></p>}
                            {child.text && <p className="text-sm text-slate-300"><SafeHtml html={getL(child.text, lang)} /></p>}
                            {child.list &&
                    <ul className="text-sm space-y-1 text-white/90 mt-1">
                                {getListL(child.list, lang).map((cl, clIdx) => <li key={clIdx}><SafeHtml html={cl} /></li>)}
                              </ul>
                    }
                          </div>
                  )}
                      </div>
                }
                  </InfoBox>
              )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tips & Ranking Special Layout */}
        {section.id === "dicas" &&
        <div className="space-y-6">
            {/* General Tips */}
            <InfoBox variant="success" title={lang === 'en' ? "✅ General Tips" : "✅ Dicas Gerais"}>
              <div className="grid md:grid-cols-2 gap-4">
                {section.general.map((tip, idx) =>
              <div key={idx} className="bg-green-900/50 p-4 rounded-lg border-2 border-green-600/50">
                    <p className="font-bold text-lg mb-2 text-white"><SafeHtml html={getL(tip.title, lang)} /></p>
                    <p className="text-base text-green-100"><SafeHtml html={getL(tip.text, lang)} /></p>
                  </div>
              )}
              </div>
            </InfoBox>

            {/* Ranking */}
            <InfoBox variant="info" title={lang === 'en' ? "🏆 Personal Ranking (By Time/Interest)" : "🏆 Ranking Pessoal (Por Tempo/Interesse)"}>
              <div className="space-y-3">
                {section.ranking.map((rank, idx) =>
              <InfoBox key={idx} variant={rank.variant || "highlight"}>
                    <p className="font-bold text-lg mb-1 text-white"><SafeHtml html={getL(rank.title, lang)} /></p>
                    <p className="text-base text-white/90"><SafeHtml html={getL(rank.text, lang)} /></p>
                  </InfoBox>
              )}
              </div>
            </InfoBox>

            {/* Map/Distances */}
            <InfoBox variant="warning" title={lang === 'en' ? "🗺️ Mental Map of Distances" : "🗺️ Mapa Mental de Distâncias"}>
              <div className="grid md:grid-cols-3 gap-4">
                {section.distances.map((dist, idx) =>
              <div key={idx} className="bg-orange-900/30 p-4 rounded-lg border-2 border-orange-500/30">
                    <p className="font-bold text-lg mb-2 text-white"><SafeHtml html={getL(dist.label, lang)} /></p>
                    <p className="text-sm text-white/90"><SafeHtml html={dist.text} /></p>
                  </div>
              )}
              </div>
            </InfoBox>
          </div>
        }
      </div>
    </ContentCard>);

}
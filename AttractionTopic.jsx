import React from "react";
import { InfoBox, ContentCard } from "../../common/ContentCard";
import { Landmark, Star, Camera, AlertCircle, Bike, UtensilsCrossed, MapPin, Home } from "lucide-react";
import EditableImage from "../../common/EditableImage";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

const SafeHtml = ({ html }) => (
  <span dangerouslySetInnerHTML={{ __html: html }} />
);

const iconMap = {
  Landmark,
  Star,
  Camera,
  AlertCircle,
  Bike,
  UtensilsCrossed,
  MapPin,
  Home
};

export default function AttractionTopic({ section, onImageClick, onImageSave }) {
  const Icon = iconMap[section.icon] || Star;

  // Buscar imagens do banco
  const { data: dbImages = [] } = useQuery({
    queryKey: ['site-images', 'atracoes'],
    queryFn: () => base44.entities.SiteImage.filter({ category: 'atracoes' }),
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
      title={section.title}
      subtitle={section.subtitle}
      id={section.id}
    >
      {section.introBox && (
        <InfoBox variant={section.introBox.variant} title={section.introBox.title} className="mb-5 md:mb-6">
          <p className="text-sm md:text-base text-white/95"><SafeHtml html={section.introBox.text} /></p>
        </InfoBox>
      )}

      <div className="space-y-6">
        {section.items.map((item, idx) => (
          <div key={item.id || idx} id={item.id} className="bg-slate-900/80 border-2 border-slate-700 scroll-mt-24 rounded-xl overflow-hidden shadow-lg">
            <div className="p-6 md:p-8">
              {item.title && <h3 className="text-xl md:text-3xl font-black mb-6 text-white">{item.title}</h3>}

              {/* Single Featured Image (for items without gallery) */}
              {!item.gallery && !item.gridItems && (
                <EditableImage
                  src={getImageSrc(`${section.id}-${item.id}-featured`, null)}
                  imageKey={`${section.id}-${item.id}-featured`}
                  onSave={onImageSave}
                  className="relative rounded-xl overflow-hidden mb-6 border-2 border-slate-700 bg-slate-800/50 aspect-video"
                >
                  {getImageSrc(`${section.id}-${item.id}-featured`, null) ? (
                    <img
                      src={getImageSrc(`${section.id}-${item.id}-featured`, null)}
                      alt={item.title || ''}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 p-4">
                      <Camera className="w-12 h-12 mb-2 opacity-50" />
                      <span className="text-sm text-center">Clique para adicionar imagem</span>
                    </div>
                  )}
                </EditableImage>
              )}

              {/* Image Gallery Grid (Specific for Museums like Rijksmuseum) */}
              {item.gallery && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {item.gallery.map((img, gIdx) => {
                    const imageKey = img.imageKey || `${section.id}-${item.id || gIdx}-${gIdx}`;
                    const finalSrc = getImageSrc(imageKey, img.src);
                    return (
                    <EditableImage
                      key={gIdx}
                      src={finalSrc}
                      imageKey={imageKey}
                      onSave={onImageSave}
                      className="relative rounded-xl overflow-hidden shadow-lg bg-slate-800 border-2 border-slate-700 p-3 cursor-pointer hover:scale-[1.02] transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 text-left"
                    >
                      <button
                        onClick={() => onImageClick && onImageClick({...img, src: finalSrc})}
                        className="w-full text-left group"
                      >
                        <img
                          src={finalSrc}
                          alt={img.alt}
                          className="w-full h-32 object-cover rounded-lg mb-3 bg-slate-900"
                          loading="lazy"
                        />
                        <p className="text-slate-300 font-medium text-xs group-hover:text-white transition-colors">{img.caption}</p>
                      </button>
                    </EditableImage>
                    );
                  })}
                </div>
              )}

              {/* Grid Items (for lists like 'Other Experiences') */}
              {item.gridItems && (
                <div className="grid md:grid-cols-2 gap-4">
                  {item.gridItems.map((gridItem, gIdx) => (
                    <InfoBox key={gIdx} variant="default" className="border-2 border-slate-700 bg-slate-800/30">
                      <h4 className="text-orange-400 mb-2 text-base md:text-lg font-bold">{gridItem.title}</h4>
                      <p className="text-slate-300 text-sm md:text-base"><SafeHtml html={gridItem.text} /></p>
                    </InfoBox>
                  ))}
                </div>
              )}

              {/* Standard Content Blocks */}
              <div className="space-y-3">
                {item.content && item.content.map((block, bIdx) => (
                  <InfoBox 
                    key={bIdx} 
                    variant={block.type || "info"} 
                    title={block.title && <SafeHtml html={block.title} />}
                  >
                    {block.text && <p className="text-base text-white/95"><SafeHtml html={block.text} /></p>}
                    
                    {block.list && (
                      <ul className="text-base space-y-2 text-white/95 mt-2">
                        {block.list.map((li, lIdx) => (
                          <li key={lIdx}><SafeHtml html={li} /></li>
                        ))}
                      </ul>
                    )}

                    {block.subBox && (
                      <div className={`mt-3 p-4 rounded-lg border-2 ${block.subBox.color === 'blue' ? 'border-slate-600 bg-slate-800/50' : block.subBox.color === 'red' ? 'border-red-500/50 bg-red-950/30' : 'border-slate-700 bg-slate-900/50'}`}>
                        {block.subBox.title && <p className="font-bold text-base mb-2 text-white"><SafeHtml html={block.subBox.title} /></p>}
                        {block.subBox.text && <p className="text-sm text-white/90 mb-2"><SafeHtml html={block.subBox.text} /></p>}
                        {block.subBox.list && (
                          <ul className="text-sm space-y-1 text-white/90">
                            {block.subBox.list.map((li, sIdx) => <li key={sIdx}><SafeHtml html={li} /></li>)}
                          </ul>
                        )}
                      </div>
                    )}
                    
                    {block.children && (
                      <div className="space-y-3 mt-3">
                        {block.children.map((child, cIdx) => (
                           <div key={cIdx} className={`p-3 rounded-lg border-2 ${child.className || 'border-slate-700 bg-slate-900/50'}`}>
                             {child.title && <p className="font-bold text-base mb-1 text-white"><SafeHtml html={child.title} /></p>}
                             {child.text && <p className="text-sm text-white/90"><SafeHtml html={child.text} /></p>}
                             {child.list && (
                               <ul className="text-sm space-y-1 text-white/90 mt-1">
                                 {child.list.map((cl, clIdx) => <li key={clIdx}><SafeHtml html={cl} /></li>)}
                               </ul>
                             )}
                           </div>
                        ))}
                      </div>
                    )}
                  </InfoBox>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ContentCard>
  );
}
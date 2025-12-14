import React, { memo } from "react";
import { Camera } from "lucide-react";
import EditableImage from "@/components/common/EditableImage";
import SafeHtml from "./SafeHtml";

/**
 * Card de atração individual
 */
const AttractionCard = memo(({ 
  title, 
  price, 
  description, 
  imageSrc, 
  imageKey, 
  imageAlt,
  onImageSave,
  children,
  variant = 'default',
  className = ''
}) => {
  const borderClass = variant === 'danger' ? 'border-red-500' : 'border-slate-700';
  
  return (
    <div className={`bg-slate-950 p-4 rounded-lg border-2 ${borderClass} ${className}`}>
      {imageKey && (
        <EditableImage
          src={imageSrc}
          imageKey={imageKey}
          onSave={onImageSave}
          className="relative w-full mb-4 rounded-lg overflow-hidden"
        >
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt || title} className="w-full h-auto" loading="lazy" />
          ) : (
            <div className="w-full h-48 flex flex-col items-center justify-center bg-slate-800 text-slate-500">
              <Camera className="w-10 h-10 mb-2 opacity-50" aria-hidden="true" />
              <span className="text-sm">Adicionar imagem</span>
            </div>
          )}
        </EditableImage>
      )}
      
      {title && (
        <h4 className="font-bold text-white text-lg mb-2">{title}</h4>
      )}
      
      {price && (
        <p><strong className="text-[#ff6600]">{price}</strong></p>
      )}
      
      {description && (
        <SafeHtml html={description} as="p" className="mt-2 text-white/90" />
      )}
      
      {children}
    </div>
  );
});

AttractionCard.displayName = 'AttractionCard';

export default AttractionCard;
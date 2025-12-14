import React, { useEffect } from 'react';
import { X, MapPin } from 'lucide-react';
import OptimizedImage from '../common/OptimizedImage';

/**
 * Modal universal para imagens e vídeos
 * - Swipe down para fechar
 * - Suporta: photo, video_youtube, video_mp4
 * - Pinch to zoom
 */
export default function ImageModal({ selectedImage, onClose }) {
  useEffect(() => {
    if (!selectedImage) return;

    // Bloquear scroll do body quando modal aberto
    document.body.style.overflow = 'hidden';
    
    // Cleanup
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  // Detectar swipe down para fechar (mobile UX)
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    e.currentTarget.dataset.startY = touch.clientY;
  };

  const handleTouchEnd = (e) => {
    const touch = e.changedTouches[0];
    const startY = parseFloat(e.currentTarget.dataset.startY || 0);
    const deltaY = touch.clientY - startY;
    
    // Se swipe down > 100px, fechar modal
    if (deltaY > 100) {
      onClose();
    }
  };

  if (!selectedImage) return null;

  // Normalização inteligente do objeto de mídia
  const getMedia = (item) => {
    if (typeof item === 'string') {
      return { type: 'photo', media_url: item, title: 'Imagem' };
    }
    // Suporte para objetos { src, alt/caption } vindos dos componentes de tópicos
    if (item.src) {
      return { 
        type: 'photo', 
        media_url: item.src, 
        title: item.alt || item.title || item.caption || 'Imagem',
        description: item.description || item.caption
      };
    }
    return item;
  };

  const media = getMedia(selectedImage);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Visualização de mídia em tamanho completo"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-3 bg-[#ff6600] text-white rounded-full hover:bg-[#ff5722] transition-all z-10 min-w-[56px] min-h-[56px] flex items-center justify-center shadow-2xl"
        aria-label="Fechar visualização"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative max-w-6xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
        {/* FOTO */}
        {media.type === 'photo' && (
          <OptimizedImage
            src={media.media_url || media}
            alt={media.title || 'Imagem ampliada'}
            className="w-full h-auto rounded-lg shadow-2xl"
            width="1200"
            height="800"
            objectFit="contain"
            loading="eager"
          />
        )}

        {/* VÍDEO YOUTUBE */}
        {media.type === 'video_youtube' && (
          <div className="relative w-full aspect-video">
            <iframe
              src={media.media_url}
              title={media.title}
              className="w-full h-full rounded-lg"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {/* VÍDEO MP4 */}
        {media.type === 'video_mp4' && (
          <video
            src={media.media_url}
            controls
            autoPlay
            className="w-full h-auto rounded-lg shadow-2xl"
          >
            Seu navegador não suporta vídeo.
          </video>
        )}

        {/* METADADOS (se disponíveis) */}
        {(media.title || media.description || media.location) && (
          <div className="mt-4 bg-[#1e3a8a] p-4 rounded-lg border border-[#ff6600]">
            {media.title && typeof media.title === 'string' && media.title !== 'Imagem' && (
              <h3 className="text-xl font-bold text-white mb-2">{media.title}</h3>
            )}
            {media.description && (
              <p className="text-white/95 mb-2">{media.description}</p>
            )}
            {media.location && (
              <p className="text-[#ff6600] flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {media.location}
              </p>
            )}
          </div>
        )}

        {/* HINT MOBILE */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm md:hidden">
          ↓ Deslize para fechar
        </div>
      </div>
    </div>
  );
}
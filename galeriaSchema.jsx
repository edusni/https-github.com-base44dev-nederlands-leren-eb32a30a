/**
 * Schema ImageGallery para SEO
 * Galeria de Fotos e Vídeos de Amsterdam
 */

export const galeriaSchema = [{
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  "name": "Galeria Visual de Amsterdam - Fotos e Vídeos",
  "description": "Coleção de fotos autênticas e vídeos de Amsterdam: canais, arquitetura, cultura e momentos especiais capturados por quem conhece a cidade",
  "url": "https://amsterdu.com/Galeria",
  "about": {
    "@type": "Place",
    "name": "Amsterdam",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Amsterdam",
      "addressCountry": "NL"
    }
  },
  "author": {
    "@type": "Person",
    "name": "Du - Amsterdu"
  }
}];
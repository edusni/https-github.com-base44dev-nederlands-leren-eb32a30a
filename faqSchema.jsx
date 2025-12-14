// ✅ FAQPage Schema Generator para todas as páginas
export const generateFAQSchema = (faqs) => {
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

// ✅ HowTo Schema Generator
export const generateHowToSchema = (title, description, steps, estimatedCost = "0-50 EUR", totalTime = "PT2H") => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": title,
    "description": description,
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "EUR",
      "value": estimatedCost
    },
    "totalTime": totalTime,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      "url": step.url || undefined,
      "image": step.image || undefined
    }))
  };
};

// ✅ Review Schema Generator
export const generateReviewSchema = (itemName, itemType, reviewAuthor, ratingValue, reviewBody, datePublished) => {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": {
      "@type": itemType || "Thing",
      "name": itemName
    },
    "author": {
      "@type": "Person",
      "name": reviewAuthor
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": ratingValue,
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": reviewBody,
    "datePublished": datePublished || new Date().toISOString().split('T')[0]
  };
};

// ✅ Video Schema Generator
export const generateVideoSchema = (name, description, thumbnailUrl, uploadDate, duration, contentUrl) => {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": name,
    "description": description,
    "thumbnailUrl": thumbnailUrl,
    "uploadDate": uploadDate,
    "duration": duration,
    "contentUrl": contentUrl,
    "embedUrl": contentUrl,
    "publisher": {
      "@type": "Organization",
      "name": "Amsterdu",
      "logo": {
        "@type": "ImageObject",
        "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp"
      }
    }
  };
};

// ✅ ImageObject Schema Generator com EXIF data
export const generateImageSchema = (url, caption, width, height, exifData = {}) => {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "url": url,
    "caption": caption,
    "width": width,
    "height": height,
    "encodingFormat": "image/webp",
    "exifData": exifData.location ? {
      "@type": "PropertyValue",
      "name": "Location",
      "value": exifData.location
    } : undefined,
    "datePublished": exifData.datePublished || undefined,
    "copyrightHolder": {
      "@type": "Organization",
      "name": "Amsterdu"
    },
    "license": "https://creativecommons.org/licenses/by-nc-sa/4.0/"
  };
};

// ✅ TouristAttraction Schema Generator
export const generateAttractionSchema = (name, description, url, imageUrl, address, geo, priceRange = "€10-€20") => {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": name,
    "description": description,
    "url": url,
    "image": imageUrl,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address.street,
      "addressLocality": "Amsterdam",
      "addressCountry": "NL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": geo.lat,
      "longitude": geo.lng
    },
    "priceRange": priceRange,
    "touristType": ["Family", "Couples", "Solo Travelers", "Groups"]
  };
};
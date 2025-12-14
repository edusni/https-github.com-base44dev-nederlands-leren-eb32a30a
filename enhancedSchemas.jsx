/**
 * Schemas JSON-LD aprimorados para SEO
 * Structured data adicional para melhor indexação
 */

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const videoSchema = (video) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": video.title,
  "description": video.description,
  "thumbnailUrl": video.thumbnail,
  "uploadDate": video.uploadDate || new Date().toISOString(),
  "contentUrl": video.url,
  "embedUrl": video.embedUrl || video.url,
  "duration": video.duration || "PT5M",
  "publisher": {
    "@type": "Organization",
    "name": "Amsterdu",
    "logo": {
      "@type": "ImageObject",
      "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp"
    }
  }
});

export const eventSchema = (event) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  "name": event.name,
  "description": event.description,
  "startDate": event.startDate,
  "endDate": event.endDate,
  "location": {
    "@type": "Place",
    "name": event.locationName || "Amsterdam",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Amsterdam",
      "addressCountry": "NL"
    }
  },
  "image": event.image,
  "organizer": {
    "@type": "Organization",
    "name": "Amsterdu",
    "url": "https://amsterdu.com"
  }
});

export const restaurantSchema = (restaurant) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": restaurant.name,
  "description": restaurant.description,
  "servesCuisine": restaurant.cuisine,
  "priceRange": restaurant.priceRange,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Amsterdam",
    "addressCountry": "NL",
    "streetAddress": restaurant.address
  },
  "geo": restaurant.latitude && restaurant.longitude ? {
    "@type": "GeoCoordinates",
    "latitude": restaurant.latitude,
    "longitude": restaurant.longitude
  } : undefined,
  "image": restaurant.image,
  "url": restaurant.website
});

export const attractionSchema = (attraction) => ({
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  "name": attraction.name,
  "description": attraction.description,
  "image": attraction.image,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Amsterdam",
    "addressCountry": "NL"
  },
  "geo": attraction.latitude && attraction.longitude ? {
    "@type": "GeoCoordinates",
    "latitude": attraction.latitude,
    "longitude": attraction.longitude
  } : undefined,
  "url": attraction.url,
  "touristType": attraction.category
});

export const howToSchema = (guide) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": guide.title,
  "description": guide.description,
  "image": guide.image,
  "totalTime": guide.duration,
  "estimatedCost": {
    "@type": "MonetaryAmount",
    "currency": "EUR",
    "value": guide.cost
  },
  "step": guide.steps.map((step, index) => ({
    "@type": "HowToStep",
    "position": index + 1,
    "name": step.title,
    "text": step.description,
    "url": `${guide.url}#step-${index + 1}`,
    "image": step.image
  }))
});

export const reviewSchema = (review) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": review.itemType || "Place",
    "name": review.itemName
  },
  "author": {
    "@type": "Person",
    "name": review.authorName || "Du - Amsterdu"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": review.rating,
    "bestRating": "5"
  },
  "reviewBody": review.text,
  "datePublished": review.date || new Date().toISOString()
});

export const tripSchema = (trip) => ({
  "@context": "https://schema.org",
  "@type": "Trip",
  "name": trip.title,
  "description": trip.description,
  "itinerary": trip.days?.map((day, index) => ({
    "@type": "ItemList",
    "name": `Dia ${index + 1}`,
    "itemListElement": day.activities.map((activity, actIdx) => ({
      "@type": "ListItem",
      "position": actIdx + 1,
      "name": activity.name,
      "url": activity.url
    }))
  }))
});

// Helper para injetar múltiplos schemas na página
export function injectSchemas(schemas) {
  const scriptId = 'enhanced-structured-data';
  let script = document.getElementById(scriptId);
  
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const graphData = {
    "@context": "https://schema.org",
    "@graph": schemas.filter(Boolean)
  };

  script.textContent = JSON.stringify(graphData, null, 0);
}
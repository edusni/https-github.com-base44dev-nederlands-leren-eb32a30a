/**
 * Schema Generator Functions
 * DRY helpers for creating JSON-LD schemas
 */

import { DEFAULT_ORGANIZATION, DEFAULT_ADDRESS, BASE_URL } from './types';

// ============= FAQ SCHEMA =============
export const generateFAQSchema = (questions) => {
  if (!questions?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(q => ({
      "@type": "Question",
      "name": q.question || q.name,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer || q.acceptedAnswer?.text
      }
    }))
  };
};

// ============= BREADCRUMB SCHEMA =============
export const generateBreadcrumbSchema = (items) => {
  if (!items?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`
    }))
  };
};

// ============= ATTRACTION SCHEMA =============
export const generateAttractionSchema = (attraction) => {
  const {
    name,
    description,
    url,
    imageUrl,
    streetAddress,
    postalCode,
    latitude,
    longitude,
    priceRange,
    categories
  } = attraction;

  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": name,
    "description": description,
    "url": url?.startsWith('http') ? url : `${BASE_URL}${url}`,
    ...(imageUrl && { "image": imageUrl }),
    "address": {
      "@type": "PostalAddress",
      ...(streetAddress && { "streetAddress": streetAddress }),
      ...(postalCode && { "postalCode": postalCode }),
      "addressLocality": "Amsterdam",
      "addressCountry": "NL"
    },
    ...(latitude && longitude && {
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": latitude,
        "longitude": longitude
      }
    }),
    ...(priceRange && { "priceRange": priceRange }),
    "touristType": categories || ["Family", "Couples", "Solo Travelers", "Groups"]
  };
};

// ============= ITEM LIST SCHEMA =============
export const generateItemListSchema = (items, itemType = "TouristAttraction") => {
  if (!items?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": itemType,
        ...item
      }
    }))
  };
};

// ============= EVENT SCHEMA =============
export const generateEventSchema = (event) => {
  const {
    name,
    description,
    startDate,
    endDate,
    locationName = "Amsterdam",
    image
  } = event;

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": name,
    "description": description,
    "startDate": startDate,
    "endDate": endDate,
    "location": {
      "@type": "Place",
      "name": locationName,
      "address": DEFAULT_ADDRESS
    },
    ...(image && { "image": image }),
    "organizer": DEFAULT_ORGANIZATION
  };
};

// ============= RESTAURANT SCHEMA =============
export const generateRestaurantSchema = (restaurant) => {
  const {
    name,
    description,
    cuisine,
    priceRange,
    streetAddress,
    latitude,
    longitude,
    image,
    website
  } = restaurant;

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": name,
    "description": description,
    "servesCuisine": Array.isArray(cuisine) ? cuisine : [cuisine],
    "priceRange": priceRange,
    "address": {
      "@type": "PostalAddress",
      ...(streetAddress && { "streetAddress": streetAddress }),
      "addressLocality": "Amsterdam",
      "addressCountry": "NL"
    },
    ...(latitude && longitude && {
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": latitude,
        "longitude": longitude
      }
    }),
    ...(image && { "image": image }),
    ...(website && { "url": website })
  };
};

// ============= HOW-TO SCHEMA =============
export const generateHowToSchema = (howTo) => {
  const {
    name,
    description,
    steps,
    estimatedCost = "0-50",
    totalTime,
    image
  } = howTo;

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    ...(image && { "image": image }),
    ...(totalTime && { "totalTime": totalTime }),
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "EUR",
      "value": estimatedCost
    },
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.title,
      "text": step.description,
      ...(step.url && { "url": step.url }),
      ...(step.image && { "image": step.image })
    }))
  };
};

// ============= VIDEO SCHEMA =============
export const generateVideoSchema = (video) => {
  const {
    name,
    description,
    thumbnailUrl,
    uploadDate,
    duration = "PT5M",
    contentUrl,
    embedUrl
  } = video;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": name,
    "description": description,
    "thumbnailUrl": thumbnailUrl,
    "uploadDate": uploadDate,
    "contentUrl": contentUrl,
    "embedUrl": embedUrl || contentUrl,
    "duration": duration,
    "publisher": DEFAULT_ORGANIZATION
  };
};

// ============= REVIEW SCHEMA =============
export const generateReviewSchema = (review) => {
  const {
    itemName,
    itemType,
    authorName,
    ratingValue,
    reviewBody,
    datePublished = new Date().toISOString().split('T')[0]
  } = review;

  return {
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": {
      "@type": itemType,
      "name": itemName
    },
    "author": {
      "@type": "Person",
      "name": authorName
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": ratingValue,
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": reviewBody,
    "datePublished": datePublished
  };
};

// ============= TRIP SCHEMA =============
export const generateTripSchema = (trip) => {
  const { title, description, days } = trip;

  return {
    "@context": "https://schema.org",
    "@type": "Trip",
    "name": title,
    "description": description,
    ...(days && {
      "itinerary": days.map(day => ({
        "@type": "ItemList",
        "name": `Dia ${day.day}`,
        "itemListElement": day.activities.map((activity, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": activity.name,
          ...(activity.url && { "url": activity.url })
        }))
      }))
    })
  };
};

// ============= IMAGE SCHEMA =============
export const generateImageSchema = (imageData) => {
  const { url, caption, width, height, location, datePublished } = imageData;

  const getFormat = (imageUrl) => {
    const lower = imageUrl.toLowerCase();
    if (lower.endsWith('.webp')) return 'image/webp';
    if (lower.endsWith('.png')) return 'image/png';
    return 'image/jpeg';
  };

  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "url": url,
    ...(caption && { "caption": caption }),
    ...(width && { "width": width }),
    ...(height && { "height": height }),
    "encodingFormat": getFormat(url),
    ...(location && {
      "exifData": {
        "@type": "PropertyValue",
        "name": "Location",
        "value": location
      }
    }),
    ...(datePublished && { "datePublished": datePublished }),
    "copyrightHolder": DEFAULT_ORGANIZATION,
    "license": "https://creativecommons.org/licenses/by-nc-sa/4.0/"
  };
};

// ============= HELPER: Create Address =============
export const createAddress = (streetAddress, postalCode, region) => ({
  "@type": "PostalAddress",
  ...(streetAddress && { "streetAddress": streetAddress }),
  ...(postalCode && { "postalCode": postalCode }),
  ...(region && { "addressRegion": region }),
  "addressLocality": "Amsterdam",
  "addressCountry": "NL"
});

// ============= HELPER: Create Geo =============
export const createGeo = (lat, lng) => ({
  "@type": "GeoCoordinates",
  "latitude": lat,
  "longitude": lng
});

// ============= VALIDATION =============
export const validateSchema = (schema) => {
  if (!schema) return false;
  if (!schema['@context'] || schema['@context'] !== 'https://schema.org') return false;
  if (!schema['@type']) return false;
  return true;
};
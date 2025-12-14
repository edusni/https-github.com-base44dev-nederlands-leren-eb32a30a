/**
 * Schema Types and Constants
 * Base44 platform doesn't support TypeScript, using JSDoc for type hints
 */

// Default organization for all schemas
export const DEFAULT_ORGANIZATION = {
  "@type": "Organization",
  "name": "Amsterdu",
  "logo": {
    "@type": "ImageObject",
    "url": "https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp"
  },
  "url": "https://amsterdu.com"
};

export const DEFAULT_ADDRESS = {
  "@type": "PostalAddress",
  "addressLocality": "Amsterdam",
  "addressCountry": "NL"
};

export const BASE_URL = "https://amsterdu.com";
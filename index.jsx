/**
 * Schemas Index
 * Central export point for all JSON-LD schemas
 */

// Types and constants
export { DEFAULT_ORGANIZATION, DEFAULT_ADDRESS, BASE_URL } from './types';

// Generators
export {
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateAttractionSchema,
  generateItemListSchema,
  generateEventSchema,
  generateRestaurantSchema,
  generateHowToSchema,
  generateVideoSchema,
  generateReviewSchema,
  generateTripSchema,
  generateImageSchema,
  createAddress,
  createGeo,
  validateSchema
} from './generators';

// React component
export { default as SchemaScript } from './SchemaScript';

// Content schemas
export { hospedagemSchema, hospedagemFAQData } from './content/hospedagemSchema';
export { atracoesSchema, atracoesFAQSchema, atracoesListSchema, atracoesFAQData, attractionsList } from './content/atracoesSchema';
export { transporteSchema, transporteFAQData } from './content/transporteSchema';
export { gastronomiaSchema, gastronomiaFAQData } from './content/gastronomiaSchema';
export { coffeeshopsSchema, coffeeshopsFAQData } from './content/coffeeshopsSchema';
export { arredoresSchema, arredoresFAQData } from './content/arredoresSchema';

// Helper to get FAQ data by section
export const getFAQDataBySection = (section) => {
  const sections = {
    hospedagem: () => import('./content/hospedagemSchema').then(m => m.hospedagemFAQData),
    atracoes: () => import('./content/atracoesSchema').then(m => m.atracoesFAQData),
    transporte: () => import('./content/transporteSchema').then(m => m.transporteFAQData),
    gastronomia: () => import('./content/gastronomiaSchema').then(m => m.gastronomiaFAQData),
    coffeeshops: () => import('./content/coffeeshopsSchema').then(m => m.coffeeshopsFAQData),
    arredores: () => import('./content/arredoresSchema').then(m => m.arredoresFAQData),
  };
  
  return sections[section]?.() || Promise.resolve([]);
};

// Helper to get schema by section
export const getSchemaBySection = (section) => {
  const sections = {
    hospedagem: () => import('./content/hospedagemSchema').then(m => m.hospedagemSchema),
    atracoes: () => import('./content/atracoesSchema').then(m => m.atracoesSchema),
    transporte: () => import('./content/transporteSchema').then(m => m.transporteSchema),
    gastronomia: () => import('./content/gastronomiaSchema').then(m => m.gastronomiaSchema),
    coffeeshops: () => import('./content/coffeeshopsSchema').then(m => m.coffeeshopsSchema),
    arredores: () => import('./content/arredoresSchema').then(m => m.arredoresSchema),
  };
  
  return sections[section]?.() || Promise.resolve(null);
};
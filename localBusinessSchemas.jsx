/**
 * LocalBusiness schemas para restaurantes e coffeeshops
 * Melhora SEO local e rich snippets
 */

export const generateRestaurantSchema = ({
  name,
  description,
  cuisine,
  priceRange = "$$",
  address,
  neighborhood,
  latitude,
  longitude,
  image,
  website,
  rating,
  reviewCount
}) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": name,
  "description": description,
  "servesCuisine": cuisine,
  "priceRange": priceRange,
  "image": image,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": neighborhood || "Amsterdam",
    "addressCountry": "NL",
    "streetAddress": address
  },
  "geo": latitude && longitude ? {
    "@type": "GeoCoordinates",
    "latitude": latitude,
    "longitude": longitude
  } : undefined,
  "url": website,
  "aggregateRating": rating && reviewCount ? {
    "@type": "AggregateRating",
    "ratingValue": rating,
    "reviewCount": reviewCount,
    "bestRating": 5,
    "worstRating": 1
  } : undefined,
  "paymentAccepted": "Cash, Credit Card, Debit Card",
  "currenciesAccepted": "EUR"
});

export const generateCoffeeshopSchema = ({
  name,
  description,
  neighborhood,
  address,
  latitude,
  longitude,
  image,
  website,
  yearOpened,
  specialty
}) => ({
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  "name": name,
  "description": description,
  "image": image,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": neighborhood,
    "addressCountry": "NL",
    "streetAddress": address
  },
  "geo": latitude && longitude ? {
    "@type": "GeoCoordinates",
    "latitude": latitude,
    "longitude": longitude
  } : undefined,
  "url": website,
  "touristType": "Adults",
  "isAccessibleForFree": false,
  "publicAccess": true,
  "foundingDate": yearOpened,
  "additionalProperty": specialty ? {
    "@type": "PropertyValue",
    "name": "Specialty",
    "value": specialty
  } : undefined
});

// Top restaurantes de Amsterdam para SEO
export const topRestaurantsSchemas = [
  generateRestaurantSchema({
    name: "De Kas",
    description: "Restaurante em estufa histórica com ingredientes da própria horta",
    cuisine: ["European", "Dutch", "Farm to table"],
    priceRange: "€€€",
    address: "Kamerlingh Onneslaan 3",
    neighborhood: "Amsterdam Oost",
    latitude: 52.3565,
    longitude: 4.9375,
    image: "https://amsterdu.com/images/restaurants/de-kas.jpg",
    website: "https://restaurantdekas.nl",
    rating: 4.5,
    reviewCount: 850
  }),
  generateRestaurantSchema({
    name: "The Seafood Bar",
    description: "Frutos do mar frescos em ambiente casual e moderno",
    cuisine: ["Seafood", "European"],
    priceRange: "€€",
    address: "Van Baerlestraat 5",
    neighborhood: "Museumkwartier",
    latitude: 52.3579,
    longitude: 4.8810,
    image: "https://amsterdu.com/images/restaurants/seafood-bar.jpg",
    website: "https://theseafoodbar.nl"
  }),
  generateRestaurantSchema({
    name: "Cafe de Reiger",
    description: "Tradicional brown cafe holandês com comida caseira",
    cuisine: ["Dutch", "European"],
    priceRange: "€€",
    address: "Nieuwe Leliestraat 34",
    neighborhood: "Jordaan",
    latitude: 52.3780,
    longitude: 4.8820,
    image: "https://amsterdu.com/images/restaurants/de-reiger.jpg"
  })
];

// Top coffeeshops para SEO
export const topCoffeeshopsSchemas = [
  generateCoffeeshopSchema({
    name: "Boerejongens",
    description: "Coffeeshop premium com interior moderno e produtos de alta qualidade",
    neighborhood: "De Pijp",
    address: "Eerste Van der Helststraat 70",
    latitude: 52.3575,
    longitude: 4.8925,
    image: "https://amsterdu.com/images/coffeeshops/boerejongens.jpg",
    website: "https://boerejongens.com",
    yearOpened: "2012",
    specialty: "Premium Cannabis, Organic Options"
  }),
  generateCoffeeshopSchema({
    name: "Dampkring",
    description: "Icônico coffeeshop que apareceu no filme Ocean's Twelve",
    neighborhood: "Centrum",
    address: "Handboogstraat 29",
    latitude: 52.3680,
    longitude: 4.8890,
    image: "https://amsterdu.com/images/coffeeshops/dampkring.jpg",
    yearOpened: "1993",
    specialty: "Classic Strains, Movie Location"
  })
];

export default {
  generateRestaurantSchema,
  generateCoffeeshopSchema,
  topRestaurantsSchemas,
  topCoffeeshopsSchemas
};
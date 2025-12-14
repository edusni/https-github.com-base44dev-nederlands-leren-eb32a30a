import React, { memo } from 'react';

/**
 * React component for injecting JSON-LD schemas
 * Renders schemas as @graph for better SEO
 */
const SchemaScript = memo(({ schemas, id = 'structured-data' }) => {
  if (!schemas?.length) return null;

  const validSchemas = schemas.filter(Boolean);
  if (!validSchemas.length) return null;

  // If single schema, render directly; otherwise use @graph
  const jsonLd = validSchemas.length === 1 
    ? validSchemas[0]
    : {
        "@context": "https://schema.org",
        "@graph": validSchemas.map(s => {
          // Remove @context from individual schemas in graph
          const { "@context": _, ...rest } = s;
          return rest;
        })
      };

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd)
      }}
    />
  );
});

SchemaScript.displayName = 'SchemaScript';

export default SchemaScript;
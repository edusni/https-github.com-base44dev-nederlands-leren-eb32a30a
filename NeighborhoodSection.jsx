import React, { memo } from "react";
import SafeHtml from "./SafeHtml";

/**
 * Wrapper para seção de bairro
 */
const NeighborhoodSection = memo(({ 
  title, 
  description, 
  children 
}) => {
  return (
    <div className="bg-slate-950/50 p-8 md:p-10 rounded-2xl border-2 border-slate-800">
      <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-white/95 text-lg mb-8 leading-relaxed">
          {typeof description === 'string' && description.includes('<') ? (
            <SafeHtml html={description} />
          ) : description}
        </p>
      )}
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
});

NeighborhoodSection.displayName = 'NeighborhoodSection';

export default NeighborhoodSection;
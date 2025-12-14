import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/components/i18n/useLocale";

// Helper to get string from bilingual object
const getStr = (val, lang = 'pt') => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null) {
    return val[lang] || val.pt || val.en || '';
  }
  return String(val);
};

export default function GalleryImageCard({ item }) {
  const { lang } = useLocale();
  return (
    <Card className="bg-[#1e40af] border-2 border-[#ff6600] overflow-hidden">
      <CardContent className="p-0">
        <div className="relative aspect-video bg-gradient-to-br from-blue-950 to-blue-900">
          <img
            src={item.src}
            alt={getStr(item.alt, lang)}
            className="w-full h-full object-cover"
            width="400"
            height="225"
            loading="lazy"
            decoding="async"
            sizes="(max-width: 768px) 100vw, 400px" />

        </div>
        <div className="bg-slate-950 p-4">
          <p className="text-white font-semibold text-sm mb-1">{getStr(item.title, lang)}</p>
          <p className="text-slate-50 text-xs">{getStr(item.description, lang)}</p>
        </div>
      </CardContent>
    </Card>);

}
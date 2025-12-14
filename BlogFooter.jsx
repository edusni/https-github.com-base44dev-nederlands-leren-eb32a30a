import React, { useMemo, memo } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "../i18n/useLocale";

// Fallback estático com suporte a PT/EN
const fallbackFooter = {
  about: [{ title: "Conheça Nossa História", title_en: "Our Story", url: "/quem-e-o-du", emoji: "📖" }],
  planning: [
  { title: "Quando Visitar", title_en: "When to Visit", url: "/planejamento-viagem", emoji: "📅" },
  { title: "Onde Ficar", title_en: "Where to Stay", url: "/onde-ficar-amsterdam", emoji: "🏨" },
  { title: "Como se Locomover", title_en: "Getting Around", url: "/transporte-amsterdam", emoji: "🚴" },
  { title: "Orçamento & Dinheiro", title_en: "Budget & Money", url: "/planejamento-viagem#dinheiro-orcamento", emoji: "💰" }],

  experiences: [
  { title: "Atrações & Museus", title_en: "Attractions & Museums", url: "/o-que-fazer-amsterdam", emoji: "🎨" },
  { title: "Gastronomia", title_en: "Food & Dining", url: "/onde-comer-amsterdam", emoji: "🍽️" },
  { title: "Coffeeshops", title_en: "Coffeeshops", url: "/coffeeshops-amsterdam", emoji: "🍃" },
  { title: "Bate-Voltas", title_en: "Day Trips", url: "/bate-volta-amsterdam", emoji: "🗺️" },
  { title: "Galeria Visual", title_en: "Photo Gallery", url: "/fotos-amsterdam", emoji: "📸" }],

  tools: [
  { title: "Compare Cidades (IA)", title_en: "Compare Cities (AI)", url: "/custo-vida-amsterdam", emoji: "🤖" },
  { title: "Privacidade", title_en: "Privacy", url: "/Privacidade", emoji: "🔒" },
  { title: "Termos de Uso", title_en: "Terms of Use", url: "/Termos", emoji: "📄" },
  { title: "Cookies", title_en: "Cookies", url: "/Cookies", emoji: "🍪" }]

};

const fallbackSocial = [
{ title: "Instagram", url: "https://instagram.com/amsterdu", emoji: "📱" },
{ title: "Facebook", url: "https://facebook.com/amsterdu", emoji: "👍" }];

// Helper para obter título com suporte a idioma
const getLocalizedTitle = (item, lang) => {
  if (lang === 'en' && item.title_en) return item.title_en;
  return item.title;
};

export default function BlogFooter() {
  const { t, lang } = useLocale();

  // Buscar navegação do banco
  const { data: dbNav = [] } = useQuery({
    queryKey: ['site-navigation-footer', lang],
    queryFn: () => base44.entities.SiteNavigation.filter({ published: true }, 'order'),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // ✅ Memoizar footerLinks
  const footerLinks = useMemo(() => {
    const groupByType = (type) => {
      const items = dbNav.filter((n) => n.nav_type === type);
      const seen = new Set();
      return items.filter((n) => {
        if (seen.has(n.url)) return false;
        seen.add(n.url);
        return true;
      }).map((n) => ({
        title: lang === 'en' && n.title_en ? n.title_en : n.title,
        url: n.url,
        emoji: n.icon
      }));
    };

    if (dbNav.length > 0) {
      return {
        about: groupByType('footer_about'),
        planning: groupByType('footer_planning'),
        experiences: groupByType('footer_experiences'),
        tools: groupByType('footer_tools')
      };
    }

    return {
      about: fallbackFooter.about.map((item) => ({ ...item, title: getLocalizedTitle(item, lang) })),
      planning: fallbackFooter.planning.map((item) => ({ ...item, title: getLocalizedTitle(item, lang) })),
      experiences: fallbackFooter.experiences.map((item) => ({ ...item, title: getLocalizedTitle(item, lang) })),
      tools: fallbackFooter.tools.map((item) => ({ ...item, title: getLocalizedTitle(item, lang) }))
    };
  }, [dbNav, lang]);

  // ✅ Memoizar socialLinks
  const socialLinks = useMemo(() => {
    if (dbNav.length === 0) return fallbackSocial;
    
    const items = dbNav.filter((n) => n.nav_type === 'social');
    const seen = new Set();
    return items.filter((n) => {
      if (seen.has(n.url)) return false;
      seen.add(n.url);
      return true;
    }).map((n) => ({
      title: lang === 'en' && n.title_en ? n.title_en : n.title,
      url: n.url,
      emoji: n.icon || '🔗'
    }));
  }, [dbNav, lang]);
  return (
    <footer
      className="bg-slate-950 border-t border-slate-800 py-16 px-4 mt-24 min-h-[450px]"
      role="contentinfo">

      <div className="bg-slate-950 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* SOBRE O GUIA */}
          <div>
            <h3 className="text-lg font-bold text-orange-500 mb-6">
              {lang === 'en' ? 'About Amsterdu' : 'Sobre o Amsterdu'}
            </h3>
            <p className="text-slate-50 mb-6 text-sm leading-relaxed">
              {lang === 'en' ?
              'Complete and honest Amsterdam guide. Tested tips, practical itineraries, and local secrets.' :
              'Guia completo e honesto de Amsterdam em português. Dicas testadas, roteiros práticos e segredos locais.'}
            </p>
            {footerLinks.about.map((link) =>
            <Link
              key={link.url}
              to={link.url}
              className="text-orange-400 hover:text-orange-300 text-sm font-semibold inline-block min-h-[44px] flex items-center"
              aria-label={`Conheça ${link.title.toLowerCase()}`}>

                {link.emoji} {link.title}
              </Link>
            )}
          </div>

          {/* PLANEJE SUA VIAGEM */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">{t('footer.planningTitle')}</h3>
            <nav className="space-y-3" aria-label="Links de planejamento">
              {footerLinks.planning.map((link) =>
              <Link
                key={link.url}
                to={link.url} className="text-slate-50 text-sm block hover:text-orange-400 transition-colors min-h-[44px] flex items-center"

                aria-label={link.title}>

                  <span className="opacity-60 mr-2">{link.emoji}</span> {link.title}
                </Link>
              )}
            </nav>
          </div>

          {/* EXPERIÊNCIAS */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">{t('footer.experiencesTitle')}</h3>
            <nav className="space-y-3" aria-label="Links de experiências">
              {footerLinks.experiences.map((link) =>
              <Link
                key={link.url}
                to={link.url} className="text-slate-50 text-sm block hover:text-orange-400 transition-colors min-h-[44px] flex items-center"

                aria-label={link.title}>

                  <span className="opacity-60 mr-2">{link.emoji}</span> {link.title}
                </Link>
              )}
            </nav>
          </div>

          {/* FERRAMENTAS & INFO */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">{t('footer.toolsTitle')}</h3>
            <nav className="space-y-3" aria-label="Links de ferramentas">
              {footerLinks.tools.map((link) =>
              <Link
                key={link.url}
                to={link.url} className="text-slate-50 text-sm block hover:text-orange-400 transition-colors min-h-[44px] flex items-center"

                aria-label={link.title}>

                  <span className="opacity-60 mr-2">{link.emoji}</span> {link.title}
                </Link>
              )}
            </nav>
          </div>
        </div>

        {/* COPYRIGHT & SOCIAL */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-50 text-sm text-center md:text-left">
              {lang === 'en' ?
              `© ${new Date().getFullYear()} Amsterdu - Amsterdam for You. All rights reserved.` :
              `© ${new Date().getFullYear()} Amsterdu - Amsterdam for You. Todos os direitos reservados.`}
            </p>
            
            <div className="flex items-center gap-6">
              {socialLinks.map((link) =>
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer" className="text-slate-50 text-sm font-medium hover:text-orange-400 transition-colors min-h-[44px] flex items-center"

                aria-label={`Siga-nos no ${link.title}`}>

                  {link.emoji} {link.title}
                </a>
              )}
            </div>
          </div>

          <p className="text-slate-50 mt-8 text-xs text-center flex items-center justify-center gap-2">
            {lang === 'en' ?
            <>Made with <Heart className="w-3 h-3 text-slate-700 fill-current" /> by Amsterdam lovers</> :
            <>Feito com <Heart className="w-3 h-3 text-slate-700 fill-current" /> por quem ama Amsterdam</>}
          </p>
        </div>
      </div>
    </footer>);

}
import React, { Suspense, lazy, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Hotel, Train, AlertCircle, Sparkles } from "lucide-react";
import HeroIntro from "./home/HeroIntro";
import NavigationCard from "./home/NavigationCard";
import LiveInfoBar from "./home/LiveInfoBar";
import TransportWidget from "./home/TransportWidget";
import { useLocale } from "../i18n/useLocale";
import { useHomeData } from "./hooks/useHomeData";
import { components, typography, spacing } from "../design/tokens";

// ✅ Lazy load componentes abaixo da dobra
const Top10Card = lazy(() => import("./home/Top10Card"));
const SeasonCard = lazy(() => import("./home/SeasonCard"));

// ============= CONSTANTS =============
const CTA_ITEMS = [
  { icon: Calendar, titleKey: 'cta.firstTrip.title', descKey: 'cta.firstTrip.desc', page: "planejamento-viagem" },
  { icon: Hotel, titleKey: 'cta.whereToStay.title', descKey: 'cta.whereToStay.desc', page: "onde-ficar-amsterdam" },
  { icon: Train, titleKey: 'cta.gettingAround.title', descKey: 'cta.gettingAround.desc', page: "transporte-amsterdam" }
];

const DIFFERENTIALS = [
  { emoji: "🎯", titleKey: 'differentials.honest.title', descKey: 'differentials.honest.desc' },
  { emoji: "🧠", titleKey: 'differentials.cultural.title', descKey: 'differentials.cultural.desc' },
  { emoji: "🗺️", titleKey: 'differentials.insider.title', descKey: 'differentials.insider.desc' }
];

const WARNINGS = [
  { titleKey: 'warnings.trafficHierarchy.title', subtitleKey: 'warnings.trafficHierarchy.subtitle', descKey: 'warnings.trafficHierarchy.desc' },
  { titleKey: 'warnings.checkIn.title', descKey: 'warnings.checkIn.desc' },
  { titleKey: 'warnings.bitterballen.title', descKey: 'warnings.bitterballen.desc' },
  { titleKey: 'warnings.anneFrank.title', descKey: 'warnings.anneFrank.desc' }
];

// ============= SKELETONS =============
const HomeSkeleton = () => (
  <div className="space-y-8 md:space-y-12 animate-pulse" aria-busy="true" aria-label="Carregando página...">
    <div className="h-64 md:h-96 bg-slate-800 rounded-2xl" />
    <div className="h-32 bg-slate-800 rounded-xl" />
    {[...Array(4)].map((_, i) => (
      <div key={`skeleton-${i}`} className="h-48 md:h-64 bg-slate-800 rounded-xl" />
    ))}
  </div>
);

const HomeError = ({ error }) => (
  <div className="text-center p-12 bg-red-950/30 border-2 border-red-500 rounded-2xl" role="alert">
    <h2 className="text-2xl text-red-400 mb-4">Erro ao carregar a página inicial</h2>
    <p className="text-slate-400 mb-6">{error?.message || 'Tente recarregar a página'}</p>
    <Button onClick={() => window.location.reload()} variant="outline" className="border-orange-500 text-orange-500">
      Recarregar página
    </Button>
  </div>
);

// ============= MEMOIZED COMPONENTS =============
const LiveInfoSection = memo(() => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div className="lg:col-span-2"><LiveInfoBar /></div>
    <div className="lg:col-span-1"><TransportWidget /></div>
  </div>
));
LiveInfoSection.displayName = 'LiveInfoSection';

const MainNavigation = memo(({ t, sections }) => (
  <section aria-labelledby="main-nav-title" className="contain-content">
    <h2 id="main-nav-title" className="text-2xl md:text-5xl font-black text-white text-center mb-5 md:mb-10 px-2">
      {t('home.exploreGuide')}
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {sections.map((section) => (
        <NavigationCard key={section.id} section={section} />
      ))}
    </div>
  </section>
));
MainNavigation.displayName = 'MainNavigation';

const CompareCitiesSection = memo(({ t, lang }) => (
  <Card className={`${components.card.container} border-2 border-orange-500/50`} aria-labelledby="compare-title">
    <CardContent className="p-5 md:p-12">
      <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
        <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-[#ff6600]" aria-hidden="true" />
        <h2 id="compare-title" className="text-xl md:text-5xl font-black text-white text-center">{t('home.compareTitle')}</h2>
      </div>
      <p className="text-base md:text-2xl text-white/95 text-center mb-5 md:mb-8 max-w-3xl mx-auto leading-relaxed">
        {t('home.compareDesc')}
        <span className="text-yellow-400 font-bold mt-1 md:mt-2 block text-sm md:text-2xl">{t('home.compareQuestion')}</span>
      </p>
      <div className="text-center">
        <Link to={createPageUrl("custo-vida-amsterdam")} aria-label={t('home.compareCTA')}>
          <Button className="bg-[#ff6600] hover:bg-[#ff8533] text-blue-950 text-sm md:text-lg px-5 py-4 md:px-8 md:py-6 shadow-2xl hover:scale-105 font-black touch-manipulation active:scale-95 transition-transform w-full sm:w-auto">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 mr-2" aria-hidden="true" />
            {t('home.compareCTA')}
          </Button>
        </Link>
      </div>
      <div className="mt-5 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 text-center">
        {[
          { title: lang === 'en' ? 'X-Ray (No Crying)' : 'Raio-X (Sem Choro)', desc: lang === 'en' ? 'Real rent and grocery prices.' : 'Preços reais de aluguel e mercado.' },
          { title: lang === 'en' ? 'Fair Duel' : 'Duelo Justo', desc: lang === 'en' ? 'Tram, safety, quality of life.' : 'Tram, segurança, qualidade de vida.' },
          { title: lang === 'en' ? "Du's Verdict" : 'Veredito do Du', desc: lang === 'en' ? 'Worth packing or not?' : 'Vale fazer as malas ou não?' }
        ].map((item, idx) => (
          <div key={`compare-${idx}`} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <h3 className="text-orange-400 font-bold mb-1 md:mb-2 text-sm md:text-base">{item.title}</h3>
            <p className="text-xs md:text-sm text-slate-300">{item.desc}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));
CompareCitiesSection.displayName = 'CompareCitiesSection';

const Top10Section = memo(({ t, items }) => (
  <Suspense fallback={<div className="min-h-[1200px] md:min-h-[600px] bg-slate-900 rounded-xl animate-pulse" aria-busy="true" />}>
    <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl" aria-labelledby="top10-title">
      <CardContent className="p-6 md:p-10">
        <h2 id="top10-title" className="text-2xl md:text-4xl font-black text-white text-center mb-8">{t('home.top10Title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {items.map((item, idx) => (
            <Top10Card key={`top10-${idx}`} item={item} index={idx} />
          ))}
        </div>
      </CardContent>
    </Card>
  </Suspense>
));
Top10Section.displayName = 'Top10Section';

const WarningsSection = memo(({ t }) => (
  <Card className={`${components.card.container} border-2 border-orange-500/50`} aria-labelledby="warnings-title">
    <CardContent className="p-6 md:p-10">
      <div className="flex items-center gap-4 mb-6">
        <AlertCircle className="w-12 md:w-16 h-12 md:h-16 text-[#ff6600] flex-shrink-0" aria-hidden="true" />
        <h2 id="warnings-title" className={`${typography.sectionTitle.mobile} ${typography.sectionTitle.desktop} ${typography.sectionTitle.weight} text-white`}>
          {t('home.warningsTitle')}
        </h2>
      </div>
      <div className={`grid grid-cols-1 md:grid-cols-2 ${spacing.card.gap.mobile} ${spacing.card.gap.desktop}`}>
        {WARNINGS.map((warning, idx) => (
          <div key={`warning-${idx}`} className="bg-orange-900/10 p-5 md:p-6 rounded-xl border border-orange-500/20">
            <h3 className="font-bold text-lg md:text-xl mb-3 text-orange-400">{t(warning.titleKey)}</h3>
            {warning.subtitleKey && <p className="text-xl md:text-2xl font-black text-white mb-3">{t(warning.subtitleKey)}</p>}
            <p className={`${typography.description.size} text-slate-300`}>{t(warning.descKey)}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));
WarningsSection.displayName = 'WarningsSection';

const DifferentialsSection = memo(({ t }) => (
  <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl" aria-labelledby="diff-title">
    <CardContent className="p-6 md:p-10">
      <h2 id="diff-title" className="text-2xl md:text-4xl font-black text-white text-center mb-8">{t('home.whyDifferent')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DIFFERENTIALS.map((diff, idx) => (
          <div key={`diff-${idx}`} className="text-center bg-slate-900/50 p-6 rounded-xl border border-slate-700">
            <div className="text-5xl md:text-6xl mb-4" aria-hidden="true" role="img">{diff.emoji}</div>
            <h3 className="text-orange-400 mb-3 text-xl md:text-2xl font-bold">{t(diff.titleKey)}</h3>
            <p className="text-slate-300 text-base leading-relaxed">{t(diff.descKey)}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));
DifferentialsSection.displayName = 'DifferentialsSection';

const SeasonsSection = memo(({ t, items }) => (
  <Suspense fallback={<div className="min-h-[800px] md:min-h-[300px] bg-slate-900/50 rounded-xl animate-pulse" aria-busy="true" />}>
    <section aria-labelledby="seasons-title">
      <h2 id="seasons-title" className="text-3xl md:text-5xl font-black text-white text-center mb-8 md:mb-10">{t('home.bestTime')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {items.map((item, idx) => (
          <SeasonCard key={`season-${idx}`} item={item} />
        ))}
      </div>
    </section>
  </Suspense>
));
SeasonsSection.displayName = 'SeasonsSection';

const FAQSection = memo(({ t, items }) => (
  <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl" aria-labelledby="faq-title">
    <CardContent className="p-6 md:p-10">
      <h2 id="faq-title" className="text-2xl md:text-4xl font-black text-white text-center mb-8">{t('home.faqTitle')}</h2>
      <div className="space-y-4" role="list">
        {items.map((faq, idx) => (
          <Card key={`faq-${idx}`} className="bg-slate-900/50 border border-slate-700" role="listitem">
            <CardContent className="p-5 md:p-6">
              <h3 className="text-orange-400 mb-3 text-lg md:text-xl font-bold">{faq.q}</h3>
              <p className="text-slate-300 text-base mb-4">{faq.a}</p>
              {faq.link && (
                <Link
                  to={createPageUrl(faq.link.page) + faq.link.anchor}
                  className="text-orange-400 hover:text-orange-300 text-base md:text-sm font-semibold underline min-h-[44px] inline-flex items-center"
                  aria-label={`${faq.link.text} sobre ${faq.q}`}
                >
                  {faq.link.text}
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </CardContent>
  </Card>
));
FAQSection.displayName = 'FAQSection';

const StatsSection = memo(({ t, items }) => (
  <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl" aria-labelledby="stats-title">
    <CardContent className="p-6 md:p-10">
      <h2 id="stats-title" className="text-orange-400 mb-8 text-2xl md:text-4xl font-black text-center">{t('home.statsTitle')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 text-center">
        {items.map((stat, idx) => (
          <div key={`stat-${idx}`} className="bg-slate-900/50 p-5 md:p-4 rounded-lg border border-slate-700">
            <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.num}</div>
            <p className="text-slate-300 text-sm md:text-lg font-semibold">{stat.label}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));
StatsSection.displayName = 'StatsSection';

const FinalCTASection = memo(({ t }) => {
  const getPageUrl = useCallback((page) => createPageUrl(page), []);
  
  return (
    <Card className="bg-slate-950/50 border-2 border-orange-500/50 shadow-2xl" aria-labelledby="cta-title">
      <CardContent className="p-6 md:p-10">
        <h2 id="cta-title" className="text-2xl md:text-4xl font-black text-white text-center mb-8">{t('home.startPlanning')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-8">
          {CTA_ITEMS.map((item, idx) => (
            <Link 
              key={`cta-${idx}`} 
              to={getPageUrl(item.page)} 
              className="min-h-[56px] touch-manipulation active:scale-[0.98] transition-transform"
              aria-label={`${t(item.titleKey)} - ${t(item.descKey)}`}
            >
              <Card className="bg-slate-900/50 border border-slate-700 rounded-xl hover:scale-105 transition-all h-full hover:bg-slate-800 hover:border-orange-500/50">
                <CardContent className="p-4 md:p-6 flex items-center md:flex-col md:items-start gap-3 md:gap-4">
                  <item.icon className="w-8 md:w-10 h-8 md:h-10 flex-shrink-0 text-orange-400" aria-hidden="true" />
                  <div>
                    <h3 className="text-orange-400 mb-0.5 md:mb-2 text-base md:text-xl font-bold">{t(item.titleKey)}</h3>
                    <p className="text-sm md:text-sm text-slate-300 leading-snug">{t(item.descKey)}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <p className="text-slate-300 text-base md:text-lg">{t('cta.exploreMore')}</p>
        </div>
      </CardContent>
    </Card>
  );
});
FinalCTASection.displayName = 'FinalCTASection';

// ============= MAIN COMPONENT =============
export default function HomeSection() {
  const { t, lang } = useLocale();
  const { mainSections, top10Items, seasons, faqItems, stats, isLoading, error } = useHomeData(lang);

  if (isLoading) return <HomeSkeleton />;
  if (error) return <HomeError error={error} />;

  return (
    <div className="space-y-8 md:space-y-12 animate-fade-in">
      <HeroIntro />
      <LiveInfoSection />
      <MainNavigation t={t} sections={mainSections} />
      <CompareCitiesSection t={t} lang={lang} />
      <Top10Section t={t} items={top10Items} />
      <WarningsSection t={t} />
      <DifferentialsSection t={t} />
      <SeasonsSection t={t} items={seasons} />
      <FAQSection t={t} items={faqItems} />
      <StatsSection t={t} items={stats} />
      <FinalCTASection t={t} />
    </div>
  );
}
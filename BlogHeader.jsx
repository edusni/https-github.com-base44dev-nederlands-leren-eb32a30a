import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Shield, Home, Calendar, Hotel, Star, Train, UtensilsCrossed, Leaf, MapPin, Camera, User, Sparkles } from "lucide-react";
import { images } from "../utils/imageUrls";
import GlobalSearch from "../common/GlobalSearch";
import { useDelayedAuth } from "./hooks/useDelayedAuth";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import { useLocale } from "../i18n/useLocale";

// ============= CONSTANTS (fora do componente) =============
const ICON_MAP = {
  Home,
  Calendar,
  Hotel,
  Star,
  Train,
  UtensilsCrossed,
  Leaf,
  MapPin,
  Camera,
  User,
  Sparkles,
  Shield
};

const FALLBACK_NAV_ITEMS = [
  { title: "Início", title_en: "Home", url: "/", icon: "Home" },
  { title: "Sobre", title_en: "About", url: "/quem-e-o-du", icon: "User" },
  { title: "Planeje", title_en: "Plan", url: "/planejamento-viagem", icon: "Calendar" },
  { title: "Hospedagem", title_en: "Accommodation", url: "/onde-ficar-amsterdam", icon: "Hotel" },
  { title: "Atrações", title_en: "Attractions", url: "/o-que-fazer-amsterdam", icon: "Star" },
  { title: "Transporte", title_en: "Transport", url: "/transporte-amsterdam", icon: "Train" },
  { title: "Gastronomia", title_en: "Food", url: "/onde-comer-amsterdam", icon: "UtensilsCrossed" },
  { title: "Coffeeshops", title_en: "Coffeeshops", url: "/coffeeshops-amsterdam", icon: "Leaf" },
  { title: "Arredores", title_en: "Day Trips", url: "/bate-volta-amsterdam", icon: "MapPin" },
  { title: "Comparar", title_en: "Compare", url: "/custo-vida-amsterdam", icon: "Sparkles", highlight: true }
];

// ============= MAIN COMPONENT =============
export default function BlogHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAdmin } = useDelayedAuth();
  const location = useLocation();
  const { t, lang } = useLocale();
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const firstFocusableRef = useRef(null);

  // ✅ Buscar navegação do banco com configuração otimizada
  const { data: dbNavItems = [], isLoading } = useQuery({
    queryKey: ['site-navigation-header', lang],
    queryFn: async () => {
      try {
        return await base44.entities.SiteNavigation.filter({ 
          nav_type: 'header', 
          published: true 
        }, 'order');
      } catch (error) {
        console.error('Error fetching navigation:', error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });

  // ✅ Processar items de navegação com useMemo
  const navigationItems = useMemo(() => {
    const items = dbNavItems.length > 0 ? dbNavItems : FALLBACK_NAV_ITEMS;
    
    return items.map((item) => ({
      title: lang === 'en' && item.title_en ? item.title_en : item.title,
      url: item.url,
      icon: ICON_MAP[item.icon] || Home,
      highlight: item.highlight || false
    }));
  }, [dbNavItems, lang]);

  // ✅ Handler para toggle menu
  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  // ✅ Fechar menu ao navegar
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // ✅ Focus trap e keyboard handling para menu mobile
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMenu();
        menuButtonRef.current?.focus();
      }
      
      // Focus trap
      if (e.key === 'Tab' && mobileMenuRef.current) {
        const focusableElements = mobileMenuRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Focus no primeiro elemento do menu
    const timer = setTimeout(() => {
      firstFocusableRef.current?.focus();
    }, 100);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, closeMenu]);

  // ✅ Classes para itens de navegação (memoizadas)
  const getDesktopNavClass = useCallback((isActive, highlight) => {
    const base = "flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap border";
    
    if (highlight) {
      return `${base} bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg border-transparent hover:shadow-purple-500/20`;
    }
    if (isActive) {
      return `${base} bg-[#ff6600] text-white font-bold border-orange-500 shadow-lg shadow-orange-500/20`;
    }
    return `${base} text-slate-400 border-transparent hover:bg-slate-800 hover:text-white`;
  }, []);

  const getMobileNavClass = useCallback((isActive, highlight) => {
    const base = "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all";
    
    if (highlight) {
      return `${base} bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg my-2`;
    }
    if (isActive) {
      return `${base} bg-[#ff6600] text-blue-950 font-bold shadow-md`;
    }
    return `${base} text-blue-100 hover:bg-white/5 hover:text-white`;
  }, []);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-xl"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <Link 
            to="/" 
            className="flex items-center group relative z-50 flex-shrink-0"
            aria-label={lang === 'en' ? 'Go to homepage' : 'Ir para página inicial'}
          >
            <img
              src={images.logo}
              alt="Amsterdu"
              className="h-9 w-auto object-contain"
              width="160"
              height="36"
              loading="eager"
              fetchpriority="high"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-end">
            <nav className="flex items-center gap-0.5" aria-label={lang === 'en' ? 'Main navigation' : 'Navegação principal'}>
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                
                return (
                  <NavLink
                    key={item.url}
                    to={item.url}
                    className={({ isActive }) => getDesktopNavClass(isActive, item.highlight)}
                    aria-current={({ isActive }) => isActive ? 'page' : undefined}
                  >
                    <IconComponent className="text-slate-50 w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-slate-50 hidden xl:inline">{item.title}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="w-10 h-10 ml-1 flex items-center justify-center">
              <GlobalSearch iconOnly aria-label={lang === 'en' ? 'Search' : 'Buscar'} />
            </div>

            <div className="ml-2">
              <LanguageSwitcher />
            </div>

            {isAdmin && (
              <NavLink
                to="/AdminConteudo"
                className="ml-1 flex items-center gap-1.5 px-2.5 py-2 rounded-md text-sm font-medium bg-orange-600/80 text-white hover:bg-orange-600 transition-all whitespace-nowrap"
              >
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span className="hidden xl:inline">Conteúdo</span>
              </NavLink>
            )}
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex lg:hidden items-center gap-3">
            <div className="w-8">
              <GlobalSearch iconOnly aria-label={lang === 'en' ? 'Search' : 'Buscar'} />
            </div>
            <button
              ref={menuButtonRef}
              onClick={toggleMenu}
              className="p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors border border-slate-700"
              aria-label={isOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* MOBILE MENU DRAWER */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        className={`fixed top-0 right-0 h-[100dvh] w-[85vw] max-w-[320px] bg-slate-950 z-[100] shadow-2xl transform transition-transform duration-300 ease-out lg:hidden flex flex-col border-l border-slate-800 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'en' ? 'Mobile navigation menu' : 'Menu de navegação mobile'}
        aria-hidden={!isOpen}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg">{t('nav.menu')}</span>
            <LanguageSwitcher />
          </div>
          <button
            ref={firstFocusableRef}
            onClick={closeMenu}
            className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors border border-slate-700"
            aria-label={t('nav.closeMenu')}
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
          <nav className="flex flex-col gap-2" aria-label={lang === 'en' ? 'Mobile navigation' : 'Navegação mobile'}>
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              
              return (
                <NavLink
                  key={item.url}
                  to={item.url}
                  className={({ isActive }) => getMobileNavClass(isActive, item.highlight)}
                  onClick={closeMenu}
                >
                  {({ isActive }) => (
                    <>
                      <IconComponent 
                        className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#ffa366]'}`} 
                        aria-hidden="true" 
                      />
                      {item.title}
                    </>
                  )}
                </NavLink>
              );
            })}
            
            {isAdmin && (
              <NavLink
                to="/AdminConteudo"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium bg-orange-900/40 text-orange-100 hover:bg-orange-900/60 mt-4 border border-orange-800/50"
                onClick={closeMenu}
              >
                <Shield className="w-5 h-5" aria-hidden="true" />
                Admin Conteúdo
              </NavLink>
            )}
          </nav>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-black/20">
          <p className="text-xs text-center text-blue-200">
            &copy; {new Date().getFullYear()} Amsterdu.com
          </p>
        </div>
      </div>
    </header>
  );
}
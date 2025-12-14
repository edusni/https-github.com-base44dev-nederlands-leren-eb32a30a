import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { SkipToContent } from "./components/common/FocusManager";
import BlogHeader from "./components/blog/BlogHeader";
import BlogFooter from "./components/blog/BlogFooter";
import { TranslationProvider } from "./components/i18n/TranslationContext";
import { Toaster } from "sonner";
import ScrollProgressBar from "./components/blog/ScrollProgressBar";
import FloatingButtons from "./components/blog/FloatingButtons";

export default function Layout({ children }) {
  const location = useLocation();
  const createdElements = useRef([]);

  // ✅ Scroll to top quando mudar de página
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  // ✅ Performance: Resource hints com cleanup adequado - OTIMIZADO
  useEffect(() => {
    const elements = [];

    // Preconnect para recursos críticos - adicionado no início do head
    const criticalUrls = [
      'https://base44.app',
      'https://qtrypzzcjebvfcihiynt.supabase.co'
    ];
    
    criticalUrls.forEach(url => {
      // Preconnect (prioridade máxima)
      if (!document.querySelector(`link[rel="preconnect"][href="${url}"]`)) {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = url;
        link.crossOrigin = 'anonymous';
        document.head.insertBefore(link, document.head.firstChild);
        elements.push(link);
      }
    });

    // Preload logo CRÍTICO para LCP
    const logoUrl = 'https://base44.app/api/apps/68fb9e48bb4bef71eb32a30a/files/public/68fb9e48bb4bef71eb32a30a/83db7153b_Black-_-White-Letter-MD-Logo-Instagram-Post-_640-x-108-px_-_1_.webp';
    if (!document.querySelector(`link[rel="preload"][href="${logoUrl}"]`)) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.type = 'image/webp';
      link.href = logoUrl;
      link.fetchPriority = 'high';
      document.head.insertBefore(link, document.head.firstChild);
      elements.push(link);
    }

    createdElements.current = elements;

    return () => {
      createdElements.current.forEach(el => {
        if (el && el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
      createdElements.current = [];
    };
  }, []);

  return (
    <TranslationProvider>
      <div className="min-h-screen bg-slate-950">
        <ScrollProgressBar />
        <BlogHeader />
        <FloatingButtons />
        <SkipToContent />
        <Toaster 
          position="bottom-right" 
          richColors 
          theme="dark"
          duration={4000}
          visibleToasts={3}
        />

        <main 
          className="custom-scrollbar pt-16 md:pt-24 pb-20" 
          id="main-content" 
          tabIndex={-1}
          role="main"
          aria-label="Conteúdo principal"
        >
          {children}
        </main>

        <BlogFooter />
      </div>
    </TranslationProvider>
  );
}
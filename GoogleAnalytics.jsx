import { useEffect } from 'react';

const GoogleAnalytics = ({ measurementId }) => {
  useEffect(() => {
    if (!measurementId || window.gtag) return;

    const checkConsent = () => {
      const consent = localStorage.getItem('amsterdu_cookie_consent');
      if (!consent) return false;
      try {
        return JSON.parse(consent).analytics === true;
      } catch {
        return false;
      }
    };

    const loadGA = () => {
      if (!checkConsent()) return;

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function() { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', measurementId, {
        page_path: window.location.pathname,
        anonymize_ip: true
      });
    };

    if (checkConsent()) {
      loadGA();
    } else {
      const handleConsent = (e) => {
        if (e.detail?.analytics === true) loadGA();
      };
      window.addEventListener('cookieConsentGranted', handleConsent);
      return () => window.removeEventListener('cookieConsentGranted', handleConsent);
    }
  }, [measurementId]);

  return null;
};

export const usePageTracking = (section) => {
  useEffect(() => {
    if (window.gtag && section) {
      window.gtag('event', 'page_view', {
        page_title: section,
        page_location: window.location.href,
        page_path: `/${section}`
      });
    }
  }, [section]);
};

export const trackEvent = (eventName, parameters = {}) => {
  if (window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

export default GoogleAnalytics;
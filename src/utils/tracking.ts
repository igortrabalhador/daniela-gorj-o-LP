import { SITE_CONFIG } from '../config/siteConfig';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getActiveUtms(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
  const utms: Record<string, string> = {};
  for (const key of keys) {
    const val = params.get(key);
    if (val) utms[key] = val;
  }
  return utms;
}

export function buildWhatsAppUrl(): string {
  const { whatsappNumber, whatsappMessage } = SITE_CONFIG.contact;
  const cleanDigits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(whatsappMessage)}`;
}

export function trackCtaClick(location: string): void {
  if (typeof window === 'undefined') return;
  const utms = getActiveUtms();
  const payload = {
    event: 'cta_agendar_consulta',
    cta_location: location,
    cta_label: SITE_CONFIG.contact.ctaLabel,
    ...utms,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'agendamento_whatsapp',
      event_label: location,
      ...utms,
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', {
      content_name: 'Agendar consulta',
      cta_location: location,
    });
  }
}

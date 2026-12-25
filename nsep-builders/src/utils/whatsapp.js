import { siteConfig } from '../data/siteConfig';

// Official WhatsApp Click-to-Chat format: https://wa.me/<number>?text=<urlencoded>
export function buildWhatsAppUrl(message = '') {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildMailtoUrl(subject, body) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

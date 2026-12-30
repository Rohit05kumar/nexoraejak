export const SITE_CONFIG = {
  brandName: 'NEXORA',
  tagline: 'Design. Develop. Elevate.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@nexorastudio.example',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, ''),
  location: import.meta.env.VITE_CONTACT_LOCATION || 'Remote-First Digital Studio',
  siteUrl: import.meta.env.VITE_SITE_URL || '',
};

export function isValidSafeUrl(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.includes('\\');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function buildWhatsAppLink(message: string, overrideNumber?: string): string | null {
  const encoded = encodeURIComponent(message);
  const digits = (overrideNumber ?? SITE_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

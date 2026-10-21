import { siteConfig } from '@/config/site';

export const buildWhatsappUrl = (message: string): string =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

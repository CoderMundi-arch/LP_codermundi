import type { Metadata } from 'next';

interface PageMetadataInput {
  title?: string;
  description: string;
  path: string;
}

export const buildPageMetadata = ({ title, description, path }: PageMetadataInput): Metadata => ({
  ...(title ? { title } : {}),
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', locale: 'pt_BR', url: path, description, images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image', description, images: ['/og.jpg'] },
});

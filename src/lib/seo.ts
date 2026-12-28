import type { Metadata } from 'next';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arksenergy.com';
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Arks Energy', type: 'website', images: ['/images/arks-storage-tankers.webp'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/arks-storage-tankers.webp'] },
  };
}

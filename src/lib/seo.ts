import type { Metadata } from 'next';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arksenergy.com';
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Arks Energy', type: 'website', images: ['/images/industrial.jpg'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/industrial.jpg'] },
  };
}

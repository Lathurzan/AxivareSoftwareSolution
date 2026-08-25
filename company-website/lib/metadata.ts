import type { Metadata } from 'next';

interface GenerateMetadataOptions {
  title: string;
  description: string;
  slug?: string;
  ogImage?: string;
}

export function constructMetadata({
  title,
  description,
  slug = '',
  ogImage = 'https://res.cloudinary.com/axivare-cloud/image/upload/v1/og-default.jpg',
}: GenerateMetadataOptions): Metadata {
  const url = `https://axivare.com${slug ? `/${slug}` : ''}`;

  return {
    title: `${title} | Axivare Enterprise Platform`,
    description,
    keywords: ['Enterprise Software', 'Cloud Architecture', 'AI Solutions', 'Cybersecurity', 'Axivare'],
    authors: [{ name: 'Axivare Engineering' }],
    metadataBase: new URL('https://axivare.com'),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Axivare Software Solution',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

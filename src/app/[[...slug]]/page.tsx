import type { Metadata } from 'next';
import LegacyClientShell from './LegacyClientShell';

type Props = {
  params: Promise<{ slug?: string[] }>;
};

const staticRoutes = [
  [],
  ['about'],
  ['kurslar'],
  ['advantages'],
  ['testimonials'],
  ['register'],
];

export const dynamicParams = false;

export function generateStaticParams() {
  return staticRoutes.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    return {
      title: 'Dashboard',
      alternates: { canonical: '/' },
    };
  }

  const normalizedPath = `/${slug.join('/')}`;
  return {
    alternates: { canonical: normalizedPath },
  };
}

export default function CatchAllPage() {
  return <LegacyClientShell />;
}

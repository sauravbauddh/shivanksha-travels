import { PolicyPage, policyMeta } from '@/components/site/PolicyPage';
import type { Lang } from '@/content/types';

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>) {
  return policyMeta((await params).lang as Lang, 'privacy');
}

export default async function Page({ params }: PageProps<'/[lang]/privacy'>) {
  return <PolicyPage lang={(await params).lang as Lang} k="privacy" />;
}

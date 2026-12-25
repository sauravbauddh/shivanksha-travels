import { PolicyPage, policyMeta } from '@/components/site/PolicyPage';
import type { Lang } from '@/content/types';

export async function generateMetadata({ params }: PageProps<'/[lang]/terms'>) {
  return policyMeta((await params).lang as Lang, 'terms');
}

export default async function Page({ params }: PageProps<'/[lang]/terms'>) {
  return <PolicyPage lang={(await params).lang as Lang} k="terms" />;
}

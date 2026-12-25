import { PolicyPage, policyMeta } from '@/components/site/PolicyPage';
import type { Lang } from '@/content/types';

export async function generateMetadata({ params }: PageProps<'/[lang]/refund'>) {
  return policyMeta((await params).lang as Lang, 'refund');
}

export default async function Page({ params }: PageProps<'/[lang]/refund'>) {
  return <PolicyPage lang={(await params).lang as Lang} k="refund" />;
}

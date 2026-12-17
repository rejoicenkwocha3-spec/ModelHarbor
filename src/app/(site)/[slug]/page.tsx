import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProductView from '@/components/ProductView';
import { products, getProduct } from '@/data/products';

export const dynamicParams = false;
export const generateStaticParams = () => products.filter((p) => !p.slug.includes('/')).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug); return p ? { title: p.title, description: p.lead } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug); if (!p) notFound(); return <ProductView p={p} />;
}

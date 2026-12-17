import ProductView from '@/components/ProductView';
import { getProduct } from '@/data/products';
export const metadata = { title: 'Voice Agents' };
export default function Page() { return <ProductView p={getProduct('solutions/voice')!} />; }

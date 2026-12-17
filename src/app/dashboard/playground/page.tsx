import { Suspense } from 'react';
import { PageTitle } from '@/components/dash';
import Playground from '@/components/Playground';
export const metadata = { title: 'Playground' };
export default function Page() { return (<><PageTitle title="Playground" sub="Chat with any model. Requests are metered against your plan credits." /><Suspense><Playground /></Suspense></>); }

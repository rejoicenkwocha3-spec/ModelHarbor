import { PageHero, Section } from '@/components/ui';
import Roi from '@/components/Roi';
export const metadata = { title: 'Open-source ROI calculator' };
export default function Page() { return (<><PageHero eyebrow="Developers" title="Open-source ROI calculator" lead="Estimate monthly cost on ModelHarbor against your current per-token pricing." accent="peach" /><Section className="!pt-4"><Roi /></Section></>); }

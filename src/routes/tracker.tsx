import { createFileRoute } from '@tanstack/react-router';
import { SectionTitle, FeatureGrid, LivePreview, DemoCta } from '@/components/agri/Sections';
import { text, pageHead } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
export const Route = createFileRoute('/tracker')({ head: () => pageHead('Smart Tracker', 'GavRan Farm smart poultry tracker: batches, eggs, feed, vaccination, sales and dashboard.'), component: Tracker });
function Tracker() { const t = useT(); return <section className="agri-section"><div className="agri-wrap"><SectionTitle kicker={t(text('स्मार्ट ट्रॅकर','स्मार्ट ट्रैकर','SMART TRACKER'))} title={t(text('फार्म चालवा. आत्मविश्वासाने.','फार्म चलाएं। आत्मविश्वास से।','Run your farm. With confidence.'))}/><div className="mb-12 max-w-xl"><LivePreview/></div><FeatureGrid/><div className="mt-12"><DemoCta/></div></div></section>; }

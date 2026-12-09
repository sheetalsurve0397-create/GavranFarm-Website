import { createFileRoute } from '@tanstack/react-router';
import { SectionTitle, Journey, Founder } from '@/components/agri/Sections';
import { text, pageHead } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
export const Route = createFileRoute('/lab')({ head: () => pageHead('Farm Lab — Our Research Journey', 'Our step-by-step poultry research journey in Wadikotawade, Patan, Satara.'), component: Lab });
function Lab() { const t = useT(); return <><section className="agri-section"><div className="agri-wrap"><SectionTitle kicker={t(text('GavRan Farm लॅब','GavRan Farm लैब','GAVRAN FARM LAB'))} title={t(text('आमचा थेट अभ्यास व प्रवास','हमारा सीधा अध्ययन और यात्रा','Our hands-on research journey'))}/><Journey/></div></section><section className="agri-section border-t border-border bg-secondary/30"><div className="agri-wrap"><Founder/></div></section></>; }

import { Link } from '@tanstack/react-router';
import { Menu, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import { whatsappLink } from '@/lib/site';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';

const navigation = [
  { to: '/', label: text('मुखपृष्ठ', 'मुखपृष्ठ', 'Home') },
  { to: '/tracker', label: text('वैशिष्ट्ये', 'विशेषताएं', 'Features') },
  { to: '/guide', label: text('मार्गदर्शक', 'मार्गदर्शक', 'Guide') },
  { to: '/#plans', label: text('प्लॅन्स आणि ई-बुक', 'प्लान और ई-बुक', 'Plans & e-book') },
  { to: '/contact', label: text('संपर्क', 'संपर्क', 'Contact') },
] as const;

const farmLoginUrl = whatsappLink('नमस्कार GavRan Farm, मला Farm Login आणि Smart Tracker सक्रिय करण्याबाबत मदत हवी आहे.');

export function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const navLinks = navigation.map(item => item.to === '/#plans'
    ? <a key={item.to} href="/#plans" onClick={() => setOpen(false)} className="header-nav-link">{t(item.label)}</a>
    : <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="header-nav-link" activeProps={{ className: 'text-primary' }}>{t(item.label)}</Link>);
  return <header className="agri-header sticky top-0 z-40 border-b border-border bg-card">
    <div className="agri-header-inner mx-auto flex h-full max-w-[1600px] items-center justify-between gap-3 px-4 xl:px-6">
      <Logo/>
      <nav className="hidden items-center gap-1 min-[1450px]:flex" aria-label="Main">{navLinks}</nav>
      <div className="hidden items-center gap-3 min-[1450px]:flex">
        <LanguageToggle/>
        <Button asChild variant="ghost" className="px-2"><a href={farmLoginUrl} target="_blank" rel="noopener noreferrer">{t(text('फार्म लॉगिन', 'फार्म लॉगिन', 'Farm Login'))}</a></Button>
        <Button asChild variant="gold"><a href="/#plans">{t(text('PRO प्लॅन्स ₹99 / ₹799', 'PRO प्लान ₹99 / ₹799', 'PRO Plans ₹99 / ₹799'))}<ArrowUpRight/></a></Button>
      </div>
      <div className="flex items-center gap-2 min-[1450px]:hidden">
        <div className="hidden sm:block"><LanguageToggle/></div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild><Button variant="outline" size="icon" aria-label="Menu"><Menu/></Button></SheetTrigger>
          <SheetContent className="w-[min(360px,90vw)] bg-card"><SheetTitle>GavRan Farm</SheetTitle>
            <div className="mt-6"><LanguageToggle/></div>
            <nav className="mt-6 flex flex-col gap-2">{navLinks}</nav>
            <div className="mt-6 flex flex-col gap-3"><Button asChild variant="outline"><a href={farmLoginUrl} target="_blank" rel="noopener noreferrer">{t(text('फार्म लॉगिन', 'फार्म लॉगिन', 'Farm Login'))}</a></Button><Button asChild variant="gold"><a href="/#plans" onClick={() => setOpen(false)}>{t(text('PRO प्लॅन्स ₹99 / ₹799', 'PRO प्लान ₹99 / ₹799', 'PRO Plans ₹99 / ₹799'))}<ArrowUpRight/></a></Button></div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>;
}

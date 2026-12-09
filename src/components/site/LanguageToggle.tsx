import { ChevronDown } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  const languages = [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']] as const;
  return <DropdownMenu>
    <DropdownMenuTrigger asChild><Button variant="ghost" className={className} aria-label="Language">{languages.find(([code]) => code === lang)?.[1]}<ChevronDown className="size-3.5"/></Button></DropdownMenuTrigger>
    <DropdownMenuContent align="end"><DropdownMenuRadioGroup value={lang} onValueChange={value => { if (value === 'mr' || value === 'hi' || value === 'en') setLang(value); }}>{languages.map(([code, label]) => <DropdownMenuRadioItem key={code} value={code}>{label}</DropdownMenuRadioItem>)}</DropdownMenuRadioGroup></DropdownMenuContent>
  </DropdownMenu>;
}

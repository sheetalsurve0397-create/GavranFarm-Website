import { Instagram, Facebook, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SUPPORT_EMAIL, INSTAGRAM_URL, FACEBOOK_URL } from '@/lib/site';

export function ContactLinks() {
 return <div className="mt-5 flex flex-wrap items-center gap-3">
  <a href={`mailto:${SUPPORT_EMAIL}`} className="flex min-w-0 items-center gap-2 text-sm underline underline-offset-4"><Mail className="size-4 shrink-0"/>{SUPPORT_EMAIL}</a>
  <Button asChild variant="ghost" size="icon"><a href={INSTAGRAM_URL} aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><Instagram/></a></Button>
  <Button asChild variant="ghost" size="icon"><a href={FACEBOOK_URL} aria-label="Facebook — GavRan Farm" title="Facebook — GavRan Farm" target="_blank" rel="noopener noreferrer"><Facebook/></a></Button>
 </div>;
}
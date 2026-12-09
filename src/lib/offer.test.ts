import { describe, expect, it } from 'vitest';
import {
  EBOOK_PAYMENT_URL,
  EBOOK_SITE_URL,
  FARM_OFFER,
  MONTHLY_PLAN_PAYMENT_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  YEARLY_PLAN_PAYMENT_URL,
  whatsappLink,
} from './site';
import { chapters } from './agri-content';

describe('Official launch offer', () => {
  it('launches on 1 January 2027', () => expect(FARM_OFFER.launchDate).toBe('2027-01-01'));
  it('costs ₹99 per month', () => expect(FARM_OFFER.monthly).toBe(99));
  it('costs ₹799 per year', () => expect(FARM_OFFER.yearly).toBe(799));
  it('includes 15 trial days', () => expect(FARM_OFFER.trialDays).toBe(15));
  it('prices the launch e-book at ₹99 instead of ₹199', () => {
    expect(FARM_OFFER.ebook).toBe(99);
    expect(FARM_OFFER.ebookOriginal).toBe(199);
  });
  it('describes the e-book as 15 chapters and 50 pages', () => {
    expect(chapters).toHaveLength(15);
    expect(FARM_OFFER.ebookPages).toBe(50);
  });
  it('groups the 15 chapters into three groups of five', () => {
    expect([chapters.slice(0, 5).length, chapters.slice(5, 10).length, chapters.slice(10, 15).length]).toEqual([5, 5, 5]);
  });
  it('includes the ₹99 e-book with the ₹799 annual plan', () => {
    expect(FARM_OFFER.yearly).toBe(799);
    expect(FARM_OFFER.ebook).toBe(99);
    expect(FARM_OFFER.yearlyIncludesEbook).toBe(true);
  });
  it('uses https://ebook.gavranfarm.in as the direct e-book destination', () => expect(EBOOK_SITE_URL).toBe('https://ebook.gavranfarm.in'));
  it('uses the supplied e-book payment destination', () => expect(EBOOK_PAYMENT_URL).toBe('https://rzp.io/rzp/gavranfarm-ebook'));
  it('keeps the monthly plan on its official payment link', () => expect(MONTHLY_PLAN_PAYMENT_URL).toBe('https://rzp.io/rzp/rhcmLpYi'));
  it('keeps the yearly plan on its official payment link', () => expect(YEARLY_PLAN_PAYMENT_URL).toBe('https://rzp.io/rzp/jdTDRnC5'));
  it('uses the support WhatsApp number for activation', () => expect(whatsappLink()).toBe('https://wa.me/919185266472'));
  it('uses the new support phone', () => expect(WHATSAPP_DISPLAY).toBe('+91 9185266472'));
  it('uses the official support email', () => expect(SUPPORT_EMAIL).toBe('support@gavranfarm.in'));
});

import type { APIRoute } from 'astro';
import { SITE, fullAddress, price } from '../config/site';
import { ROUTES, type RouteKey } from '../i18n/routes';
import { getPage } from '../content';
import { absUrl } from '../lib/links';

/** /llms.txt — curated AI-crawler index (llmstxt.org format), generated from site content. */
export const GET: APIRoute = () => {
  const line = (k: RouteKey, lang: 'en' | 'es' = 'en') => {
    const p = getPage(k, lang);
    return `- [${p.title.replace(/\s*\|.*$/, '')}](${absUrl(ROUTES[k][lang])}): ${p.description}`;
  };
  const legal = price(SITE.prices.dnaLegal);
  const pom = price(SITE.prices.dnaPeaceOfMind);
  const body = `# ${SITE.name} - Drug, Alcohol, DNA & Lab Collection Services in Marshall, TX

> ${SITE.name} is a bilingual (English/Spanish) specimen collection provider in ${SITE.address.city}, Texas (${SITE.county}). It offers workplace and personal drug & alcohol screening processed by SAMHSA-certified partner laboratories with MRO verification, AABB chain-of-custody legal DNA paternity testing${legal ? ` (${legal} legal${pom ? `, ${pom} peace-of-mind` : ''})` : ''}, DOT urine drug testing (random, post-accident, pre-employment, return-to-duty and follow-up), collection and compliance support, notary public services, DOT compliance services for employers and fleets, in-home and walk-in blood draws, specialty lab kit draws, early gender reveal blood tests, and 24/7 mobile on-site collection across East Texas.

- Address: ${fullAddress()}
- Phone: ${SITE.phone.display} (24/7 dispatch: ${SITE.emergencyPhone.display})
- Languages: English, Español
- Service area: ${SITE.serviceArea.join(', ')}

## Core Services
${(['pricing', 'drug', 'dna', 'dot', 'mobile', 'notary', 'corporate'] as RouteKey[]).map((k) => line(k)).join('\n')}

## Lab & Blood Draw Services
${(['blood', 'kits', 'gender'] as RouteKey[]).map((k) => line(k)).join('\n')}

## East Texas Location Authority Hubs
${(['marshall', 'longview', 'carthage', 'kilgore', 'hallsville', 'area'] as RouteKey[]).map((k) => line(k)).join('\n')}

## Servicios en Español
${(['home', 'pricing', 'drug', 'dna', 'dot', 'mobile', 'notary', 'blood', 'marshall', 'longview', 'carthage', 'kilgore', 'hallsville'] as RouteKey[]).map((k) => line(k, 'es')).join('\n')}

## Operational, Regulatory & Legal Standards
${(['compliance', 'about', 'contact', 'privacy'] as RouteKey[]).map((k) => line(k)).join('\n')}

## Verified Key Facts & Official Pricing (USD)
- Clinic Hours: Monday–Friday, 8:00 AM – 5:00 PM CT (walk-ins welcome); Mobile Dispatch: 24/7
- DOT & Non-DOT Drug Screen: $75 | Rapid Drug Screen: $75 | Post-Accident: $85
- Alcohol Initial Screen: $85 | Confirmation: $105 | 90-Day Hair Follicle: $125 | Nail Drug Test: $150
- Legal Court DNA Paternity (AABB): $425 (+$95 add'l person) | Peace-of-Mind DNA: $325 (+$95 add'l)
- USCIS Immigration DNA: $1,000 | Non-Invasive Prenatal Paternity (NIPP): $1,200
- In-Clinic Notary Public: $10/seal | Mobile Notary Base Dispatch: $45 + mileage
- Ink-Roll Fingerprinting (2 Cards): $50 | Form I-9 Verification: $75 | Background Checks: $75

## Optional
- [Full site content in Markdown](${absUrl('/llms-full.txt')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

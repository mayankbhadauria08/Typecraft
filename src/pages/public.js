// Public pages registry (owner: the site part; docs/SAAS-CONTRACTS.md §8).
// Each entry: { meta, body, scripts, load?(env, ctx) → { data?, … }, jsonld?(ctx, loaded) }.
import { loadPackages } from '../site-data.js';
import { remember, PUBLIC_DATA_TTL } from '../memo.js';
import { ALL_FAQ, FAQ, faqJsonLd } from './public/faq-data.js';
import home, { meta as homeMeta } from './public/home.js';
import about, { meta as aboutMeta } from './public/about.js';
import features, { meta as featuresMeta } from './public/features.js';
import practice, { meta as practiceMeta } from './public/practice.js';
import typingTest, { meta as typingTestMeta, faq as typingTestFaq } from './public/typing-test.js';
import examPractice, { meta as examPracticeMeta } from './public/exam-practice.js';
import verify, { meta as verifyMeta, codeMeta as verifyCodeMeta } from './public/verify.js';
import pricing, { meta as pricingMeta } from './public/pricing.js';
import faq, { meta as faqMeta } from './public/faq.js';
import contact, { meta as contactMeta } from './public/contact.js';
import privacy, { meta as privacyMeta } from './public/privacy.js';
import terms, { meta as termsMeta } from './public/terms.js';
import refund, { meta as refundMeta } from './public/refund-policy.js';
import instituteTerms, { meta as instituteTermsMeta } from './public/institute-terms.js';
import instituteGuide, { meta as instituteGuideMeta } from './public/institute-guide.js';
import getTheApp, { meta as getTheAppMeta } from './public/get-the-app.js';
// exam pages and guides (docs/EXAM-MODES.md §6)
import { examLd, guideLd } from './public/exam-seo.js';
import sscChsl, { meta as sscChslMeta, faq as sscChslFaq } from './public/ssc-chsl-typing-test.js';
import sscDest, { meta as sscDestMeta, faq as sscDestFaq } from './public/ssc-dest-typing-test.js';
import cpct, { meta as cpctMeta, faq as cpctFaq } from './public/cpct-typing-test.js';
import tenMinute, { meta as tenMinuteMeta, faq as tenMinuteFaq } from './public/ten-minute-typing-test.js';
// the exam pages added with the twelve practice tests (docs/EXAM-MODES.md §11)
import * as rrbNtpc from './public/rrb-ntpc-typing-test.js';
import * as capfHcm from './public/capf-hcm-typing-test.js';
import * as epfoSsa from './public/epfo-ssa-typing-test.js';
import * as scJca from './public/supreme-court-jca-typing-test.js';
import * as delhiPolice from './public/delhi-police-hcm-typing-test.js';
import * as ddaJsa from './public/dda-jsa-typing-test.js';
import * as dsssb from './public/dsssb-typing-test.js';
import * as upsssc from './public/upsssc-typing-test.js';
const MORE_EXAMS = [rrbNtpc, capfHcm, epfoSsa, scJca, delhiPolice, ddaJsa, dsssb, upsssc];
import guides, { meta as guidesMeta } from './public/guides.js';
import guideMarking, { meta as guideMarkingMeta } from './public/guide-ssc-marking.js';
import guideKdph, { meta as guideKdphMeta } from './public/guide-key-depressions.js';
import guideNet, { meta as guideNetMeta } from './public/guide-net-speed.js';

const organization = (ctx) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TypeCraft',
  url: ctx.siteUrl + '/',
  logo: ctx.siteUrl + '/icons/icon.svg',
  email: 'hello@typecrafttyping.com',
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: 'hello@typecrafttyping.com', areaServed: 'IN', availableLanguage: ['en'] }],
});
const website = (ctx) => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'TypeCraft', url: ctx.siteUrl + '/', inLanguage: 'en-IN' });

function productLd(ctx, loaded) {
  const list = (loaded && loaded.data && loaded.data.packages) || [];
  const offers = list.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    description: p.description,
    price: (p.pricePaise / 100).toFixed(2),
    priceCurrency: p.currency || 'INR',
    availability: 'https://schema.org/InStock',
    url: ctx.siteUrl + (p.pricePaise > 0 ? '/checkout?plan=' + encodeURIComponent(p.id) : '/signup'),
    category: p.validityDays ? `${p.validityDays}-day access` : (p.pricePaise > 0 ? 'Lifetime access' : 'Free'),
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'TypeCraft touch typing course',
    description: '78 lessons in 5 levels, a coach for weak keys, typing tests, analytics and an arcade of 8 games.',
    brand: { '@type': 'Brand', name: 'TypeCraft' },
    url: ctx.siteUrl + '/pricing',
    ...(offers.length ? { offers } : {}),
  };
}
const packagesData = async (env) => { const d = await remember(env, 'packages', PUBLIC_DATA_TTL, () => loadPackages(env)); return d ? { data: d } : {}; };

export const PAGES = [
  { meta: homeMeta, body: home, scripts: ['/site/js/home.js'], load: packagesData, jsonld: (ctx) => [organization(ctx), website(ctx)] },
  { meta: aboutMeta, body: about, scripts: [] },
  { meta: featuresMeta, body: features, scripts: [] },
  { meta: practiceMeta, body: practice, scripts: [] },
  { meta: typingTestMeta, body: typingTest, scripts: ['/site/js/typing-test.js'], jsonld: () => faqJsonLd(typingTestFaq) },
  { meta: tenMinuteMeta, body: tenMinute, scripts: ['/site/js/typing-test.js'], jsonld: examLd(tenMinuteMeta, tenMinuteFaq) },
  { meta: examPracticeMeta, body: examPractice,
    scripts: ['/shared/exam-rules.js', '/site/js/pages-kit.js', '/js/rewards-ui.js', '/site/js/exam-practice.js'] },
  { meta: sscChslMeta, body: sscChsl, scripts: [], jsonld: examLd(sscChslMeta, sscChslFaq) },
  { meta: sscDestMeta, body: sscDest, scripts: [], jsonld: examLd(sscDestMeta, sscDestFaq) },
  { meta: cpctMeta, body: cpct, scripts: [], jsonld: examLd(cpctMeta, cpctFaq) },
  ...MORE_EXAMS.map((m) => ({ meta: m.meta, body: m.default, scripts: [], jsonld: examLd(m.meta, m.faq) })),
  { meta: guidesMeta, body: guides, scripts: [] },
  { meta: guideMarkingMeta, body: guideMarking, scripts: [], jsonld: guideLd(guideMarkingMeta) },
  { meta: guideKdphMeta, body: guideKdph, scripts: [], jsonld: guideLd(guideKdphMeta) },
  { meta: guideNetMeta, body: guideNet, scripts: [], jsonld: guideLd(guideNetMeta) },
  { meta: verifyMeta, body: verify, scripts: ['/site/js/pages-kit.js', '/js/rewards-ui.js', '/site/js/verify.js'] },
  { meta: verifyCodeMeta, body: verify, scripts: ['/site/js/pages-kit.js', '/js/rewards-ui.js', '/site/js/verify.js'] },
  { meta: pricingMeta, body: pricing, scripts: ['/site/js/pricing.js'], load: packagesData, jsonld: (ctx, loaded) => [productLd(ctx, loaded), faqJsonLd(FAQ.plans)] },
  { meta: faqMeta, body: faq, scripts: [], jsonld: () => faqJsonLd(ALL_FAQ) },
  { meta: contactMeta, body: contact, scripts: ['/site/js/contact.js'] },
  { meta: getTheAppMeta, body: getTheApp, scripts: [] },
  { meta: privacyMeta, body: privacy, scripts: [] },
  { meta: termsMeta, body: terms, scripts: [] },
  { meta: refundMeta, body: refund, scripts: [] },
  { meta: instituteTermsMeta, body: instituteTerms, scripts: [] },
  { meta: instituteGuideMeta, body: instituteGuide, scripts: [] },
];

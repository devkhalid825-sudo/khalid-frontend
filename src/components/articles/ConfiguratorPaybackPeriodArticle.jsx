'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Int, Frame, H4, P, UL, EntryHead, DataTable, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { PAYBACK_PERIOD_FAQ } from '../../data/paybackPeriodFaq';

import _heroImg from '../../assets/About-page/kia-1.webp';
import _leversImg from '../../assets/About-page/cap-23.webp';
import _assetImg from '../../assets/About-page/golf-cart.webp';

const heroImg = getImgSrc(_heroImg);
const leversImg = getImgSrc(_leversImg);
const assetImg = getImgSrc(_assetImg);

// All figures below are illustrative modeling assumptions, not client results or Elipse pricing.
const sharedRows = [
  { i: 'Yearly sessions on configurable products', v: '300,000' },
  { i: 'Current conversion rate', v: '1.2%' },
  { i: 'Average order value and gross margin', v: '$800 and 30%' },
  { i: 'Current return rate and cost per return', v: '12% and $120' },
  { i: 'Quotes per year, engineering hours saved per handled quote', v: '600 and 2 hours at $55 per hour' },
  { i: 'Build cost (mid range assumption) and yearly run cost', v: '$60,000 and $9,000' },
];

const inputRows = [
  { i: 'Relative conversion lift', c: '3%', b: '8%', s: '15%' },
  { i: 'Relative cut in returns', c: '5%', b: '15%', s: '25%' },
  { i: 'Share of quotes handled through the configurator', c: '20%', b: '35%', s: '50%' },
];

const resultRows = [
  { i: 'Extra margin from conversion', c: '$25,920', b: '$69,120', s: '$129,600' },
  { i: 'Savings from fewer returns', c: '$2,592', b: '$7,776', s: '$12,960' },
  { i: 'Savings from engineering hours', c: '$13,200', b: '$23,100', s: '$33,000' },
  { i: 'Annual gain', c: '$41,712', b: '$99,996', s: '$175,560' },
  { i: 'Net gain after run cost', c: '$32,712', b: '$90,996', s: '$166,560' },
  { i: 'Payback period', c: '22 months', b: '8 months', s: '4 months' },
  { i: '3 year result', c: '$38,136', b: '$212,988', s: '$439,680' },
];

const scenarioCols = (first) => [
  { key: 'i', label: first, span: 6 },
  { key: 'c', label: 'Conservative', span: 2 },
  { key: 'b', label: 'Baseline', span: 2 },
  { key: 's', label: 'Strong', span: 2 },
];

const checklistRows = [
  { i: 'Conversion rate and traffic for the products to be configured', w: 'The base for lever 1, and the number you compare against after launch.' },
  { i: 'Return rate by reason, and the cost of one return', w: 'Shows how much of lever 2 a preview can really address.' },
  { i: 'Quotes per year and engineering hours per quote', w: 'The base for lever 3 in B2B.' },
  { i: 'Available CAD or 3D files, and their quality', w: 'Decides how much work goes into preparing the model.' },
  { i: 'Written option rules and pricing rules', w: 'The configurator must follow your real engineering and pricing logic.' },
  { i: 'Integration needs: cart, checkout, CRM, or quote system', w: 'A configurator that cannot hand off an order or a lead loses most of its value.' },
  { i: 'A success metric and a decision date', w: 'Agree up front what result keeps the project going after launch.' },
];

const FORMULA = `Annual gain   = extra margin from conversion
              + savings from fewer returns
              + savings from fewer engineering hours
Net gain      = annual gain - yearly run cost
Payback       = build cost / (net gain / 12)        // in months
3 year result = (annual gain x 3) - (build cost + 3 x run cost)`;

const FUNCTION = `function payback(i) {
  const orders = i.sessions * i.conv;
  const conversion = orders * i.lift * i.aov * i.margin;
  const returns = orders * i.retRate * i.retCut * i.retCost;
  const sales = i.quotes * i.share * i.hours * i.rate;
  const gain = conversion + returns + sales;
  return { gain: Math.round(gain), months: i.build / ((gain - i.run) / 12) };
}`;

const Code = ({ children }) => (
  <pre className="overflow-x-auto p-4 sm:p-5 my-4 text-[11px] sm:text-xs leading-relaxed border border-zinc-300" style={{ backgroundColor: '#0B0D14', color: '#E2E8F0' }}>
    <code>{children}</code>
  </pre>
);

const RELATED = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027', label: '3D Configurator Pricing: WebGL vs Unreal Engine 5' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const ConfiguratorPaybackPeriodArticle = () => (
  <ArticleShell
    trackId="payback-period"
    titleAccent="3D Configurator Payback Period:"
    titleRest="How to Calculate It Before You Build"
    subtitle="Three levers, one formula and three illustrative scenarios"
    byline="By Elipse Studio · December 28, 2026"
    meta="For VPs of Digital, E-Commerce Directors and CFOs"
    heroImg={heroImg}
    heroAlt="3D car configurator view of a blue Kia Sportage in a waterfront scene"
    heroImgClassName="object-[50%_63%]"
    marquee={['Conversion Lift', '✦', 'Fewer Returns', '✦', 'Engineering Hours', '✦', 'Payback Period', '✦']}
    tldrLabel="TL;DR"
    tldr="A 3D configurator budget stalls because the cost is a clear number and the return is spread across several teams. The fix is to put the return on one page."
    tldrExtra={
      <UL items={[
        'Three levers carry the return: a higher conversion rate, a lower return rate, and fewer sales engineering hours per quote.',
        'Payback period equals build cost divided by the monthly net gain. In our illustrative model it runs from about 4 months in the strong case to about 22 months in the conservative case.',
        'Record your baseline numbers before you build. Without them, nobody can prove the return afterward.',
      ]} />
    }
    snapshotLabel="Illustrative model, not client results"
    stats={[
      { v: '22', l: 'Months', s: 'Conservative scenario' },
      { v: '8', l: 'Months', s: 'Baseline scenario' },
      { v: '4', l: 'Months', s: 'Strong scenario' },
      { v: '3', l: 'Levers', s: 'Conversion, returns, hours' },
    ]}
    ctaTitle="Turn Your Numbers Into a Quote"
    ctaBody="Send us your baseline numbers and your product list. We will help you test the model and give you a fixed range for the build."
    ctaBody2={<>Read more about our <Int href="/services/3d-product-configurators">3D product configurators</Int>, or <Int href="/contact">contact Elipse Studio</Int> to scope your project.</>}
    footerLine="Elipse Studio builds 3D product configurators with WebGL and Unreal Engine 5."
  >
    <Section>
      <EntryHead n="01" pill="Budget Approval" title="Why Stakeholders Stall on 3D Configurator Budgets">
        <P className="mb-3 max-w-4xl">
          The cost of a configurator feels immediate. It is a quote with a number and a date. The return feels vague, because it shows up in three places: the store (more orders), the warehouse and support team (fewer returns), and the sales team (faster quotes). No single owner sees all three, so nobody can say what the project is worth.
        </P>
        <P className="max-w-4xl">
          A CFO does not need a promise. A CFO needs a number, the assumptions behind it, and a date when the project pays for itself. The rest of this guide shows how to build that page before you ask for a quote.
        </P>
      </EntryHead>
    </Section>

    <Section>
      <EntryHead n="02" pill="ROI Levers" title="The Three Core ROI Levers" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center">
        <div className="space-y-4">
          <P>
            A configurator does not need to win on all three levers to pay back. A retail brand may rely on levers 1 and 2. A manufacturer may rely mostly on lever 3. Set a lever to zero if it does not apply to you. A budget case you can defend beats a big one nobody believes.
          </P>
          <div>
            <H4 className="mb-1.5">Lever 1: Higher conversion rate</H4>
            <P>
              When buyers can see and change the product themselves, they are more sure of what they are ordering. That can lift the share of visitors who buy. To use this lever, you need your current conversion rate on the products you would configure, your average order value, and your gross margin. Count the extra margin, not the extra revenue.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">Lever 2: Lower product return rate</H4>
            <P>
              Some returns happen because the buyer chose the wrong size, finish, or option. A configurator that shows the result before purchase can cut those. To use this lever, split your returns by reason first. Only count the returns a better preview could have prevented, and price each one with shipping both ways, handling, and repackaging.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">Lever 3: Fewer sales engineering hours per quote</H4>
            <P>
              In B2B, an engineer often checks every custom request by hand. A configurator with your real option rules inside it lets customers build a valid configuration on their own, so engineers only review the unusual ones. This is the same idea behind B2B spatial commerce: selling complex products through an interactive 3D view instead of a long email thread. Count the hours saved at your loaded hourly cost. Count each lever only once.
            </P>
          </div>
        </div>
        <div>
          <Frame src={leversImg} cap="Buyers see each option on the product before they order" alt="3D cap configurator with colour options and a gold embroidered emblem preview" />
        </div>
      </div>
    </Section>

    <Section>
      <EntryHead n="03" pill="Formula" title="The Payback Period Formula" />
      <Code>{FORMULA}</Code>
      <P className="mb-6 max-w-4xl">
        Here is the formula with three sets of inputs. These are illustrative modeling scenarios. Every number is an assumption chosen to show the shape of the math. They are not historical results, they are not Elipse Studio client results, they are not Elipse Studio pricing, and they are not a promise of future results. Replace each one with your own figures.
      </P>

      <H4>Shared assumptions</H4>
      <DataTable title="Shared assumptions" cols={[{ key: 'i', label: 'Input', span: 7 }, { key: 'v', label: 'Assumed value', span: 5, strong: true }]} rows={sharedRows} />

      <H4 className="mt-8">Three illustrative scenarios</H4>
      <P className="mb-2 max-w-4xl">
        The conservative, baseline and strong columns below are modeling scenarios, not measured outcomes from any Elipse Studio project.
      </P>
      <DataTable title="Scenario inputs" cols={scenarioCols('Input')} rows={inputRows} />
      <DataTable title="Scenario results" cols={scenarioCols('Result')} rows={resultRows} />

      <P className="mb-6 max-w-4xl">
        Two cautions. First, the model assumes gains start on launch day, which is optimistic. If your rollout takes a quarter, add three months to each payback figure. Second, conversion lift is the least certain input. Show the CFO the conservative case first, and promise to replace it with a measured number after a test on one product line.
      </P>
      <P className="max-w-4xl">Here is the same model as a small function your team can run with its own numbers:</P>
      <Code>{FUNCTION}</Code>
    </Section>

    <Section>
      <EntryHead n="04" pill="Hidden Cost Savers" title="One Master 3D Asset, Many Uses" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center">
        <div className="space-y-4">
          <P>
            The 3D model is the most expensive part of a configurator, and it does not have to be used only once. A well built master asset can feed several outputs:
          </P>
          <UL items={[
            'The configurator itself, with every option and finish.',
            'Still images for product pages, ads, and catalogs, rendered from the same model.',
            'Launch animations and short videos, without a new shoot or a new model.',
            'Updates for new options and seasonal finishes, made once and used everywhere.',
          ]} />
          <P>
            If you already pay for product photography, renders, or animation, count what the master asset replaces. That saving is real money, and it lowers the net cost of the build. We plan the asset this way from the start, so the model is built once to the quality the highest use needs.
          </P>
        </div>
        <div>
          <Frame src={assetImg} cap="One well built model can serve the configurator, stills and animation" alt="3D model of a red four seat golf cart rendered outdoors" />
        </div>
      </div>
    </Section>

    <Section>
      <EntryHead n="05" pill="Before You Build" title="Pre Build Readiness Checklist">
        <P className="max-w-4xl">
          Gather these before you ask for a quote. They make the quote more accurate, and they give you the baseline you need to prove the return later.
        </P>
      </EntryHead>
      <DataTable title="Readiness checklist" cols={[{ key: 'i', label: 'Item', span: 6 }, { key: 'w', label: 'Why it matters', span: 6 }]} rows={checklistRows} />
    </Section>

    <FaqBlock items={PAYBACK_PERIOD_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default ConfiguratorPaybackPeriodArticle;

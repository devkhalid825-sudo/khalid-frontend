'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Int, Frame, H4, P, UL, EntryHead, DataTable, Delivers, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { MANUFACTURER_ROI_FAQ } from '../../data/manufacturerRoiFaq';

import _heroImg from '../../assets/About-page/bean-6-hd.webp';
import _galleryImg from '../../assets/About-page/yacht (1).webp';
import _quoteImg from '../../assets/About-page/bean-5.webp';
import _trackImg from '../../assets/About-page/bean-4.webp';
import _variantImg from '../../assets/About-page/kia-1.webp';

const heroImg = getImgSrc(_heroImg);
const galleryImg = getImgSrc(_galleryImg);
const quoteImg = getImgSrc(_quoteImg);
const trackImg = getImgSrc(_trackImg);
const variantImg = getImgSrc(_variantImg);

const PRICING_GUIDE = '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027';

const leverRows = [
  { l: '1. Quote speed', c: 'Rules price and validate the build instantly', m: 'Median time from first visit to priced quote; sales hours per quote', d: 'CRM timestamps' },
  { l: '2. Lead intent', c: 'Buyers arrive with an exact, priced build', m: 'Build-to-lead rate; close rate of configured vs form leads', d: 'GA4 + CRM' },
  { l: '3. Errors and returns', c: 'Impossible combinations are blocked; BOM goes straight to production', m: 'Change orders and remakes per 100 orders', d: 'ERP / order system' },
  { l: '4. Photography', c: 'New variants are rendered, not shot', m: 'Cost per new variant image; variants launched without a shoot', d: 'Marketing budget' },
];

const costRows = [
  { t: 'WebGL (Three.js / PlayCanvas)', b: '$45,000–$90,000', y: '$51,060–$99,960 (midpoint $75,510)' },
  { t: 'Unreal Engine 5 Pixel Streaming (flat-concurrency streaming)', b: '$85,000–$180,000', y: '$93,760–$191,640 (midpoint $142,700)' },
];

const benefitRows = [
  { l: 'Quote speed', a: '45 minutes saved on each of 60 quotes, at $75/hour sales engineering cost', v: '$3,375' },
  { l: 'Errors avoided', a: '2 configuration errors a month at $1,500 each, half prevented', v: '$1,500' },
  { l: 'Photography', a: '40 new variants a year at $400 per shot set', v: '$1,333' },
  { l: 'Savings subtotal', a: '', v: '$6,208' },
  { l: 'Incremental orders', a: '1 extra order a month at $6,000 gross margin', v: '$6,000' },
  { l: 'Total monthly benefit', a: '', v: '$12,208' },
];

const paybackRows = [
  { t: 'WebGL midpoint', c: '$75,510', s: '12.2 months', o: '6.2 months' },
  { t: 'UE5 Pixel Streaming midpoint', c: '$142,700', s: '23.0 months', o: '11.7 months' },
];

const eventRows = [
  { e: 'configurator_open', f: 'The 3D viewer loads and becomes interactive', p: 'product_family' },
  { e: 'option_select', f: 'A buyer changes any option', p: 'option_group, option_value' },
  { e: 'build_complete', f: 'A buyer reaches the summary of a valid build', p: 'build_id, build_price' },
  { e: 'generate_lead', f: 'A buyer submits the build or BOM for a quote', p: 'build_id, value, currency' },
];

const RELATED = [
  { href: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027', label: '3D Configurator Pricing: WebGL vs Unreal Engine 5' },
  { href: '/blog/webgl-vs-unreal-engine-3d-configurator', label: 'WebGL vs Unreal Engine Comparison' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const ManufacturerConfiguratorRoiArticle = () => (
  <ArticleShell
    trackId="manufacturer-roi"
    titleAccent="3D Product Configurator ROI for Manufacturers in 2027:"
    titleRest="How to Measure Quote Speed, Conversion Lift, and Return Reduction"
    subtitle="Four measurable levers, a payback model and the events to track from day one"
    byline="By Elipse Studio · December 30, 2026"
    meta="Reading time: 9 minutes · Category: 3D Configurators"
    heroImg={heroImg}
    heroAlt="Bean Trailer 3D configurator with a trailer model list and prices beside an outdoor scene"
    marquee={['Quote Speed', '✦', 'Lead Intent', '✦', 'Fewer Errors', '✦', 'Photography Savings', '✦']}
    tldrLabel="Quick Answer"
    tldr="A 3D product configurator pays for itself when it removes friction you can already measure: the days a buyer waits for a quote, the builds that never become leads, the orders that go wrong because an option was misread, and the photo shoots you repeat every time the catalogue grows."
    tldrExtra={
      <P>
        The honest test is simple. Take the configurator’s year-one cost, divide it by the gross margin of one extra order, and ask whether the tool can realistically win that many extra orders, or save that much in quoting and rework, within 12 months. This guide shows how to run that 3D product configurator ROI math for custom manufacturing, which four levers to measure, and what to track from day one so the business case is proven, not promised. If you are still comparing platforms, start with our <Int href="/services/3d-product-configurators">3D product configurator development</Int> overview.
      </P>
    }
    snapshotLabel="Illustrative model, not client results"
    stats={[
      { v: '13', l: 'WebGL Orders', s: 'Break-even, year one' },
      { v: '24', l: 'UE5 Orders', s: 'Break-even, year one' },
      { v: '6.2', l: 'Months', s: 'WebGL payback with 1 extra order a month' },
      { v: '4', l: 'Levers', s: 'Quotes, intent, errors, photos' },
    ]}
    ctaTitle="Ready to Build the Business Case on Your Numbers?"
    ctaBody="Bring your quote volume, margin per order and error rate. We will scope a pilot around them."
    ctaBody2={<><Int href="/us/services/3d-product-configurators">Scope a fixed-milestone configurator pilot</Int> with our team, or see more of our <Int href="/services/3d-product-configurators">3D product configurator work</Int>.</>}
    footerLine="Elipse Studio builds 3D product configurators with WebGL and Unreal Engine 5."
  >
    <Section>
      <Split
        headAbove
        n="01"
        pill="The Friction"
        title="Why Flat Product Galleries Stall Complex Sales"
        intro={<>A photo gallery shows what exists. It does not show what this buyer wants. For products with dozens of options, such as trailer packages, vehicle trims, machine attachments or furniture finishes, that gap shows up in three places.</>}
        frame={<Frame src={galleryImg} cap="Buyers need to see their own option mix, not only the one that was photographed" alt="3D boat configurator with hull colour, stripe colour and quote buttons" />}
      >
        <div className="space-y-4">
        <div>
          <H4 className="mb-1.5">Waiting on a sales quote</H4>
          <P>The buyer fills in a form and waits for a rep to check compatibility and price the build. Interest cools during that wait, and the buyer often requests competing quotes in the meantime.</P>
        </div>
        <div>
          <H4 className="mb-1.5">Guessing finishes and options</H4>
          <P>When the photos show one configuration, the buyer has to imagine the rest. Uncertainty creates more questions, longer email threads and, often, no decision at all.</P>
        </div>
        <div>
          <H4 className="mb-1.5">Ordering mistakes</H4>
          <P>Specifications passed by email or phone invite errors: incompatible options, the wrong colour code, a missing accessory. These are caught late, as change orders, remakes or returns. In online retail the problem is large: the National Retail Federation estimates that 19.3% of online sales were returned in 2025. Made-to-order manufacturers see fewer returns, but each change order or remake costs far more.</P>
        </div>
        </div>
      </Split>
    </Section>

    <Section>
      <Split
        headAbove
        n="02"
        pill="ROI Levers"
        title="The Four Measurable Levers of 3D Configurator ROI"
        intro={<>Spatial commerce ROI is often sold as a single conversion number. For manufacturers it is better to measure four separate levers, because each one lands in a different part of the business.</>}
        frame={<Frame src={quoteImg} cap="Each option choice updates the build and the price" alt="Bean Trailer 3D builder showing a trailer model with a live price and option buttons" />}
      >
        <div className="space-y-4">
        <div>
          <H4 className="mb-1.5">1. Faster quoting cycles</H4>
          <P>
              A configurator with built-in pricing and compatibility rules turns a multi-day back-and-forth into an instant, priced build. For <Int href="/project/bean-trailer-3d-builder">Bean Trailer</Int>, our Unreal Engine 5 builder covers six overland trailer models, blocks incompatible component choices, and sends each configuration, price and contact into HubSpot as a deal with a build sheet. Manual quoting time for those builds dropped to zero.
            </P>
        </div>
        <div>
          <H4 className="mb-1.5">2. Higher qualified lead intent</H4>
          <P>
              A buyer who has spent ten minutes choosing a solar package, suspension and finish is not a cold lead. The lead arrives with the exact option list and price, so sales can prioritise it and skip discovery. Measure the interactive 3D configurator conversion rate in two steps: the share of sessions that complete a build, and the close rate of configured leads compared with ordinary form leads.
            </P>
        </div>
        </div>
      </Split>
      <DataTable title="Four levers" cols={[{ key: 'l', label: 'Lever', span: 2 }, { key: 'c', label: 'What changes', span: 4 }, { key: 'm', label: 'Metric to track', span: 4 }, { key: 'd', label: 'Where the data lives', span: 2 }]} rows={leverRows} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center mt-8">
        <div className="space-y-4">
        <div>
          <H4 className="mb-1.5">3. Fewer configuration errors and returns</H4>
          <P>
              Rule logic stops impossible combinations before they reach the order, and the bill of materials goes to production exactly as the buyer approved it. The best published example is consumer, not industrial, so treat it as directional: after Gunner Kennels let shoppers place a 3D model of a crate next to their dog to check size, Shopify reported a 5% reduction in return rate and a 40% increase in order conversion rate compared with the previous quarter.
            </P>
        </div>
        <div>
          <H4 className="mb-1.5">4. Lower photography costs as SKUs expand</H4>
          <P>
              Once a CAD-accurate model exists, a new finish is a material change, not a photo shoot. Our <Int href="/project/kia-configurator">KIA Sportage configurator</Int> switches paint finishes and wheel rims in real time and runs at 60 FPS on mobile, and the same model can render stills, 360° views and animation. Track how many new variants ship without a shoot and what each would have cost.
            </P>
        </div>
        </div>
        <Frame src={variantImg} position="50% 64%" cap="A new paint finish is a material change, not a new photo shoot" alt="3D car configurator view of a blue Kia Sportage in a waterfront scene" />
      </div>
      <Delivers label="A note on headline conversion numbers">
        Shopify says merchants using 3D have reported an average 94% increase in conversions compared with photos alone. That figure is merchant-reported, with no published method, so use it as a ceiling for discussion, never as a forecast in a business case.
      </Delivers>
    </Section>

    <Section>
      <EntryHead n="03" pill="Payback Math" title="Realistic Payback Math: A B2B 3D Configurator Business Case">
        <P className="max-w-4xl">
          You do not need an inflated conversion lift to justify a configurator. You need three numbers for a custom manufacturing configurator ROI case: the year-one cost, the gross margin of one order, and the savings you can already measure.
        </P>
      </EntryHead>
      <H4>Step 1: Know your year-one cost</H4>
      <P className="mb-2 max-w-4xl">
        Our <Int href={PRICING_GUIDE}>2027 3D configurator pricing guide</Int> breaks this down in detail. In short, using our own scoping ranges:
      </P>
      <DataTable title="Year-one cost" cols={[{ key: 't', label: 'Tier', span: 5 }, { key: 'b', label: 'Build', span: 3 }, { key: 'y', label: 'Year one incl. hosting', span: 4, strong: true }]} rows={costRows} />
      <H4 className="mt-8">Step 2: Find your break-even orders</H4>
      <P className="max-w-4xl">
        Break-even orders = year-one cost ÷ gross margin per incremental order. At an illustrative $6,000 margin per order, a mid-range WebGL configurator breaks even at about 13 extra orders in its first year, roughly one a month. A mid-range Unreal Engine 5 build needs about 24.
      </P>
      <H4 className="mt-8">Step 3: Add the savings you can already measure</H4>
      <P className="mb-2 max-w-4xl">
        Most manufacturers stop at Step 2. The fuller picture adds the cost-side levers. The example below is illustrative: a manufacturer with 60 quote requests a month. Replace every input with your own figures.
      </P>
      <DataTable title="Monthly benefit" cols={[{ key: 'l', label: 'Lever', span: 3 }, { key: 'a', label: 'Illustrative assumption', span: 6 }, { key: 'v', label: 'Value per month', span: 3, strong: true }]} rows={benefitRows} />
      <DataTable title="Payback" cols={[{ key: 't', label: 'Tier', span: 4 }, { key: 'c', label: 'Year-one cost', span: 2 }, { key: 's', label: 'Payback: savings only', span: 3 }, { key: 'o', label: 'Payback: savings + 1 order/month', span: 3, strong: true }]} rows={paybackRows} />
      <Delivers label="Two practical rules">
        First, choose WebGL unless photorealism genuinely decides the sale, as it can for premium vehicles or luxury trailers; our <Int href="/blog/webgl-vs-unreal-engine-3d-configurator">WebGL vs Unreal Engine comparison</Int> covers that choice. Second, if payback on savings alone runs past 24 months, start with a pilot rather than a full build.
      </Delivers>
    </Section>

    <Section>
      <Split
        align="items-center"
        frameClassName=""
        n="04"
        pill="Measurement"
        title="What to Track From Day One"
        intro={<>ROI is only provable if the configurator reports what buyers do. Set up these events before launch, and record 60 to 90 days of baseline data (quote time, close rate, change orders) from your current process so you have something to compare against.</>}
        frame={<Frame src={trackImg} cap="Each option a buyer picks is an event you can measure" alt="Bean Trailer configurator with a price total and option selection bar" />}
      >
        <UL items={[
        'Mark build_complete and generate_lead as key events in GA4 (Admin → Data display → Events, then the star icon). Standard properties allow up to 30 key events.',
        'Pass the build_id into your CRM as a hidden field with the lead, so every deal in HubSpot or Salesforce carries the exact configuration.',
        'Compare cohorts at each deal stage: configured leads vs form leads on close rate, sales cycle length, deal size and change orders.',
        'Report a 90-day scorecard to finance with the four levers: median quote time, configured-lead close rate, change orders per 100 orders and cost per new variant image.',
      ]} />
      </Split>
      <DataTable title="GA4 events" cols={[{ key: 'e', label: 'GA4 event', span: 3 }, { key: 'f', label: 'Fires when', span: 5 }, { key: 'p', label: 'Parameters', span: 4 }]} rows={eventRows} />
    </Section>

    <Section>
      <EntryHead n="05" pill="Pilot" title="Start With a Fixed-Milestone Pilot">
        <P className="max-w-4xl">
          The lowest-risk way to prove 3D configurator ROI is a pilot on one product family: 10 to 20 variants, built in 6 to 8 weeks across four gated milestones, with the tracking above in place from launch. You see real quote times, lead quality and error rates on your own products before committing to the full catalogue. The <Int href={PRICING_GUIDE}>pricing guide</Int> explains how we structure those milestones.
        </P>
      </EntryHead>
    </Section>

    <FaqBlock items={MANUFACTURER_ROI_FAQ} />
    <RelatedLinks centered links={RELATED} />
  </ArticleShell>
);

export default ManufacturerConfiguratorRoiArticle;

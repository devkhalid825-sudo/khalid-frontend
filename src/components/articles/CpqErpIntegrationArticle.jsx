'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Int, Frame, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { CPQ_ERP_FAQ } from '../../data/cpqErpFaq';

import _heroImg from '../../assets/About-page/bean-5.webp';
import _stallImg from '../../assets/About-page/bean-4.webp';
import _archImg from '../../assets/About-page/golf-1.webp';
import _errorsImg from '../../assets/About-page/volvo (4).webp';

const heroImg = getImgSrc(_heroImg);
const stallImg = getImgSrc(_stallImg);
const archImg = getImgSrc(_archImg);
const errorsImg = getImgSrc(_errorsImg);

const PRICING_GUIDE = '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027';

const layerRows = [
  { l: 'Option mapping', q: 'Which part number does this choice mean?', s: 'Product master data or PIM, ERP item list' },
  { l: 'BOM rules', q: 'What parts make up this build, and in what quantity?', s: 'Engineering BOM, ERP bill of materials' },
  { l: 'Constraint logic', q: 'Which combinations are valid together?', s: 'Engineering rules, kept as data' },
  { l: 'Pricing', q: 'What does this build cost for this buyer?', s: 'CPQ or ERP price lists, dealer tiers, currency tables' },
  { l: 'Hand off', q: 'What happens when the buyer is done?', s: 'Quote request, PDF spec sheet, cart, or order in CRM or ecommerce' },
];

const tierRows = [
  {
    t: '1. Rule tables',
    c: 'A CSV or JSON file of options, rules, and prices that your team maintains',
    b: 'Smaller catalogs with stable prices and one price list',
    d: 'Preparing the tables, writing the rules, and a simple update process',
    w: 'Prices go stale if nobody updates the file',
  },
  {
    t: '2. API linked',
    c: 'The configurator talks to a Shopify Plus store or a custom B2B dealer portal through an API',
    b: 'Companies that already sell through a store or dealer login',
    d: 'Account and tier logic, checkout or quote flow, testing with real accounts',
    w: 'Dealer specific prices and tax or currency rules grow quickly',
  },
  {
    t: '3. Full CPQ or ERP sync',
    c: 'Live connection to systems such as Salesforce, NetSuite, SAP, or HubSpot',
    b: 'Complex products, many rules, and several price lists',
    d: 'Number of systems, data cleanup, approval flows, security reviews, and ongoing support',
    w: 'Longest timeline, and the most people to coordinate',
  },
];

const discoveryRows = [
  { q: 'Which systems hold product data, prices, and stock today?', a: 'List ERP, PIM, CPQ, ecommerce, and spreadsheet sources' },
  { q: 'Is there one source of truth for part numbers, or several?', a: 'Identify which system owns canonical SKUs' },
  { q: 'Who owns the BOM and compatibility rules, and where are they stored?', a: 'Name the engineering owner and current rule format' },
  { q: 'How many price lists, dealer tiers, currencies, and regions do you serve?', a: 'Count active price books, tiers, and currencies' },
  { q: 'How often do prices and rules change?', a: 'Daily, weekly, quarterly, or per model year' },
  { q: 'What should happen when a buyer finishes: a quote request, a cart, an order, or a PDF?', a: 'Define primary output and target system' },
  { q: 'Who approves quotes, and what thresholds need approval?', a: 'Document discount or custom-build approval rules' },
  { q: 'Do dealers log in, and how will the configurator know who they are?', a: 'SSO, portal session, account ID, or public pricing' },
  { q: 'Which systems have an API, and who can give access in a test environment?', a: 'Confirm sandbox API availability and IT contact' },
  { q: 'What security, data, or compliance reviews does your IT team require?', a: 'List infosec sign-offs and expected review window' },
  { q: 'Who can answer engineering questions during the build, and how fast?', a: 'Assign a named technical point of contact' },
  { q: 'Who supports the integration after launch?', a: 'Internal IT, ERP partner, or agency retainer' },
];

const RELATED = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: PRICING_GUIDE, label: '3D Product Configurator Pricing Guide' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const CpqErpIntegrationArticle = () => (
  <ArticleShell
    trackId="cpq-erp-integration"
    titleAccent="3D Configurator CPQ and ERP Integration:"
    titleRest="How Manufacturers Connect Live Pricing, BOM Rules, and Dealer Quotes (2027)"
    subtitle="Live pricing, BOM rules, three integration tiers and a discovery checklist"
    byline="By Elipse Studio · January 1, 2027"
    meta="Reading time: 8 minutes · Category: 3D Configurators"
    heroImg={heroImg}
    heroAlt="Interactive 3D trailer configurator displaying live pricing alongside component selection controls"
    marquee={['Option Mapping', '✦', 'BOM Rules', '✦', 'Constraint Logic', '✦', 'Live Pricing API', '✦', 'Dealer Quotes', '✦']}
    tldrLabel="TL;DR"
    tldr="A configurator that cannot price what it shows creates manual work: someone re-enters the build, checks the price, and sends a quote."
    tldrExtra={
      <UL items={[
        'The integration has four jobs: map options to SKUs, apply BOM and compatibility rules, fetch live prices, and hand off a quote or order.',
        'There are three common tiers, from a rule table your team maintains to a full ERP and CPQ sync. Most of the cost sits in data and rules, not in the 3D.',
        'Use the discovery checklist at the end to scope the work before you ask for quotes.',
      ]} />
    }
    snapshotLabel="Integration overview"
    stats={[
      { v: '4', l: 'Core Jobs', s: 'SKUs, BOM, price, hand off' },
      { v: '3', l: 'Integration Tiers', s: 'Tables, API, full CPQ/ERP' },
      { v: '1', l: 'Source of Truth', s: 'No duplicate price copies' },
      { v: '12', l: 'Scope Checks', s: 'Pre-integration checklist' },
    ]}
    ctaTitle="Next Step: Scope Your Integration With Us"
    ctaBody="Send us your system list, a sample of your product rules, and a typical dealer quote. We will tell you which tier fits, what data work is needed, and how it affects the schedule."
    ctaBody2={<>Read about our <Int href="/services/3d-product-configurators">3D product configurators</Int>, or <Int href="/contact">contact Elipse Studio to scope your project</Int>.</>}
    footerLine="Elipse Studio builds 3D product configurators connected to live pricing, BOM rules, and dealer quote workflows."
  >
    <Section>
      <Split
        headAbove
        n="01"
        pill="B2B Sales Friction"
        title="Why Visual Only Configurators Stall in B2B Sales"
        intro='A 3D configurator can look excellent and still fail to move a deal. In B2B, the buyer or dealer is not only asking "what does it look like?" They are asking "is this combination valid, what does it cost for my account, and when can I get it?"'
        frame={<Frame src={stallImg} cap="Without connected pricing and BOM rules, every configured build still falls back to manual quoting" alt="3D trailer configurator showcasing exterior options and build configuration" />}
      >
        <div className="space-y-4">
          <P>
            When the configurator is not connected to pricing, those questions go back to a person. The build is sent as a screenshot or a list of options. Sales engineering re-checks the combination, finds the price, and writes the quote. Each step adds days and a chance of error.
          </P>
          <UL items={[
            'Disconnected pricing forces re-quoting. The price on screen is an estimate, so the real quote starts from scratch.',
            'Dealers lose confidence. If the numbers on screen do not match the dealer’s price list, they stop trusting the tool and go back to email.',
            'Sales engineering becomes the bottleneck. Experts spend their time validating routine builds instead of helping with the complex ones.',
          ]} />
          <P>
            The visual build is only part of the project. If you are still weighing build cost, read our <Int href={PRICING_GUIDE}>3D product configurator pricing guide</Int> first, then come back to scope the integration.
          </P>
        </div>
      </Split>
    </Section>

    <Section>
      <EntryHead n="02" pill="System Architecture" title="Core Integration Architecture, Explained Simply">
        <P className="max-w-4xl">
          Think of the integration as four layers between the buyer’s clicks and your back office. Each one answers one question.
        </P>
      </EntryHead>

      <DataTable
        title="Core integration layers"
        cols={[
          { key: 'l', label: 'Layer', span: 3 },
          { key: 'q', label: 'Question it answers', span: 4 },
          { key: 's', label: 'Typical source of truth', span: 5 },
        ]}
        rows={layerRows}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start mt-8">
        <div className="space-y-5">
          <div>
            <H4 className="mb-1.5">Mapping 3D options to SKUs</H4>
            <P>
              Every option a buyer can change, such as a finish, a size, or an add-on, needs a matching item in your product data. The 3D model carries material and part states, and the integration translates each state into a SKU. If the 3D team and the data team use different names for the same part, mapping is where the project slows down, so agree on one naming scheme early.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">BOM rules and constraint logic</H4>
            <P>
              A BOM rule says that choosing option A adds parts B and C. A constraint says that option A cannot be combined with option D. Both belong in a rule table or engine that engineers can read and update, not in code that only developers touch. When a rule changes, the configurator should follow without a rebuild.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">Live pricing through an API</H4>
            <P>
              The configurator sends the current build to a pricing endpoint and receives a price back. The endpoint can sit in your CPQ, your ERP, or a thin service that sits in front of them. The important part is that the configurator never holds its own copy of prices, so what the buyer sees matches what sales would quote.
            </P>
          </div>
        </div>
        <Frame
          src={archImg}
          cap="Every visual option in the 3D scene maps cleanly to canonical SKUs, BOM rules, and a live pricing API"
          alt="Interactive 3D vehicle configurator displaying customizable parts and finish selections"
        />
      </div>
    </Section>

    <Section>
      <EntryHead n="03" pill="Integration Tiers" title="Three Integration Tiers and Their Cost Drivers">
        <P className="max-w-4xl">
          Not every project needs a full enterprise connection. Match the tier to how often your prices and rules change, and how many systems must agree. We name systems here as examples of what companies commonly use, not as a list of what any one project includes.
        </P>
      </EntryHead>

      <DataTable
        title="Integration tiers compared"
        cols={[
          { key: 't', label: 'Tier', span: 2 },
          { key: 'c', label: 'What it connects', span: 3 },
          { key: 'b', label: 'Best fit', span: 2 },
          { key: 'd', label: 'Main cost drivers', span: 3 },
          { key: 'w', label: 'Watch out for', span: 2 },
        ]}
        rows={tierRows}
      />

      <P className="mt-6 max-w-4xl">
        The 3D work is usually the smaller part of a tier 3 project. The larger share is data cleanup, rule writing, and testing across systems. We recommend asking every vendor to scope those separately from the visual build so you can compare bids fairly.
      </P>
    </Section>

    <Section>
      <Split
        headAbove
        n="04"
        pill="Error Prevention"
        title="Preventing Engineering and Sales Errors"
        intro="Clean rules and centralized pricing keep invalid combinations and stale dealer quotes out of your sales pipeline."
        frame={<Frame src={errorsImg} cap="Rule validation and centralized pricing stop incompatible builds before they ever reach quoting" alt="3D automotive configurator showing real-time trim and finish validation" />}
      >
        <div className="space-y-5">
          <div>
            <H4 className="mb-1.5">Incompatible part combinations</H4>
            <P>
              Never rely on the buyer to know what fits. Check every change against the rules and show only valid options, or show a short reason when an option is unavailable. Write the rules with your engineering team, then have them test real builds before launch. A rule that is wrong in the configurator is worse than no configurator, because buyers trust it.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">Currency and regional dealer tiers</H4>
            <P>
              The same build can have different prices for different dealers, countries, and currencies. Decide which fields identify the buyer (login, account, region) and which price list applies to each. Keep that logic in the pricing layer, not in the 3D front end.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">Spec sheets and quote requests</H4>
            <P>
              Once a build maps to part numbers and a price, the system can create a PDF spec sheet or send a quote request to your CRM with the full configuration attached. Decide who receives it, what they see, and how long a buyer should wait for a reply. A good hand off shortens the sales cycle more than any visual feature.
            </P>
          </div>
        </div>
      </Split>
    </Section>

    <Section>
      <EntryHead n="05" pill="Discovery Scope" title="Pre-Integration Discovery Checklist">
        <P className="max-w-4xl">
          Answer these before you ask vendors for quotes. Each item you can answer cuts uncertainty from the estimate.
        </P>
      </EntryHead>

      <DataTable
        title="Pre-integration discovery checklist"
        cols={[
          { key: 'q', label: 'Question', span: 7 },
          { key: 'a', label: 'What to prepare', span: 5 },
        ]}
        rows={discoveryRows}
      />
    </Section>

    <FaqBlock items={CPQ_ERP_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default CpqErpIntegrationArticle;

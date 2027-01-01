'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Int, Frame, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { DEALERSHIP_KIOSK_FAQ } from '../../data/dealershipKioskFaq';

import _heroImg from '../../assets/About-page/volvo-ui.webp';
import _boothImg from '../../assets/About-page/aerospace-booth-hero.webp';
import _compareImg from '../../assets/About-page/yacht (1).webp';
import _pipelineImg from '../../assets/About-page/volvo-s90-ue5-paint.webp';
import _floorImg from '../../assets/About-page/bean-trailor.webp';

const heroImg = getImgSrc(_heroImg);
const boothImg = getImgSrc(_boothImg);
const compareImg = getImgSrc(_compareImg);
const pipelineImg = getImgSrc(_pipelineImg);
const floorImg = getImgSrc(_floorImg);

const PRICING_GUIDE = '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027';

const optionRows = [
  {
    o: 'Browser WebGL',
    f: 'Good, limited by download size and the shopper’s device',
    h: 'Any modern phone or laptop browser',
    i: 'Needed to load, then mostly local',
    c: 'Hosting is light, and updates reach everyone at once',
  },
  {
    o: 'Cloud Pixel Streaming (Unreal Engine 5)',
    f: 'Highest, rendered on a cloud GPU',
    h: 'Only a browser on the viewer’s side',
    i: 'Constant, with a live session per visitor',
    c: 'Ongoing GPU hosting that grows with the number of sessions',
  },
  {
    o: 'Offline executable (Windows or macOS)',
    f: 'Highest, rendered on the local machine',
    h: 'A capable PC or workstation and a touchscreen',
    i: 'None during use',
    c: 'Hardware purchase, plus updates installed on each machine',
  },
];

const pipelineRows = [
  {
    s: 'The 3D model and part structure',
    w: 'Reduced for fast download and mobile devices',
    k: 'Kept at full detail for a large screen',
  },
  {
    s: 'Materials, colors, and finishes',
    w: 'Compressed textures and simpler lighting',
    k: 'Richer lighting and reflections',
  },
  {
    s: 'Option and compatibility rules',
    w: 'Same rule table, loaded in the browser',
    k: 'Same rule table, bundled into the app',
  },
  {
    s: 'Branding, copy, and option names',
    w: 'Responsive layout for phones and desktops',
    k: 'Fixed layout for a 4K touchscreen with large touch targets',
  },
];

const checklistRows = [
  { a: 'Hardware', c: 'Kiosk PC meets the build’s requirements, with a spare ready, and a touchscreen tested at the real viewing distance' },
  { a: 'Network', c: 'The offline build needs none, and any QR or lead handoff has a fallback if the connection drops' },
  { a: 'Content', c: 'Models, options, and prices (if shown) match the current catalog' },
  { a: 'Idle behavior', c: 'Screen resets after inactivity and returns to the start state' },
  { a: 'Lead flow', c: 'QR code tested on iOS and Android, and a named person receives each lead' },
  { a: 'Updates', c: 'A clear way to install the latest build on each machine before the event' },
  { a: 'Staff', c: 'Booth team knows how to restart the app and where to find support' },
  { a: 'Website version', c: 'Same configuration opens correctly in the browser version' },
];

const RELATED = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: PRICING_GUIDE, label: '3D Product Configurator Pricing Guide' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const DealershipKioskWebVsOfflineArticle = () => (
  <ArticleShell
    trackId="dealership-web-vs-kiosk"
    titleAccent="3D Configurators for Dealerships and Trade Shows:"
    titleRest="Web Browser Demo vs Offline Showroom Kiosk (2027)"
    subtitle="Browser WebGL, cloud streaming and offline kiosks compared on one shared 3D pipeline"
    byline="By Elipse Studio · January 1, 2027"
    meta="Reading time: 7 minutes · Category: 3D Configurators"
    heroImg={heroImg}
    heroAlt="Real-time 3D dealership vehicle configurator interface with exterior, paint, and trim controls"
    marquee={['Browser WebGL', '✦', 'Cloud Pixel Streaming', '✦', 'Offline Kiosk', '✦', 'One Asset Pipeline', '✦', 'QR Lead Capture', '✦']}
    tldrLabel="TL;DR"
    tldr="A live web demo is only as reliable as the venue network. On an expo floor, that is a real risk."
    tldrExtra={
      <UL items={[
        'Browser WebGL, cloud Pixel Streaming, and an offline executable each trade off fidelity, hardware, internet need, and running cost.',
        'You do not have to pick one. One optimized 3D asset pipeline can feed the website and a dealership kiosk.',
        'Capture the lead on the floor: let the visitor build their spec, then hand it off by QR code to a rep.',
      ]} />
    }
    snapshotLabel="Deployment overview"
    stats={[
      { v: '3', l: 'Delivery Modes', s: 'WebGL, Streaming, Offline' },
      { v: '1', l: 'Asset Pipeline', s: 'Shared across web & kiosk' },
      { v: '0', l: 'Wi-Fi Needed', s: 'For offline kiosk builds' },
      { v: 'QR', l: 'Floor Handoff', s: 'Saved spec straight to rep' },
    ]}
    ctaTitle="Next Step: Plan Your Showroom and Event Deployment"
    ctaBody="Tell us what you sell, where it will be shown, and how many machines you expect to run. We will recommend a deployment mix and explain what can be shared between them."
    ctaBody2={<>Read about our <Int href="/services/3d-product-configurators">3D product configurators</Int>, or <Int href="/contact">contact Elipse Studio</Int> to scope your project.</>}
    footerLine="Elipse Studio builds 3D product configurators for websites, dealership showrooms, and trade show kiosks."
  >
    <Section>
      <Split
        headAbove
        n="01"
        pill="Venue Reliability"
        title="Why Showroom and Trade Show Demos Fail on Weak Venue Wi-Fi"
        intro="A configurator that works well in the office can stall in front of a customer. Expo halls and busy showrooms share networks between hundreds of devices, and a live web demo or a cloud streamed session depends on that connection for every click."
        frame={<Frame src={boothImg} cap="An expo booth screen must respond smoothly even when venue Wi-Fi is congested" alt="Trade show exhibition booth featuring a large 3D interactive product display" />}
      >
        <div className="space-y-4">
          <P>
            The result is familiar. The model loads slowly, the screen freezes during a rotation, or a streamed session drops. The visitor walks on, and the booth has paid for a demo nobody finished.
          </P>
          <UL items={[
            'Shared venue networks are unpredictable. Speed can change by the hour, and you rarely control the network.',
            'Streaming adds a second dependency. A cloud streamed demo needs a stable connection and a live server session for each visitor.',
            'A failed demo costs more than no demo. Visitors judge your product by how the screen behaves in front of them.',
          ]} />
          <P>
            The fix is not to avoid the web. It is to choose the right deployment for each place the configurator runs.
          </P>
        </div>
      </Split>
    </Section>

    <Section>
      <EntryHead n="02" pill="Deployment Comparison" title="Browser WebGL, Cloud Pixel Streaming, and Offline Executables Compared">
        <P className="max-w-4xl">
          There are three common ways to deliver a 3D configurator. Each suits a different setting.
        </P>
      </EntryHead>

      <DataTable
        title="Deployment options compared"
        cols={[
          { key: 'o', label: 'Option', span: 2 },
          { key: 'f', label: 'Visual fidelity', span: 2 },
          { key: 'h', label: 'Hardware needed', span: 2 },
          { key: 'i', label: 'Internet dependency', span: 3 },
          { key: 'c', label: 'Running cost pattern', span: 3 },
        ]}
        rows={optionRows}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center mt-8">
        <div className="space-y-5">
          <div>
            <H4 className="mb-1.5">When a browser demo is the right choice</H4>
            <P>
              Use the browser version for your website, email campaigns, and any visitor who wants to build on their own device. It is easy to share with a link, and it improves for everyone when you update it. Quality depends on how well the model is optimized for download, which is a design decision made early in the build.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">When cloud streaming makes sense</H4>
            <P>
              Streaming brings Unreal Engine 5 quality to a browser without installing anything. It fits large, detailed products that cannot be reduced for the web. It needs a stable connection and ongoing GPU hosting, so it is a poor fit for a venue with unknown Wi-Fi unless you bring your own connection.
            </P>
          </div>
          <div>
            <H4 className="mb-1.5">When an offline kiosk wins</H4>
            <P>
              A packaged offline build runs fully on the local machine, so a weak network cannot affect it. It is the safest choice for expo booths and showroom floors where the demo must work every time. The trade off is hardware, setup, and a plan for updating the machine before each event.
            </P>
          </div>
          <P>
            Costs vary with scope across all three options. Our <Int href={PRICING_GUIDE}>3D product configurator pricing guide</Int> explains the main drivers, and we avoid quoting a single number because the range is wide.
          </P>
        </div>
        <Frame
          src={compareImg}
          cap="Browser WebGL, cloud streaming, and offline kiosk builds each match a different buying environment"
          alt="Interactive 3D marine boat configurator with hull color and option controls"
        />
      </div>
    </Section>

    <Section>
      <Split
        headAbove
        n="03"
        pill="Shared Architecture"
        title="One Asset Pipeline, Two Deployments"
        intro="You do not need two separate projects. The expensive part of a configurator is preparing the 3D model, the materials, and the option rules. Prepare them once, and package them for each target."
        frame={<Frame src={pipelineImg} cap="One prepared 3D asset and rule set can power both the browser build and the 4K showroom kiosk" alt="Unreal Engine 5 vehicle configurator displaying paint and lighting options" />}
      >
        <div className="space-y-4">
          <P>
            Sharing the rules matters most. If the website and the kiosk read the same option and compatibility data, a change made once appears in both. Plan the data structure before modeling starts, so the two builds do not drift apart over time.
          </P>
          <div>
            <H4 className="mb-1.5">Designing for a 4K dealership touchscreen</H4>
            <P>
              A kiosk is not a large phone. Buttons need to be big enough to press from arm’s length, text must be readable from a short distance, and the screen should return to a start state after a period of inactivity so the next visitor begins fresh. Hide anything that requires typing unless it is needed for lead capture.
            </P>
          </div>
        </div>
      </Split>

      <DataTable
        title="Shared pipeline vs target packaging"
        cols={[
          { key: 's', label: 'Shared across both', span: 4 },
          { key: 'w', label: 'Prepared for the website', span: 4 },
          { key: 'k', label: 'Prepared for the kiosk', span: 4 },
        ]}
        rows={pipelineRows}
      />
    </Section>

    <Section>
      <Split
        headAbove
        n="04"
        pill="Floor Lead Capture"
        title="Sales Capture on the Floor"
        intro="A configurator at an event is a lead tool. The goal is that every visitor who builds something leaves a trace your team can follow."
        frame={<Frame src={floorImg} cap="Each configured build saves as structured option data that hands off cleanly to a sales rep" alt="Interactive 3D trailer configurator displaying a custom exterior build" />}
      >
        <div className="space-y-4">
          <UL items={[
            'Build. The visitor configures the product on the booth screen.',
            'Scan. At the end, the screen shows a QR code linked to that exact configuration.',
            'Hand off. The visitor opens it on their phone, or shares their contact details so a rep can reply with the same build attached.',
          ]} />
          <P>
            This works because the configuration is saved as data, not as a screenshot. The same record can open the web version, feed a quote request, or appear in your CRM. Decide before the event who owns the follow up and how fast they reply, because a warm lead cools quickly.
          </P>
        </div>
      </Split>
    </Section>

    <Section>
      <EntryHead n="05" pill="Go-Live Readiness" title="Pre-Event and Showroom Deployment Checklist" />
      <DataTable
        title="Pre-event and showroom deployment checklist"
        cols={[
          { key: 'a', label: 'Area', span: 5 },
          { key: 'c', label: 'Check before you go live', span: 7 },
        ]}
        rows={checklistRows}
      />
    </Section>

    <FaqBlock items={DEALERSHIP_KIOSK_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default DealershipKioskWebVsOfflineArticle;

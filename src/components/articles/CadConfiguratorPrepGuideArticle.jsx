'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Int, Frame, H4, P, UL, EntryHead, DataTable, Delivers, Split, Section, RelatedLinks, FaqBlock, Checklist } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { CAD_PREP_GUIDE_FAQ } from '../../data/cadPrepGuideFaq';

import _heroImg from '../../assets/About-page/technology.webp';
import _heavyImg from '../../assets/About-page/golf-1.webp';
import _sendImg from '../../assets/About-page/golf-3.webp';
import _pipelineImg from '../../assets/About-page/volvo-ui.webp';
import _materialImg from '../../assets/About-page/seat.webp';

const heroImg = getImgSrc(_heroImg);
const heavyImg = getImgSrc(_heavyImg);
const sendImg = getImgSrc(_sendImg);
const pipelineImg = getImgSrc(_pipelineImg);
const materialImg = getImgSrc(_materialImg);

const formatRows = [
  { f: 'STEP', c: 'Exact geometry in a neutral format that most CAD tools can open', n: 'The best first file to send. Tell us the units and which version is current.' },
  { f: 'IGES', c: 'Exact surfaces, an older neutral format', n: 'Works, but can lose structure and color. Send STEP as well if you can.' },
  { f: 'SolidWorks (part or assembly)', c: 'Native geometry, part names, hierarchy, and materials', n: 'Useful for checking structure. Send alongside STEP, not instead of it.' },
  { f: 'Rhino', c: 'Surface and mesh models, common in design studios', n: 'Good for styling surfaces. Tell us if the model is a design concept or the final product.' },
  { f: 'OBJ', c: 'A triangle mesh with no exact surfaces', n: 'Fast to use, but the detail is already fixed. Say how it was made.' },
];

const pipelineRows = [
  { t: 'How it runs', w: 'On the buyer’s device, in the browser', u: 'On a cloud GPU, streamed as video to the buyer' },
  { t: 'File weight', w: 'Lightweight. We aim for payloads under 2 MB where the product allows it', u: 'Heavy assets are fine, since rendering happens in the cloud' },
  { t: 'Hosting cost', w: 'No GPU bill per session', u: 'Cloud GPU cost, per minute or as a fixed plan' },
  { t: 'Best for', w: 'Most products, mobile first catalogs, fast load', u: 'Very complex assemblies and high end visuals, including Nanite geometry and ray traced lighting' },
  { t: 'Trade off', w: 'Less visual headroom, and a dependence on the buyer’s hardware', u: 'Ongoing hosting cost and a limit on simultaneous users' },
];

const pitfallRows = [
  { p: 'Hidden internal parts left in', w: 'Longer loads and wasted memory', a: 'Flag internal hardware before scoping so it can be removed or hidden.' },
  { p: 'Overly dense or uneven meshes', w: 'Slow frame rates on phones', a: 'Plan for retopology of the visible surfaces, and decide which areas need detail.' },
  { p: 'Unclear materials', w: 'Colors and finishes that do not match the real product', a: 'Send reference photos and finish names, not only the CAD.' },
  { p: 'Part names that do not match options', w: 'Extra mapping work for every option', a: 'Share your option list so parts can be grouped the way a buyer chooses them.' },
  { p: 'Several CAD versions in circulation', w: 'The build starts from a file that later changes', a: 'Name one file as the source of truth, and say who approves changes.' },
];

const checklistRows = [
  'We know which CAD file is the source of truth, and in which format.',
  'We have STEP files, and native files if possible.',
  'We know the units and scale of each file.',
  'We have a list of the options a buyer can choose, and the rules between them.',
  'We have flagged internal hardware and parts that should not be shown.',
  'We have reference photos or renders for finishes and colors.',
  'We know which devices and countries matter most.',
  'We know what must stay confidential, and we have an NDA in place.',
  'We know who approves changes to the CAD during the project.',
  'We have asked each vendor how they price CAD preparation and hosting.',
];

const RELATED = [
  { href: '/blog/cad-to-webgl-optimization-2027', label: 'CAD to WebGL Optimization in 2027' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const CadConfiguratorPrepGuideArticle = () => (
  <ArticleShell
    trackId="cad-prep-guide"
    titleAccent="CAD to Configurator Prep Guide:"
    titleRest="How Manufacturers Turn STEP and SolidWorks Files Into Fast 3D Web Builds (2027)"
    subtitle="What to send, what to strip, and how to pick an engine before you issue an RFP"
    byline="By Elipse Studio · December 30, 2026"
    meta="Reading time: 8 minutes · Category: WebGL Engineering, 3D Configurators"
    heroImg={heroImg}
    heroAlt="Clean 3D model of a white off road vehicle on a light studio background"
    marquee={['STEP Files', '✦', 'SolidWorks', '✦', 'WebGL', '✦', 'Unreal Engine 5', '✦']}
    tldrLabel="TL;DR"
    tldr="Engineering CAD is built to manufacture a product, not to display it in a browser. It has to be converted, reduced, and cleaned before it can run fast on a phone."
    tldrExtra={
      <UL items={[
        'Send STEP first, add the native file if you have it, flag the parts nobody will ever see, and tell us your NDA needs before files change hands.',
        'Your CAD complexity helps decide the engine: lightweight browser native WebGL or PlayCanvas for most products, Unreal Engine 5 Pixel Streaming when the visuals justify cloud GPU hosting.',
        'Use the readiness checklist near the end before you send an RFP. Clean files shorten the schedule and lower the cost.',
      ]} />
    }
    snapshotLabel="Typical planning ranges, not quotes"
    stats={[
      { v: '4 to 8', l: 'WebGL Weeks', s: 'Browser native build' },
      { v: '6 to 12', l: 'UE5 Weeks', s: 'Unreal Engine 5 build' },
      { v: '2 MB', l: 'Payload aim', s: 'Where the product allows it' },
      { v: '10', l: 'Checks', s: 'Before you send an RFP' },
    ]}
    ctaTitle="Next Step: Send Us Your CAD Questions"
    ctaBody="If your CAD is not perfect, that is normal. Send us what you have under an NDA and the option list you want, and we will tell you what needs preparing, which engine we would use, and what a realistic schedule looks like."
    ctaBody2={<><Int href="/contact">Contact Elipse Studio</Int> to scope your project.</>}
    footerLine="Elipse Studio builds 3D product configurators with WebGL and Unreal Engine 5."
  >
    <Section>
      <Split
        headAbove
        n="01"
        pill="The Problem"
        title="Why Raw Manufacturing CAD Slows Browsers Down"
        intro={<>CAD tools such as SolidWorks describe a product with exact mathematical surfaces. That is what a factory needs, because it can cut metal to those surfaces. A browser or a game engine works differently. It draws triangles, and it has to draw them many times per second on whatever device the buyer holds.</>}
        frame={<Frame src={heavyImg} cap="One product carries far more parts than a buyer ever needs to see" alt="3D model of a teal golf cart rendered on grass" />}
      >
        <P className="mb-4">Three things make raw CAD heavy for real time use.</P>
        <div className="space-y-4">
        <div>
          <H4 className="mb-1.5">Exact surfaces become very large meshes</H4>
          <P>A STEP file stores curved surfaces precisely. Turning those surfaces into triangles that look smooth can produce far more geometry than a phone can draw comfortably.</P>
        </div>
        <div>
          <H4 className="mb-1.5">Internal hardware nobody sees</H4>
          <P>Fasteners, wiring, brackets, and inner housings are essential for manufacturing. A buyer who is choosing a color or a trim will never see them, but they still cost memory and load time unless someone removes them.</P>
        </div>
        <div>
          <H4 className="mb-1.5">Assembly structure built for engineers</H4>
          <P>Part names, hierarchy, and materials are set up for a bill of materials, not for a configurator. Someone has to map them to the options a buyer can change.</P>
        </div>
        <P>
          This is why optimization is about half the build. We cover the optimization steps themselves in our <Int href="/blog/cad-to-webgl-optimization-2027">guide to CAD to WebGL optimization</Int>. This post is the planning view: what to prepare and what to ask before you issue an RFP.
        </P>
        </div>
      </Split>
    </Section>

    <Section>
      <Split
        headAbove
        n="02"
        pill="Scoping"
        title="What to Send, and What to Strip, Before Scoping"
        intro={<>You do not need perfect files to get a useful estimate. You do need to tell us what you have. This table shows the common formats and how we treat them.</>}
        frame={<Frame src={sendImg} cap="Your option list becomes the choices a buyer sees on screen" alt="3D golf cart configurator showing a model selection panel" />}
      >
        <div className="space-y-4">
        <div>
          <H4 className="mb-1.5">What to send</H4>
          <UL items={[
              'The main assembly and any variants that a buyer can choose between.',
              'Reference photos or renders, so we can match finishes and colors.',
              'A list of the options you want in the configurator, such as colors, materials, sizes, and add-ons.',
              'Any rules that limit combinations, for example "this trim only comes with this wheel".',
              'The target devices and the countries you sell in.',
            ]} />
        </div>
        <div>
          <H4 className="mb-1.5">What to flag or strip</H4>
          <UL items={[
              'Internal hardware and hidden parts that no buyer will see.',
              'Sub assemblies you do not sell or want to show.',
              'Features that exist only for manufacturing, such as tooling marks and tolerance details.',
              'Anything that is proprietary and not meant to leave your team. Tell us before files are shared, and we will agree what is sent.',
            ]} />
        </div>
        </div>
      </Split>
      <DataTable title="CAD formats" cols={[{ key: 'f', label: 'Format', span: 3 }, { key: 'c', label: 'What it carries', span: 4 }, { key: 'n', label: 'Notes for scoping', span: 5 }]} rows={formatRows} />
      <Delivers label="How we handle proprietary CAD">
        Manufacturers are right to be careful with engineering files. We work under a mutual NDA that is signed before any CAD is shared. We ask where files will be stored, who needs access, and what should be removed before they leave your network. You should expect the same answers, in writing, from any vendor you consider.
      </Delivers>
    </Section>

    <Section>
      <Split
        align="items-center"
        frameClassName=""
        n="03"
        pill="Engine Choice"
        title="Choosing the Right Pipeline for Your CAD"
        intro={<>Your CAD complexity is one of the inputs to the engine choice. It is not the only one, because audience, device mix, and budget matter too. This table shows how the two pipelines we build in compare.</>}
        frame={<Frame src={pipelineImg} cap="Browser builds run on the buyer’s device, streamed builds on a cloud GPU" alt="Volvo S90 configurator with exterior colour options in a mountain scene" />}
      >
        <P>
          Our <Int href="/services/3d-product-configurators">3D product configurator service page</Int> explains how we build in both.
        </P>
      <Delivers label="A simple way to think about it">
        If the product can be simplified without losing what makes it special, browser native WebGL is usually the faster and cheaper path. If the product only looks right with very high detail or ray traced lighting, Unreal Engine 5 Pixel Streaming can justify its running cost. Because the engine choice changes the hosting bill, read the cost side before you decide.
      </Delivers>
      </Split>
      <DataTable title="Pipeline comparison" cols={[{ key: 't', label: 'Topic', span: 2 }, { key: 'w', label: 'Browser native WebGL or PlayCanvas', span: 5 }, { key: 'u', label: 'Unreal Engine 5 Pixel Streaming', span: 5 }]} rows={pipelineRows} />
    </Section>

    <Section>
      <Split
        align="items-center"
        frameClassName=""
        n="04"
        pill="Timeline and Cost"
        title="How Clean CAD Shortens Timelines and Trims Cost"
        intro={<>Build time depends on scope, the number of options, integration work, and how ready the CAD is. As typical ranges, a browser native WebGL build takes about 4 to 8 weeks, and an Unreal Engine 5 build about 6 to 12 weeks. These are planning ranges, not quotes. Clean CAD moves a project toward the shorter end, and messy CAD pushes it toward the longer end.</>}
        frame={<Frame src={materialImg} cap="Finish names and reference photos keep materials true to the product" alt="3D car seat configurator with a red leather seat and material options" />}
      >
        <P className="mb-4">The pitfalls we catch most often are easy to avoid if you know about them early.</P>
        <P>
          If you want a cost view of the full build, send us the files and the option list. We can tell you how much of the effort is CAD preparation and how much is the configurator itself, so you can compare it fairly with other bids.
        </P>
      </Split>
      <DataTable title="Common pitfalls" cols={[{ key: 'p', label: 'Pitfall', span: 3 }, { key: 'w', label: 'What goes wrong', span: 4 }, { key: 'a', label: 'How to avoid it', span: 5 }]} rows={pitfallRows} />
    </Section>

    <Section>
      <div className="text-center">
      <EntryHead n="05" pill="Before Your RFP" title="Pre-RFP CAD Readiness Checklist">
        <P>
          Use this before you send files or issue an RFP. Tick each item you can answer.
        </P>
      </EntryHead>
      </div>
      <Checklist title="CAD readiness" items={checklistRows} />
    </Section>

    <FaqBlock items={CAD_PREP_GUIDE_FAQ} />
    <RelatedLinks centered links={RELATED} />
  </ArticleShell>
);

export default CadConfiguratorPrepGuideArticle;

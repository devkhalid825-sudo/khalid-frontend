'use client';

// Small presentational helpers shared by the 2027 pricing / product-visual guides.
import React, { useId, useState } from 'react';
import Link from 'next/link';
import { FiCheck, FiPlus, FiZap } from 'react-icons/fi';

export const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-zinc-900 hover:text-[#2563EB]">
    {children}
  </a>
);

export const Int = ({ href, children }) => (
  <Link href={href} className="underline font-semibold text-zinc-900 hover:text-[#2563EB]">
    {children}
  </Link>
);

export const Frame = ({ src, cap, alt, position }) => (
  <div className="flex flex-col gap-2.5 w-full">
    <figure className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-100 border border-zinc-200 shadow-sm w-full">
      <img alt={alt || cap || 'Interactive 3D work by Elipse Studio'} src={src} loading="lazy" decoding="async" className="w-full h-full object-cover" style={position ? { objectPosition: position } : undefined} />
    </figure>
    {cap && <p className="font-serif italic text-xs sm:text-sm text-zinc-500 text-center sm:text-left">{cap}</p>}
  </div>
);

export const EntryNumber = ({ n }) => (
  <div className="font-serif font-extrabold text-4xl sm:text-5xl md:text-6xl leading-none [color:transparent] [-webkit-text-stroke:1.5px_rgba(23,30,66,0.35)] select-none mb-3">
    {n}
  </div>
);

export const Delivers = ({ label = 'The Elipse Approach', children }) => (
  <div className="rounded-none p-5 sm:p-6 shadow-sm mt-5 border border-zinc-300 border-l-4 border-l-[#3558D4]" style={{ backgroundColor: '#F4F7FF' }}>
    <div className="flex items-center gap-2.5 font-bold font-sans text-xs sm:text-sm uppercase tracking-wider mb-2" style={{ color: '#0F172A' }}>
      <FiZap className="text-sm sm:text-base shrink-0" style={{ color: '#2563EB' }} />
      <span style={{ color: '#0F172A' }}>{label}</span>
    </div>
    <p className="text-xs sm:text-sm md:text-base leading-relaxed font-sans" style={{ color: '#334155' }}>{children}</p>
  </div>
);

export const Pill = ({ children }) => (
  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-zinc-100 text-zinc-900 border border-zinc-300 mb-2">
    {children}
  </div>
);

export const Stat = ({ v, l, s }) => (
  <div className="bg-white border border-zinc-300 rounded-none p-4 text-center shadow-sm flex flex-col items-center justify-center">
    <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">{v}</div>
    <p className="text-[11px] sm:text-xs uppercase font-bold text-zinc-700 mt-1">{l}</p>
    {s && <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-1">{s}</p>}
  </div>
);

export const H4 = ({ children, className = '' }) => (
  <h4 className={`font-bold text-sm sm:text-base text-zinc-900 mb-3 ${className}`}>{children}</h4>
);

export const P = ({ children, className = '' }) => (
  <p className={`text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed ${className}`}>{children}</p>
);

export const UL = ({ items }) => (
  <ul className="list-disc pl-5 space-y-2 text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed">
    {items.map((it, i) => <li key={i}>{it}</li>)}
  </ul>
);

export const EntryHead = ({ n, pill, title, children, className = 'mb-6' }) => (
  <div className={className}>
    {n && <EntryNumber n={n} />}
    <Pill>{pill}</Pill>
    <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-3">{title}</h3>
    {children}
  </div>
);

// Static class maps so Tailwind picks up every span used.
const md = { 1: 'md:col-span-1', 2: 'md:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7' };
const sp = { 1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7' };

/** cols: [{ key, label, span, strong? }]. Spans must sum to 12. */
export const DataTable = ({ title, cols, rows }) => (
  <div className="w-full overflow-hidden border border-zinc-300 bg-white shadow-sm my-4">
    <div className="hidden md:grid grid-cols-12 gap-x-4 px-5 py-4 items-center text-xs font-mono font-bold uppercase tracking-wider" style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1' }}>
      {cols.map((c, i) => (
        <div key={c.key} className={sp[c.span]} style={{ color: i === 0 || c.strong ? '#0F172A' : '#475569' }}>{c.label}</div>
      ))}
    </div>
    <div className="md:hidden px-4 py-3 text-[11px] font-mono font-bold uppercase tracking-wider" style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1', color: '#0F172A' }}>
      {title}
    </div>
    <div className="divide-y divide-zinc-200 font-sans text-xs sm:text-sm">
      {rows.map((row, ri) => (
        <div key={ri} className="grid grid-cols-1 md:grid-cols-12 gap-y-1.5 md:gap-x-4 px-5 py-4 items-start hover:bg-zinc-50/80 transition-colors">
          {cols.map((c, i) => (
            <div key={c.key} className={`${md[c.span]} leading-relaxed ${i === 0 ? 'font-bold text-zinc-900 text-sm' : c.strong ? 'font-semibold text-zinc-900' : 'text-zinc-600'}`}>
              {i > 0 && <span className="md:hidden font-semibold text-zinc-500">{c.label}: </span>}
              {row[c.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const Split = ({ n, pill, title, intro, frame, children, align = 'items-start', frameClassName = 'md:pt-6', headAbove = false }) => (headAbove ? (
  // Heading on its own row, with the body copy and image aligned cleanly right beneath it.
  <div className="mb-8">
    <EntryHead n={n} pill={pill} title={title} className="mb-2" />
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 ${align}`}>
      <div>
        <P className="mb-4">{intro}</P>
        {children}
      </div>
      <div>{frame}</div>
    </div>
  </div>
) : (
  <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mb-8 ${align}`}>
    <div>
      <EntryHead n={n} pill={pill} title={title}>
        <P>{intro}</P>
      </EntryHead>
      {children}
    </div>
    <div className={frameClassName}>{frame}</div>
  </div>
));

export const Section = ({ children }) => (
  <article className="py-10 sm:py-14 border-b border-zinc-200">{children}</article>
);

export const RelatedLinks = ({ links, centered = false }) => (
  <Section>
    <div className={centered ? 'text-center' : ''}>
    <Pill>Related Work</Pill>
    <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">Explore Elipse Studio 3D Work</h3>
    </div>
    <div className={`flex gap-2.5 sm:gap-3 ${centered ? 'flex-col sm:flex-row sm:flex-wrap sm:justify-center' : 'flex-wrap'}`}>
      {links.map((item) => (
        <Link key={item.href} href={item.href} className="text-center px-4 py-2 rounded-full border border-zinc-300 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-400 text-xs sm:text-sm font-medium text-zinc-800 transition-colors">
          {item.label}
        </Link>
      ))}
    </div>
  </Section>
);

/** Tickable list with a progress count. Ticks last only while the page is open. */
export const Checklist = ({ title, items }) => {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  return (
    <div className="max-w-4xl mx-auto my-4 rounded-2xl border border-zinc-300 bg-white shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-zinc-200 bg-zinc-50">
        <div className="flex items-center justify-between gap-4 mb-3">
          <p className="font-bold text-sm sm:text-base text-zinc-900">{title}</p>
          <p className="text-xs sm:text-sm font-semibold text-zinc-600 whitespace-nowrap" aria-live="polite">{done.length} / {items.length} ready</p>
        </div>
        <div className="h-1.5 rounded-full bg-zinc-200 overflow-hidden">
          <div className="h-full rounded-full bg-[#3558D4] transition-all duration-300" style={{ width: `${(done.length / items.length) * 100}%` }} />
        </div>
      </div>
      <ul className="divide-y divide-zinc-200">
        {items.map((item, i) => {
          const on = done.includes(i);
          return (
            <li key={item}>
              <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(i)} className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 text-left cursor-pointer hover:bg-zinc-50 transition-colors">
                <span aria-hidden="true" className={`shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${on ? 'bg-[#3558D4] border-[#3558D4]' : 'bg-white border-zinc-400'}`}>
                  {on && <FiCheck className="text-sm" style={{ color: '#FFFFFF' }} />}
                </span>
                <span className={`text-xs sm:text-sm md:text-base leading-relaxed ${on ? 'text-zinc-500' : 'text-zinc-900'}`}>{item}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const FaqItem = ({ q, a, isOpen, onToggle }) => {
  const id = useId();
  return (
    <div>
      <h4>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={isOpen}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]"
        >
          <span className={`font-semibold text-sm sm:text-base md:text-lg transition-colors duration-300 ${isOpen ? 'text-[#2563EB]' : 'text-zinc-900 group-hover:text-[#2563EB]'}`}>{q}</span>
          <FiPlus aria-hidden="true" className={`shrink-0 text-xl text-[#2563EB] transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`} />
        </button>
      </h4>
      {/* Closed answers stay in the HTML so search engines still read them. */}
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!isOpen}
        className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <P className="pb-5 pr-8">{a}</P>
        </div>
      </div>
    </div>
  );
};

export const FaqBlock = ({ items }) => {
  const [open, setOpen] = useState(0);
  return (
    <Section>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <Pill>FAQ</Pill>
          <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight">Frequently Asked Questions</h3>
        </div>
        <div className="border-y border-zinc-200 divide-y divide-zinc-200">
          {items.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </Section>
  );
};

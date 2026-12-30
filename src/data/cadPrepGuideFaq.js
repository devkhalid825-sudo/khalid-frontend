// FAQ for the CAD to configurator prep guide. Shared by the article
// component and the FAQPage JSON-LD in app/blog/[...slug]/page.jsx.
export const CAD_PREP_GUIDE_FAQ = [
  {
    q: 'Can a STEP file go straight into a 3D configurator?',
    a: 'Not as it is. A STEP file describes exact engineering surfaces, while a browser or game engine draws triangles. The file has to be converted, reduced, and cleaned first. How much work that takes depends on how many parts the assembly has and how much internal hardware it carries.',
  },
  {
    q: 'Which CAD formats should we send for a 3D configurator?',
    a: 'Send the neutral format first, usually STEP, because almost every tool can open it. If you can, also send the native file, such as a SolidWorks part or assembly, so the team can check names, materials, and structure. IGES, Rhino, and OBJ files are useful when they are all you have. Tell us which file is the source of truth if you have more than one version.',
  },
  {
    q: 'Do we need to remove internal parts before sending CAD?',
    a: 'You do not have to, but you can save time by flagging them. Screws, wiring, and internal brackets that a buyer will never see add weight without adding value. If you also have IP you do not want shared, say so before files change hands, and we agree on what is sent under the NDA.',
  },
  {
    q: 'How long does a configurator build take once the CAD is ready?',
    a: 'As a typical range, a browser native WebGL build takes about 4 to 8 weeks and an Unreal Engine 5 build about 6 to 12 weeks. Both depend on scope, number of options, integration work, and how clean the CAD is. Clean files shorten the range, and messy files stretch it.',
  },
  {
    q: 'How is proprietary CAD protected?',
    a: 'We work under a mutual NDA signed before any files are shared. Ask every vendor the same question and get the answer in writing, including where files are stored and who can open them.',
  },
];

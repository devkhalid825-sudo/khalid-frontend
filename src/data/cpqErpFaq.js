// Shared between CpqErpIntegrationArticle (visible FAQ) and
// blog/[...slug]/page.jsx (FAQPage JSON-LD) so both stay identical.
export const CPQ_ERP_FAQ = [
  {
    q: 'What is 3D configurator CPQ integration?',
    a: 'It is the connection between what a buyer builds on screen and the systems that price and approve it. The configurator sends the chosen options to a pricing or quoting system, receives a valid price and a list of parts, and shows or sends the result. Without it, a person has to re-enter the build by hand.',
  },
  {
    q: 'Does a 3D configurator need to connect to our ERP?',
    a: 'Not always. A small catalog with stable prices can run on a rule table maintained by your team. Once prices, stock, or dealer terms change often, a live link to the ERP or CPQ system is safer, because the configurator then shows the same numbers your sales team sees.',
  },
  {
    q: 'What drives the cost of integrating a configurator with CPQ or ERP?',
    a: 'Mostly the number of systems involved, how clean your product data is, how many rules constrain valid combinations, and how many price tiers you serve. The 3D work is often the smaller part. Ask every vendor to scope the data and rules work separately from the visual build.',
  },
  {
    q: 'How do we stop buyers from choosing parts that do not fit together?',
    a: 'Store the compatibility rules as data, with one owner, and have the configurator check them on every change. Show buyers only valid options, or explain why an option is unavailable. Test the rules with your engineering team before launch, not after.',
  },
  {
    q: 'Can the configurator produce a quote or spec sheet automatically?',
    a: 'Yes. Once the build maps to part numbers and prices, the system can generate a PDF spec sheet or send a quote request to your sales team or CRM with the full configuration attached. Decide in advance who receives it and what happens next.',
  },
];

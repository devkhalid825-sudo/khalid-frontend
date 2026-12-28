// FAQ for the 3D configurator payback period guide. Shared by the article
// component and the FAQPage JSON-LD in app/blog/[...slug]/page.jsx.
export const PAYBACK_PERIOD_FAQ = [
  {
    q: 'How do you calculate 3D product configurator ROI?',
    a: 'Add up the yearly gain from three levers: extra margin from a higher conversion rate, money saved on fewer returns, and engineering hours saved on quotes. Subtract the yearly run cost, then divide the build cost by the monthly net gain to get the payback period. Use your own baseline numbers, not industry averages.',
  },
  {
    q: 'What conversion lift should we plan for?',
    a: 'We do not promise a lift, because it depends on your product, traffic, and how well the configurator is built. For a budget case, use a conservative figure and show the baseline and strong cases next to it. Then test on one product line first and replace the assumption with a measured number.',
  },
  {
    q: 'Can a 3D configurator really reduce returns?',
    a: 'It can reduce returns caused by wrong choices or a mismatch between expectation and product, such as the wrong size, finish, or option. It will not change returns that come from other causes, such as damage in shipping. Look at your own return reasons before you count this lever.',
  },
  {
    q: 'How long does a configurator take to pay back?',
    a: 'In our illustrative model the payback ranges from under half a year to nearly two years, depending on how strong the gains are. Your number depends on your volume, margin, and build cost. Treat the first three months after launch as a ramp, not full speed.',
  },
  {
    q: 'Does this apply to B2B sales as well?',
    a: 'Yes. In B2B the third lever often matters most: fewer engineering hours per quote and fewer wrong orders. If you sell complex products to businesses, the same formula works. You replace the retail conversion lever with quote to order conversion and use your own deal values.',
  },
];

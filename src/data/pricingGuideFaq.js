// FAQ for the 3D configurator pricing guide. Shared by the article component
// and the FAQPage JSON-LD in app/blog/[...slug]/page.jsx so the two never drift.
export const PRICING_GUIDE_FAQ = [
  {
    q: 'How much does a custom 3D product configurator cost in 2027?',
    a: 'In our scoping work, a production WebGL configurator typically falls between $45,000 and $90,000, and an Unreal Engine 5 Pixel Streaming build between $85,000 and $180,000. The spread comes mostly from variant count, source geometry quality, and integrations. Recurring costs are the bigger difference: a WebGL build usually runs on a few hundred dollars a year in hosting, while streaming adds GPU or concurrency fees every month.',
  },
  {
    q: 'Is Unreal Engine 5 Pixel Streaming worth the extra cost over WebGL?',
    a: 'Only when photorealism changes the purchase decision. Automotive, RV, and architectural buyers who judge paint, glass, and interior lighting often need it. Furniture, packaging, and modular hardware buyers rarely do. We suggest rendering one hero configuration both ways and asking real buyers whether they can tell the difference before you commit to streaming fees.',
  },
  {
    q: 'What does Pixel Streaming hosting cost at 10,000 sessions a month?',
    a: 'It depends on how your provider bills. With 4 minute sessions and 5 peak concurrent users, we model about EUR 234 a month on a flat concurrency plan, roughly $670 to $1,340 a month in raw GPU time on self-managed AWS g5.xlarge instances if capacity is well utilised (about $3,670 if five GPUs run around the clock) plus data transfer, and about $4,000 a month on a plan billed at $0.10 per minute.',
  },
  {
    q: 'How long does a fixed-milestone pilot take, and what do we own at the end?',
    a: 'A pilot covering one product family and 10 to 20 variants usually takes 6 to 8 weeks across four gated milestones. You own the source code, the 3D assets, and the hosting accounts in your name, so you can take the work to any team after any milestone.',
  },
];

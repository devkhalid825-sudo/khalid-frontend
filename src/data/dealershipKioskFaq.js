// Shared between DealershipKioskWebVsOfflineArticle (visible FAQ) and
// blog/[...slug]/page.jsx (FAQPage JSON-LD) so both stay identical.
export const DEALERSHIP_KIOSK_FAQ = [
  {
    q: 'What is a 3D configurator for dealerships?',
    a: 'It is an interactive tool that lets a shopper build a product on screen, such as a vehicle, trailer, boat, or machine, by choosing options and seeing the result in 3D. At a dealership it runs on the website, on a showroom touchscreen, or both, and it can pass the finished build to a sales rep.',
  },
  {
    q: 'Should a trade show configurator run in the browser or offline?',
    a: 'If the booth network is unreliable or you need the highest visual quality, an offline kiosk is the safer choice because it does not depend on the internet. A browser version is easier to share and update. Many teams run an offline kiosk at the event and the browser version on the website, built from the same assets.',
  },
  {
    q: 'Can one 3D build serve both the website and a showroom kiosk?',
    a: 'Yes, in most cases. The model, materials, and configuration rules can be shared, and each deployment is packaged for its target. The website version is optimized for download size and the kiosk version for fidelity and a fixed screen. Plan for both from the start so the shared assets are prepared once.',
  },
  {
    q: 'What does a dealership or showroom configurator cost?',
    a: 'It depends on the number of products and options, the visual quality you need, the deployment targets, and how much business logic sits behind it. We do not quote a single number because the range is wide. Our pricing guide explains the main drivers, and a short scoping call turns them into a real estimate.',
  },
  {
    q: 'How do we capture leads from a kiosk at an event?',
    a: 'Let the visitor build their spec on the booth screen, then show a QR code that opens the same configuration on their phone or sends it to a rep. The visitor leaves with their build, and your team gets the exact options to follow up on. Decide in advance who receives the lead and how quickly they reply.',
  },
];

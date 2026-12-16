// FAQ for the 2027 CAD to WebGL optimization guide. Shared by the article
// component and the FAQPage JSON-LD in app/blog/[...slug]/page.jsx.
export const CAD_WEBGL_2027_FAQ = [
  {
    q: 'How small can a 500MB CAD file get for a browser configurator?',
    a: 'There is no fixed ratio, because it depends on part count, hidden internals, and how much surface detail can be baked into textures. On industrial assemblies we aim for a first visible shell of about 3 MB and a full configurator of roughly 15 to 25 MB streamed in stages. The raw STEP file is never shipped. We tessellate it, remove what a buyer can never see, retopologize the visible shell, bake detail into maps, and then compress.',
  },
  {
    q: 'Should I use Draco or Meshopt compression for a 3D configurator?',
    a: 'For most configurators we default to Meshopt with KTX2 textures, because Meshopt decodes much faster on mobile CPUs, has a small decoder, and handles animation and morph data. Draco can produce slightly smaller files on static geometry, so it is worth testing when download size is the only constraint, such as a single large model on slow networks. We benchmark both on your actual files before committing.',
  },
  {
    q: 'Will optimization change how my product looks or its dimensions?',
    a: 'The browser model is a visual asset, not an engineering record, so your CAD file stays the source of truth. We keep silhouettes and key dimensions within an agreed tolerance and bake fine surface detail into normal and ambient occlusion maps. We review hero parts against your CAD reference before sign-off, and we flag any part where a visual shortcut could mislead a buyer.',
  },
  {
    q: 'When should we switch from WebGL to Unreal Engine 5 Pixel Streaming?',
    a: 'As a rule of thumb, we recommend Pixel Streaming when a fully optimized model still needs well over 2 million visible triangles, when the brand requires real-time ray-traced reflections or Nanite-class detail, or when the target devices cannot hold the mobile budget at the fidelity you need. Streaming adds GPU hosting cost per concurrent session and network latency, so we model that cost before we recommend it.',
  },
];

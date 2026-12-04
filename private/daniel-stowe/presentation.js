const images = {
  orchard: 'A timber pavilion at the end of a curving garden path',
  gateway: 'A flowering timber arch opening onto a garden path',
  pavilion: 'A small planted pavilion with seating beside a family on the lawn',
  gathering: 'An audience gathered beneath a flowering timber canopy',
  garden: 'A quiet garden path through planted timber arches',
  canopy: 'A visitor looking up through the timber canopy',
  seasons: 'The same open-air pavilion in spring, summer, autumn, and winter',
  twilight: 'Warm light falling through a planted pavilion at dusk',
  collage: 'A collage of Bower concepts, from intimate garden shelters to large event structures',
  'stowe-logo': 'Daniel Stowe Conservancy',
};

export const presentationImages = new Set(Object.keys(images));

export function presentation(route) {
  const photo = (name, eager = false) => `<img src="${route}?image=${name}" alt="${images[name]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bower × Daniel Stowe Conservancy</title>
  <link rel="icon" href="/favicon.svg">
  <style>
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; background: #f3efe4; color: #223129; font: 1rem/1.5 system-ui, sans-serif; }
    h1, h2 { margin: 0; font: 400 clamp(2.7rem, 6.6vw, 7.25rem)/.98 Georgia, serif; letter-spacing: -.055em; text-wrap: balance; }
    h2 { font-size: clamp(2.6rem, 5.3vw, 5.4rem); }
    p { margin: 0; }
    a { color: inherit; }
    img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .cover { position: relative; display: grid; align-content: space-between; min-height: 100vh; min-height: 100dvh; isolation: isolate;
      padding: clamp(1.35rem, 5vw, 5rem); color: #fffdf3; background: #24352c; }
    .cover img, .cover::before { position: absolute; inset: 0; z-index: -2; }
    .cover img { object-position: 55% center; }
    .cover::before { content: ''; z-index: -1; background: linear-gradient(180deg, #14201889, transparent 33%, #111c14d9); }
    .brand, .label { font-size: .76rem; letter-spacing: .14em; text-transform: uppercase; font-weight: 650; }
    .cover h1 { max-width: 12ch; margin: .65rem 0 1.75rem; }
    .cover a { display: inline-block; padding: .65rem 1rem; border: 1px solid #fffdf3a6; text-decoration: none; }
    .cover a:hover { background: #fffdf3; color: #223129; }
    .sequence { width: min(100%, 100rem); margin: auto; padding: clamp(1.35rem, 5vw, 5rem); }
    .sequence section + section { margin-top: clamp(3.5rem, 9vw, 9rem); }
    .sequence h2 { margin: 0 0 1.1rem; }
    .scales { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(.65rem, 1.7vw, 1.5rem); }
    figure { margin: 0; }
    figcaption { margin-top: .45rem; font-size: .85rem; }
    .scales img { aspect-ratio: 1.55; height: auto; }
    .scales .wide { grid-column: 1 / -1; }
    .scales .wide img { aspect-ratio: 2.05; }
    .pair { display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(.65rem, 1.7vw, 1.5rem); }
    .pair img { aspect-ratio: 1.25; }
    .seasons img { height: auto; }
    .closing { background: #223129; color: #fffdf3; }
    .closing h2 { max-width: 20ch; padding: clamp(2rem, 6vw, 6rem) clamp(1.35rem, 5vw, 5rem); }
    .closing img { height: auto; }
    footer { padding: clamp(3rem, 8vw, 7rem) 1.35rem; background: #223129; color: #fffdf3; text-align: center; }
    .partner-logos { --stowe-width: clamp(3.5rem, 9vw, 6rem); display: flex; justify-content: center;
      align-items: center; gap: clamp(1.5rem, 5vw, 4rem); margin-bottom: clamp(2.25rem, 5vw, 4rem); }
    .partner-logos img { width: var(--stowe-width); height: auto; }
    .partner-logos .bower-logo { width: calc(2 * var(--stowe-width)); filter: brightness(0) invert(1); }
    .footer-cta { display: inline-block; margin-top: 1.4rem; padding: .65rem 1rem; border: 1px solid #fffdf3a6;
      text-decoration: none; }
    .footer-cta:hover { background: #fffdf3; color: #223129; }
    @media (max-width: 640px) {
      .cover img { object-position: 46% center; }
      .scales .wide img { aspect-ratio: 1.15; }
      .pair, .scales { grid-template-columns: 1fr; }
      .pair img { aspect-ratio: 1.45; }
    }
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  </style>
</head>
<body>
  <main>
    <header class="cover">
      ${photo('orchard', true)}
      <p class="brand">Bower × Daniel Stowe Conservancy</p>
      <div>
        <p class="label">Concept study</p>
        <h1>A garden that gathers.</h1>
        <a href="#concepts">Explore concepts <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <div class="sequence" id="concepts">
      <section aria-labelledby="scale-heading">
        <h2 id="scale-heading">From a quiet seat to a full audience.</h2>
        <div class="scales">
          <figure>${photo('gateway')}<figcaption>Garden gateway</figcaption></figure>
          <figure>${photo('garden')}<figcaption>Garden shelter</figcaption></figure>
          <figure>${photo('pavilion')}<figcaption>Small pavilion</figcaption></figure>
          <figure class="wide">${photo('gathering')}<figcaption>Open-air performance venue</figcaption></figure>
        </div>
      </section>
      <section class="seasons" aria-labelledby="season-heading">
        <h2 id="season-heading">Through the seasons.</h2>
        ${photo('seasons')}
      </section>
      <section class="pair" aria-label="Inside the canopy">
        ${photo('canopy')}${photo('twilight')}
      </section>
    </div>
    <section class="closing" aria-labelledby="closing-heading">
      <h2 id="closing-heading">A new way of building, started by the Daniel Stowe Conservancy.</h2>
      ${photo('collage')}
    </section>
  </main>
  <footer>
    <div class="partner-logos">
      <img class="bower-logo" src="/assets/brand/bower-logo-evergreen-horizontal-transparent.png" alt="Bower" loading="lazy">
      ${photo('stowe-logo')}
    </div>
    <h2>What starts at Stowe?</h2>
    <a class="footer-cta" href="mailto:contact@bowerbuild.org?subject=Daniel%20Stowe%20Conservancy">Let’s build it together</a>
  </footer>
</body>
</html>`;
}

# Bower DesignX V10 production handoff

On November 24, 2026, V10 became the main Bower pitch deck. Use the main link when sharing it.

| Presentation | Slides | Live URL |
| --- | ---: | --- |
| Main pitch deck, V10 | 21 | [https://www.bowerbuild.org/designx](https://www.bowerbuild.org/designx) |
| Versioned V10 link | 21 | [https://www.bowerbuild.org/designx/v10/](https://www.bowerbuild.org/designx/v10/) |
| Previous main deck, V8 | 16 | [https://www.bowerbuild.org/designx/v8/](https://www.bowerbuild.org/designx/v8/) |

## What shipped

- `ac495df` revised the canopy growth sequence, seasonal planting, and sun and shade studies.
- `6dc5706` applied the deck-wide layout and media revisions. Argesta carries the nature material, and Safiro carries technology and controls. Slide 4 keeps the full assembly visible in both projections beside the left control bar. Slide 6 places the season controls on the right and shows the foundations under all three piers. Slides 9 and 10 connect the climbing supports to the planting calendar. Slide 15 asks for a site partner. [Slide-by-slide review](2026-11-20-designx-v10-deck-review.md)
- `8c9fda6` promoted V10 to the main URL and moved the former main presentation to its V8 address. Both versions retain their slide order, slide links, and print views.

## Editing and verification

Edit V10 slides, artwork, and styles under `public/designx/v10/`. If the entry HTML changes, update both `public/designx/index.html` and `public/designx/v10/index.html`. They share the same scripts and assets. The physical V8 entry lives at `public/designx/v8/index.html`.

At release, the production build, TypeScript checks, and 59 targeted tests passed. Browser checks compared each deck's complete slide order against its pre-release version and exercised direct slide links, forward navigation, and print views on the public domain. To print the current deck, open its [21-slide print view](https://www.bowerbuild.org/designx?print=1).

Daniel will direct any further restyling of the seasonal artwork on slide 2.

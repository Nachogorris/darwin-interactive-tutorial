# In the Footsteps of Darwin – Interactive Tutorial

## Research Context

This interactive tutorial was developed as part of the MIS41020 Design Teaming module at University College Dublin.

The associated research examines how first-time players interpret conditional rules through physical game components during tabletop play.

## Purpose

The tutorial explores how interactive onboarding could support first-time players in understanding the game mechanics, turn sequence and scoring conditions of *In the Footsteps of Darwin*.

It is designed to provide an approximately five-minute guided learning experience before engaging with the physical board game.

The prototype complements proposed physical design improvements intended to support rule interpretation throughout gameplay.

## Research Prototype Status

This application is a functional research prototype developed to explore potential improvements to initial rule comprehension.

Its usability, completion time and effectiveness in supporting rule comprehension and subsequent gameplay have not yet been empirically validated. These aspects are intended to be investigated in future studies.

## Access the Interactive Tutorial

Open the live tutorial directly in any desktop or mobile web browser (no installation or account required):

**https://nachogorris.github.io/darwin-interactive-tutorial/**

## Implementation

The tutorial was developed as a zero-dependency static web application using HTML, CSS and vanilla JavaScript:

- `index.html` — Application entry point and spotlight overlay layout.
- `styles.css` — Visual styling, responsive mobile/desktop layout and spotlight transitions.
- `js/rulesData.js` — Official turn geometry, animal/character definitions, all 16 Theory chapters and 5 historical characters.
- `js/svgIcons.js` — Original inline vector SVG icons and specimen illustrations (including the proposed stacked-animal and visible-eye cues).
- `js/tutorialEngine.js` — Interactive onboarding state machine, clockwise movement checks and 5-category scoring calculator.
- `js/app.js` — Progressive scene renderer, anchored spotlight coachmarks and reference modals.

### Dependencies

- No build tools, Node packages or backend server are required.
- Optional external fonts (`Playfair Display`, `Cormorant Garamond` and `DM Sans`) are loaded from Google Fonts with local system serif/sans-serif fallbacks so the application also works offline.

### Running Locally

1. Clone or download the repository (or download the `v1.0.0` release ZIP).
2. **Direct open:** Double-click `index.html` to open the tutorial directly in any modern browser.
3. **Optional local static server:**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## Academic Context

- Institution: University College Dublin
- Module: MIS41020 Design Teaming
- Author: Gorris
- Year: 2026

## Disclaimer

This is an unofficial academic research prototype. It is not affiliated with or endorsed by the original game designers or publisher.

All rights to the original board game and its artwork remain with their respective owners.

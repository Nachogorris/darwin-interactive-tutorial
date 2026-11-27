/* ==========================================================================
   Studio-Grade Victorian Naturalist SVG Art & Iconography
   Inspired directly by In the Footsteps of Darwin (Sorry We Are French)
   Zero OS emojis — 100% crisp scalable vector artwork
   ========================================================================== */

window.DARWIN_ICONS = (function () {
  const svgs = {
    // Detailed wooden HMS Beagle ship with canvas sails & crimson pennant
    beagle: `<svg viewBox="0 0 64 64" class="ico-svg ico-beagle" aria-hidden="true">
      <defs>
        <linearGradient id="hullG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9e6734"/>
          <stop offset="100%" stop-color="#5c3614"/>
        </linearGradient>
        <linearGradient id="sailG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf6"/>
          <stop offset="100%" stop-color="#e7d9bc"/>
        </linearGradient>
      </defs>
      <path d="M10 49 Q22 53 32 49 Q42 53 54 49" fill="none" stroke="#4aa3d8" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
      <path d="M9 41 L55 41 L48 50 L16 50 Z" fill="url(#hullG)" stroke="#3e230b" stroke-width="2" stroke-linejoin="round"/>
      <line x1="14" y1="45" x2="50" y2="45" stroke="#d4a64a" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="25" y1="41" x2="25" y2="11" stroke="#4a2b10" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="39" y1="41" x2="39" y2="16" stroke="#4a2b10" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="9" y1="41" x2="3" y2="33" stroke="#4a2b10" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 13 C36 16 37 26 26 36 Z" fill="url(#sailG)" stroke="#1b365d" stroke-width="1.3"/>
      <path d="M40 18 C49 21 50 29 40 37 Z" fill="url(#sailG)" stroke="#1b365d" stroke-width="1.3"/>
      <path d="M24 17 L11 36 L24 36 Z" fill="url(#sailG)" stroke="#1b365d" stroke-width="1.2"/>
      <path d="M25 9 L35 12 L25 14 Z" fill="#9c242b"/>
    </svg>`,

    // Brass Surveyor Compass
    compass: `<svg viewBox="0 0 28 28" class="ico-svg" aria-hidden="true">
      <circle cx="14" cy="14" r="12" fill="#7c4738" stroke="#d9b263" stroke-width="2"/>
      <circle cx="14" cy="14" r="8.2" fill="#5e3226" stroke="#f5ebd4" stroke-width="1"/>
      <polygon points="14,5 16.5,14 14,23 11.5,14" fill="#fdf8eb"/>
      <polygon points="5,14 14,11.5 23,14 14,16.5" fill="#d9b263"/>
      <circle cx="14" cy="14" r="2" fill="#7c4738" stroke="#fdf8eb" stroke-width="0.8"/>
    </svg>`,

    // Folded Golden Cartographic Chart
    chart: `<svg viewBox="0 0 28 28" class="ico-svg" aria-hidden="true">
      <path d="M3 7 L10 4.5 L18 7 L25 4.5 L25 21 L18 23.5 L10 21 L3 23.5 Z" fill="#e5ad32" stroke="#784f08" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M10 4.5 L10 21 M18 7 L18 23.5" stroke="#784f08" stroke-width="1.3"/>
      <path d="M5.5 14 Q14 11 22.5 15" fill="none" stroke="#8f2228" stroke-width="1.2" stroke-dasharray="2 1.8"/>
    </svg>`,

    // Naturalist Guide Medallion
    guide: `<svg viewBox="0 0 28 28" class="ico-svg" aria-hidden="true">
      <circle cx="14" cy="14" r="12" fill="#28588f" stroke="#e6c478" stroke-width="2"/>
      <ellipse cx="14" cy="10.2" rx="6.2" ry="1.8" fill="#d9a54a"/>
      <path d="M9.8 10 C10.4 6.5 17.6 6.5 18.2 10 Z" fill="#c48a2b"/>
      <circle cx="14" cy="12.4" r="3" fill="#f7dec0"/>
      <path d="M8 22 C9 17.4 19 17.4 20 22" fill="#f5ecd9"/>
    </svg>`,

    // Emblematic Golden Crown
    crown: `<svg viewBox="0 0 28 28" class="ico-svg" aria-hidden="true">
      <path d="M4 20 L6 8.5 L11 14 L14 7 L17 14 L22 8.5 L24 20 Z" fill="#d69c2f" stroke="#6b4708" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="4" y="20" width="20" height="3.2" rx="1.2" fill="#9c6a12" stroke="#6b4708" stroke-width="1"/>
      <circle cx="14" cy="6.5" r="1.5" fill="#fdf2cc"/>
    </svg>`,

    // Open Publication Book (+5 VP)
    publication: `<svg viewBox="0 0 34 26" class="ico-svg" aria-hidden="true">
      <rect x="2" y="3" width="14" height="20" rx="2" fill="#fdf7e7" stroke="#6c451f" stroke-width="1.6"/>
      <rect x="18" y="3" width="14" height="20" rx="2" fill="#f3e4c3" stroke="#6c451f" stroke-width="1.6"/>
      <line x1="17" y1="3" x2="17" y2="23" stroke="#4d3013" stroke-width="1.4"/>
      <text x="9" y="16.5" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="#9c242b">5</text>
      <path d="M21 9 H29 M21 13 H29 M21 17 H26.5" stroke="#6c451f" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,

    // Charles Darwin First-Player Token (+2 VP)
    darwinToken: `<svg viewBox="0 0 42 42" class="ico-svg" aria-hidden="true">
      <circle cx="21" cy="21" r="18.5" fill="#183254" stroke="#d4a64a" stroke-width="2.2"/>
      <circle cx="21" cy="14.5" r="6" fill="#edd1b2"/>
      <path d="M15 14 C15 9 27 9 27 14" fill="none" stroke="#d9d4c7" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M14 19 C14 28 28 28 28 19 C25 21.5 17 21.5 14 19 Z" fill="#eae5d8"/>
      <circle cx="31.5" cy="31.5" r="8" fill="#9c242b" stroke="#fdf7e7" stroke-width="1.6"/>
      <text x="31.5" y="35" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="700" fill="#fff">2</text>
    </svg>`,

    // Gold Chameleon Emblem (from the real game's emerald-teal notebook cover!)
    chameleon: `<svg viewBox="0 0 120 74" class="ico-svg" aria-hidden="true">
      <path d="M22 46 C18 32 34 18 56 18 C72 18 82 24 90 22 C96 20 103 24 103 31 C103 37 95 40 88 39 C82 44 68 46 54 45 C42 44 35 48 33 54 C31 60 39 63 43 58 C46 55 43 51 39 52"
            fill="none" stroke="#d9ae52" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="94" cy="29" r="3" fill="#124c4a" stroke="#d9ae52" stroke-width="1.8"/>
      <path d="M52 45 L47 59 M70 44 L74 58 M62 45 L60 57" stroke="#d9ae52" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M36 27 Q54 12 76 21" fill="none" stroke="#f0cf81" stroke-width="2" stroke-dasharray="3 3"/>
    </svg>`,

    // ---- 4 Animal Class Silhouettes ----
    bird: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M3.5 16.5 C6.8 15.2 9.2 11 11.4 8 C13.2 5.6 16.2 5.8 18 7.8 L21.2 7.2 L19.2 10.2 C19.2 14.4 15.2 18.2 9.4 18.4 L4.8 20.4 L6.4 17.2 Z" fill="currentColor"/>
    </svg>`,
    mammal: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M3.5 18.5 L3.5 12 C3.5 9 6.8 7.8 11 7.8 L15.2 7.8 C17 6.8 19.2 7 20.4 9 L21.4 11.2 L19.2 12.2 L19.2 18.5 L16.6 18.5 L16.6 14.2 L10.2 14.2 L10.2 18.5 L7.6 18.5 L7.6 14.2 L6 14.2 L6 18.5 Z" fill="currentColor"/>
    </svg>`,
    reptile: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M2.8 16.2 C6 15.2 8.2 11.8 11.2 11.8 C14.2 11.8 16.2 9.8 19.2 8.8 L21.4 9.8 L18.4 13 C16.2 15.2 13 16.2 9.8 16.2 C6.8 16.2 4.8 18.2 2.8 18.2 Z" fill="currentColor"/>
      <path d="M8.5 11.8 L6.8 8.8 M14.8 14.8 L16.4 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
    arthropod: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <ellipse cx="12" cy="13.5" rx="4.2" ry="5.5" fill="currentColor"/>
      <circle cx="12" cy="6.2" r="2.3" fill="currentColor"/>
      <path d="M8 10 L4 8 M8 13.5 L3.5 13.5 M8 16.5 L4 18.5 M16 10 L20 8 M16 13.5 L20.5 13.5 M16 16.5 L20 18.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

    // ---- 4 Authentic Continent Silhouette Maps (matching real Darwin tiles!) ----
    map_america: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M7 3 L12 4 L13 8 L10 11 L13 13 L16 16 L14 21 L11 20 L10 15 L7 12 L5 7 Z" fill="currentColor"/>
    </svg>`,
    map_africa: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M7 5 L15 5 L18 9 L16 14 L13 20 L10 19 L9 13 L6 10 Z" fill="currentColor"/>
    </svg>`,
    map_asia: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M4 9 L9 5 L17 6 L21 10 L18 15 L14 14 L12 18 L8 15 L5 13 Z" fill="currentColor"/>
    </svg>`,
    map_oceania: `<svg viewBox="0 0 24 24" class="ico-svg" aria-hidden="true">
      <path d="M5 12 L10 8 L16 9 L19 14 L15 18 L9 17 Z" fill="currentColor"/>
      <circle cx="20.5" cy="18.5" r="1.6" fill="currentColor"/>
    </svg>`,

    // ---- Vintage Naturalist Watercolor-Style Specimen Illustrations (per Tile ID) ----
    art_coral_snake: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M8 32 C16 16 26 36 36 20 C44 8 52 24 57 18" fill="none" stroke="#c8382e" stroke-width="7" stroke-linecap="round"/><path d="M8 32 C16 16 26 36 36 20 C44 8 52 24 57 18" fill="none" stroke="#f0c846" stroke-width="7" stroke-dasharray="4 8" stroke-linecap="round"/><path d="M8 32 C16 16 26 36 36 20 C44 8 52 24 57 18" fill="none" stroke="#221e1b" stroke-width="7" stroke-dasharray="3 9" stroke-dashoffset="4" stroke-linecap="round"/><circle cx="57" cy="17" r="2.2" fill="#221e1b"/></svg>`,
    art_armadillo_lizard: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M8 30 Q20 22 36 23 Q48 23 55 18" fill="none" stroke="#8b7638" stroke-width="8" stroke-linecap="round"/><path d="M18 22 L22 16 L26 22 L30 16 L34 22 L38 17 L42 22" fill="none" stroke="#5c4c1e" stroke-width="2" stroke-linejoin="round"/><path d="M24 28 L21 37 M42 27 L45 36" stroke="#5c4c1e" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="19" r="1.8" fill="#1a1610"/></svg>`,
    art_japanese_crane: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M28 29 L26 41 M33 29 L36 41" stroke="#3c3a36" stroke-width="1.8"/><ellipse cx="30" cy="23" rx="12" ry="7" fill="#fbfaf5" stroke="#4a4842" stroke-width="1.4"/><path d="M18 22 C13 24 12 29 19 28 Z" fill="#232323"/><path d="M40 21 C45 14 45 9 49 8" fill="none" stroke="#232323" stroke-width="3.5" stroke-linecap="round"/><circle cx="49" cy="8" r="3.4" fill="#fbfaf5" stroke="#232323" stroke-width="1.2"/><circle cx="49.5" cy="6.2" r="1.8" fill="#c9302c"/><path d="M52 8 L58 9.5 L52 10.5 Z" fill="#c99b38"/></svg>`,
    art_imperial_eagle: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M8 14 C18 10 26 16 32 22 C38 16 46 10 56 14 C49 23 41 27 32 32 C23 27 15 23 8 14 Z" fill="#6b4423" stroke="#3b220d" stroke-width="1.4"/><path d="M25 22 L39 22 L32 38 Z" fill="#4f2f14"/><circle cx="32" cy="14" r="5" fill="#d9c293" stroke="#3b220d" stroke-width="1.3"/><path d="M35 14 L41 16.5 L35 17.5 Z" fill="#e0a92c"/><circle cx="33.5" cy="13.2" r="1.1" fill="#1d1814"/></svg>`,
    art_toucan: `<svg viewBox="0 0 64 44" class="specimen-svg"><ellipse cx="26" cy="25" rx="11" ry="9" fill="#1f2529"/><path d="M27 18 C32 18 35 23 32 28 C28 28 26 24 27 18 Z" fill="#f2c438"/><path d="M33 17 C45 13 55 17 57 22 C50 24 41 24 33 23 Z" fill="#45a858" stroke="#1f592c" stroke-width="1.2"/><path d="M49 17 C54 18 56 20 57 22 L51 23 Z" fill="#d9452b"/><circle cx="31" cy="20" r="1.8" fill="#59b5e6"/><path d="M16 28 L8 36 L14 37 Z" fill="#1f2529"/></svg>`,
    art_ostrich: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M28 29 L26 42 M34 29 L37 42" stroke="#b59472" stroke-width="2.2"/><ellipse cx="30" cy="23" rx="11" ry="8" fill="#2d2926"/><path d="M19 22 Q15 25 20 27" fill="#f5efe0"/><path d="M39 20 C42 13 43 8 46 7" fill="none" stroke="#d9bca0" stroke-width="3.4" stroke-linecap="round"/><circle cx="47" cy="7" r="3" fill="#d9bca0"/><path d="M49.5 7 L54 8 L49.5 9 Z" fill="#d99a2b"/></svg>`,
    art_emu: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M28 28 L27 42 M34 28 L36 42" stroke="#5e5246" stroke-width="2.2"/><ellipse cx="30" cy="23" rx="12" ry="8" fill="#7c6852" stroke="#4a3c2d" stroke-width="1.3"/><path d="M40 19 C43 13 44 8 47 7" fill="none" stroke="#6c7a89" stroke-width="3.5" stroke-linecap="round"/><circle cx="47.5" cy="7.5" r="3" fill="#5e6b78"/><path d="M50 7.5 L55 8.5 L50 9.5 Z" fill="#3a332b"/></svg>`,
    art_saltwater_croc: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M6 27 Q18 22 34 23 L57 21 L58 26 L36 29 Q18 31 6 27 Z" fill="#5b784d" stroke="#2f4226" stroke-width="1.4"/><path d="M16 23 L20 20 L24 23 L28 20 L32 23 L36 20 L40 23" fill="none" stroke="#2f4226" stroke-width="1.6"/><path d="M22 29 L20 35 M40 28 L42 35" stroke="#2f4226" stroke-width="2.6" stroke-linecap="round"/><circle cx="48" cy="22" r="1.6" fill="#e6c44c"/></svg>`,
    art_giant_panda: `<svg viewBox="0 0 64 44" class="specimen-svg"><ellipse cx="30" cy="26" rx="13" ry="9" fill="#fdfaf2" stroke="#2b2b2b" stroke-width="1.4"/><path d="M22 20 C22 30 28 36 28 36 L22 36 C19 32 19 24 22 20 Z" fill="#232323"/><circle cx="42" cy="19" r="7.5" fill="#fdfaf2" stroke="#232323" stroke-width="1.4"/><circle cx="38" cy="12.5" r="2.8" fill="#232323"/><circle cx="47" cy="13" r="2.8" fill="#232323"/><ellipse cx="40.5" cy="18.5" rx="2.2" ry="1.6" fill="#232323"/><ellipse cx="46" cy="18.5" rx="2.2" ry="1.6" fill="#232323"/><circle cx="43.5" cy="21.5" r="1.4" fill="#232323"/></svg>`,
    art_moose: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M20 29 L19 41 M27 29 L27 41 M39 28 L40 41 M44 28 L46 41" stroke="#4f3622" stroke-width="2.4"/><ellipse cx="31" cy="23" rx="13" ry="8" fill="#6b492e"/><path d="M41 18 L52 17 L55 22 L44 24 Z" fill="#5e3e24"/><path d="M43 16 L40 8 L35 10 M40 8 L43 5 M46 15 L50 7 L55 9" fill="none" stroke="#c9b48a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    art_red_kangaroo: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M8 35 Q19 34 25 26" fill="none" stroke="#b86635" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="32" cy="25" rx="9" ry="7" fill="#c9743e"/><path d="M36 20 L43 12 L49 13 L45 17 Z" fill="#c9743e"/><path d="M42 12 L41 6 M44 12 L46 6" stroke="#994f22" stroke-width="2" stroke-linecap="round"/><path d="M29 31 L27 39 L36 39" fill="none" stroke="#994f22" stroke-width="2.8" stroke-linecap="round"/></svg>`,
    art_african_elephant: `<svg viewBox="0 0 64 44" class="specimen-svg"><rect x="18" y="26" width="5" height="14" rx="2" fill="#7c7a74"/><rect x="35" y="26" width="5" height="14" rx="2" fill="#7c7a74"/><ellipse cx="29" cy="22" rx="14" ry="10" fill="#8f8d87" stroke="#57554f" stroke-width="1.4"/><ellipse cx="38" cy="21" rx="7" ry="9" fill="#7d7b75" stroke="#57554f" stroke-width="1.2"/><path d="M43 22 C49 23 51 32 48 37" fill="none" stroke="#8f8d87" stroke-width="4.5" stroke-linecap="round"/><path d="M43 26 Q50 28 53 24" fill="none" stroke="#fdf6e2" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    art_black_mamba: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M9 32 C18 22 28 34 38 22 C46 12 52 16 55 15" fill="none" stroke="#4f6642" stroke-width="5.5" stroke-linecap="round"/><circle cx="54" cy="14.5" r="2.5" fill="#3a4d30"/><path d="M56 15 L60 14 M56 15 L59.5 17" stroke="#b03434" stroke-width="1.2"/></svg>`,
    art_burying_beetle: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M22 14 L13 10 M22 22 L11 22 M22 30 L13 34 M42 14 L51 10 M42 22 L53 22 M42 30 L51 34" stroke="#292420" stroke-width="2" stroke-linecap="round"/><ellipse cx="32" cy="24" rx="10" ry="12" fill="#231f1d"/><path d="M23 20 H41 M24 28 H40" stroke="#e07a24" stroke-width="4.2"/><circle cx="32" cy="10" r="5" fill="#231f1d"/></svg>`,
    art_bengal_tiger: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M18 28 L17 40 M25 28 L25 40 M39 28 L39 40 M45 28 L46 40" stroke="#c96b20" stroke-width="3"/><ellipse cx="31" cy="24" rx="14" ry="7.5" fill="#e07c28" stroke="#8f450c" stroke-width="1.3"/><path d="M24 17 V27 M29 17 V28 M34 17 V27 M39 18 V26" stroke="#221c16" stroke-width="2.2"/><circle cx="47" cy="20" r="6" fill="#e07c28" stroke="#8f450c" stroke-width="1.3"/><path d="M17 24 Q9 19 10 13" fill="none" stroke="#e07c28" stroke-width="2.8" stroke-linecap="round"/></svg>`,
    art_monarch_butterfly: `<svg viewBox="0 0 64 44" class="specimen-svg"><path d="M32 22 C24 8 8 10 10 21 C12 29 24 27 32 24 C40 27 52 29 54 21 C56 10 40 8 32 22 Z" fill="#e87d1e" stroke="#1e1b18" stroke-width="2.2"/><path d="M32 24 C25 28 16 38 22 39 C28 40 31 31 32 25 C33 31 36 40 42 39 C48 38 39 28 32 24 Z" fill="#f09a2b" stroke="#1e1b18" stroke-width="2"/><line x1="32" y1="12" x2="32" y2="33" stroke="#1e1b18" stroke-width="3" stroke-linecap="round"/></svg>`,
    art_tsetse_fly: `<svg viewBox="0 0 64 44" class="specimen-svg"><ellipse cx="26" cy="20" rx="13" ry="5" transform="rotate(-18 26 20)" fill="rgba(220,235,245,0.75)" stroke="#6c7d8a" stroke-width="1.3"/><ellipse cx="38" cy="20" rx="13" ry="5" transform="rotate(18 38 20)" fill="rgba(220,235,245,0.75)" stroke="#6c7d8a" stroke-width="1.3"/><ellipse cx="32" cy="24" rx="5.5" ry="11" fill="#7a6845" stroke="#3d3320" stroke-width="1.4"/><circle cx="32" cy="11" r="4" fill="#4f3e24"/></svg>`,

    // ---- Historical Character Victorian Silhouettes ----
    art_charles_darwin: `<svg viewBox="0 0 64 44" class="specimen-svg"><circle cx="32" cy="22" r="19" fill="#1b365d" stroke="#d4a64a" stroke-width="2"/><circle cx="32" cy="15.5" r="6.5" fill="#edd1b2"/><path d="M24 20 C24 31 40 31 40 20 C37 23 27 23 24 20 Z" fill="#ebe6da"/><path d="M20 36 C22 29 42 29 44 36" fill="#2d3b4e"/></svg>`,
    art_conrad_martens: `<svg viewBox="0 0 64 44" class="specimen-svg"><circle cx="32" cy="22" r="19" fill="#2c4e5e" stroke="#d4a64a" stroke-width="2"/><circle cx="32" cy="16" r="6" fill="#edd1b2"/><path d="M26 15 C26 9 38 9 38 15" fill="#4f4339"/><path d="M21 36 C23 28 41 28 43 36" fill="#3b2f24"/><path d="M40 24 L48 16" stroke="#e5ad32" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    art_robert_mccormick: `<svg viewBox="0 0 64 44" class="specimen-svg"><circle cx="32" cy="22" r="19" fill="#46374d" stroke="#d4a64a" stroke-width="2"/><circle cx="32" cy="16" r="6" fill="#edd1b2"/><path d="M26 15 C26 10 38 10 38 15" fill="#6e655c"/><path d="M21 36 C23 28 41 28 43 36" fill="#252c3b"/><path d="M32 27 V33 M29 30 H35" stroke="#fdf6e2" stroke-width="2"/></svg>`,

    // Proposed Stack-Eligibility Icons (from author's study)
    // 1. Visible Elements Only (Eye icon — Ch. XIV & XVI)
    visibleEye: `<svg viewBox="0 0 36 24" class="ico-svg ico-eye-cue" aria-hidden="true">
      <path d="M3 12 C8 4.5 28 4.5 33 12 C28 19.5 8 19.5 3 12 Z" fill="#ffffff" stroke="#181512" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="18" cy="12" r="5" fill="#181512"/>
      <circle cx="16.4" cy="10.4" r="1.4" fill="#ffffff"/>
    </svg>`,

    // 2. All Eligible Stacked Animals Count (3-layered animal tile stack — Ch. I-XII)
    stackedAnimals: `<svg viewBox="0 0 38 28" class="ico-svg ico-stack-cue" aria-hidden="true">
      <rect x="11" y="2" width="23" height="17" rx="2.5" fill="#ffffff" stroke="#181512" stroke-width="1.8"/>
      <rect x="7" y="5.5" width="23" height="17" rx="2.5" fill="#ffffff" stroke="#181512" stroke-width="1.8"/>
      <rect x="3" y="9" width="23" height="17" rx="2.5" fill="#ffffff" stroke="#181512" stroke-width="1.9"/>
      <path d="M6.5 22.5 C9 21 10.5 18.5 12.5 18.5 L17.5 18.5 C19.5 17.5 21 15 22.8 14.5 C23.8 14.3 24.4 15.2 23.6 16 C22.5 17 21.5 18 21.5 20.5 L21.5 23.5 L19.8 23.5 L19.8 20.8 L14.5 20.8 L14.5 23.5 L12.8 23.5 L12.8 20.8 L11 20.8 L9 23.2 Z" fill="#181512"/>
    </svg>`,

    // Animated Curved Pointer Arrow
    pointerArrow: `<svg viewBox="0 0 42 32" class="ico-svg pointer-arrow-svg" aria-hidden="true">
      <path d="M4 6 C14 6 26 10 32 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M24 21 L33 26 L36 16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  function vpWreath(n) {
    return `<span class="vp-wreath" title="${n} Discovery Victory Points">${n}</span>`;
  }

  function quarterMiniGrid(q) {
    const active = { TL:[0,1,4,5], TR:[2,3,6,7], BL:[8,9,12,13], BR:[10,11,14,15] }[q] || [];
    let cells = '';
    for (let i = 0; i < 16; i++) cells += `<span class="q-cell ${active.includes(i) ? 'on' : ''}"></span>`;
    return `<span class="quarter-mini" aria-label="Notebook quarter ${q}">${cells}</span>`;
  }

  function continentIcon(contId) {
    const c = window.DARWIN_DATA.CONTINENTS.find(x => x.id === contId);
    if (!c) return '';
    return `<span class="cont-map-ico" style="color:${c.color}" title="${c.name}">${svgs['map_' + contId] || ''}</span>`;
  }

  function classIcon(clsId) {
    return `<span class="cls-ico" title="${clsId}">${svgs[clsId] || ''}</span>`;
  }

  function specimenArt(tileId) {
    return svgs['art_' + tileId] || svgs.bird;
  }

  function bonusChip(tile) {
    const parts = [];
    if (tile.vp > 0) parts.push(vpWreath(tile.vp));
    if (tile.bonus === 'compass') parts.push(`<span class="ico-chip" title="Survey: take 1 Compass now">${svgs.compass}</span>`);
    if (tile.bonus === 'chart') parts.push(`<span class="ico-chip" title="Chart: 1 VP per Compass if visible">${svgs.chart}</span>`);
    if (tile.bonus === 'guide') parts.push(`<span class="ico-chip" title="Hire 1 Guide now (max 2)">${svgs.guide}</span>`);
    if (tile.bonus === 'darwin_char') parts.push(`<span class="ico-chip chip-char">+Theory</span><span class="ico-chip">${svgs.guide}</span>`);
    if (tile.bonus === 'martens_char') parts.push(`<span class="ico-chip">${svgs.chart}</span><span class="ico-chip">${svgs.guide}</span>`);
    if (tile.bonus === 'mccormick_char') parts.push(`<span class="ico-chip">${svgs.guide}</span>`);
    if (tile.crown) parts.push(`<span class="ico-chip" title="Emblematic Crown: take Darwin Token (+2 VP)">${svgs.crown}</span>`);
    return parts.join('');
  }

  return { svgs, vpWreath, quarterMiniGrid, continentIcon, classIcon, specimenArt, bonusChip };
})();

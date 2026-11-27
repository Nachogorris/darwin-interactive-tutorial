/* ==========================================================================
   In the Footsteps of Darwin — Official Rules Data & Curated Tutorial Deck
   Verified against official English rulebook (Sorry We Are French, 2023)
   ========================================================================== */

window.DARWIN_DATA = (function () {
  const CONTINENTS = [
    { id: 'america', name: 'America', color: '#9467a8', light: '#f4edf7', border: '#7b4f90' },
    { id: 'africa',  name: 'Africa',  color: '#d49a1a', light: '#fdf6e2', border: '#b37e0c' },
    { id: 'asia',    name: 'Asia',    color: '#d14b4b', light: '#fbeaea', border: '#b03434' },
    { id: 'oceania', name: 'Oceania', color: '#3f9ac9', light: '#e8f5fc', border: '#2a7ba6' }
  ];

  const CLASSES = [
    { id: 'bird',      name: 'Bird' },
    { id: 'mammal',    name: 'Mammal' },
    { id: 'reptile',   name: 'Reptile' },
    { id: 'arthropod', name: 'Arthropod' }
  ];

  // Clockwise 12-station perimeter track around the 3x3 Journey grid
  // Row/Col indices are 0-based (r: 0..2, c: 0..2)
  const TRACK = [
    { id: 'N1', side: 'N', idx: 0, label: 'N1', line: [{r:0,c:0,d:1},{r:1,c:0,d:2},{r:2,c:0,d:3}] },
    { id: 'N2', side: 'N', idx: 1, label: 'N2', line: [{r:0,c:1,d:1},{r:1,c:1,d:2},{r:2,c:1,d:3}] },
    { id: 'N3', side: 'N', idx: 2, label: 'N3', line: [{r:0,c:2,d:1},{r:1,c:2,d:2},{r:2,c:2,d:3}] },
    { id: 'E1', side: 'E', idx: 3, label: 'E1', line: [{r:0,c:2,d:1},{r:0,c:1,d:2},{r:0,c:0,d:3}] },
    { id: 'E2', side: 'E', idx: 4, label: 'E2', line: [{r:1,c:2,d:1},{r:1,c:1,d:2},{r:1,c:0,d:3}] },
    { id: 'E3', side: 'E', idx: 5, label: 'E3', line: [{r:2,c:2,d:1},{r:2,c:1,d:2},{r:2,c:0,d:3}] },
    { id: 'S3', side: 'S', idx: 6, label: 'S3', line: [{r:2,c:2,d:1},{r:1,c:2,d:2},{r:0,c:2,d:3}] },
    { id: 'S2', side: 'S', idx: 7, label: 'S2', line: [{r:2,c:1,d:1},{r:1,c:1,d:2},{r:0,c:1,d:3}] },
    { id: 'S1', side: 'S', idx: 8, label: 'S1', line: [{r:2,c:0,d:1},{r:1,c:0,d:2},{r:0,c:0,d:3}] },
    { id: 'W3', side: 'W', idx: 9, label: 'W3', line: [{r:2,c:0,d:1},{r:2,c:1,d:2},{r:2,c:2,d:3}] },
    { id: 'W2', side: 'W', idx: 10, label: 'W2', line: [{r:1,c:0,d:1},{r:1,c:1,d:2},{r:1,c:2,d:3}] },
    { id: 'W1', side: 'W', idx: 11, label: 'W1', line: [{r:0,c:0,d:1},{r:0,c:1,d:2},{r:0,c:2,d:3}] }
  ];

  // Authentic Animal & Character Tiles from the official game
  const TILES = {
    coral_snake: {
      id: 'coral_snake', type: 'animal', name: 'Coral Snake', latin: 'Micrurus tener',
      animalClass: 'reptile', continent: 'america', vp: 0, bonus: 'compass', crown: false,
      artEmoji: '🐍', accent: '#c94a38'
    },
    armadillo_lizard: {
      id: 'armadillo_lizard', type: 'animal', name: 'Armadillo Lizard', latin: 'Ouroborus cataphractus',
      animalClass: 'reptile', continent: 'africa', vp: 0, bonus: 'chart', crown: false,
      artEmoji: '🦎', accent: '#99823c'
    },
    japanese_crane: {
      id: 'japanese_crane', type: 'animal', name: 'Japanese Crane', latin: 'Grus japonensis',
      animalClass: 'bird', continent: 'asia', vp: 3, bonus: null, crown: false,
      artEmoji: '🦢', accent: '#d14b4b'
    },
    imperial_eagle: {
      id: 'imperial_eagle', type: 'animal', name: 'Imperial Eagle', latin: 'Aquila heliaca',
      animalClass: 'bird', continent: 'asia', vp: 1, bonus: null, crown: true,
      artEmoji: '🦅', accent: '#7c5333'
    },
    toucan: {
      id: 'toucan', type: 'animal', name: 'Keel-billed Toucan', latin: 'Ramphastos sulfuratus',
      animalClass: 'bird', continent: 'america', vp: 0, bonus: 'compass', crown: true,
      artEmoji: '🦜', accent: '#2f8a57'
    },
    ostrich: {
      id: 'ostrich', type: 'animal', name: 'Common Ostrich', latin: 'Struthio camelus',
      animalClass: 'bird', continent: 'africa', vp: 1, bonus: null, crown: false,
      artEmoji: '🦤', accent: '#b8892b'
    },
    emu: {
      id: 'emu', type: 'animal', name: 'Emu', latin: 'Dromaius novaehollandiae',
      animalClass: 'bird', continent: 'oceania', vp: 0, bonus: 'guide', crown: false,
      artEmoji: '🐦', accent: '#3f9ac9'
    },
    saltwater_croc: {
      id: 'saltwater_croc', type: 'animal', name: 'Saltwater Crocodile', latin: 'Crocodylus porosus',
      animalClass: 'reptile', continent: 'oceania', vp: 0, bonus: 'chart', crown: false,
      artEmoji: '🐊', accent: '#4b7a50'
    },
    giant_panda: {
      id: 'giant_panda', type: 'animal', name: 'Giant Panda', latin: 'Ailuropoda melanoleuca',
      animalClass: 'mammal', continent: 'asia', vp: 2, bonus: null, crown: true,
      artEmoji: '🐼', accent: '#355c42'
    },
    moose: {
      id: 'moose', type: 'animal', name: 'Moose', latin: 'Alces americanus',
      animalClass: 'mammal', continent: 'america', vp: 0, bonus: 'guide', crown: true,
      artEmoji: '🫎', accent: '#7b4f90'
    },
    red_kangaroo: {
      id: 'red_kangaroo', type: 'animal', name: 'Red Kangaroo', latin: 'Osphranter rufus',
      animalClass: 'mammal', continent: 'oceania', vp: 0, bonus: 'compass', crown: false,
      artEmoji: '🦘', accent: '#b56733'
    },
    african_elephant: {
      id: 'african_elephant', type: 'animal', name: 'African Elephant', latin: 'Loxodonta africana',
      animalClass: 'mammal', continent: 'africa', vp: 3, bonus: null, crown: true,
      artEmoji: '🐘', accent: '#7d7a72'
    },
    black_mamba: {
      id: 'black_mamba', type: 'animal', name: 'Black Mamba', latin: 'Dendroaspis polylepis',
      animalClass: 'reptile', continent: 'africa', vp: 0, bonus: 'guide', crown: false,
      artEmoji: '🐍', accent: '#4f6d43'
    },
    burying_beetle: {
      id: 'burying_beetle', type: 'animal', name: 'Burying Beetle', latin: 'Nicrophorus americanus',
      animalClass: 'arthropod', continent: 'america', vp: 0, bonus: 'compass', crown: false,
      artEmoji: '🪲', accent: '#804c8f'
    },
    bengal_tiger: {
      id: 'bengal_tiger', type: 'animal', name: 'Bengal Tiger', latin: 'Panthera tigris',
      animalClass: 'mammal', continent: 'asia', vp: 1, bonus: null, crown: true,
      artEmoji: '🐯', accent: '#c96f28'
    },
    monarch_butterfly: {
      id: 'monarch_butterfly', type: 'animal', name: 'Monarch Butterfly', latin: 'Danaus plexippus',
      animalClass: 'arthropod', continent: 'america', vp: 1, bonus: null, crown: false,
      artEmoji: '🦋', accent: '#d97b1e'
    },
    tsetse_fly: {
      id: 'tsetse_fly', type: 'animal', name: 'Tsetse Fly', latin: 'Glossina morsitans',
      animalClass: 'arthropod', continent: 'africa', vp: 0, bonus: 'chart', crown: false,
      artEmoji: '🪰', accent: '#a88a32'
    },
    charles_darwin: {
      id: 'charles_darwin', type: 'character', name: 'Charles Darwin', role: 'Naturalist (1809–1882)',
      effectShort: '+1 Theory & +1 Guide', bonus: 'darwin_char', vp: 0, crown: false,
      artEmoji: '🧔🏻‍♂️', accent: '#1b365d'
    },
    conrad_martens: {
      id: 'conrad_martens', type: 'character', name: 'Conrad Martens', role: 'Painter (1801–1878)',
      effectShort: '+1 Chart & +1 Guide', bonus: 'martens_char', vp: 0, crown: false,
      artEmoji: '🎨', accent: '#2c5364'
    },
    robert_mccormick: {
      id: 'robert_mccormick', type: 'character', name: 'Robert McCormick', role: 'Doctor (1800–1890)',
      effectShort: '+4 Discovery VP & +1 Guide', bonus: 'mccormick_char', vp: 4, crown: false,
      artEmoji: '🩺', accent: '#4a3f55'
    }
  };

  // All 16 official Theory Chapters (verified verbatim from DARWIN.pdf p. 12)
  const THEORIES = [
    { id: 'ch1',  numeral: 'I',    title: 'Variation under domestication', vpEach: 1, condition: '1 VP per Bird studied', targetType: 'class', target: 'bird', stackRule: 'count', ruleDetail: 'Counts ALL Birds in your notebook, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch2',  numeral: 'II',   title: 'Variation under nature', vpEach: 1, condition: '1 VP per Mammal studied', targetType: 'class', target: 'mammal', stackRule: 'count', ruleDetail: 'Counts ALL Mammals in your notebook, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch3',  numeral: 'III',  title: 'Struggle for existence', vpEach: 1, condition: '1 VP per Reptile studied', targetType: 'class', target: 'reptile', stackRule: 'count', ruleDetail: 'Counts ALL Reptiles in your notebook, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch4',  numeral: 'IV',   title: 'Natural selection', vpEach: 1, condition: '1 VP per Arthropod studied', targetType: 'class', target: 'arthropod', stackRule: 'count', ruleDetail: 'Counts ALL Arthropods in your notebook, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch5',  numeral: 'V',    title: 'Laws of variation', vpEach: 1, condition: '1 VP per animal from America', targetType: 'continent', target: 'america', stackRule: 'count', ruleDetail: 'Counts ALL America animals, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch6',  numeral: 'VI',   title: 'Difficulties on theory', vpEach: 1, condition: '1 VP per animal from Africa', targetType: 'continent', target: 'africa', stackRule: 'count', ruleDetail: 'Counts ALL Africa animals, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch7',  numeral: 'VII',  title: 'Miscellaneous objections', vpEach: 1, condition: '1 VP per animal from Asia', targetType: 'continent', target: 'asia', stackRule: 'count', ruleDetail: 'Counts ALL Asia animals, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch8',  numeral: 'VIII', title: 'Instinct', vpEach: 1, condition: '1 VP per animal from Oceania', targetType: 'continent', target: 'oceania', stackRule: 'count', ruleDetail: 'Counts ALL Oceania animals, INCLUDING covered tiles beneath stacks.' },
    { id: 'ch9',  numeral: 'IX',   title: 'Hybridism', vpEach: 1, condition: '1 VP per animal in top-left quarter', targetType: 'quarter', target: 'TL', stackRule: 'count', ruleDetail: 'Counts ALL animals in the top-left 2×2 quarter, INCLUDING covered tiles.' },
    { id: 'ch10', numeral: 'X',    title: 'Imperfection of the geological record', vpEach: 1, condition: '1 VP per animal in top-right quarter', targetType: 'quarter', target: 'TR', stackRule: 'count', ruleDetail: 'Counts ALL animals in the top-right 2×2 quarter, INCLUDING covered tiles.' },
    { id: 'ch11', numeral: 'XI',   title: 'Geological successions', vpEach: 1, condition: '1 VP per animal in bottom-left quarter', targetType: 'quarter', target: 'BL', stackRule: 'count', ruleDetail: 'Counts ALL animals in the bottom-left 2×2 quarter, INCLUDING covered tiles.' },
    { id: 'ch12', numeral: 'XII',  title: 'Geographical distribution', vpEach: 1, condition: '1 VP per animal in bottom-right quarter', targetType: 'quarter', target: 'BR', stackRule: 'count', ruleDetail: 'Counts ALL animals in the bottom-right 2×2 quarter, INCLUDING covered tiles.' },
    { id: 'ch13', numeral: 'XIII', title: 'Mutual affinities of organic beings', vpEach: 1, condition: '1 VP per Theory you own', targetType: 'theories', target: 'all', stackRule: 'na', ruleDetail: 'Counts every Theory tile on your notebook (including itself). Independent of stacking.' },
    { id: 'ch14', numeral: 'XIV',  title: 'Morphology and embryology', vpEach: 2, condition: '2 VP per visible Guide icon on tiles', targetType: 'visible_guide', target: 'guide', stackRule: 'top_only', ruleDetail: 'TOP TILE ONLY! Counts visible Guide icons printed on animal/character tiles (NOT covered tiles and NOT Guide tokens).' },
    { id: 'ch15', numeral: 'XV',   title: 'Recapitulation', vpEach: 2, condition: '2 VP per Publication you wrote', targetType: 'publications', target: 'all', stackRule: 'na', ruleDetail: 'Counts every Publication token you earned. Independent of stacking.' },
    { id: 'ch16', numeral: 'XVI',  title: 'Conclusion', vpEach: 1, condition: '1 VP per visible Emblematic animal (crown)', targetType: 'visible_crown', target: 'crown', stackRule: 'top_only', ruleDetail: 'TOP TILE ONLY! Counts visible Crown icons on top animal tiles (covered crowns do NOT count).' }
  ];

  // All 5 Historical Characters (DARWIN.pdf p. 12)
  const CHARACTERS = [
    { name: 'Charles Darwin', years: '1809–1882', role: 'Naturalist', bonus: 'Take 1 Theory tile (from display or draw pile), then Hire 1 Guide.' },
    { name: 'Robert FitzRoy', years: '1805–1865', role: 'Ship Captain', bonus: 'Hire 2 Guides (remember: max 2 Guide tokens held at once).' },
    { name: 'John Henslow', years: '1795–1861', role: 'Botanist', bonus: 'Take 1 Compass (Survey, max 5) and Hire 1 Guide (max 2).' },
    { name: 'Conrad Martens', years: '1801–1878', role: 'Painter', bonus: 'Counts as 1 visible Chart icon at game end, and Hire 1 Guide.' },
    { name: 'Robert McCormick', years: '1800–1890', role: 'Doctor', bonus: 'Scores 4 VP in Discoveries at game end, and Hire 1 Guide.' }
  ];

  function getQuarterCells(q) {
    if (q === 'TL') return [[0,0],[0,1],[1,0],[1,1]];
    if (q === 'TR') return [[0,2],[0,3],[1,2],[1,3]];
    if (q === 'BL') return [[2,0],[2,1],[3,0],[3,1]];
    return [[2,2],[2,3],[3,2],[3,3]];
  }

  function advanceTrack(posIdx, steps) {
    return (posIdx + steps + 12) % 12;
  }

  function getTileById(id) {
    return TILES[id] ? Object.assign({}, TILES[id]) : null;
  }

  function getTheoryById(id) {
    return THEORIES.find(t => t.id === id) || null;
  }

  return {
    CONTINENTS,
    CLASSES,
    TRACK,
    TILES,
    THEORIES,
    CHARACTERS,
    getQuarterCells,
    advanceTrack,
    getTileById,
    getTheoryById
  };
})();

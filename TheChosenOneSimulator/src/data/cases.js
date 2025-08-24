export const currency = '€';
export const START_BALANCE = 10.00;
export const CASE_COST = 1.86;

// Helper to build a readable placeholder image quickly.
// Replace 'image' fields with real URLs later – the app preloads whatever you set here.
const ph = (text) => `https://dummyimage.com/240x140/141e30/ffffff&text=${encodeURIComponent(text)}`;

export const CASES = [
  {
    id: 'chosen-one',
    name: 'TheChosenOne!',
    cost: CASE_COST,
    items: [
      { id:'fiveseven-angrymob', name:'Five-SeveN | Angry Mob (MW)', rarity:'covert', chance:1.0,  price:9.99, image: ph('Five-SeveN Angry Mob') },
      { id:'sticker-koi-gold', name:'Sticker | KOI (Gold) Copenhagen 2024', rarity:'covert', chance:1.0, price:8.00, image: ph('Sticker KOI Gold') },
      { id:'sg553-pulse', name:'SG 553 | Pulse (FT)', rarity:'classified', chance:3.0, price:5.78, image: ph('SG553 Pulse') },
      { id:'p250-visions', name:'P250 | Visions (WW)', rarity:'classified', chance:3.0, price:5.75, image: ph('P250 Visions') },
      { id:'sticker-navi-holo', name:'Sticker | Natus Vincere (Holo) Antwerp 2022', rarity:'restricted', chance:5.0, price:5.56, image: ph('Sticker NAVI Holo') },
      { id:'ak-crossfade', name:'AK-47 | Crossfade (FN)', rarity:'restricted', chance:5.0, price:4.54, image: ph('AK-47 Crossfade') },
      { id:'m4-emphorosaur', name:'M4A1-S | Emphorosaur-S (WW)', rarity:'restricted', chance:5.0, price:3.41, image: ph('M4A1-S Emphorosaur-S') },
      { id:'p90-scarab', name:'P90 | ScaraB Rush (BS)', rarity:'restricted', chance:5.0, price:3.07, image: ph('P90 ScaraB Rush') },
      { id:'ak-emerald-pinstripe', name:'AK-47 | Emerald Pinstripe (FT)', rarity:'restricted', chance:5.0, price:2.99, image: ph('AK-47 Emerald Pinstripe') },
      { id:'sawedoff-yorick', name:'Sawed-Off | Yorick (MW)', rarity:'industrial', chance:15.0, price:1.00, image: ph('Sawed-Off Yorick') },
      { id:'p250-boreal', name:'P250 | Boreal Forest (WW)', rarity:'consumer', chance:26.0, price:0.03, image: ph('P250 Boreal Forest') },
      { id:'mag7-rustcoat', name:'MAG-7 | Rust Coat (FT)', rarity:'consumer', chance:26.0, price:0.03, image: ph('MAG-7 Rust Coat') },
    ],
  },
  {
    id: 'holy-case',
    name: 'TheHolyCase!',
    cost: CASE_COST,
    items: [
      { id:'ak-nightwish', name:'AK-47 | Nightwish (BS)', rarity:'covert', chance:10.0, price:4.77, image: ph('AK-47 Nightwish') },
      { id:'sg553-pulse-2', name:'SG 553 | Pulse (WW)', rarity:'classified', chance:7.0, price:4.20, image: ph('SG 553 Pulse') },
      { id:'r8-phoenix', name:'R8 Revolver | Phoenix Marker (FT)', rarity:'classified', chance:10.0, price:3.28, image: ph('R8 Phoenix Marker') },
      { id:'sticker-heroic-gold', name:'Sticker | Heroic (Gold) Antwerp 2022 (Vanilla)', rarity:'restricted', chance:6.0, price:2.67, image: ph('Sticker Heroic Gold') },
      { id:'mp9-airlock', name:'MP9 | Airlock (WW)', rarity:'restricted', chance:4.0, price:2.32, image: ph('MP9 Airlock') },
      { id:'xm-redpython', name:'XM1014 | Red Python (MW)', rarity:'restricted', chance:8.0, price:2.31, image: ph('XM1014 Red Python') },
      { id:'p90-shapewood', name:'P90 | Shapewood (WW)', rarity:'industrial', chance:7.0, price:1.92, image: ph('P90 Shapewood') },
      { id:'sticker-vortigaunt-holo', name:'Sticker | Vortigaunt (Holo) (Vanilla)', rarity:'industrial', chance:6.0, price:1.84, image: ph('Sticker Vortigaunt Holo') },
      { id:'glock-bluefissure', name:'Glock-18 | Blue Fissure (WW)', rarity:'industrial', chance:17.0, price:1.57, image: ph('Glock-18 Blue Fissure') },
      { id:'cz75-poleposition', name:'CZ75-Auto | Pole Position (WW)', rarity:'industrial', chance:5.0, price:1.35, image: ph('CZ75 Pole Position') },
      { id:'g3sg1-scavenger', name:'G3SG1 | Scavenger (FT)', rarity:'consumer', chance:20.0, price:0.44, image: ph('G3SG1 Scavenger') },
    ],
  }
];
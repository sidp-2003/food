/* ==========================================================
   Product data + SVG food artwork (no image files needed).
   Each product has pack-size options: opts = [[label, price], ...]
   (the first option is the default / "from" price).
   Replace productSVG(...) with <img> tags when using photos.
   ========================================================== */
const PRODUCTS = [
  { id: 1, name: 'Cold-Pressed Olive Oil', cat: 'pantry', shape: 'bottle', color: '#8a9a4f', opts: [['250 ml', 10], ['500 ml', 18], ['1 L', 32]], old: 12, rating: 4.9, reviews: 1240, tag: 'Bestseller', diet: ['Organic', 'Vegan', 'Gluten-free'], desc: 'Early-harvest extra virgin olive oil from a single family grove. Grassy, peppery and golden — made for drizzling, dipping and finishing.', nutri: { Energy: '3700 kJ / 900 kcal', Fat: '100 g', 'of which saturates': '14 g', Carbohydrate: '0 g', Protein: '0 g' }, ingredients: '100% extra virgin olive oil (organic).', storage: 'Store in a cool, dark place. Best within 12 months of opening.' },
  { id: 2, name: 'Smoked Sea Salt Flakes', cat: 'pantry', shape: 'tin', color: '#b0775c', opts: [['80 g', 8], ['200 g', 15]], rating: 4.7, reviews: 486, tag: 'New', diet: ['Vegan', 'Gluten-free'], desc: 'Hand-harvested sea salt flakes, cold-smoked over oak for a deep, savoury finish. A pinch lifts everything from eggs to chocolate.', nutri: { Energy: '0 kJ / 0 kcal', Fat: '0 g', Carbohydrate: '0 g', Protein: '0 g', Salt: '97 g' }, ingredients: 'Sea salt, natural oak smoke.', storage: 'Keep tin closed and dry. No expiry when stored properly.' },
  { id: 3, name: 'Single-Origin Coffee Beans', cat: 'coffee-tea', shape: 'bag', color: '#6b4a38', opts: [['250 g', 16], ['1 kg', 52]], rating: 4.8, reviews: 2210, tag: 'Bestseller', diet: ['Vegan', 'Organic'], desc: 'Medium-roast beans from a high-altitude Colombian co-op. Notes of caramel, red apple and cocoa. Roasted to order every week.', nutri: { Energy: '8 kJ / 2 kcal (per cup)', Fat: '0 g', Carbohydrate: '0 g', Protein: '0.3 g', Caffeine: '~95 mg per cup' }, ingredients: '100% Arabica coffee beans (organic).', storage: 'Store airtight away from light. Best within 6 weeks of opening.' },
  { id: 4, name: 'Ceremonial Grade Matcha', cat: 'coffee-tea', shape: 'tin', color: '#7f9a5e', opts: [['30 g', 18], ['100 g', 42]], rating: 4.8, reviews: 733, tag: 'New', diet: ['Vegan', 'Organic', 'Gluten-free'], desc: 'Vibrant, stone-ground matcha from Uji, Japan. Smooth, sweet and umami-rich — whisk it traditionally or into a latte.', nutri: { Energy: '1.2 kJ / 0.3 kcal (per 2 g)', Fat: '0 g', Carbohydrate: '0.1 g', Protein: '0.2 g', Caffeine: '~35 mg per serve' }, ingredients: '100% shade-grown green tea leaf (organic).', storage: 'Refrigerate after opening and use within 8 weeks.' },
  { id: 5, name: 'Sourdough Country Loaf', cat: 'bakery', shape: 'loaf', color: '#c9955a', opts: [['Whole loaf', 7], ['Sliced', 7.5]], rating: 4.9, reviews: 1580, tag: 'Bestseller', diet: ['Vegan'], desc: 'Slow-fermented for 36 hours with a 10-year-old starter. Crackling crust, open crumb and a gentle tang. Baked fresh and dispatched the same day.', nutri: { Energy: '995 kJ / 235 kcal', Fat: '1.1 g', Carbohydrate: '47 g', Protein: '8.5 g', Fibre: '3.2 g' }, ingredients: 'Wheat flour, water, sea salt, sourdough starter.', storage: 'Keeps 4 days wrapped. Freezes beautifully for up to 3 months.' },
  { id: 6, name: 'All-Butter Croissants', cat: 'bakery', shape: 'croissant', color: '#d9a35f', opts: [['4-pack', 9], ['8-pack', 16]], rating: 4.7, reviews: 904, tag: 'New', diet: [], desc: 'Laminated by hand with French butter for dozens of golden, flaky layers. Delivered ready to bake from frozen in 15 minutes.', nutri: { Energy: '1650 kJ / 395 kcal', Fat: '21 g', 'of which saturates': '13 g', Carbohydrate: '43 g', Protein: '7.8 g' }, ingredients: 'Wheat flour, butter (28%), water, sugar, yeast, salt, milk.', storage: 'Keep frozen. Bake from frozen at 180°C for 15–18 minutes.' },
  { id: 7, name: 'Wildflower Raw Honey', cat: 'spreads', shape: 'jar', color: '#d99a2b', opts: [['250 g', 12], ['500 g', 21]], rating: 4.9, reviews: 1320, tag: 'Bestseller', diet: ['Gluten-free'], desc: 'Raw, unfiltered honey from hives tucked into wildflower meadows. Thick, floral and never heated, so all the goodness stays in.', nutri: { Energy: '1330 kJ / 313 kcal', Fat: '0 g', Carbohydrate: '78 g', 'of which sugars': '77 g', Protein: '0.3 g' }, ingredients: '100% raw wildflower honey.', storage: 'Store at room temperature. Natural crystallisation is normal.' },
  { id: 8, name: 'Mixed Berry Jam', cat: 'spreads', shape: 'jar', color: '#8f3f4e', opts: [['227 g', 9]], old: 11, rating: 4.6, reviews: 512, tag: 'Sale', diet: ['Vegan', 'Gluten-free'], desc: 'Small-batch jam with 70% fruit — strawberries, raspberries and blackcurrants — simmered slowly in copper pans.', nutri: { Energy: '980 kJ / 230 kcal', Fat: '0.1 g', Carbohydrate: '57 g', 'of which sugars': '55 g', Protein: '0.4 g' }, ingredients: 'Strawberries, raspberries, blackcurrants, cane sugar, lemon juice, pectin.', storage: 'Refrigerate after opening and use within 6 weeks.' },
  { id: 9, name: 'Dark Chocolate Almond Bark', cat: 'snacks', shape: 'box', color: '#5a4033', opts: [['150 g', 11]], rating: 4.8, reviews: 687, diet: ['Vegan', 'Gluten-free'], desc: '72% single-origin dark chocolate studded with roasted almonds and flaked sea salt. Rich, snappy and not too sweet.', nutri: { Energy: '2350 kJ / 565 kcal', Fat: '40 g', 'of which saturates': '19 g', Carbohydrate: '36 g', Protein: '9 g' }, ingredients: 'Cocoa mass, almonds (22%), cane sugar, cocoa butter, sea salt.', storage: 'Store below 20°C. May contain traces of milk and other nuts.' },
  { id: 10, name: 'Sea Salt Kettle Chips', cat: 'snacks', shape: 'bag', color: '#c4743f', opts: [['150 g', 4], ['6-pack', 22]], rating: 4.5, reviews: 1034, diet: ['Vegan', 'Gluten-free'], desc: 'Thick-cut, kettle-cooked potato chips with the perfect crunch, tossed in just a little sea salt. Snackable to the very last crumb.', nutri: { Energy: '2060 kJ / 495 kcal', Fat: '28 g', 'of which saturates': '2.4 g', Carbohydrate: '52 g', Protein: '6 g' }, ingredients: 'Potatoes, sunflower oil, sea salt.', storage: 'Store in a cool, dry place. Reseal after opening.' },
  { id: 11, name: 'Seasonal Veg Box', cat: 'fresh', shape: 'crate', color: '#b89a6f', opts: [['Small (3 kg)', 24], ['Large (6 kg)', 42]], rating: 4.8, reviews: 876, tag: 'Bestseller', diet: ['Organic', 'Vegan', 'Gluten-free'], desc: 'A weekly mix of the freshest organic, in-season vegetables from local farms, picked and packed within 24 hours. Plastic-free and compostable.', nutri: { Contents: '8–10 seasonal varieties', Origin: 'Local organic farms', Packaging: 'Compostable & recyclable', Typical: 'Roots, leaves, alliums, tomatoes', Serves: '2–3 people (small)' }, ingredients: 'Fresh organic vegetables. Contents vary each week with the harvest.', storage: 'Refrigerate on arrival. Most produce keeps 5–7 days.' },
  { id: 12, name: 'Orchard Fruit Box', cat: 'fresh', shape: 'fruitcrate', color: '#b89a6f', opts: [['Small (3 kg)', 22], ['Large (6 kg)', 38]], rating: 4.7, reviews: 641, tag: 'New', diet: ['Organic', 'Vegan', 'Gluten-free'], desc: 'Juicy, ripe seasonal fruit — apples, pears, berries and stone fruit — hand-picked at peak sweetness and delivered cold.', nutri: { Contents: '6–8 seasonal varieties', Origin: 'Local orchards', Packaging: 'Compostable & recyclable', Typical: 'Apples, pears, plums, berries', Serves: '2–3 people (small)' }, ingredients: 'Fresh organic fruit. Contents vary each week with the harvest.', storage: 'Store in a cool place. Refrigerate berries and soft fruit.' }
];
PRODUCTS.forEach(p => p.price = p.opts[0][1]);

const CATEGORIES = [
  { slug: 'fresh', name: 'Fresh Boxes', shape: 'crate', color: '#b89a6f' },
  { slug: 'pantry', name: 'Pantry', shape: 'bottle', color: '#8a9a4f' },
  { slug: 'coffee-tea', name: 'Coffee & Tea', shape: 'bag', color: '#6b4a38' },
  { slug: 'bakery', name: 'Bakery', shape: 'loaf', color: '#c9955a' },
  { slug: 'spreads', name: 'Honey & Jam', shape: 'jar', color: '#d99a2b' },
  { slug: 'snacks', name: 'Snacks & Sweet', shape: 'box', color: '#5a4033' }
];
const DIETS = ['Organic', 'Vegan', 'Gluten-free'];

/* ---- SVG artwork generator (flat, matte shapes) ---- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt));
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => c(v).toString(16).padStart(2, '0')).join('');
}
function productSVG(shape, color) {
  const lt = shade(color, 18), dk = shade(color, -34), cream = '#fbf7ee', ink = '#2a332c';
  const label = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${cream}"/><circle cx="${x + w / 2}" cy="${y + h * .38}" r="${Math.min(w, h) * .17}" fill="${color}"/><rect x="${x + w * .2}" y="${y + h * .68}" width="${w * .6}" height="4" rx="2" fill="${ink}" opacity=".55"/><rect x="${x + w * .3}" y="${y + h * .8}" width="${w * .4}" height="3" rx="1.5" fill="${ink}" opacity=".25"/>`;
  let b = '', shadow = 92;
  switch (shape) {
    case 'jar':
      b = `<rect x="74" y="26" width="92" height="28" rx="7" fill="${dk}"/><rect x="74" y="26" width="92" height="7" rx="3" fill="${lt}" opacity=".35"/>
        <rect x="66" y="52" width="108" height="122" rx="22" fill="#ece5d3"/><rect x="71" y="68" width="98" height="100" rx="17" fill="${color}"/>
        ${label(82, 96, 76, 50)}<rect x="76" y="76" width="7" height="84" rx="3.5" fill="#fff" opacity=".18"/>`; break;
    case 'bottle':
      b = `<rect x="106" y="6" width="28" height="16" rx="5" fill="${dk}"/><rect x="109" y="20" width="22" height="38" rx="5" fill="${color}"/>
        <path d="M109 56 Q68 64 68 104 V168 Q68 180 80 180 H160 Q172 180 172 168 V104 Q172 64 131 56 Z" fill="${color}"/>
        ${label(82, 100, 76, 58)}<rect x="76" y="90" width="6" height="76" rx="3" fill="#fff" opacity=".16"/>`; break;
    case 'bag':
      shadow = 84;
      b = `<path d="M66 36 H174 L182 172 Q182 182 172 182 H68 Q58 182 58 172 Z" fill="${color}"/>
        <rect x="64" y="28" width="112" height="16" rx="3" fill="${dk}"/><path d="M64 44 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6" stroke="${lt}" stroke-width="1.5" fill="none" opacity=".5"/>
        ${label(78, 80, 84, 70)}<path d="M66 60 L62 170" stroke="#fff" stroke-width="5" opacity=".14" stroke-linecap="round"/>`; break;
    case 'box':
      b = `<rect x="58" y="28" width="124" height="152" rx="8" fill="${color}"/><rect x="58" y="28" width="124" height="22" rx="6" fill="${dk}"/>
        ${label(72, 72, 96, 76)}<rect x="68" y="158" width="104" height="6" rx="3" fill="${lt}" opacity=".5"/>`; break;
    case 'tin':
      b = `<rect x="56" y="42" width="128" height="26" rx="9" fill="${dk}"/><rect x="60" y="62" width="120" height="114" rx="12" fill="${color}"/>
        <rect x="60" y="92" width="120" height="50" fill="${cream}"/><circle cx="120" cy="117" r="14" fill="${color}"/><rect x="72" y="150" width="96" height="5" rx="2.5" fill="${lt}" opacity=".6"/>
        <rect x="68" y="70" width="7" height="98" rx="3.5" fill="#fff" opacity=".16"/>`; break;
    case 'loaf':
      shadow = 98;
      b = `<path d="M26 122 Q24 58 120 54 Q216 58 214 122 Q214 164 120 168 Q26 164 26 122 Z" fill="${color}"/>
        <path d="M26 122 Q24 58 120 54 Q216 58 214 122 Q200 100 120 98 Q40 100 26 122Z" fill="${lt}" opacity=".45"/>
        <path d="M78 84 Q96 110 88 134 M118 76 Q136 106 128 138 M158 84 Q176 110 168 132" stroke="#f3dcb4" stroke-width="9" fill="none" stroke-linecap="round"/>
        <circle cx="62" cy="116" r="2.5" fill="#f5ead3"/><circle cx="184" cy="108" r="2.5" fill="#f5ead3"/><circle cx="148" cy="148" r="2.5" fill="#f5ead3"/><circle cx="92" cy="152" r="2.5" fill="#f5ead3"/>`; break;
    case 'croissant':
      shadow = 94;
      b = `<ellipse cx="46" cy="136" rx="17" ry="12" transform="rotate(-38 46 136)" fill="${dk}"/><ellipse cx="194" cy="136" rx="17" ry="12" transform="rotate(38 194 136)" fill="${dk}"/>
        <ellipse cx="74" cy="118" rx="26" ry="22" transform="rotate(-22 74 118)" fill="${color}"/><ellipse cx="166" cy="118" rx="26" ry="22" transform="rotate(22 166 118)" fill="${color}"/>
        <ellipse cx="120" cy="104" rx="34" ry="34" fill="${lt}"/>
        <path d="M100 82 Q108 104 102 128 M120 74 Q128 104 120 134 M140 82 Q132 104 138 128" stroke="${dk}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"/>
        <path d="M60 100 Q70 118 62 136 M180 100 Q170 118 178 136" stroke="${dk}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"/>`; break;
    case 'crate':
    case 'fruitcrate': {
      const produce = shape === 'crate'
        ? [['#c0583e', 70, 82, 20], ['#7d9560', 104, 72, 24], ['#d99a43', 142, 80, 18], ['#8aa56a', 170, 86, 20], ['#c0583e', 96, 94, 16], ['#e0b04a', 136, 98, 15]]
        : [['#d1704d', 70, 84, 20], ['#e0b04a', 104, 74, 23], ['#8a6a9a', 142, 82, 18], ['#7d9560', 172, 88, 19], ['#d1704d', 100, 98, 15], ['#c0583e', 138, 98, 15]];
      b = `<rect x="30" y="92" width="180" height="84" rx="6" fill="${dk}"/>` +
        produce.map(([c, x, y, r]) => `<circle cx="${x + 16}" cy="${y}" r="${r}" fill="${c}"/>`).join('') +
        (shape === 'crate' ? `<path d="M120 56 Q116 40 100 34 M120 56 Q126 38 142 32" stroke="#6f8a4c" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="98" cy="34" rx="10" ry="5" transform="rotate(-30 98 34)" fill="#7d9560"/><ellipse cx="144" cy="32" rx="10" ry="5" transform="rotate(30 144 32)" fill="#7d9560"/>` : '') +
        `<rect x="26" y="104" width="188" height="72" rx="6" fill="${color}"/><path d="M26 128 H214 M26 152 H214" stroke="${dk}" stroke-width="3"/><rect x="40" y="110" width="8" height="60" rx="3" fill="${dk}" opacity=".35"/><rect x="192" y="110" width="8" height="60" rx="3" fill="${dk}" opacity=".35"/>`; break; }
  }
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="120" cy="186" rx="${shadow}" ry="5" fill="#202a22" opacity=".08"/>${b}</svg>`;
}
const tintOf = hex => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},.2)`; };
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const pct = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;

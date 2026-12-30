// Every piece in the shop. Change names, prices, sizes and words here.
// cloth: the patch colour beside the photo. tall: portrait photo. out: sizes that are sold out.
// OUTFITS decides which four pieces are worn together. Each piece belongs to one outfit.
const CLOTHES = ['XS', 'S', 'M', 'L', 'XL'], SHOES = ['36', '37', '38', '39', '40', '41'], ONE = ['One size'];
const PRODUCTS = [
  { id: 'stripe-dress', name: 'Deckchair stripe dress', type: 'Dresses', price: 118, colour: 'Multi', cloth: '#a592db', pics: 2, sizes: CLOTHES, out: ['XS'], text: 'A sleeveless dress in wide stripes of red, yellow and blue. The stripes meet at a waist seam, and the skirt flares from there.' },
  { id: 'ditsy-dress', name: 'Ditsy print midi dress', type: 'Dresses', price: 96, colour: 'White', cloth: '#f29ba1', pics: 2, sizes: CLOTHES, out: [], text: 'A white midi dress scattered with a tiny red print. V neck, short fluttered sleeves and a split that lets it move.' },
  { id: 'brushstroke-dress', name: 'Brushstroke satin dress', type: 'Dresses', price: 128, colour: 'Multi', cloth: '#202243', pics: 2, sizes: CLOTHES, out: ['XL'], text: 'Streaks of green, red and white on black satin. A gathered high neck, elbow sleeves and a fitted waist.' },
  { id: 'column-dress', name: 'Column evening dress', type: 'Dresses', price: 164, colour: 'Black', cloth: '#9251b6', pics: 1, sizes: CLOTHES, out: [], text: 'Strapless, black and cut close to the floor, with a high split at one side for sitting, dancing and stairs.' },
  { id: 'red-rollneck', name: 'Red roll-neck jumper', type: 'Knits and tops', price: 82, colour: 'Red', cloth: '#0b4a70', pics: 1, sizes: CLOTHES, out: [], text: 'A bright red jumper with a soft roll neck and a relaxed body. Push the sleeves up and leave it untucked.' },
  { id: 'cobalt-knit', name: 'Cobalt V-neck jumper', type: 'Knits and tops', price: 88, colour: 'Blue', cloth: '#b3001b', pics: 2, sizes: CLOTHES, out: ['S'], text: 'Deep cobalt with a ribbed body, a wide V neck and roomy sleeves.' },
  { id: 'cable-knit', name: 'Cricket cable jumper', type: 'Knits and tops', price: 92, colour: 'White', cloth: '#9fb4c4', pics: 1, sizes: CLOTHES, out: [], text: 'White cables with dark bands at the neck and cuffs. Cut long and loose.' },
  { id: 'houndstooth-knit', name: 'Big houndstooth jumper', type: 'Knits and tops', price: 110, colour: 'Black', cloth: '#f6b43c', pics: 1, sizes: CLOTHES, out: [], text: 'Houndstooth blown up to poster size, in black and off-white, with a tall plain neck.' },
  { id: 'white-shirt', name: 'Plain white shirt', type: 'Knits and tops', price: 64, colour: 'White', cloth: '#8fa3e8', pics: 2, sizes: CLOTHES, out: [], text: 'A white shirt with a small collar and full sleeves. It goes under everything here.' },
  { id: 'breton-top', name: 'Breton stripe top', type: 'Knits and tops', price: 48, colour: 'Blue', cloth: '#2b3f95', pics: 1, sizes: CLOTHES, out: ['L'], text: 'Navy and white stripes, a wide neck and sleeves that stop below the elbow.' },
  { id: 'coral-skirt', name: 'Coral wrap skirt', type: 'Skirts', price: 72, colour: 'Red', cloth: '#0f5f5c', pics: 1, sizes: CLOTHES, out: [], text: 'A light coral skirt that wraps at the front and swings when you walk.' },
  { id: 'pleated-skirt', name: 'Toffee pleated skirt', type: 'Skirts', price: 78, colour: 'Brown', cloth: '#d98a4a', pics: 1, sizes: CLOTHES, out: [], text: 'Narrow pleats in toffee brown, ending mid-calf so your boots show.' },
  { id: 'denim-skirt', name: 'Faded denim maxi skirt', type: 'Skirts', price: 84, colour: 'Blue', cloth: '#6fa3bd', pics: 2, sizes: CLOTHES, out: ['XS'], text: 'Long straight denim that fades from pale at the hip to deep blue at the hem, with a split at the front.' },
  { id: 'powder-jacket', name: 'Powder blue jacket', type: 'Jackets', price: 158, colour: 'Blue', cloth: '#a9c3cc', pics: 1, sizes: CLOTHES, out: [], text: 'Double-breasted with dark buttons and flap pockets. Shown with matching trousers, which are not sold here.' },
  { id: 'pink-coat', name: 'Rose tailored coat', type: 'Jackets', price: 198, colour: 'Pink', cloth: '#f08fb0', pics: 1, sizes: CLOTHES, out: ['M'], text: 'A rose pink coat with wide lapels and straight, generous sleeves. Wear it open.' },
  { id: 'velvet-blazer', name: 'Gold button blazer', type: 'Jackets', price: 146, colour: 'Black', cloth: '#1f4d3a', pics: 2, sizes: CLOTHES, out: [], text: 'A long dark blazer with four gold buttons and a deep lapel, shaped at the waist.' },
  { id: 'pinstripe-blazer', name: 'Pinstripe blazer', type: 'Jackets', price: 138, colour: 'Black', cloth: '#91b1ab', pics: 2, sizes: CLOTHES, out: [], text: 'Black with a fine white stripe. Roll the sleeves to the elbow, as shown.' },
  { id: 'cream-jacket', name: 'Cream suit jacket', type: 'Jackets', price: 152, colour: 'White', cloth: '#07483e', pics: 1, sizes: CLOTHES, out: ['S'], text: 'One button, soft shoulders and a long line, in warm cream.' },
  { id: 'buckle-bag', name: 'Double buckle bag', type: 'Bags', price: 124, colour: 'Black', cloth: '#e3dd5a', pics: 1, sizes: ONE, out: [], text: 'A small black barrel bag with two buckled straps and rolled handles.' },
  { id: 'fold-clutch', name: 'Fold-over clutch', type: 'Bags', price: 68, colour: 'Brown', cloth: '#e08347', pics: 1, sizes: ONE, out: [], text: 'A tan clutch with an envelope flap and a gold clasp.' },
  { id: 'plum-backpack', name: 'Plum backpack', type: 'Bags', price: 116, colour: 'Pink', cloth: '#7a1f63', pics: 1, sizes: ONE, out: [], text: 'A tall, slim backpack in plum with a flat zipped top.' },
  { id: 'zigzag-clutch', name: 'Zigzag woven clutch', type: 'Bags', price: 54, colour: 'Multi', cloth: '#8e1b3a', pics: 1, sizes: ONE, out: [], text: 'A zipped clutch woven in black, white and red zigzags.' },
  { id: 'suede-loafer', name: 'Blue snaffle loafers', type: 'Shoes', price: 98, colour: 'Blue', cloth: '#fec681', pics: 1, sizes: SHOES, out: ['41'], text: 'Dusty blue loafers with a gold bar across the front and a low heel.' },
  { id: 'gold-loafer', name: 'Gold snaffle loafers', type: 'Shoes', price: 104, colour: 'Yellow', cloth: '#b4c8c3', pics: 1, sizes: SHOES, out: ['38'], text: 'The same loafer in crinkled gold. Flat enough for a long day.' },
  { id: 'woven-heel', name: 'Woven toe heels', type: 'Shoes', price: 112, colour: 'Black', cloth: '#f0803c', pics: 2, sizes: SHOES, out: [], text: 'Black pointed heels with a woven toe and an orange lining.' },
  { id: 'bow-flat', name: 'Red bow heels', type: 'Shoes', price: 86, colour: 'Red', cloth: '#c40123', pics: 1, sizes: SHOES, out: ['36'], text: 'Pointed red shoes with a large bow on each toe.' },
  { id: 'leopard-heel', name: 'Leopard point heels', type: 'Shoes', price: 89, colour: 'Brown', cloth: '#a94a2e', pics: 1, sizes: SHOES, out: [], text: 'Leopard print, a black pointed toe and a small bow.' },
  { id: 'fringe-boot', name: 'Fringed ankle boots', type: 'Shoes', price: 134, colour: 'Brown', cloth: '#7a3b1d', pics: 1, sizes: SHOES, out: [], text: 'Rust brown boots with a block heel and two rows of fringe.' }
];
const OUTFITS = [
  ['stripe-dress', 'cobalt-knit', 'buckle-bag', 'suede-loafer'],
  ['ditsy-dress', 'pink-coat', 'zigzag-clutch', 'bow-flat'],
  ['red-rollneck', 'denim-skirt', 'pinstripe-blazer', 'woven-heel'],
  ['column-dress', 'cream-jacket', 'fold-clutch', 'leopard-heel'],
  ['pleated-skirt', 'white-shirt', 'cable-knit', 'fringe-boot'],
  ['brushstroke-dress', 'velvet-blazer', 'plum-backpack', 'gold-loafer'],
  ['coral-skirt', 'breton-top', 'houndstooth-knit', 'powder-jacket']
];
const TYPES = ['Dresses', 'Knits and tops', 'Skirts', 'Jackets', 'Bags', 'Shoes'];
const COLOURS = { Red: '#d3142b', Pink: '#f08fb0', Yellow: '#d9b64a', Blue: '#2f55b8', Brown: '#a9602f', Black: '#1c1420', White: '#ffffff', Multi: '#a592db' };
const DELIVERY = { standard: { name: 'Standard, 3 to 5 days', cost: 6 }, express: { name: 'Express, next day', cost: 14 } };
const FREE_OVER = 150; // standard delivery is free from this amount

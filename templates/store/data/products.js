/*
  Everything you sell. Each page, the search and the bag read from this one list.

  price     in dollars. "sizes" is optional: [name, price], and the first one is the price in lists.
  liters    how much room it takes in a bag. "holds" is how much a bag can carry.
  size      width, height and depth in centimeters
  colors    names from the list below
  drawing   how the picture in components/art.jsx behaves: its top edge, its size beside a bag,
            where a bag opens, and which part the close-up shows
*/
export const colors = {
  'Harbor blue': '#2f5d73', Rust: '#c4532f', Moss: '#4f6b4a', Sun: '#e0a93b', Ink: '#26364a', Fog: '#7a94a6', Sand: '#d8b27a', Chalk: '#e6dfd0', Oak: '#c99a5f', Walnut: '#7d5234',
}

export const categories = [
  { id: 'bags', name: 'Bags', title: 'Bags that open again on Monday', text: 'Canvas, rope and leather you can mend. Try one with your own things before you choose.' },
  { id: 'table', name: 'Table', title: 'For the table and the picnic', text: 'Enamel, stoneware, linen and oak. All of it can take a knock.' },
  { id: 'home', name: 'Home', title: 'For the cabin and the hallway', text: 'Wool, light and rope for the place you come back to.' },
]

export const products = [
  {
    id: 'dock-tote', name: 'Dock tote', category: 'bags', price: 68, liters: 5, holds: 16, size: [40, 38, 14], weight: 720, colors: ['Harbor blue', 'Rust', 'Moss', 'Sun'], isNew: false, best: true,
    about: 'The bag we started with. Heavy canvas, a doubled base, and handles that go all the way under.',
    points: ['Stands up by itself when you load it', 'One pocket inside for keys and a phone', 'Handles long enough for a shoulder in a coat'],
    made: '610 gram cotton canvas with webbing handles', care: 'Brush it when it is dry. Wash by hand in cold water and let it hang.',
    rating: 4.8, count: 412, reviews: [['Ida L.', 5, 'Five years of ferry commutes and only the label has faded.'], ['Marcus T.', 5, 'I tried it with my things on the site first. It fit exactly like that.'], ['Joan P.', 4, 'Stiff for the first month, perfect after that.']],
    drawing: { top: 28, beside: 1, opens: 79, close: '60 98 80 80' },
  },
  {
    id: 'weekender', name: 'Ferry weekender', category: 'bags', price: 168, liters: 12, holds: 38, size: [52, 32, 26], weight: 1450, colors: ['Harbor blue', 'Ink', 'Moss', 'Rust'], best: true, wide: true,
    about: 'Two nights away in one bag. It opens wide, lies flat, and slides under a ferry seat.',
    points: ['Opens along the whole top', 'Leather corners where bags wear out first', 'Fits as hand luggage on most airlines'],
    made: '610 gram waxed canvas, bridle leather, brass zip', care: 'Wipe with a damp cloth. Wax it again once a year.',
    rating: 4.9, count: 268, reviews: [['Tove R.', 5, 'The corners look better now than when it was new.'], ['Sam W.', 5, 'Two nights, one pair of boots, still closes.'], ['Lena K.', 4, 'Not light, but you can tell why.']],
    drawing: { top: 32, beside: 1.12, opens: 84, close: '104 84 86 86' },
  },
  {
    id: 'rolltop-backpack', name: 'Rolltop backpack', category: 'bags', price: 142, liters: 7, holds: 22, size: [30, 46, 16], weight: 980, colors: ['Moss', 'Ink', 'Rust', 'Sun'], isNew: true,
    about: 'Roll it down for the day, or let it grow for the way home. Rain stays outside.',
    points: ['Grows from 16 to 22 liters', 'A padded sleeve for a 15 inch laptop', 'The buckle works with gloves on'],
    made: 'Waxed canvas with a recycled lining', care: 'Wipe with a damp cloth. Do not machine wash.',
    rating: 4.7, count: 193, reviews: [['Niko A.', 5, 'Biked through a storm. The laptop never knew.'], ['Grace H.', 5, 'I like that there is only one buckle.'], ['Ben O.', 4, 'I would take a second outside pocket.']],
    drawing: { top: 8, beside: 1.05, opens: 27, close: '56 60 88 88' },
  },
  {
    id: 'pocket-sling', name: 'Pocket sling', category: 'bags', price: 58, liters: 3, holds: 4, size: [26, 17, 8], weight: 310, colors: ['Rust', 'Sun', 'Ink', 'Fog'], isNew: true,
    about: 'Phone, keys, wallet, a paperback. Nothing else fits, and that is the idea.',
    points: ['Wear it in front or on your back', 'One strap that sets with one hand', 'A flat pocket behind for a passport'],
    made: 'Waxed canvas, brass zip', care: 'Wipe with a damp cloth.',
    rating: 4.6, count: 141, reviews: [['Ravi S.', 5, 'I stopped losing my keys.'], ['Hanne B.', 4, 'My big notebook does not fit, a small one does.'], ['Leo M.', 5, 'The color is even better outside.']],
    drawing: { top: 26, beside: 0.72, opens: 98, close: '98 88 84 84' },
  },
  {
    id: 'net-bag', name: 'Net bag', category: 'bags', price: 18, liters: 0.3, holds: 14, size: [38, 40, 2], weight: 90, colors: ['Sun', 'Rust', 'Harbor blue', 'Chalk'], best: true,
    about: 'It hides in a pocket until you pass the market. Then it carries twelve kilos of oranges.',
    points: ['Folds up as small as a fist', 'Knotted by hand, not woven', 'Dries in an hour'],
    made: 'Cotton cord, knotted by hand', care: 'Machine wash, warm.',
    rating: 4.7, count: 655, reviews: [['Mia F.', 5, 'I own four. My sister took two.'], ['Oskar D.', 5, 'Has carried a watermelon. Twice.'], ['Ann C.', 4, 'Small things fall out, so I use it for big ones.']],
    drawing: { top: 24, beside: 0.95, opens: 82, close: '60 76 84 84' },
  },
  {
    id: 'wash-bag', name: 'Wash bag', category: 'bags', price: 36, liters: 3, holds: 3, size: [26, 16, 11], weight: 220, colors: ['Fog', 'Moss', 'Rust', 'Ink'],
    about: 'Stands open beside a small sink and hangs from a hook when there is no room.',
    points: ['A lining you can wipe clean', 'The leather loop doubles as a hook', 'Tall enough for a full size bottle'],
    made: 'Waxed canvas with a coated cotton lining', care: 'Turn it inside out and rinse.',
    rating: 4.8, count: 207, reviews: [['Paul E.', 5, 'Finally one that stays open.'], ['Yuki N.', 5, 'The loop is so simple and so useful.'], ['Clara V.', 4, 'I wish it came in yellow.']],
    drawing: { top: 91, beside: 0.5, opens: 95, close: '18 86 74 74' },
  },
  {
    id: 'enamel-mug', name: 'Enamel mug', category: 'table', price: 16, sizes: [['One', 16], ['Set of four', 56]], liters: 0.8, size: [9, 8, 9], weight: 160, colors: ['Chalk', 'Harbor blue', 'Rust', 'Moss'], best: true,
    about: 'For the campfire, the desk and the kitchen. Drop it and it only gets a story.',
    points: ['Works on a gas stove and over a fire', 'Holds 350 milliliters', 'Safe in the dishwasher'],
    made: 'Steel with two coats of enamel', care: 'Dishwasher is fine. No microwave.',
    rating: 4.6, count: 980, reviews: [['Dora J.', 5, 'Mine has three chips and I like it more.'], ['Emil G.', 4, 'Gets hot at the rim, so wait a minute.'], ['Sofia R.', 5, 'The blue one is the good one.']],
    drawing: { top: 62, beside: 0.36, close: '40 56 78 78' },
  },
  {
    id: 'stoneware-bowl', name: 'Stoneware bowl', category: 'table', price: 28, liters: 1.6, size: [18, 8, 18], weight: 540, colors: ['Harbor blue', 'Moss', 'Rust', 'Sun'], isNew: true,
    about: 'Dipped once by hand, so every line is different. Big enough for soup with friends in it.',
    points: ['Every glaze line is different', 'Holds 800 milliliters', 'Safe in the oven up to 220 degrees'],
    made: 'Stoneware, glazed and fired on the island', care: 'Dishwasher and microwave are fine.',
    rating: 4.9, count: 122, reviews: [['Inge M.', 5, 'I eat everything from this now.'], ['Theo P.', 5, 'Heavy in a good way.'], ['Kim L.', 4, 'The color is a little darker than I expected.']],
    drawing: { top: 92, beside: 0.44, close: '20 90 84 84' },
  },
  {
    id: 'steel-flask', name: 'Steel flask', category: 'table', price: 34, liters: 1, size: [7, 26, 7], weight: 340, colors: ['Rust', 'Harbor blue', 'Sun', 'Moss'], best: true,
    about: 'Hot until dinner, cold until tomorrow. The loop is there so you can clip it on.',
    points: ['Hot for 12 hours, cold for 24', 'Holds 750 milliliters', 'New seals are free, for as long as you own it'],
    made: 'Double wall steel, 90 percent recycled', care: 'Wash by hand. Leave the lid off to dry.',
    rating: 4.8, count: 534, reviews: [['Jonas W.', 5, 'Tea at six, still hot at four.'], ['Mei T.', 5, 'They sent me a new seal the same week.'], ['Aldo B.', 4, 'A tight fit in my bike holder.']],
    drawing: { top: 6, beside: 0.5, close: '58 84 78 78' },
  },
  {
    id: 'tea-towel', name: 'Linen tea towel', category: 'table', price: 14, sizes: [['One', 14], ['Set of four', 48]], liters: 0.5, size: [50, 70, 0.2], weight: 120, colors: ['Harbor blue', 'Rust', 'Moss', 'Sun'],
    about: 'Dries glasses without a trace. Also a bread cover, a napkin and a flag.',
    points: ['Gets softer with each wash', 'A loop in the middle, where hooks want it', 'Woven, not printed'],
    made: 'Linen from Belgium', care: 'Machine wash up to 60 degrees.',
    rating: 4.7, count: 388, reviews: [['Vera H.', 5, 'No lint at all.'], ['Noah S.', 5, 'I bought the set and gave away none.'], ['Ruth K.', 4, 'It needs one wash before it dries well.']],
    drawing: { top: 14, beside: 0.44, close: '52 24 72 72' },
  },
  {
    id: 'oak-board', name: 'Oak board', category: 'table', price: 46, liters: 1.8, size: [22, 38, 2], weight: 1100, colors: ['Oak', 'Walnut'],
    about: 'Cut on one side, serve on the other. The hole is for a hook, not for looks.',
    points: ['Cut from one piece, not glued', 'Oiled three times', 'Send it back once and we sand it for free'],
    made: 'Oak or walnut from storm-felled trees', care: 'Wash by hand, dry standing up, oil it twice a year.',
    rating: 4.8, count: 176, reviews: [['Greta S.', 5, 'It came back from sanding like new.'], ['Omar D.', 5, 'Heavy, flat, beautiful.'], ['Lily A.', 4, 'You do need to oil it.']],
    drawing: { top: 10, beside: 0.56, close: '60 96 80 80' },
  },
  {
    id: 'coffee-pot', name: 'Enamel coffee pot', category: 'table', price: 54, liters: 2.8, size: [21, 22, 14], weight: 780, colors: ['Harbor blue', 'Moss', 'Rust', 'Chalk'], isNew: true,
    about: 'Eight cups, one pot, any stove. It belongs on a fire but it will take a kitchen.',
    points: ['Eight cups in one go', 'Works on gas, induction and fire', 'The spout does not drip'],
    made: 'Steel with three coats of enamel', care: 'Wash by hand. Coffee marks come off with baking soda.',
    rating: 4.6, count: 89, reviews: [['Finn L.', 5, 'The whole campsite came over.'], ['Petra O.', 4, 'The handle gets warm on a fire. Use a towel.'], ['Hugo R.', 5, 'It really does not drip.']],
    drawing: { top: 20, beside: 0.54, close: '4 62 84 84' },
  },
  {
    id: 'wool-blanket', name: 'Wool blanket', category: 'home', price: 128, sizes: [['Single', 128], ['Double', 168]], liters: 7, size: [180, 130, 1], weight: 1300, colors: ['Rust', 'Harbor blue', 'Moss', 'Sun'], best: true, wide: true,
    about: 'Woven for boats, so it is warm when damp. Comes rolled, with straps to carry it.',
    points: ['Warm even when it is damp', 'The leather straps are included', 'Woven at the last mill on the coast'],
    made: 'New wool from island sheep', care: 'Air it outside. Wash it cold with wool soap once a year.',
    rating: 4.9, count: 301, reviews: [['Astrid N.', 5, 'The dog and I share it now.'], ['Cal B.', 5, 'Has been to nine beaches.'], ['Maud E.', 4, 'It itches a little until the first wash.']],
    drawing: { top: 68, beside: 0.62, close: '100 98 90 90' },
  },
  {
    id: 'tin-candle', name: 'Tin candle', category: 'home', price: 24, liters: 0.6, size: [8, 7, 8], weight: 260, colors: ['Moss', 'Rust', 'Fog', 'Ink'],
    about: 'Smells of rope, pine tar and a little smoke. When it is finished, the tin keeps your screws.',
    points: ['Burns for 45 hours', 'Refills cost 14 dollars', 'No dye in the wax'],
    made: 'Rapeseed wax in a steel tin', care: 'Burn it for two hours the first time.',
    rating: 4.5, count: 260, reviews: [['Elsa T.', 5, 'Like walking into a boat shed.'], ['Jon H.', 4, 'Strong for a small room.'], ['Bea C.', 5, 'I am on my sixth refill.']],
    drawing: { top: 48, beside: 0.32, close: '58 96 84 84' },
  },
  {
    id: 'storm-lantern', name: 'Storm lantern', category: 'home', price: 64, liters: 3.6, size: [16, 28, 16], weight: 890, colors: ['Sun', 'Harbor blue', 'Rust', 'Moss'], best: true,
    about: 'The light the harbor used before the harbor had power. It stays lit in a gale.',
    points: ['Burns for 20 hours on one filling', 'Stays lit in strong wind', 'Glass, wick and burner can all be replaced'],
    made: 'Painted steel and heat-proof glass', care: 'Trim the wick. Clean the glass with newspaper.',
    rating: 4.8, count: 154, reviews: [['Rune K.', 5, 'The power went out. We did not notice.'], ['Ada W.', 5, 'The yellow makes me happy.'], ['Tim F.', 4, 'Buy a funnel with it.']],
    drawing: { top: 14, beside: 0.54, close: '56 52 88 88' },
  },
  {
    id: 'harbor-umbrella', name: 'Harbor umbrella', category: 'home', price: 48, liters: 1.4, size: [8, 88, 8], weight: 460, colors: ['Sun', 'Ink', 'Rust', 'Fog'], soldOut: true,
    about: 'Turns inside out in a storm, and then turns back. We tested that forty times.',
    points: ['Sprung ribs that give way and come back', 'A handle of bent ash', 'We replace single ribs for 6 dollars'],
    made: 'Recycled canopy, steel ribs, ash handle', care: 'Dry it open.',
    rating: 4.7, count: 98, reviews: [['Nora G.', 5, 'It bent, I laughed, it was fine.'], ['Karl J.', 5, 'The handle is a pleasure.'], ['Eve M.', 4, 'Longer than I thought.']],
    drawing: { top: 4, beside: 0.66, close: '66 40 68 68' },
  },
  {
    id: 'log-book', name: 'Log book', category: 'home', price: 19, liters: 0.5, size: [14, 21, 2], weight: 310, colors: ['Ink', 'Rust', 'Moss', 'Sun'],
    about: 'Made for ship logs: numbered pages and paper that takes ink in the rain.',
    points: ['192 numbered pages', 'Lies flat from the first page', 'Paper you can write on when it is wet'],
    made: 'Cloth cover, stone paper, sewn', care: 'Write in it.',
    rating: 4.7, count: 344, reviews: [['Ivo P.', 5, 'I write in the bath now.'], ['Sara D.', 5, 'The numbered pages changed my work.'], ['Will A.', 4, 'I would love a dotted one.']],
    drawing: { top: 36, beside: 0.42, close: '46 40 76 76' },
  },
  {
    id: 'rope-mat', name: 'Rope mat', category: 'home', price: 52, sizes: [['Small', 52], ['Large', 78]], liters: 4, size: [60, 60, 2], weight: 1700, colors: ['Sand', 'Harbor blue', 'Rust', 'Moss'], isNew: true,
    about: 'Coiled from old mooring rope. It has already held a boat, so it can hold a hallway.',
    points: ['Each one was a rope on a working boat', 'Shake it, hose it, done', 'Lies flat after a day'],
    made: 'Mooring rope that has retired, sewn by hand', care: 'Rinse it with a hose.',
    rating: 4.8, count: 77, reviews: [['Mats O.', 5, 'It smelled of sea for a week. I miss it.'], ['Lou V.', 5, 'Sand just falls through.'], ['Jan R.', 4, 'Thicker than my door allows, so measure first.']],
    drawing: { top: 28, beside: 0.6, close: '8 30 84 84' },
  },
]

export const productOf = (id) => products.find((product) => product.id === id)
export const colorOf = (name) => colors[name]

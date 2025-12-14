export const categories = [
  { id: 'kitchen', name: 'Kitchen', slug: 'kitchen', image: '/images/kitchen.png' },
  { id: 'bedroom', name: 'Bedroom', slug: 'bedroom', image: '/images/bedroom.png' },
  { id: 'living-room', name: 'Living Room', slug: 'living-room', image: '/images/living.png' },
  { id: 'utility', name: 'Utility', slug: 'utility', image: '/images/utility.png' },
  { id: 'terrace', name: 'Terrace', slug: 'terrace', image: '/images/terrace.png' },
];

export const products = [
  // Kitchen Collection
  {
    id: 'k1',
    name: 'Compact wet Waste Bin (1L)',
    slug: 'compact-wet-waste-bin-1l',
    price: 399,
    category: 'kitchen',
    description: 'A sleek, compact wet waste bin with a pop-up lid. Easy to clean and maintain.',
    image: '/images/kitchen-dustbin.png',
    features: [
      'One-touch pop-up lid for hygienic access',
      'Compact 1L capacity perfect for kitchen countertops',
      'Removable inner bucket for easy cleaning',
      'Soft pastel brownish finish to match modern kitchens'
    ],
    specs: {
      'Dimensions': '14cm x 14cm x 16cm',
      'Capacity': '1.0 Liters',
      'Material': 'High-Grade ABS Plastic',
      'Weight': '250g',
      'Color': 'Pastel Chestnut'
    },
    care: [
      'Wipe with a damp cloth',
      'Wash inner bucket with mild soap',
      'Do not use abrasive scrubbers on the outer shell'
    ],
    usage: 'Perfect for disposing of tea bags, vegetable peels, and other small wet waste items while cooking.'
  },
  {
    id: 'k2',
    name: 'Fermentation-Ready Batter Store (Set of 2)',
    slug: 'batter-store-set',
    price: 899,
    category: 'kitchen',
    description: 'Set of 3L and 1L containers optimised for batter storage. Features a pressure release valve.',
    image: '/images/kitchen-batter.png',
    features: [
      'Built-in pressure release valve prevents overflows during fermentation',
      'Transparent volume scale for tracking rising levels',
      'Airtight seal for long-term storage in the fridge',
      'Ergonomic handle for easy pouring'
    ],
    specs: {
      'Dimensions (Large)': '18cm dia x 22cm',
      'Dimensions (Small)': '12cm dia x 14cm',
      'Capacity': '3 Liters + 1 Liter',
      'Material': 'Food-Grade BPA-Free Plastic',
      'Microwave Safe': 'No'
    },
    care: [
      'Dishwasher safe (top rack)',
      'Clean valve area with a small brush',
      'Avoid pouring boiling liquids directly'
    ],
    usage: 'Ideal for fermenting Idli/Dosa batter overnight. The valve releases CO2 while keeping contaminants out.'
  },
  {
    id: 'k3',
    name: 'Wide-Mouth Oil Pot with Ladle Slot (1.1L)',
    slug: 'wide-mouth-oil-pot-1.1l',
    price: 399,
    category: 'kitchen',
    description: 'Accessibility focussed 1.1L glass oil pot. Wide mouth design allows easy ladle usage.',
    image: '/images/kitchen-oilpot.png',
    features: [
      'Extra wide mouth accommodates standard ladles',
      'Flip-top lid with dedicated ladle cutout',
      'Drip-free spout for mess-free pouring',
      'Ergonomic handle for comfortable grip'
    ],
    specs: {
      'Dimensions': '12cm x 16cm',
      'Capacity': '1.1 Liters',
      'Material': 'Borosilicate Glass + PP Lid',
      'Weight': '400g',
      'Heat Resistance': 'Up to 120°C'
    },
    care: [
      'Glass body is dishwasher safe',
      'Hand wash the lid mechanism',
      'Clean spout regularly to prevent oil buildup'
    ],
    usage: 'Store cooking oil for daily use. The slot allows you to keep a small ladle inside for easy dosing.'
  },
  {
    id: 'k4',
    name: 'Minimalist Dish Drying Rack',
    slug: 'minimalist-dish-rack',
    price: 1299,
    category: 'kitchen',
    description: 'Elegant white metal rack with bamboo handles. Includes a rotating drainage spout.',
    image: '/images/kitchen-dishrack.png',
    features: [
      'Rust-proof powder coated steel frame',
      'Sustainable bamboo handles for a warm touch',
      '360° rotating drainage spout directs water to the sink',
      'Removable cutlery holder included'
    ],
    specs: {
      'Dimensions': '42cm x 30cm x 15cm',
      'Material': 'Carbon Steel, Bamboo, Plastic',
      'Weight': '1.2 kg',
      'Color': 'Matte White',
      'Load Capacity': '10 kg'
    },
    care: [
      'Wipe down weekly to prevent limescale',
      'Dry bamboo handles if they get overly wet',
      'Empty cutlery holder regularly'
    ],
    usage: 'Place next to your sink. Adjust the spout to drain directly into the basin to keep your counters dry.'
  },
  {
    id: 'k5',
    name: 'Under-Sink Sliding Organizer',
    slug: 'undersink-sliding-organizer',
    price: 1999,
    category: 'kitchen',
    description: 'Two-tier sliding drawer system to maximize under-sink storage.',
    image: '/images/kitchen-undersink.png',
    features: [
      'Smooth sliding drawers for easy access to back items',
      'Mesh design allows visibility and drainage',
      'Rubber feet prevent slipping and scratching',
      'Fits around standard plumbing pipes'
    ],
    specs: {
      'Dimensions': '35cm x 28cm x 40cm',
      'Material': 'Coated Steel',
      'Weight': '1.8 kg',
      'Tiers': '2',
      'Assembly': 'Tool-free'
    },
    care: [
      'Wipe clean with a damp cloth',
      'Check glides periodically for smooth operation'
    ],
    usage: 'Transform the chaotic space under your sink. Store cleaning supplies on the bottom and sponges/brushes on top.'
  },

  // Bedroom Collection
  {
    id: 'b1',
    name: 'Under-Bed Storage with Wheels',
    slug: 'under-bed-storage-wheeled',
    price: 899,
    category: 'bedroom',
    description: 'Maximize your storage space with this sleek, low-profile organizer.',
    image: '/images/bedroom-underbed-wheeled.png',
    features: [
      '360° rotating silent wheels for easy gliding',
      'Dust-proof fabric cover with clear window',
      'Robust metal frame holds heavy items',
      'Low profile design fits under most beds'
    ],
    specs: {
      'Dimensions': '80cm x 45cm x 15cm',
      'Material': 'Non-Woven Fabric, Metal Frame',
      'Capacity': '50 Liters',
      'Weight': '1.5 kg',
      'Color': 'Grey / White'
    },
    care: [
      'Spot clean fabric with mild soap',
      'Vacuum inside occasionally',
      'Ensure wheels are free of hair/dust'
    ],
    usage: 'Store off-season clothes, shoes, or extra bedding efficiently under your bed.'
  },
  {
    id: 'b2',
    name: 'Bamboo Drawer Dividers (Set of 4)',
    slug: 'bamboo-drawer-dividers',
    price: 599,
    category: 'bedroom',
    description: 'Spring-loaded bamboo dividers to organize your socks, underwear, and t-shirts.',
    image: '/images/bedroom-dividers.png',
    features: [
      'Spring-loaded mechanism enables custom fit',
      'Non-slip rubber pads protect drawer walls',
      'Sustainable natural bamboo construction',
      'Stackable for deep drawers'
    ],
    specs: {
      'Length': 'Adjustable 30cm - 45cm',
      'Height': '6cm',
      'Material': '100% Bamboo',
      'Set Includes': '4 Dividers',
      'Finish': 'Smooth Varnish'
    },
    care: [
      'Wipe with a clean dry cloth',
      'Do not soak in water',
      'Apply mineral oil yearly to maintain luster'
    ],
    usage: 'Compress to insert, then release to lock in place. Perfect for separating socks, ties, and innerwear.'
  },
  {
    id: 'b3',
    name: 'Bedside Felt Caddy',
    slug: 'bedside-felt-caddy',
    price: 299,
    category: 'bedroom',
    description: 'Keep your phone, tablet, and book within arm\'s reach.',
    image: '/images/bedroom-caddy.png',
    features: [
      'Installs in seconds - just tuck under mattress',
      'Soft felt protects screens from scratches',
      'Multiple pockets for phone, remote, and glasses',
      'Cable port for charging devices'
    ],
    specs: {
      'Dimensions': '32cm x 20cm',
      'Material': 'High-Density Felt',
      'Pockets': '5',
      'Color': 'Charcoal Grey',
      'Max Load': '2 kg'
    },
    care: [
      'Hand wash only',
      'Air dry flat',
      'Use lint roller to remove dust'
    ],
    usage: 'Slide the long flap between your mattress and box spring. Keep your nightstand clutter-free.'
  },
  {
    id: 'b4',
    name: 'Collapsible Canvas Hamper',
    slug: 'collapsible-canvas-hamper',
    price: 799,
    category: 'bedroom',
    description: 'Minimalist laundry solution. Stands upright when empty and collapses flat.',
    image: '/images/bedroom-hamper.png',
    features: [
      'Waterproof PE coating inside',
      'Sturdy bamboo rim maintains shape',
      'Collapses flat for easy storage',
      'Long cotton handles for easy carrying'
    ],
    specs: {
      'Dimensions': '40cm dia x 50cm height',
      'Capacity': '60 Liters',
      'Material': 'Cotton Canvas, Bamboo',
      'Weight': '0.6 kg',
      'Lining': 'Waterproof'
    },
    care: [
      'Wipe interior with damp cloth',
      'Do not machine wash (bamboo rim)',
      'Air out regularly'
    ],
    usage: 'Keep your laundry organized. The waterproof lining means you can carry damp towels without leaking.'
  },
  {
    id: 'b5',
    name: 'Over-Door Valet Hook',
    slug: 'over-door-valet-hook',
    price: 399,
    category: 'bedroom',
    description: 'No-drill hanging solution for your tomorrow\'s outfit.',
    image: '/images/bedroom-valet.png',
    features: [
      'Holds up to 5 hangers securely',
      'Folds down when not in use',
      'Padded foam backing protects door finish',
      'Heavy-duty steel construction'
    ],
    specs: {
      'Dimensions': '20cm arm length',
      'Door Thickness': 'Fits up to 4.5cm',
      'Material': 'Carbon Steel',
      'Weight Capacity': '5 kg',
      'Color': 'Matte Black'
    },
    care: [
      'Wipe with dry cloth',
      'Check door clearance before closing'
    ],
    usage: 'Plan your outfit the night before. Hang your shirt, pants, and jacket ready for the morning.'
  },

  // Living Room Collection
  {
    id: 'l1',
    name: 'Minimalist Cable Management Box',
    slug: 'minimalist-cable-box',
    price: 599,
    category: 'living-room',
    description: 'Hide unsightly power strips and tangled wires.',
    image: '/images/cable-box.png',
    features: [
      'Hides 4-plug extension cords easily',
      'Ventilated base prevents overheating',
      'Rubber feet for stability',
      'Child and pet safe design'
    ],
    specs: {
      'Dimensions': '30cm x 13cm x 13cm',
      'Material': 'ABS Plastic (Fire Retardant)',
      'Weight': '350g',
      'Color': 'White / Grey',
      'Compatibility': 'Standard Power Strips'
    },
    care: [
      'Dust regularly',
      'Wipe with a dry cloth',
      'Ensure vents are not blocked'
    ],
    usage: 'Place your power strip inside, route cables through the side slots, and close the lid for a clean look.'
  },
  {
    id: 'l2',
    name: 'PU Leather Remote Organizer',
    slug: 'remote-organizer',
    price: 499,
    category: 'living-room',
    description: 'A home for every remote. Premium vegan leather organizer.',
    image: '/images/living-remote.png',
    features: [
      'Premium vegan leather exterior',
      'Soft velvet lining protects remotes',
      '3-step design for easy visibility',
      'Compact footprint saves table space'
    ],
    specs: {
      'Dimensions': '18cm x 14cm x 14cm',
      'Material': 'PU Leather, MDF structure',
      'Compartments': '5',
      'Weight': '300g',
      'Color': 'Black / Tan'
    },
    care: [
      'Wipe with slightly damp cloth',
      'Do not use alcohol-based cleaners',
      'Vacuum interior to remove dust'
    ],
    usage: 'Ideal for coffee tables. Stores TV remotes, AC controllers, and even your phone or glasses.'
  },
  {
    id: 'l3',
    name: 'Geometric Concrete Coasters (Set of 4)',
    slug: 'concrete-coasters',
    price: 399,
    category: 'living-room',
    description: 'Functional art for your table. Hexagonal concrete coasters.',
    image: '/images/living-coasters.png',
    features: [
      'Hand-poured concrete for unique texture',
      'Cork base prevents scratches on furniture',
      'Sealed height avoids water rings',
      'Modern hexagonal geometry'
    ],
    specs: {
      'Dimensions': '10cm x 10cm',
      'Material': 'Concrete, Cork',
      'Set Includes': '4 Coasters',
      'Weight': '100g each',
      'Finish': 'Sealed Matte'
    },
    care: [
      'Wipe spills immediately',
      'Do not soak in water',
      'Not dishwasher safe'
    ],
    usage: 'Protect your wooden surfaces with style. Fits everything from coffee mugs to large tumblers.'
  },
  {
    id: 'l4',
    name: 'Sofa Arm Tray Table',
    slug: 'sofa-arm-tray',
    price: 799,
    category: 'living-room',
    description: 'Turn your sofa arm into a stable table.',
    image: '/images/living-armtray.png',
    features: [
      'Flexible slat design fits any armrest shape',
      'Anti-slip velvet backing',
      'Natural wood grain finish',
      'Rolls up for easy storage'
    ],
    specs: {
      'Dimensions': '40cm x 25cm',
      'Material': 'Bamboo / Pine',
      'Backing': 'Non-slip Fabric',
      'Weight': '800g',
      'Load': 'Supports coffee mugs & plates'
    },
    care: [
      'Wipe with damp cloth',
      'Dry immediately',
      'Use a coaster for hot drinks'
    ],
    usage: 'Drape over your sofa arm to create an instant stable surface for your morning coffee or evening snack.'
  },
  {
    id: 'l5',
    name: 'Mid-Century Nesting Plant Stand',
    slug: 'nesting-plant-stand',
    price: 1299,
    category: 'living-room',
    description: 'Elevate your greenery. Ceramic pot with a beech wood stand.',
    image: '/images/living-plantstand.png',
    features: [
      'Solid beech wood legs',
      'Ceramic pot with drainage hole',
      'Mid-century modern aesthetic',
      'Easy tool-free assembly'
    ],
    specs: {
      'Total Height': '35cm',
      'Pot Diameter': '20cm',
      'Material': 'Ceramic, Beech Wood',
      'Weight': '2.5 kg',
      'Color': 'White Pot, Natural Wood'
    },
    care: [
      'Wipe stand with wood polish',
      'Use a saucer inside if used indoors',
      'Hand wash pot'
    ],
    usage: 'Give your favorite Monstera or Snake Plant the spotlight it deserves. Perfect for corners.'
  },

  // Utility Collection
  {
    id: 'u1',
    name: '3-Tier Rolling Utility Cart',
    slug: 'rolling-utility-cart',
    price: 2499,
    category: 'utility',
    description: 'The ultimate organizer on wheels. Heavy-duty mesh shelves.',
    image: '/images/utility-cart.png',
    features: [
      '3 large mesh baskets for ventilation',
      'Heavy-duty steel frame (holds 20kg)',
      'Lockable wheels for stability',
      'Ergonomic handle for steering'
    ],
    specs: {
      'Dimensions': '45cm x 35cm x 85cm',
      'Material': 'Powder Coated Steel',
      'Shelf Capacity': '5 kg per shelf',
      'Weight': '4.5 kg',
      'Assembly': 'Required'
    },
    care: [
      'Wipe with soapy water',
      'Dry thoroughly to prevent rust',
      'Tighten screws periodically'
    ],
    usage: 'An all-rounder: Use as a bar cart, art supply station, or mobile pantry.'
  },
  {
    id: 'u2',
    name: 'Wall-Mounted Mop & Broom Holder',
    slug: 'mop-broom-holder',
    price: 499,
    category: 'utility',
    description: 'Get your cleaning tools off the floor.',
    image: '/images/utility-mopholder.png',
    features: [
      'Rolling ball grips hold handles securely',
      'Foldable hooks for cloths and dustpans',
      'Easy wall installation',
      'Works with various handle thicknesses'
    ],
    specs: {
      'Dimensions': '40cm length',
      'Slots': '5 handle slots',
      'Hooks': '6 foldable hooks',
      'Material': 'ABS Plastic',
      'Mounting': 'Screws (included)'
    },
    care: [
      'Wipe clean',
      'Ensure wall mount is secure'
    ],
    usage: 'Mount in your utility closet or behind a door. Push handles up to lock, pull to release.'
  },
  {
    id: 'u3',
    name: 'Foldable Wall Drying Rack',
    slug: 'foldable-drying-rack',
    price: 1899,
    category: 'utility',
    description: 'Space-saving efficiency. Expands when you need it.',
    image: '/images/utility-dryingrack.png',
    features: [
      'Accordion design retracts fully to wall',
      'Multiple rods for generous drying space',
      'Rust-proof aluminium construction',
      'Includes hooks for small items'
    ],
    specs: {
      'Expanded Width': '60cm',
      'Material': 'Space Grade Aluminium',
      'Load Capacity': '15 kg',
      'Rods': '5',
      'Color': 'Matte Black / Silver'
    },
    care: [
      'Wipe with dry cloth',
      'Avoid overloading single rods'
    ],
    usage: 'Perfect for small apartments. Pull out to dry delicates, push back to reclaim space.'
  },
  {
    id: 'u4',
    name: 'Amber Glass Spray Bottles (Set of 2)',
    slug: 'amber-spray-bottles',
    price: 599,
    category: 'utility',
    description: 'Make your cleaning kit beautiful. UV-protecting amber glass.',
    image: '/images/utility-spraybottles.png',
    features: [
      'UV-protection preserves essential oils',
      'Adjustable nozzle (Mist/Stream/Off)',
      'BPA-free trigger mechanism',
      'Minimalist waterproof labels included'
    ],
    specs: {
      'Capacity': '500ml',
      'Material': 'Amber Glass',
      'Set Includes': '2 Bottles, 2 Triggers',
      'Weight': '300g each',
      'Height': '22cm'
    },
    care: [
      'Glass bottle is dishwasher safe',
      'Flush trigger with warm water if clogged',
      'Handle with care'
    ],
    usage: 'Mix your own eco-friendly cleaners (Vinegar+Water) or store plant mists.'
  },
  {
    id: 'u5',
    name: 'Ironing Board Hanger & Caddy',
    slug: 'ironing-board-caddy',
    price: 699,
    category: 'utility',
    description: 'Safe storage for your hot iron and ironing board.',
    image: '/images/utility-ironingcaddy.png',
    features: [
      'Heat-resistant PBT material (up to 200°C)',
      'Integrated hooks for ironing board',
      'Cord storage hook included',
      'Universal fit for most irons'
    ],
    specs: {
      'Dimensions': '15cm x 30cm',
      'Material': 'Heat-Resistant PBT',
      'Mounting': 'Wall Screw',
      'Color': 'White',
      'Compatibility': 'T-Leg & 4-Leg Boards'
    },
    care: [
      'Wipe clean',
      'Ensure iron is unplugged before storing'
    ],
    usage: 'Mount near a power outlet. Store your hot iron safely immediately after use.'
  },

  // Terrace Collection
  {
    id: 't1',
    name: '3-Tier Metal Planter Stand',
    slug: 'terrace-planter-stand',
    price: 1499,
    category: 'terrace',
    description: 'Create a vertical garden on your balcony. Weather-proof metal stand.',
    image: '/images/terrace-planter.png',
    features: [
      'Vertical design maximizes balcony space',
      'Weather-resistant coating preventing rust',
      'Foldable design for easy transport',
      'Holds up to 6 medium pots'
    ],
    specs: {
      'Dimensions': '60cm x 60cm x 80cm',
      'Material': 'Powder Coated Iron',
      'Weight': '3.5 kg',
      'Color': 'Black',
      'Tiers': '3'
    },
    care: [
      'Wipe with damp cloth',
      'Touch up scratches to prevent rust',
      'Bring inside during cyclones/storms'
    ],
    usage: 'Create a green corner on your balcony. Place trailing plants on the bottom and sun-lovers on top.'
  },
  {
    id: 't2',
    name: 'Balcony Railing Planters (Set of 2)',
    slug: 'railing-planters',
    price: 699,
    category: 'terrace',
    description: 'Maximize your edge space. UV-stabilized heavy plastic planters.',
    image: '/images/terrace-rail-planters.png',
    features: [
      'Fits standard balcony railings (up to 3 inch)',
      'Compression fit prevents tipping',
      'Built-in drainage trays',
      'UV-resistant plastic wont fade'
    ],
    specs: {
      'Dimensions': '30cm x 30cm',
      'Material': 'UV-Stabilized PP',
      'Set Includes': '2 Planters',
      'Color': 'Terracotta / White',
      'Soil Capacity': '5 Liters'
    },
    care: [
      'Wipe clean',
      'Clear drainage holes regularly'
    ],
    usage: 'Straddle over your railing. Perfect for herbs, petunias, or succulents.'
  },
  {
    id: 't3',
    name: 'Minimalist Long-Spout Watering Can',
    slug: 'long-spout-watering-can',
    price: 799,
    category: 'terrace',
    description: 'Precision hydration for your plants. The long spout reaches deep.',
    image: '/images/terrace-watering-can.png',
    features: [
      'Long narrow spout for precision pouring',
      'Large opening for easy filling',
      'Ergonomic handle balance',
      'Rust-resistant galvanized finish'
    ],
    specs: {
      'Capacity': '1.5 Liters',
      'Material': 'Galvanized Steel',
      'Dimensions': '35cm length',
      'Weight': '400g (Empty)',
      'Color': 'Matte Green / Silver'
    },
    care: [
      'Empty after use to prevent corrosion',
      'Wipe dry',
      'Store indoors'
    ],
    usage: 'Water dense foliage without wetting the leaves. The spout gets right to the soil base.'
  },
  {
    id: 't4',
    name: 'Macramé Plant Hanger (Set of 2)',
    slug: 'macrame-plant-hanger',
    price: 499,
    category: 'terrace',
    description: 'Add a boho touch to your garden. 100% Cotton rope hangers.',
    image: '/images/terrace-macrame.png',
    features: [
      'Hand-woven from durable cotton rope',
      'Stainless steel suspension ring',
      'Fits pots from 10cm to 20cm diameter',
      'Versatile design for indoor/outdoor'
    ],
    specs: {
      'Length': '100cm',
      'Material': 'Cotton Cord',
      'Set Includes': '2 Hangers',
      'Weight Capacity': '4 kg',
      'Color': 'Natural Cream'
    },
    care: [
      'Hand wash gently with mild soap',
      'Air dry only',
      'Bring inside during heavy rain'
    ],
    usage: 'Suspend from a ceiling hook or bracket. Adds vertical interest and keeps plants away from pets.'
  },
  {
    id: 't5',
    name: 'Seed & Tool Organizer Tin',
    slug: 'seed-tool-tin',
    price: 599,
    category: 'terrace',
    description: 'Keep your gardening essentials safe. Enamel coated metal tin.',
    image: '/images/terrace-seed-tin.png',
    features: [
      'Divided compartments for seed packets',
      'Large section for trowels/shears',
      'Tight-fitting lid keeps moisture out',
      'Vintage enamel finish'
    ],
    specs: {
      'Dimensions': '25cm x 15cm x 15cm',
      'Material': 'Powder Coated Steel',
      'Compartments': '3',
      'Weight': '800g',
      'Color': 'Cream'
    },
    care: [
      'Wipe with dry cloth',
      'Ensure contents are dry before closing'
    ],
    usage: 'Your go-to garden kit. Carry it out with you when you tend to your plants.'
  },
];

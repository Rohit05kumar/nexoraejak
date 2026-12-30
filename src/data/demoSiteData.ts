import { WebsiteTemplate } from '../types';
import { ASSETS } from './seedData';

export interface DemoItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  tag?: string;
  variants?: string[];
  image?: string;
}

export interface DemoHighlight {
  label: string;
  value: string;
}

export interface DemoGalleryImage {
  src: string;
  caption: string;
}

export interface DemoSiteContent {
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroVariant: 'fullbleed' | 'split';
  storyEyebrow: string;
  storyTitle: string;
  storyBody: string;
  highlights: DemoHighlight[];
  navItems: string[];
  sectionTitle: string;
  sectionSubtitle: string;
  tabs: string[];
  tabItems: DemoItem[][];
  isShop: boolean;
  bookingTitle: string;
  bookingSubmitLabel: string;
  bookingFieldLabel: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  footerNote: string;
  galleryTitle: string;
  galleryImages: DemoGalleryImage[];
}

export function getDemoSiteContent(tpl: WebsiteTemplate): DemoSiteContent {
  switch (tpl.layoutStyle) {
    case 'luxury-dining':
      return {
        tagline: 'Modern Hearth & Tasting Room',
        heroTitle: 'Fire, season, and unhurried evenings.',
        heroSubtitle:
          'An intimate 36-seat dining room crafting wood-fired tasting menus anchored in regional farms, wild coastal catch, and slow fermentation.',
        primaryCta: 'Reserve a Table',
        secondaryCta: 'Explore Dishes',
        heroVariant: 'fullbleed',
        storyEyebrow: 'The Kitchen',
        storyTitle: 'Cooked slowly over live embers.',
        storyBody:
          'Every evening begins at dawn with produce selected directly from small orchards and coastal fisheries. Our kitchen pairs classic hearth restraint with bright seasonal acidity across five- and eight-course progressions.',
        highlights: [
          { label: 'Seating', value: '36 Guests' },
          { label: 'Tasting Menu', value: '5 & 8 Courses' },
          { label: 'Private Room', value: 'Up to 12' },
        ],
        navItems: ['Dishes', 'Kitchen', 'Gallery', 'Reserve'],
        sectionTitle: 'Signature Plates & Tasting Menu',
        sectionSubtitle: 'Fresh seasonal plates crafted nightly in our open-hearth kitchen.',
        tabs: ['Signature Dishes', 'Vegetarian', 'Wine & Pairings'],
        tabItems: [
          [
            {
              id: 'vd-3',
              name: 'Glazed Coastal Sea Bass',
              subtitle: 'Crisp skin fillet over silky fennel velouté, charred lemon & sea herbs',
              price: 2150,
              priceLabel: '₹2,150',
              tag: 'Chef’s Signature',
              image: ASSETS.dishSeaBass,
            },
            {
              id: 'vd-4',
              name: 'Slow-Braised Short Rib',
              subtitle: '12-hour reduction jus, whipped celeriac purée & caramelized pearl onions',
              price: 2450,
              priceLabel: '₹2,450',
              tag: 'Hearth Special',
              image: ASSETS.dishShortRib,
            },
            {
              id: 'vd-5',
              name: 'Dark Chocolate & Fig Tart',
              subtitle: '70% single-origin ganache, flaky sea salt, roasted fresh figs & cocoa crumb',
              price: 890,
              priceLabel: '₹890',
              tag: 'Dessert',
              image: ASSETS.dishChocolateTart,
            },
            {
              id: 'vd-1',
              name: 'Chef’s Evening Tasting Table',
              subtitle: 'Five curated courses paired with warm candlelight & tableside service',
              price: 4200,
              priceLabel: '₹4,200 / guest',
              tag: 'Experience',
              image: ASSETS.restaurantLuxury,
            },
          ],
          [
            {
              id: 'vd-6',
              name: 'Warm Artisan Sourdough Course',
              subtitle: '48-hour fermented boule served with whipped cultured butter & coffee oil',
              price: 680,
              priceLabel: '₹680',
              tag: 'V',
              image: ASSETS.cafeBakery,
            },
            {
              id: 'vd-7',
              name: 'Dark Chocolate Ganache Tart',
              subtitle: 'Silky chocolate custard topped with roasted orchard figs & sea salt',
              price: 850,
              priceLabel: '₹850',
              tag: 'Vegetarian',
              image: ASSETS.dishChocolateTart,
            },
          ],
          [
            {
              id: 'vd-10',
              name: 'Sommelier Reserve Flight',
              subtitle: 'Five curated pours balanced against smoky hearth mains & delicate seafood',
              price: 3800,
              priceLabel: '₹3,800',
              tag: 'Wine Pairing',
              image: ASSETS.restaurantLuxury,
            },
            {
              id: 'vd-11',
              name: 'Coastal Pairing Menu',
              subtitle: 'Crisp mineral white paired tableside with pan-seared coastal sea bass',
              price: 2900,
              priceLabel: '₹2,900',
              tag: 'Featured',
              image: ASSETS.dishSeaBass,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Reserve Your Table',
        bookingSubmitLabel: 'Confirm Reservation Request',
        bookingFieldLabel: 'Preferred Date & Party Size',
        address: '18 Pali Hill Lane, Bandra West, Mumbai',
        hours: 'Tue – Sun · 6:30 PM – 11:30 PM',
        phone: '+91 98200 00142',
        email: 'reservations@velourdining.example',
        footerNote: 'Smart casual attire appreciated. Private dining room available on request.',
        galleryTitle: 'Inside the Dining Room & Kitchen',
        galleryImages: [
          { src: ASSETS.dishSeaBass, caption: 'Pan-Seared Sea Bass & Fennel Velouté' },
          { src: ASSETS.dishShortRib, caption: 'Slow-Braised Short Rib over Celeriac' },
          { src: ASSETS.dishChocolateTart, caption: 'Roasted Fig & Dark Chocolate Tart' },
          { src: ASSETS.restaurantLuxury, caption: 'Evening Candlelight Service' },
        ],
      };

    case 'artisan-cafe':
      return {
        tagline: 'Neighborhood Coffee Roastery',
        heroTitle: 'Small-batch coffee poured with quiet care.',
        heroSubtitle:
          'Single-estate beans roasted every Tuesday alongside flaky laminated pastries and naturally leavened sourdough.',
        primaryCta: 'Book a Tasting Table',
        secondaryCta: 'View Coffee Bar',
        heroVariant: 'split',
        storyEyebrow: 'Roasting Philosophy',
        storyTitle: 'Direct harvests from Chikmagalur & beyond.',
        storyBody:
          'We roast light-to-medium profiles to preserve delicate floral aromatics, caramel sweetness, and crisp chocolate finishes. Drop in for a slow morning pour-over or grab a warm pastry on your way to work.',
        highlights: [
          { label: 'Roast Days', value: 'Tue & Fri' },
          { label: 'Sourdough', value: '48h Ferment' },
          { label: 'Seating', value: 'Indoor & Patio' },
        ],
        navItems: ['Coffee', 'Bakery', 'Gallery', 'Visit'],
        sectionTitle: 'Coffee Bar & Fresh Bakes',
        sectionSubtitle: 'Oat, almond, and lactose-free milks available across every espresso drink.',
        tabs: ['House Favorites', 'Pastries & Desserts', 'Evening Small Plates'],
        tabItems: [
          [
            {
              id: 'rg-1',
              name: 'Velvet Flat White & Croissant',
              subtitle: 'Double ristretto with silky micro-foam paired with warm butter pastry',
              price: 490,
              priceLabel: '₹490',
              tag: 'Morning Combo',
              image: ASSETS.cafeBakery,
            },
            {
              id: 'rg-2',
              name: 'Dark Chocolate Fig Tart Slice',
              subtitle: 'Pairs effortlessly with our single-origin Ratnagiri espresso pour',
              price: 380,
              priceLabel: '₹380',
              tag: 'Dessert Bar',
              image: ASSETS.dishChocolateTart,
            },
          ],
          [
            {
              id: 'rg-8',
              name: 'Cultured Butter Croissant',
              subtitle: 'Three-day laminated dough, crisp golden honeycomb crumb',
              price: 220,
              priceLabel: '₹220',
              tag: 'Baked 8 AM',
              image: ASSETS.cafeBakery,
            },
            {
              id: 'rg-9',
              name: 'Roasted Fig & Cocoa Tart',
              subtitle: 'Silky dark ganache baked in crisp chocolate tart crust',
              price: 390,
              priceLabel: '₹390',
              tag: 'Limited Daily',
              image: ASSETS.dishChocolateTart,
            },
          ],
          [
            {
              id: 'rg-10',
              name: 'Braised Short Rib Brioche',
              subtitle: 'Evening café kitchen special with celeriac cream & crispy shallot',
              price: 680,
              priceLabel: '₹680',
              tag: 'After 5 PM',
              image: ASSETS.dishShortRib,
            },
            {
              id: 'rg-11',
              name: 'Classic Smash Burger & Fries',
              subtitle: 'Weekend café brunch plate served hot with rosemary skin-on fries',
              price: 440,
              priceLabel: '₹440',
              tag: 'Brunch',
              image: ASSETS.burgerCraft,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Reserve a Corner Table or Cupping Session',
        bookingSubmitLabel: 'Request Booking',
        bookingFieldLabel: 'Date, Time & Group Size',
        address: '42 12th Main Road, Indiranagar, Bengaluru',
        hours: 'Daily · 7:30 AM – 8:30 PM',
        phone: '+91 98450 00198',
        email: 'hello@roastandgrain.example',
        footerNote: 'Whole beans ground fresh to order for espresso, French press, or pour-over.',
        galleryTitle: 'Fresh From the Bar & Oven',
        galleryImages: [
          { src: ASSETS.cafeBakery, caption: 'Morning Espresso & Butter Croissant' },
          { src: ASSETS.dishChocolateTart, caption: 'Afternoon Fig & Ganache Tart' },
          { src: ASSETS.burgerCraft, caption: 'Weekend Brunch Burger Plate' },
        ],
      };

    case 'craft-burger':
      return {
        tagline: 'Cast-Iron Smash Kitchen',
        heroTitle: 'Crispy lacy edges. Melted cheddar. Zero shortcuts.',
        heroSubtitle:
          'Freshly ground patties pressed sizzling onto heavy steel, stacked on butter-toasted brioche buns with house dill pickles and rosemary fries.',
        primaryCta: 'Order Pickup Now',
        secondaryCta: 'Browse Menu',
        heroVariant: 'fullbleed',
        storyEyebrow: 'How We Grill',
        storyTitle: 'Fresh grind daily, never frozen.',
        storyBody:
          'We skip bloated menus and focus on perfecting high-heat smash technique, warm brioche buns baked locally every morning, and tangy house sauces crafted in small batches.',
        highlights: [
          { label: 'Pickup Ready', value: '15–20 Min' },
          { label: 'Buns', value: 'Baked Daily' },
          { label: 'Combo Save', value: 'Up to 15%' },
        ],
        navItems: ['Burgers', 'Sides', 'Desserts', 'Pickup'],
        sectionTitle: 'Order For Pickup',
        sectionSubtitle: 'Choose your style and tap "+ Add to Bag" to build your pickup order.',
        tabs: ['Smash Burgers', 'Hearty Plates', 'Sweet Finish'],
        tabItems: [
          [
            {
              id: 'ec-1',
              name: 'The Double Classic Smash',
              subtitle: 'Two seared patties, double aged cheddar, caramelized onions, house pickles & fries',
              price: 380,
              priceLabel: '₹380',
              tag: 'Best Seller',
              variants: ['Single', 'Double', 'Triple'],
              image: ASSETS.burgerCraft,
            },
            {
              id: 'ec-2',
              name: 'Slow-Braised Brisket Plate',
              subtitle: 'Rich dark jus, velvety mash & crisp roasted greens',
              price: 540,
              priceLabel: '₹540',
              tag: 'Grill Special',
              variants: ['Regular', 'Large'],
              image: ASSETS.dishShortRib,
            },
          ],
          [
            {
              id: 'ec-4',
              name: 'Crispy Fish & Fennel Plate',
              subtitle: 'Golden seared coastal fillet with zesty charred lemon sauce',
              price: 490,
              priceLabel: '₹490',
              tag: 'Coastal',
              variants: ['Regular', 'Combo + Fries'],
              image: ASSETS.dishSeaBass,
            },
            {
              id: 'ec-5',
              name: 'Caramelized Onion Burger Combo',
              subtitle: 'Double cheddar stack paired with rosemary sea-salt fries',
              price: 480,
              priceLabel: '₹480',
              tag: 'Value Combo',
              variants: ['Classic', 'Spicy'],
              image: ASSETS.burgerCraft,
            },
          ],
          [
            {
              id: 'ec-6',
              name: 'Dark Chocolate Fig Tart',
              subtitle: 'Rich ganache slice with flaky sea salt to finish your meal',
              price: 290,
              priceLabel: '₹290',
              tag: 'Dessert',
              image: ASSETS.dishChocolateTart,
            },
            {
              id: 'ec-7',
              name: 'Fresh Espresso & Pastry Box',
              subtitle: 'Warm butter croissant paired with house iced or hot coffee',
              price: 320,
              priceLabel: '₹320',
              image: ASSETS.cafeBakery,
            },
          ],
        ],
        isShop: true,
        bookingTitle: 'Schedule Group Order or Catering',
        bookingSubmitLabel: 'Send Order Enquiry',
        bookingFieldLabel: 'Pickup Time & Headcount',
        address: 'Shop 7, Koramangala 4th Block, Bengaluru',
        hours: 'Daily · 12:00 PM – 11:30 PM',
        phone: '+91 99001 00811',
        email: 'orders@embercraft.example',
        footerNote: 'Hot off the griddle for dine-in, takeaway, and direct pickup orders.',
        galleryTitle: 'Fresh Off The Griddle',
        galleryImages: [
          { src: ASSETS.burgerCraft, caption: 'Double Cheddar Smash & Rosemary Fries' },
          { src: ASSETS.dishShortRib, caption: 'House Slow-Braised Grill Plate' },
          { src: ASSETS.dishChocolateTart, caption: 'Dark Chocolate Sea Salt Tart' },
        ],
      };

    case 'bakery':
      return {
        tagline: 'Artisan Boulangerie & Patisserie',
        heroTitle: 'Naturally leavened loaves, baked before sunrise.',
        heroSubtitle:
          'Heritage stone-milled sourdough, laminated butter viennoiserie, and bespoke celebration tarts crafted in small daily batches.',
        primaryCta: 'Enquire About Cakes',
        secondaryCta: 'Daily Oven Menu',
        heroVariant: 'split',
        storyEyebrow: 'Slow Fermentation',
        storyTitle: 'Time and cultured butter are our main ingredients.',
        storyBody:
          'We allow every sourdough loaf to ferment calmly for 40+ hours for fuller flavor and crisp caramelized crust. Celebration tarts are finished to order with seasonal fruit and single-origin chocolate.',
        highlights: [
          { label: 'Morning Batch', value: '8:00 AM' },
          { label: 'Afternoon Tart', value: '3:30 PM' },
          { label: 'Custom Cakes', value: '48h Notice' },
        ],
        navItems: ['Daily Bakes', 'Tarts', 'Gallery', 'Visit'],
        sectionTitle: 'From Our Ovens',
        sectionSubtitle: 'Fresh batches sell through quickly on weekends—pre-orders recommended.',
        tabs: ['Viennoiserie & Coffee', 'Signature Tarts'],
        tabItems: [
          [
            {
              id: 'ml-1',
              name: 'Cultured Butter Croissant',
              subtitle: 'Laminated 48-hour dough dusted lightly with icing sugar',
              price: 220,
              priceLabel: '₹220',
              tag: '8 AM Bake',
              image: ASSETS.cafeBakery,
            },
            {
              id: 'ml-2',
              name: 'Dark Chocolate Fig Tart',
              subtitle: 'Crisp cocoa shortcrust filled with silky 70% dark chocolate ganache',
              price: 1850,
              priceLabel: '₹1,850 (Whole)',
              tag: 'Pre-Order',
              image: ASSETS.dishChocolateTart,
            },
          ],
          [
            {
              id: 'ml-6',
              name: 'Whole Fig & Ganache Celebration Tart',
              subtitle: 'Serves 8–10 guests · Flaky sea salt & roasted orchard figs',
              price: 2100,
              priceLabel: '₹2,100',
              tag: 'Signature',
              image: ASSETS.dishChocolateTart,
            },
            {
              id: 'ml-7',
              name: 'Weekend Pastry & Espresso Box',
              subtitle: 'Assorted warm viennoiserie curated for brunch tables',
              price: 1200,
              priceLabel: '₹1,200',
              tag: 'Box of 6',
              image: ASSETS.cafeBakery,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Pre-Order a Custom Celebration Cake',
        bookingSubmitLabel: 'Request Cake Quote',
        bookingFieldLabel: 'Event Date, Flavour & Weight',
        address: '29 Khan Market Middle Lane, New Delhi',
        hours: 'Wed – Mon · 8:00 AM – 7:00 PM',
        phone: '+91 98110 00452',
        email: 'orders@maisonlevain.example',
        footerNote: 'Custom wedding dessert tables and café wholesale supply available.',
        galleryTitle: 'Today’s Bakehouse Highlights',
        galleryImages: [
          { src: ASSETS.cafeBakery, caption: 'Flaky Morning Croissants & Coffee' },
          { src: ASSETS.dishChocolateTart, caption: 'Whole Roasted Fig Chocolate Tart' },
        ],
      };

    case 'gym':
      return {
        tagline: 'Architectural Strength & Movement Club',
        heroTitle: 'Focused strength training without the crowd.',
        heroSubtitle:
          'Calibrated steel racks, expert coaching capped at 8 athletes per session, and a private cedar sauna recovery suite built for steady progress.',
        primaryCta: 'Book Trial Session',
        secondaryCta: 'Explore Programs',
        heroVariant: 'fullbleed',
        storyEyebrow: 'Training Philosophy',
        storyTitle: 'Consistency outperforms chaos.',
        storyBody:
          'No flashing screens or packed machines. Ironhaus follows structured 12-week progressive strength blocks guided by certified coaches, balanced alongside mobility and thermal recovery.',
        highlights: [
          { label: 'Class Cap', value: '8 Members Max' },
          { label: 'Equipment', value: 'Calibrated Steel' },
          { label: 'Recovery', value: 'Cedar Sauna' },
        ],
        navItems: ['Programs', 'Facility', 'Memberships', 'Trial'],
        sectionTitle: 'Training Programs & Recovery',
        sectionSubtitle: 'Explore our dedicated coaching zones or reserve a complimentary trial pass.',
        tabs: ['Strength & Conditioning', 'Recovery & Floor', 'Memberships'],
        tabItems: [
          [
            {
              id: 'ih-1',
              name: 'Foundations Barbell Strength',
              subtitle: 'Mon / Wed / Fri · Calibrated Olympic plates, oak lifting platforms & tempo coaching',
              price: 0,
              priceLabel: '60 Min · Coach-Led',
              tag: 'Barbell Zone',
              image: ASSETS.gymBarbell,
            },
            {
              id: 'ih-2',
              name: 'Kettlebell & Metabolic Engine',
              subtitle: 'Tue / Thu / Sat · Cast-iron kettlebells, battle ropes & aerobic threshold blocks',
              price: 0,
              priceLabel: '45 Min · High Output',
              tag: 'Conditioning',
              image: ASSETS.gymKettlebell,
            },
            {
              id: 'ih-3',
              name: 'Main Strength Floor Access',
              subtitle: 'Open-floor matte black squat racks, dumbbells & structured app programming',
              price: 0,
              priceLabel: 'Daily 6 AM – 9:30 PM',
              tag: 'All Levels',
              image: ASSETS.gymStudio,
            },
            {
              id: 'ih-4',
              name: 'Nordic Cedar Sauna & Contrast Suite',
              subtitle: 'Dedicated heat therapy and quiet recovery lounge included with every membership',
              price: 0,
              priceLabel: 'Included Access',
              tag: 'Recovery',
              image: ASSETS.gymSauna,
            },
          ],
          [
            {
              id: 'ih-5',
              name: 'Private Recovery Lounge',
              subtitle: 'Calm basalt & cedar dry sauna engineered for post-training relaxation',
              price: 0,
              priceLabel: 'Unlimited',
              tag: 'Thermal Suite',
              image: ASSETS.gymSauna,
            },
            {
              id: 'ih-6',
              name: 'Calibrated Lifting Platforms',
              subtitle: 'Three dedicated oak platforms built for serious progressive overload',
              price: 0,
              priceLabel: 'Open Floor',
              tag: 'Equipment',
              image: ASSETS.gymBarbell,
            },
          ],
          [
            {
              id: 'ih-7',
              name: 'Open Floor Membership',
              subtitle: 'Full access to steel racks, dumbbell floor, lifting platforms & recovery sauna',
              price: 4500,
              priceLabel: '₹4,500 / mo',
              tag: 'Essential',
              image: ASSETS.gymStudio,
            },
            {
              id: 'ih-8',
              name: 'All-Access Coached Club',
              subtitle: 'Unlimited small-group barbell & kettlebell classes + personal mobility check',
              price: 7800,
              priceLabel: '₹7,800 / mo',
              tag: 'Most Popular',
              image: ASSETS.gymKettlebell,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Claim Your Complimentary Trial Session',
        bookingSubmitLabel: 'Book Trial Slot',
        bookingFieldLabel: 'Preferred Program & Time',
        address: 'Ground Floor, 100 Feet Road, Indiranagar, Bengaluru',
        hours: 'Mon – Sun · 6:00 AM – 9:30 PM',
        phone: '+91 98451 00622',
        email: 'club@ironhausstudio.example',
        footerNote: 'Towel service, filtered electrolytes, and dedicated changing suites included.',
        galleryTitle: 'Inside the Club',
        galleryImages: [
          { src: ASSETS.gymStudio, caption: 'Main Architectural Strength Floor' },
          { src: ASSETS.gymBarbell, caption: 'Calibrated Olympic Barbell Platforms' },
          { src: ASSETS.gymKettlebell, caption: 'Kettlebell & Conditioning Turf' },
          { src: ASSETS.gymSauna, caption: 'Cedar Wood Sauna & Recovery Suite' },
        ],
      };

    case 'fashion':
      return {
        tagline: 'Contemporary Tailoring Atelier',
        heroTitle: 'Quiet silhouettes woven to outlast seasons.',
        heroSubtitle:
          'Small-run tailored outerwear, breathable linen suiting, and fine-gauge knitwear cut from natural Italian and Indian mills.',
        primaryCta: 'Shop Autumn Edit',
        secondaryCta: 'View Lookbook',
        heroVariant: 'split',
        storyEyebrow: 'Materials',
        storyTitle: 'Undyed wool, crisp poplin, and horn buttons.',
        storyBody:
          'Each piece is sewn in limited runs focusing on clean shoulder construction, effortless drape, and lasting comfort—designed to pair seamlessly across your everyday wardrobe.',
        highlights: [
          { label: 'Shipping', value: 'Pan-India Free' },
          { label: 'Returns', value: '14-Day Exchange' },
          { label: 'Production', value: 'Small Batch' },
        ],
        navItems: ['Shop', 'Lookbook', 'Gallery', 'Store'],
        sectionTitle: 'Autumn / Winter Collection',
        sectionSubtitle: 'Select your size and tap "+ Add to Bag" to test the live shopping cart.',
        tabs: ['Tailored Outerwear', 'Accessories'],
        tabItems: [
          [
            {
              id: 'as-1',
              name: 'Ivory Double-Breasted Coat',
              subtitle: 'Unlined brushed wool, horn buttons, relaxed architectural shoulder',
              price: 14900,
              priceLabel: '₹14,900',
              tag: 'Signature Piece',
              variants: ['XS', 'S', 'M', 'L'],
              image: ASSETS.fashionBoutique,
            },
            {
              id: 'as-2',
              name: 'Charcoal Structured Blazer',
              subtitle: 'Breathable wool-silk blend tailored for modern workwear & evening',
              price: 8400,
              priceLabel: '₹8,400',
              tag: 'Best Seller',
              variants: ['S', 'M', 'L', 'XL'],
              image: ASSETS.fashionBoutique,
            },
          ],
          [
            {
              id: 'as-6',
              name: 'Minimalist Leather Shoulder Tote',
              subtitle: 'Full-grain matte ivory calfskin with concealed magnetic clasp',
              price: 9600,
              priceLabel: '₹9,600',
              tag: 'Limited Run',
              variants: ['Ivory', 'Obsidian'],
              image: ASSETS.fashionBoutique,
            },
            {
              id: 'as-7',
              name: 'Botanical Garment Mist',
              subtitle: 'Fresh cedar & linen spray formulated for delicate wool outerwear',
              price: 1450,
              priceLabel: '₹1,450',
              tag: 'Atelier Care',
              variants: ['100 ml'],
              image: ASSETS.skincareBotanical,
            },
          ],
        ],
        isShop: true,
        bookingTitle: 'Book a Private Styling Appointment',
        bookingSubmitLabel: 'Book Studio Visit',
        bookingFieldLabel: 'Preferred Date & Sizing Notes',
        address: 'Kala Ghoda, Fort, Mumbai',
        hours: 'Tue – Sun · 11:00 AM – 8:00 PM',
        phone: '+91 98204 00912',
        email: 'atelier@sorenonline.example',
        footerNote: 'Complimentary hemming on all tailored trousers purchased in-store or online.',
        galleryTitle: 'Atelier Lookbook',
        galleryImages: [
          { src: ASSETS.fashionBoutique, caption: 'Ivory & Charcoal Wool Capsule' },
          { src: ASSETS.skincareBotanical, caption: 'Natural Garment & Care Objects' },
        ],
      };

    case 'electronics':
      return {
        tagline: 'Precision Reference Acoustics',
        heroTitle: 'Engineered for uncolored studio fidelity.',
        heroSubtitle:
          'CNC-machined anodized aluminum headphones, low-noise desktop amplifiers, and braided cables built for critical listening.',
        primaryCta: 'Shop Audio Gear',
        secondaryCta: 'Browse Lineup',
        heroVariant: 'fullbleed',
        storyEyebrow: 'Acoustic Architecture',
        storyTitle: 'Zero plastic resonance. Pure transient speed.',
        storyBody:
          'Every enclosure is milled from solid 6061 aluminum and paired with acoustically tuned memory-foam lambskin pads so long mixing or listening sessions stay effortless.',
        highlights: [
          { label: 'Driver', value: '40mm Beryllium' },
          { label: 'Warranty', value: '3 Years' },
          { label: 'Impedance', value: '32 Ω Easy Drive' },
        ],
        navItems: ['Headphones', 'Studio', 'Specs', 'Support'],
        sectionTitle: 'Hardware Lineup',
        sectionSubtitle: 'Select finish or cable variant and add directly to the bag.',
        tabs: ['Reference Gear', 'Workspace Bundles'],
        tabItems: [
          [
            {
              id: 'ka-1',
              name: 'Krono M2 Reference Open-Back',
              subtitle: '40mm driver, brushed anodized dark aluminum & braided cable',
              price: 24990,
              priceLabel: '₹24,990',
              tag: 'Flagship',
              variants: ['Gunmetal', 'Matte Black'],
              image: ASSETS.audioHeadphones,
            },
            {
              id: 'ka-2',
              name: 'Krono S1 Studio Closed-Back',
              subtitle: 'Passive isolation housing engineered for tracking & travel',
              price: 16490,
              priceLabel: '₹16,490',
              variants: ['Graphite', 'Silver'],
              image: ASSETS.audioHeadphones,
            },
          ],
          [
            {
              id: 'ka-3',
              name: 'Complete Creator Desk Bundle',
              subtitle: 'M2 Open-Back Headphones + Balanced Cable + Studio Desk Stand',
              price: 28900,
              priceLabel: '₹28,900',
              tag: 'Save ₹3,200',
              variants: ['4.4mm Balanced', '3.5mm Standard'],
              image: ASSETS.heroStudio,
            },
          ],
        ],
        isShop: true,
        bookingTitle: 'Book a Studio Listening Demo',
        bookingSubmitLabel: 'Schedule Demo',
        bookingFieldLabel: 'Model & Preferred Slot',
        address: 'Indiranagar Stage 2, Bengaluru',
        hours: 'Mon – Sat · 11:00 AM – 7:30 PM',
        phone: '+91 98455 00310',
        email: 'support@kronoacoustics.example',
        footerNote: '30-day home audition window and modular spare-part availability.',
        galleryTitle: 'Industrial Craft Details',
        galleryImages: [
          { src: ASSETS.audioHeadphones, caption: 'Anodized Aluminum & Lambskin Finish' },
          { src: ASSETS.heroStudio, caption: 'Minimalist Reference Listening Desk' },
        ],
      };

    case 'beauty':
      return {
        tagline: 'Cold-Pressed Botanical Skincare',
        heroTitle: 'Calm, barrier-first skincare for daily rituals.',
        heroSubtitle:
          'Minimalist plant-derived formulations free from synthetic fragrance, packaged thoughtfully in refillable amber glass.',
        primaryCta: 'Shop Essentials',
        secondaryCta: 'Explore Ritual',
        heroVariant: 'split',
        storyEyebrow: 'Formulation Standard',
        storyTitle: 'Fewer ingredients, higher active integrity.',
        storyBody:
          'Every serum and cream is cold-processed in small runs using olive-derived squalane, oat lipids, and wild-harvested botanical extracts—gentle enough for sensitive skin and humid climates.',
        highlights: [
          { label: 'Testing', value: 'Dermatologist Tested' },
          { label: 'Packaging', value: 'Refillable Glass' },
          { label: 'Formula', value: 'Fragrance Free' },
        ],
        navItems: ['Formulas', 'Rituals', 'Refills', 'Visit'],
        sectionTitle: 'Daily Skincare System',
        sectionSubtitle: 'Select bottle size and tap "+ Add to Bag" to test live checkout.',
        tabs: ['Daily Ritual', 'Refill Sets'],
        tabItems: [
          [
            {
              id: 'sb-1',
              name: 'Barrier Repair Lipid Serum',
              subtitle: 'Oat ceramide, olive squalane & soothing bisabolol in UV amber glass',
              price: 1850,
              priceLabel: '₹1,850',
              tag: 'Best Seller',
              variants: ['30 ml', '50 ml'],
              image: ASSETS.skincareBotanical,
            },
            {
              id: 'sb-4',
              name: 'Whipped Ceramide Cream',
              subtitle: 'Featherweight matte hydration in handcrafted ceramic refill jar',
              price: 1650,
              priceLabel: '₹1,650',
              tag: 'Refillable',
              variants: ['50 g'],
              image: ASSETS.skincareBotanical,
            },
          ],
          [
            {
              id: 'sb-5',
              name: 'Complete Morning & Night Duo',
              subtitle: 'Amber dropper serum + ceramic moisturizer jar — saves 18%',
              price: 2900,
              priceLabel: '₹2,900',
              tag: 'Value Set',
              variants: ['Standard'],
              image: ASSETS.skincareBotanical,
            },
          ],
        ],
        isShop: true,
        bookingTitle: 'Request a Skincare Consultation',
        bookingSubmitLabel: 'Book Skin Check',
        bookingFieldLabel: 'Skin Type & Current Goals',
        address: 'Meherchand Market, Lodhi Colony, New Delhi',
        hours: 'Daily · 10:30 AM – 8:00 PM',
        phone: '+91 98102 00740',
        email: 'care@solacebotanicals.example',
        footerNote: 'Vegan, cruelty-free, and shipped in plastic-free FSC paperboard cartons.',
        galleryTitle: 'Botanical Apothecary',
        galleryImages: [
          { src: ASSETS.skincareBotanical, caption: 'UV Amber Glass & Ceramic Refill Vessel' },
        ],
      };

    case 'real-estate':
      return {
        tagline: 'Private Architectural Residences',
        heroTitle: 'Distinctive homes represented with discretion.',
        heroSubtitle:
          'Curating modern villas, penthouses, and architect-designed estates across premier residential neighborhoods.',
        primaryCta: 'Schedule Private Viewing',
        secondaryCta: 'Explore Listings',
        heroVariant: 'fullbleed',
        storyEyebrow: 'Representation',
        storyTitle: 'Selected for light, proportion, and permanence.',
        storyBody:
          'We represent a focused portfolio of residences rather than crowded listing directories—ensuring every buyer and seller receives architectural context, verified documentation, and quiet private tours.',
        highlights: [
          { label: 'Viewings', value: 'By Appointment' },
          { label: 'Portfolio', value: 'Curated Homes' },
          { label: 'Title', value: 'Fully Verified' },
        ],
        navItems: ['Residences', 'Interiors', 'Advisory', 'Inquire'],
        sectionTitle: 'Curated Residences',
        sectionSubtitle: 'Full floor plans and private dossiers available upon appointment.',
        tabs: ['Signature Estates', 'Retreats & Interiors'],
        tabItems: [
          [
            {
              id: 'ke-1',
              name: 'Hillside Concrete Pavilion',
              subtitle: '4 Bed · 4,800 sq ft · Infinity reflecting pool · Jubilee Hills',
              price: 0,
              priceLabel: '₹12.8 Cr',
              tag: 'Exclusive',
              image: ASSETS.realEstateVilla,
            },
            {
              id: 'ke-2',
              name: 'The Bronze Courtyard Villa',
              subtitle: '5 Bed · 5,600 sq ft · Double-height stone lobby · Sadashivanagar',
              price: 0,
              priceLabel: '₹14.5 Cr',
              tag: 'New Listing',
              image: ASSETS.corporateArch,
            },
          ],
          [
            {
              id: 'ke-5',
              name: 'Limestone Cliffside Retreat',
              subtitle: '4 Bed · 3,900 sq ft · Sea-facing sunset terrace · Assagao, Goa',
              price: 0,
              priceLabel: '₹8.9 Cr',
              tag: 'Ready to Move',
              image: ASSETS.travelCoast,
            },
            {
              id: 'ke-6',
              name: 'Private Wellness Suite Residence',
              subtitle: 'Built-in cedar dry sauna & calm stone courtyard wing',
              price: 0,
              priceLabel: 'By Request',
              tag: 'Private Spec',
              image: ASSETS.gymSauna,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Arrange a Private Viewing',
        bookingSubmitLabel: 'Request Appointment',
        bookingFieldLabel: 'Property Name & Preferred Date',
        address: 'Road No. 36, Jubilee Hills, Hyderabad',
        hours: 'Mon – Sat · 10:00 AM – 6:30 PM',
        phone: '+91 40 4800 0212',
        email: 'private@kellerestates.example',
        footerNote: 'Private viewings and video walkthroughs available for domestic and NRI buyers.',
        galleryTitle: 'Architectural Spaces',
        galleryImages: [
          { src: ASSETS.realEstateVilla, caption: 'Twilight Concrete & Glass Villa' },
          { src: ASSETS.corporateArch, caption: 'Bronze Atrium Lobby' },
          { src: ASSETS.travelCoast, caption: 'Limestone Sea Terrace' },
        ],
      };

    case 'travel':
      return {
        tagline: 'Private Boutique Travel Design',
        heroTitle: 'Slow coastal escapes & curated cultural routes.',
        heroSubtitle:
          'Tailor-made private itineraries combining design-led boutique stays, local historians, and effortless door-to-door logistics.',
        primaryCta: 'Plan My Journey',
        secondaryCta: 'Sample Escapes',
        heroVariant: 'fullbleed',
        storyEyebrow: 'How We Plan',
        storyTitle: 'Fewer hotel hops. Deeper local rhythm.',
        storyBody:
          'We skip rushed tourist checklists. Each trip pairs two or three hand-picked properties with private transfers, trusted guides, and generous open afternoons to linger by the sea.',
        highlights: [
          { label: 'Pacing', value: 'Unhurried' },
          { label: 'Stays', value: 'Boutique Houses' },
          { label: 'Support', value: 'On-Trip Concierge' },
        ],
        navItems: ['Escapes', 'Stays', 'Approach', 'Inquire'],
        sectionTitle: 'Seasonal Journeys',
        sectionSubtitle: 'Every itinerary below is tailored around your travel dates and pace.',
        tabs: ['Coastal & Villas', 'Wellness & Dining'],
        tabItems: [
          [
            {
              id: 'sj-1',
              name: 'Amalfi & Capri Quiet Coast',
              subtitle: '8 Nights · Cliffside suites, private wooden boat & vineyard lunch',
              price: 0,
              priceLabel: 'Oct – May',
              tag: 'Signature',
              image: ASSETS.travelCoast,
            },
            {
              id: 'sj-2',
              name: 'Private Villa Immersion',
              subtitle: '6 Nights · Architect-designed oceanfront villa with chef service',
              price: 0,
              priceLabel: 'Year-Round',
              tag: 'Private Stay',
              image: ASSETS.realEstateVilla,
            },
          ],
          [
            {
              id: 'sj-3',
              name: 'Nordic Sauna & Reset Retreat',
              subtitle: '5 Nights · Cedar thermal suites, guided breathwork & coastal walks',
              price: 0,
              priceLabel: 'Wellness',
              tag: 'Curated',
              image: ASSETS.gymSauna,
            },
            {
              id: 'sj-4',
              name: 'Culinary Tasting Trail',
              subtitle: '7 Nights · Private hearth dining rooms, vineyards & local markets',
              price: 0,
              priceLabel: 'Gastronomy',
              tag: 'Small Group',
              image: ASSETS.restaurantLuxury,
            },
          ],
        ],
        isShop: false,
        bookingTitle: 'Start Designing Your Custom Trip',
        bookingSubmitLabel: 'Request Itinerary Draft',
        bookingFieldLabel: 'Destination, Month & Travelers',
        address: 'Private Consultations · Mumbai & Online',
        hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
        phone: '+91 98209 00531',
        email: 'journeys@solstice.example',
        footerNote: 'Custom proposals delivered within 48 hours of our discovery call.',
        galleryTitle: 'Moments Along The Route',
        galleryImages: [
          { src: ASSETS.travelCoast, caption: 'Golden Hour Cliffside Terrace' },
          { src: ASSETS.gymSauna, caption: 'Private Cedar Wellness Sanctuary' },
          { src: ASSETS.dishSeaBass, caption: 'Coastal Tasting Evenings' },
        ],
      };

    default: {
      const isEvent = tpl.layoutStyle === 'event';
      const isConstruct = tpl.layoutStyle === 'construction';
      const isPhoto = tpl.layoutStyle === 'photographer';
      const isCorp = tpl.layoutStyle === 'corporate';

      return {
        tagline: tpl.subCategory,
        heroTitle: isEvent
          ? 'A focused summit on architecture, systems & digital craft.'
          : isConstruct
            ? 'Disciplined engineering & commercial build execution.'
            : isPhoto
              ? 'Stillness, shadow, and architectural form.'
              : isCorp
                ? 'Measured counsel for lasting enterprise growth.'
                : 'Digital systems designed to endure.',
        heroSubtitle: tpl.shortDescription,
        primaryCta: isEvent
          ? 'Request Event Pass'
          : isConstruct
            ? 'Request Tender Brief'
            : isPhoto
              ? 'Commission Inquiry'
              : 'Book Discovery Call',
        secondaryCta: isEvent ? 'View Schedule' : 'Explore Highlights',
        heroVariant: 'fullbleed',
        storyEyebrow: isEvent ? 'The Forum' : 'Mandate',
        storyTitle: isEvent
          ? 'One day. Three tracks. Zero fluff.'
          : 'Principal attention behind every detail.',
        storyBody: isEvent
          ? 'Bringing together architects, independent founders, designers, and engineers for candid talks on enduring craft, calm technology, and spatial design.'
          : 'From early conceptual direction to final delivery, every engagement emphasizes clean proportions, direct communication, and long-term reliability.',
        highlights: isEvent
          ? [
              { label: 'Format', value: 'Single Day' },
              { label: 'Seats', value: '180 Curated' },
              { label: 'City', value: 'Bengaluru' },
            ]
          : [
              { label: 'Model', value: 'Principal-Led' },
              { label: 'Quality', value: 'Modern & Fast' },
              { label: 'Delivery', value: 'Milestone Based' },
            ],
        navItems: isEvent
          ? ['Program', 'Venue', 'Gallery', 'RSVP']
          : ['Work', 'Highlights', 'Approach', 'Contact'],
        sectionTitle: isEvent ? 'Summit Program & Passes' : 'Featured Highlights',
        sectionSubtitle: isEvent
          ? 'Curated sessions designed for practical depth and open dialogue.'
          : 'Explore signature spaces, deliverables, and visual direction.',
        tabs: isEvent ? ['Sessions & Venue', 'Passes'] : ['Showcase', 'Scope'],
        tabItems: [
          [
            {
              id: `${tpl.slug}-1`,
              name: isPhoto ? 'Travertine Studies IV' : isConstruct ? 'Bronze Atrium Lobby' : isEvent ? 'Opening Keynote & Forum' : 'Advisory & Strategy Suite',
              subtitle: isPhoto
                ? 'Limited silver gelatin monograph series framed in smoked oak'
                : 'Architectural composition built with natural light and crisp structural geometry',
              price: 0,
              priceLabel: isEvent ? '10:00 AM' : '01',
              tag: tpl.subCategory,
              image: isPhoto ? ASSETS.creativeSculpture : ASSETS.corporateArch,
            },
            {
              id: `${tpl.slug}-2`,
              name: isPhoto ? 'Architectural Shadows' : isConstruct ? 'Hillside Concrete Pavilion' : isEvent ? 'Design Systems Workshop' : 'Digital Product Architecture',
              subtitle: 'Minimalist studio craftsmanship translating real-world clarity to digital screens',
              price: 0,
              priceLabel: isEvent ? '2:00 PM' : '02',
              tag: 'Featured',
              image: isConstruct ? ASSETS.realEstateVilla : ASSETS.heroStudio,
            },
          ],
          [
            {
              id: `${tpl.slug}-3`,
              name: isEvent ? 'Standard Delegate Pass' : 'Discovery & Specification',
              subtitle: isEvent
                ? 'Full-day talks, artisan lunch, and printed monograph booklet'
                : 'Structured brief alignment, architecture planning, and delivery milestones',
              price: isEvent ? 3500 : 0,
              priceLabel: isEvent ? '₹3,500' : 'Phase 01',
              tag: isEvent ? 'All-Day' : 'Included',
              image: ASSETS.heroStudio,
            },
            {
              id: `${tpl.slug}-4`,
              name: isEvent ? 'Patron Dinner Pass' : 'Sculptural Direction & Launch',
              subtitle: isEvent
                ? 'Front seating plus private candlelit evening dinner with speakers'
                : 'Cohesive art direction, responsive implementation, and launch review',
              price: isEvent ? 8500 : 0,
              priceLabel: isEvent ? '₹8,500' : 'Phase 02',
              tag: isEvent ? 'Limited' : 'Included',
              image: isEvent ? ASSETS.restaurantLuxury : ASSETS.creativeSculpture,
            },
          ],
        ],
        isShop: false,
        bookingTitle: isEvent ? 'Reserve Your Summit Seat' : `Start a Conversation With ${tpl.name}`,
        bookingSubmitLabel: isEvent ? 'Confirm RSVP Request' : 'Send Inquiry',
        bookingFieldLabel: isEvent ? 'Pass Preference & Organization' : 'Project Scope & Timeline',
        address: isEvent ? 'BIC Auditorium, Domlur, Bengaluru' : 'Remote-First & By Appointment',
        hours: 'Mon – Fri · 10:00 AM – 6:30 PM',
        phone: '+91 98000 00219',
        email: `hello@${tpl.slug.replace(/-/g, '')}.example`,
        footerNote: `${tpl.name} — ready to customize around your business identity.`,
        galleryTitle: 'Visual Atmosphere',
        galleryImages: [
          { src: isPhoto ? ASSETS.creativeSculpture : ASSETS.corporateArch, caption: 'Architectural Form & Materiality' },
          { src: ASSETS.heroStudio, caption: 'Minimalist Studio Workspace' },
          { src: ASSETS.realEstateVilla, caption: 'Modern Spatial Composition' },
        ],
      };
    }
  }
}

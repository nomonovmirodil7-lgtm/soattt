// ==========================================================================
// WATCH LUXE — PREMIUM NEON WATCH STORE (VANILLA JAVASCRIPT ENGINE)
// ==========================================================================

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80";

// 32 Curated Luxury Timepieces across all 12 Requested Brands
const WATCH_CATALOG = [
  {
    id: 1,
    name: "Cosmograph Daytona 126500LN",
    brand: "Rolex",
    price: 34500,
    oldPrice: 38900,
    rating: 4.9,
    discount: 11,
    categories: ["Best Sellers", "Luxury Collection", "Men's Watches", "Sports Watches"],
    movement: "Calibre 4131 Automatic Chronograph",
    caseSize: "40 mm Oystersteel & Cerachrom",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    description: "Iconic tachymetric racing chronograph crafted in 904L Oystersteel with a black Cerachrom bezel and 72-hour power reserve."
  },
  {
    id: 2,
    name: "Submariner Date Kermit 126610LV",
    brand: "Rolex",
    price: 16800,
    oldPrice: 18500,
    rating: 4.9,
    discount: 9,
    categories: ["Best Sellers", "Men's Watches", "Sports Watches", "Trending Watches"],
    movement: "Calibre 3235 Perpetual Self-Winding",
    caseSize: "41 mm Oystersteel",
    waterResistance: "300m / 1,000ft",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    description: "The benchmark divers' timepiece featuring a unidirectional green Cerachrom bezel and Chromalight luminescent display."
  },
  {
    id: 3,
    name: "Day-Date 40 President Everose",
    brand: "Rolex",
    price: 46200,
    oldPrice: 51000,
    rating: 5.0,
    discount: 9,
    categories: ["Luxury Collection", "Men's Watches", "Limited Edition"],
    movement: "Calibre 3255 Chronometer",
    caseSize: "40 mm 18k Everose Gold",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
    description: "Crafted exclusively in 18k Everose gold with a fluted bezel and semi-circular three-piece link President bracelet."
  },
  {
    id: 4,
    name: "Speedmaster Moonwatch Professional",
    brand: "Omega",
    price: 7600,
    oldPrice: 8600,
    rating: 4.9,
    discount: 12,
    categories: ["Best Sellers", "Men's Watches", "Sports Watches"],
    movement: "Co-Axial Master Chronometer Calibre 3861",
    caseSize: "42 mm Stainless Steel",
    waterResistance: "50m / 167ft",
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80",
    description: "Legendary lunar chronograph worn on all six moon landings, upgraded with anti-magnetic Master Chronometer certification."
  },
  {
    id: 5,
    name: "Seamaster Diver 300M Nekton Edition",
    brand: "Omega",
    price: 6250,
    oldPrice: 7100,
    rating: 4.8,
    discount: 12,
    categories: ["Sports Watches", "Men's Watches", "New Arrivals"],
    movement: "Calibre 8806 Master Chronometer",
    caseSize: "42 mm Steel & Grade 5 Titanium",
    waterResistance: "300m / 1,000ft",
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80",
    description: "Laser-ablated black ceramic wave dial paired with a grade 5 titanium diving bezel and helium escape valve."
  },
  {
    id: 6,
    name: "Constellation Co-Axial Diamond 29mm",
    brand: "Omega",
    price: 9400,
    oldPrice: 10800,
    rating: 4.9,
    discount: 13,
    categories: ["Women's Watches", "Luxury Collection", "New Arrivals"],
    movement: "Omega Calibre 8700 Automatic",
    caseSize: "29 mm Sedna Gold & Steel",
    waterResistance: "50m / 167ft",
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80",
    description: "Iconic claws and diamond-paved bezel framing a luminous mother-of-pearl dial."
  },
  {
    id: 7,
    name: "Nautilus 5711/1A Blue Sunburst",
    brand: "Patek Philippe",
    price: 128000,
    oldPrice: 145000,
    rating: 5.0,
    discount: 12,
    categories: ["Luxury Collection", "Limited Edition", "Best Sellers", "Men's Watches"],
    movement: "Calibre 26-330 S C Self-Winding",
    caseSize: "40 mm Stainless Steel",
    waterResistance: "120m / 393ft",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
    description: "The pinnacle of luxury sports horology with a porthole-inspired octagonal bezel and horizontally embossed blue dial."
  },
  {
    id: 8,
    name: "Aquanaut Chronograph 5968A",
    brand: "Patek Philippe",
    price: 114000,
    oldPrice: 126000,
    rating: 5.0,
    discount: 10,
    categories: ["Luxury Collection", "Sports Watches", "Trending Watches"],
    movement: "Calibre CH 28-520 C Flyback",
    caseSize: "42.2 mm Steel & Composite Strap",
    waterResistance: "120m / 393ft",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=800&q=80",
    description: "Modern haute horlogerie flyback chronograph with vibrant neon-orange accents and tropical composite strap."
  },
  {
    id: 9,
    name: "Royal Oak Selfwinding 15510ST",
    brand: "Audemars Piguet",
    price: 54500,
    oldPrice: 61000,
    rating: 4.9,
    discount: 11,
    categories: ["Luxury Collection", "Best Sellers", "Men's Watches"],
    movement: "Calibre 4302 In-House Automatic",
    caseSize: "41 mm Brushed Stainless Steel",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Octagonal bezel secured by eight hexagonal white-gold screws and Grande Tapisserie guilloché dial."
  },
  {
    id: 10,
    name: "Royal Oak Offshore Music Edition",
    brand: "Audemars Piguet",
    price: 68900,
    oldPrice: 76000,
    rating: 4.9,
    discount: 9,
    categories: ["Limited Edition", "Luxury Collection", "Trending Watches"],
    movement: "Calibre 5909 Self-Winding",
    caseSize: "43 mm Titanium & Ceramic",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=800&q=80",
    description: "Equalizer-inspired VU meter dial crafted in lightweight titanium with interchangeable neon straps."
  },
  {
    id: 11,
    name: "RM 11-03 Automatic Flyback Titanium",
    brand: "Richard Mille",
    price: 285000,
    oldPrice: 320000,
    rating: 5.0,
    discount: 11,
    categories: ["Luxury Collection", "Limited Edition", "Trending Watches", "Men's Watches"],
    movement: "Calibre RMAC3 Skeletonized Titanium",
    caseSize: "49.94 x 44.50 mm Grade 5 Titanium",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=800&q=80",
    description: "Formula-1 inspired tonneau skeletonized tourbillon-grade architecture with variable-geometry rotor."
  },
  {
    id: 12,
    name: "RM 07-01 Carbon TPT & Diamonds",
    brand: "Richard Mille",
    price: 215000,
    oldPrice: 238000,
    rating: 5.0,
    discount: 10,
    categories: ["Women's Watches", "Luxury Collection", "Limited Edition"],
    movement: "Calibre CRMA2 Skeletonized",
    caseSize: "45.66 x 31.40 mm Carbon TPT",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1594576722512-582bcd46fba3?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-light Carbon TPT case set with 250 brilliant-cut diamonds in red gold prongs."
  },
  {
    id: 13,
    name: "Santos de Cartier Large Skeleton",
    brand: "Cartier",
    price: 29800,
    oldPrice: 33500,
    rating: 4.9,
    discount: 11,
    categories: ["Luxury Collection", "New Arrivals", "Men's Watches"],
    movement: "Calibre 9611 MC Manual Skeleton",
    caseSize: "39.8 mm Stainless Steel",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    description: "Architectural Roman numeral bridges forming the skeletonized mechanical movement."
  },
  {
    id: 14,
    name: "Panthère de Cartier Rose Gold",
    brand: "Cartier",
    price: 24500,
    oldPrice: 27200,
    rating: 4.9,
    discount: 10,
    categories: ["Women's Watches", "Luxury Collection", "Best Sellers"],
    movement: "High-Autonomy Swiss Quartz",
    caseSize: "27 x 37 mm 18k Rose Gold",
    waterResistance: "30m / 100ft",
    image: "https://images.unsplash.com/photo-1518131672697-613becd4fab5?auto=format&fit=crop&w=800&q=80",
    description: "Supple jewelry-watch icon with blued-steel sword hands and octagonal sapphire crown."
  },
  {
    id: 15,
    name: "Big Bang Unico Sapphire Neon",
    brand: "Hublot",
    price: 64000,
    oldPrice: 72000,
    rating: 4.8,
    discount: 11,
    categories: ["Limited Edition", "Trending Watches", "New Arrivals", "Men's Watches"],
    movement: "HUB1280 UNICO Manufacture Flyback",
    caseSize: "44 mm Polished Sapphire Crystal",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80",
    description: "Transparent machined sapphire crystal case revealing the column-wheel flyback chronograph."
  },
  {
    id: 16,
    name: "Classic Fusion Ceramic King Gold",
    brand: "Hublot",
    price: 15900,
    oldPrice: 18200,
    rating: 4.7,
    discount: 13,
    categories: ["Men's Watches", "Luxury Collection"],
    movement: "HUB1110 Self-Winding",
    caseSize: "42 mm Satin Black Ceramic",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80",
    description: "Stealth matte black ceramic paired with an 18k King Gold bezel and lined rubber strap."
  },
  {
    id: 17,
    name: "Carrera Chronograph Glassbox",
    brand: "TAG Heuer",
    price: 6450,
    oldPrice: 7300,
    rating: 4.8,
    discount: 12,
    categories: ["Sports Watches", "New Arrivals", "Men's Watches"],
    movement: "Calibre TH20-00 Automatic (80h)",
    caseSize: "39 mm Steel & Domed Sapphire",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=800&q=80",
    description: "Curved flange tachymeter under a seamless box-sapphire crystal inspired by 1960s endurance racing."
  },
  {
    id: 18,
    name: "Monaco Calibre 11 Gulf Special",
    brand: "TAG Heuer",
    price: 7850,
    oldPrice: 8900,
    rating: 4.9,
    discount: 12,
    categories: ["Sports Watches", "Limited Edition", "Trending Watches"],
    movement: "Calibre 11 Left-Crown Automatic",
    caseSize: "39 x 39 mm Square Steel",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=800&q=80",
    description: "The world's first square water-resistant chronograph featuring iconic racing stripes."
  },
  {
    id: 19,
    name: "Connected Calibre E4 Titanium",
    brand: "TAG Heuer",
    price: 2550,
    oldPrice: 2950,
    rating: 4.7,
    discount: 14,
    categories: ["Smart Watches", "Sports Watches", "Trending Watches"],
    movement: "Wear OS Luxury AMOLED Processor",
    caseSize: "45 mm Sandblasted Grade 2 Titanium",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    description: "Swiss luxury smart chronograph with sapphire OLED screen, heart-rate telemetry, and custom mechanical watch faces."
  },
  {
    id: 20,
    name: "Spirit Zulu Time GMT Titanium",
    brand: "Longines",
    price: 4150,
    oldPrice: 4700,
    rating: 4.8,
    discount: 12,
    categories: ["New Arrivals", "Men's Watches", "Sports Watches"],
    movement: "Calibre L844.4 COSC Silicon Balance",
    caseSize: "39 mm Grade 5 Titanium",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80",
    description: "True flyer GMT chronometer with bidirectional ceramic bezel and 72-hour anti-magnetic silicon movement."
  },
  {
    id: 21,
    name: "DolceVita Mini Diamond Steel",
    brand: "Longines",
    price: 3400,
    oldPrice: 3950,
    rating: 4.8,
    discount: 14,
    categories: ["Women's Watches", "New Arrivals"],
    movement: "Calibre L178 High-Precision",
    caseSize: "21.5 x 29 mm Steel & 38 Diamonds",
    waterResistance: "30m / 100ft",
    image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&w=800&q=80",
    description: "Art Deco rectangular silhouette framed by 38 Top Wesselton IF-VVS diamonds."
  },
  {
    id: 22,
    name: "PRX Powermatic 80 Ice Blue",
    brand: "Tissot",
    price: 725,
    oldPrice: 850,
    rating: 4.8,
    discount: 15,
    categories: ["Best Sellers", "Trending Watches", "Men's Watches"],
    movement: "Powermatic 80 Nivachron Automatic",
    caseSize: "40 mm Integrated 316L Steel",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
    description: "1978 integrated-bracelet icon featuring a waffle-textured ice blue dial and 80-hour power reserve."
  },
  {
    id: 23,
    name: "Seastar 2000 Professional Powermatic",
    brand: "Tissot",
    price: 1095,
    oldPrice: 1295,
    rating: 4.7,
    discount: 15,
    categories: ["Sports Watches", "Men's Watches"],
    movement: "Powermatic 80 ISO 6425 Certified",
    caseSize: "46 mm Steel & Ceramic Bezel",
    waterResistance: "600m / 2,000ft",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "Extreme saturation dive watch with automatic helium escape valve and gradient turquoise wave dial."
  },
  {
    id: 24,
    name: "T-Touch Connect Solar Titanium",
    brand: "Tissot",
    price: 1150,
    oldPrice: 1350,
    rating: 4.6,
    discount: 15,
    categories: ["Smart Watches", "Sports Watches"],
    movement: "Swiss Photovoltaic Tactile Quartz",
    caseSize: "47.5 mm Titanium & Ceramic",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
    description: "Solar-powered tactile sapphire smartwatch with altimeter, compass, barometer, and 6-month battery autonomy."
  },
  {
    id: 25,
    name: "Prospex Speedtimer Solar Chronograph",
    brand: "Seiko",
    price: 675,
    oldPrice: 790,
    rating: 4.8,
    discount: 15,
    categories: ["Best Sellers", "Sports Watches", "Men's Watches"],
    movement: "Calibre V192 Solar Chronograph",
    caseSize: "39 mm Stainless Steel",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80",
    description: "Compact panda-dial racing chronograph powered by any light source with curved sapphire crystal."
  },
  {
    id: 26,
    name: "Presage Cocktail Time Starlight",
    brand: "Seiko",
    price: 550,
    oldPrice: 650,
    rating: 4.8,
    discount: 15,
    categories: ["Men's Watches", "New Arrivals"],
    movement: "Calibre 4R35 Japanese Automatic",
    caseSize: "40.5 mm Stainless Steel",
    waterResistance: "50m / 165ft",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Deep midnight-blue pressed guilloché dial inspired by Tokyo's Star Bar mixology."
  },
  {
    id: 27,
    name: "Astron GPS Solar Dual-Time Titanium",
    brand: "Seiko",
    price: 2400,
    oldPrice: 2800,
    rating: 4.9,
    discount: 14,
    categories: ["Smart Watches", "New Arrivals", "Trending Watches"],
    movement: "Calibre 5X53 GPS Satellite Solar",
    caseSize: "42.7 mm Super-Hard Titanium",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80",
    description: "Connects automatically to GPS atomic satellites anywhere on Earth for zero-error time zone adjustment."
  },
  {
    id: 28,
    name: "G-Shock MR-G Kiwami Titanium",
    brand: "Casio",
    price: 4200,
    oldPrice: 4800,
    rating: 4.9,
    discount: 13,
    categories: ["Smart Watches", "Sports Watches", "Limited Edition", "Trending Watches"],
    movement: "Tough Solar Multi-Band 6 Bluetooth",
    caseSize: "49.8 mm Cobarion & DAT55G Titanium",
    waterResistance: "200m / 660ft",
    image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=800&q=80",
    description: "Hand-assembled in Yamagata, Japan using samurai-grade Cobarion alloy four times harder than pure titanium."
  },
  {
    id: 29,
    name: "G-Shock Full Metal GMW-B5000 Neon",
    brand: "Casio",
    price: 620,
    oldPrice: 750,
    rating: 4.8,
    discount: 17,
    categories: ["Smart Watches", "Best Sellers", "Trending Watches"],
    movement: "Tough Solar Bluetooth Connected",
    caseSize: "43.2 mm Ion-Plated Steel",
    waterResistance: "200m / 660ft",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "Cyberpunk full-metal square icon with shock-resistant resin buffering and smartphone atomic sync."
  },
  {
    id: 30,
    name: "Edifice NISMO Limited Chronograph",
    brand: "Casio",
    price: 480,
    oldPrice: 580,
    rating: 4.7,
    discount: 17,
    categories: ["Sports Watches", "Limited Edition", "Men's Watches"],
    movement: "Solar Powered Smartphone Link",
    caseSize: "45.6 mm Carbon-Reinforced Steel",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=800&q=80",
    description: "Motorsport telemetry chronograph co-developed with Nissan NISMO racing engineers."
  },
  {
    id: 31,
    name: "Datejust 36 Wimbledon Fluted",
    brand: "Rolex",
    price: 13900,
    oldPrice: 15400,
    rating: 4.9,
    discount: 10,
    categories: ["Women's Watches", "Men's Watches", "Best Sellers"],
    movement: "Calibre 3235 Perpetual",
    caseSize: "36 mm Oystersteel & White Gold",
    waterResistance: "100m / 330ft",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    description: "Slate sunray dial with green-outlined Roman numerals and 18k white gold fluted bezel on Jubilee bracelet."
  },
  {
    id: 32,
    name: "Calatrava Clous de Paris 6119G",
    brand: "Patek Philippe",
    price: 39800,
    oldPrice: 44000,
    rating: 5.0,
    discount: 10,
    categories: ["Luxury Collection", "Men's Watches", "New Arrivals"],
    movement: "Calibre 30-255 PS Manual (65h)",
    caseSize: "39 mm 18k White Gold",
    waterResistance: "30m / 100ft",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-thin dress watch masterpiece featuring a hobnail guilloché bezel and twin-barrel manual movement."
  }
];

const BRANDS_META = [
  { name: "Rolex", origin: "Geneva • 1905" },
  { name: "Omega", origin: "Biel • 1848" },
  { name: "Patek Philippe", origin: "Geneva • 1839" },
  { name: "Audemars Piguet", origin: "Le Brassus • 1875" },
  { name: "Richard Mille", origin: "Les Breuleux • 2001" },
  { name: "Cartier", origin: "Paris • 1847" },
  { name: "Hublot", origin: "Nyon • 1980" },
  { name: "TAG Heuer", origin: "La Chaux-de-Fonds" },
  { name: "Longines", origin: "Saint-Imier • 1832" },
  { name: "Tissot", origin: "Le Locle • 1853" },
  { name: "Seiko", origin: "Tokyo • 1881" },
  { name: "Casio", origin: "Tokyo • 1946" }
];

// Application State persisted in LocalStorage
let state = {
  cart: JSON.parse(localStorage.getItem("watchluxe_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("watchluxe_wishlist")) || [1, 7, 11],
  theme: localStorage.getItem("watchluxe_theme") || "neon",
  user: JSON.parse(localStorage.getItem("watchluxe_user")) || null,
  filters: {
    search: "",
    brand: "All",
    category: "All",
    priceRange: "All",
    sort: "featured",
    discountOnly: false
  }
};

function saveState() {
  localStorage.setItem("watchluxe_cart", JSON.stringify(state.cart));
  localStorage.setItem("watchluxe_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("watchluxe_theme", state.theme);
  localStorage.setItem("watchluxe_user", JSON.stringify(state.user));
}

function formatUSD(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span style="color:var(--neon-cyan)">✦</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(30px)";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Render 12 Prestige Brand Cards
function renderBrands() {
  const grid = document.getElementById("brandsGrid");
  grid.innerHTML = BRANDS_META.map(b => `
    <div class="brand-tile ${state.filters.brand === b.name ? "active" : ""}" onclick="selectBrandFilter('${b.name}')">
      <span class="b-name">${b.name}</span>
      <span class="b-origin">${b.origin}</span>
    </div>
  `).join("");
}

function selectBrandFilter(brandName) {
  state.filters.brand = state.filters.brand === brandName ? "All" : brandName;
  document.getElementById("brandFilterSelect").value = state.filters.brand;
  renderBrands();
  renderProducts();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

function filterByDiscount() {
  state.filters.discountOnly = true;
  state.filters.sort = "discount-desc";
  document.getElementById("sortSelect").value = "discount-desc";
  renderProducts();
  showToast("Showing highest VIP discount allocations");
}

// Core Filter, Search, and Sort Engine
function getFilteredProducts() {
  let list = [...WATCH_CATALOG];

  if (state.filters.search.trim()) {
    const q = state.filters.search.toLowerCase();
    list = list.filter(w =>
      w.name.toLowerCase().includes(q) ||
      w.brand.toLowerCase().includes(q) ||
      w.movement.toLowerCase().includes(q) ||
      w.categories.some(c => c.toLowerCase().includes(q))
    );
  }

  if (state.filters.brand !== "All") {
    list = list.filter(w => w.brand === state.filters.brand);
  }

  if (state.filters.category !== "All") {
    list = list.filter(w => w.categories.includes(state.filters.category));
  }

  if (state.filters.priceRange !== "All") {
    const [min, max] = state.filters.priceRange.split("-").map(Number);
    list = list.filter(w => w.price >= min && w.price <= max);
  }

  if (state.filters.discountOnly) {
    list = list.filter(w => w.discount >= 12);
  }

  switch (state.filters.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount-desc":
      list.sort((a, b) => b.discount - a.discount);
      break;
    default:
      break;
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countText = document.getElementById("resultsCountText");
  const filtered = getFilteredProducts();

  countText.innerHTML = `Showing <strong>${filtered.length}</strong> of ${WATCH_CATALOG.length} certified luxury timepieces`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="glass-panel" style="grid-column:1/-1;padding:48px;text-align:center;">
        <h3 style="font-family:var(--font-luxury);margin-bottom:10px;">No Matching Timepieces Found</h3>
        <p style="color:var(--text-muted);margin-bottom:18px;">Try broadening your brand, collection, or price range filter.</p>
        <button class="btn-neon-primary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(watch => {
    const isWished = state.wishlist.includes(watch.id);
    return `
      <article class="product-card">
        <div class="product-img-wrap">
          <div class="card-badges">
            <span class="discount-pill">-${watch.discount}% OFF</span>
            <span class="cat-pill">${watch.categories[0]}</span>
          </div>
          <button class="card-wish-btn ${isWished ? "active" : ""}" onclick="toggleWishlist(${watch.id})" title="Save to Wishlist" aria-label="Wishlist">
            ${isWished ? "♥" : "♡"}
          </button>
          <img
            src="${watch.image}"
            alt="${watch.brand} ${watch.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
          <button class="quick-view-overlay-btn" onclick="openProductModal(${watch.id})">Quick View</button>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span class="product-brand">${watch.brand}</span>
            <span class="product-rating">★ ${watch.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-title" onclick="openProductModal(${watch.id})">${watch.name}</h3>
          <div class="product-price-row">
            <span class="price-current">${formatUSD(watch.price)}</span>
            <span class="price-old">${formatUSD(watch.oldPrice)}</span>
          </div>
          <div class="card-actions-row">
            <button class="btn-add-cart" onclick="addToCart(${watch.id})">+ Add to Cart</button>
            <button class="btn-details-icon" onclick="openProductModal(${watch.id})" title="Full Specifications">Specs</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function resetFilters() {
  state.filters = {
    search: "",
    brand: "All",
    category: "All",
    priceRange: "All",
    sort: "featured",
    discountOnly: false
  };
  document.getElementById("catalogSearchInput").value = "";
  document.getElementById("headerSearchInput").value = "";
  document.getElementById("brandFilterSelect").value = "All";
  document.getElementById("categoryFilterSelect").value = "All";
  document.getElementById("priceFilterSelect").value = "All";
  document.getElementById("sortSelect").value = "featured";

  document.querySelectorAll("#quickCollectionPills .pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === "All");
  });

  renderBrands();
  renderProducts();
  showToast("All catalog filters reset");
}

// Cart Management
function addToCart(id) {
  const watch = WATCH_CATALOG.find(w => w.id === id);
  if (!watch) return;

  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: watch.id, qty: 1 });
  }
  saveState();
  updateCartUI();
  showToast(`${watch.brand} ${watch.name} added to vault cart`);
}

function updateCartQty(id, delta) {
  const index = state.cart.findIndex(item => item.id === id);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveState();
  updateCartUI();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  saveState();
  updateCartUI();
  showToast("Item removed from cart");
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("cartDrawerCount").textContent = totalItems;

  const container = document.getElementById("cartItemsContainer");
  let grandTotal = 0;

  if (!state.cart.length) {
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">Your luxury vault cart is currently empty.</p>`;
    document.getElementById("cartTotalAmount").textContent = "$0";
    return;
  }

  container.innerHTML = state.cart.map(item => {
    const watch = WATCH_CATALOG.find(w => w.id === item.id);
    if (!watch) return "";
    const subtotal = watch.price * item.qty;
    grandTotal += subtotal;
    return `
      <div class="drawer-item">
        <img src="${watch.image}" alt="${watch.name}" onerror="this.src='${FALLBACK_IMAGE}'" />
        <div class="drawer-item-info">
          <small style="color:var(--neon-cyan);font-weight:700;">${watch.brand}</small>
          <h4>${watch.name}</h4>
          <div style="font-weight:700;">${formatUSD(subtotal)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateCartQty(${watch.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${watch.id}, 1)">+</button>
            <button class="btn-text-neon" style="margin-left:10px;font-size:0.76rem;" onclick="removeFromCart(${watch.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cartTotalAmount").textContent = formatUSD(grandTotal);
}

// Wishlist Management
function toggleWishlist(id) {
  const watch = WATCH_CATALOG.find(w => w.id === id);
  if (!watch) return;

  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(item => item !== id);
    showToast(`Removed ${watch.name} from wishlist`);
  } else {
    state.wishlist.push(id);
    showToast(`Saved ${watch.brand} ${watch.name} to wishlist`);
  }
  saveState();
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  document.getElementById("wishlistDrawerCount").textContent = state.wishlist.length;

  const container = document.getElementById("wishlistItemsContainer");
  if (!state.wishlist.length) {
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">No saved timepieces in your wishlist yet.</p>`;
    return;
  }

  container.innerHTML = state.wishlist.map(id => {
    const watch = WATCH_CATALOG.find(w => w.id === id);
    if (!watch) return "";
    return `
      <div class="drawer-item">
        <img src="${watch.image}" alt="${watch.name}" onerror="this.src='${FALLBACK_IMAGE}'" />
        <div class="drawer-item-info">
          <small style="color:var(--neon-purple);font-weight:700;">${watch.brand}</small>
          <h4>${watch.name}</h4>
          <div style="font-weight:700;margin-bottom:8px;">${formatUSD(watch.price)}</div>
          <div style="display:flex;gap:8px;">
            <button class="btn-outline-sm" onclick="addToCart(${watch.id})">Move to Cart</button>
            <button class="btn-text-neon" onclick="toggleWishlist(${watch.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Quick View & Product Details Modal
function openProductModal(id) {
  const watch = WATCH_CATALOG.find(w => w.id === id);
  if (!watch) return;

  const modal = document.getElementById("productModal");
  const content = document.getElementById("productModalContent");

  content.innerHTML = `
    <button class="modal-close" onclick="closeProductModal()">✕</button>
    <div class="modal-product-grid">
      <div>
        <img src="${watch.image}" alt="${watch.name}" onerror="this.src='${FALLBACK_IMAGE}'" />
      </div>
      <div>
        <span class="section-eyebrow">${watch.brand} • CERTIFIED AUTHENTIC</span>
        <h2 style="font-family:var(--font-luxury);font-size:1.75rem;margin-bottom:10px;">${watch.name}</h2>
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
          <span class="price-current" style="font-size:1.5rem;">${formatUSD(watch.price)}</span>
          <span class="price-old">${formatUSD(watch.oldPrice)}</span>
          <span class="discount-pill">SAVE ${watch.discount}%</span>
        </div>
        <p style="color:#CBD5E1;font-size:0.92rem;">${watch.description}</p>
        <table class="spec-table">
          <tr><td>Calibre / Movement</td><td><strong>${watch.movement}</strong></td></tr>
          <tr><td>Case Dimensions</td><td><strong>${watch.caseSize}</strong></td></tr>
          <tr><td>Water Resistance</td><td><strong>${watch.waterResistance}</strong></td></tr>
          <tr><td>Collector Rating</td><td><strong style="color:var(--gold);">★ ${watch.rating} / 5.0</strong></td></tr>
          <tr><td>Warranty</td><td><strong>5-Year International WATCH LUXE</strong></td></tr>
        </table>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="btn-neon-primary" onclick="addToCart(${watch.id});closeProductModal();">Add to Luxury Cart</button>
          <button class="btn-neon-secondary" onclick="toggleWishlist(${watch.id})">♥ Save to Wishlist</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("open");
}

// Drawers Helper
function openDrawer(drawerId) {
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById(drawerId).classList.add("open");
}

function closeAllDrawers() {
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("wishlistDrawer").classList.remove("open");
  document.getElementById("mobileDrawer").classList.remove("open");
}

// Theme Switcher (Neon Cyberpunk vs Stealth Gold)
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
}

// Live Offer Countdown Timer
function startCountdown() {
  let totalSeconds = 3 * 86400 + 14 * 3600 + 42 * 60 + 19;
  setInterval(() => {
    if (totalSeconds <= 0) return;
    totalSeconds--;
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  }, 1000);
}

// Animated Hero Counters
function runCounters() {
  document.querySelectorAll(".counter").forEach(el => {
    const target = Number(el.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 28);
  });
}

// 3D Tilt Effect on Hero Watch Card
function init3DWatchTilt() {
  const stage = document.getElementById("watch3dStage");
  const card = document.getElementById("watch3dCard");
  if (!stage || !card) return;

  stage.addEventListener("mousemove", e => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  });

  stage.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// Neon Custom Cursor
function initNeonCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  window.addEventListener("mousemove", e => {
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
    ring.style.left = e.clientX + "px";
    ring.style.top = e.clientY + "px";
  });
}

// Initialize Everything on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderBrands();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  startCountdown();
  init3DWatchTilt();
  initNeonCursor();

  // Hide Loader
  setTimeout(() => {
    document.getElementById("loaderScreen").classList.add("hidden");
    runCounters();
  }, 750);

  // Sticky Header Scroll Effect
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 30);
  });

  // Header Search Toggle
  const headerSearchBar = document.getElementById("headerSearchBar");
  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    headerSearchBar.classList.toggle("open");
    if (headerSearchBar.classList.contains("open")) {
      document.getElementById("headerSearchInput").focus();
    }
  });
  document.getElementById("searchCloseBtn").addEventListener("click", () => {
    headerSearchBar.classList.remove("open");
  });

  // Live Search Sync (Header + Catalog Input)
  const syncSearch = val => {
    state.filters.search = val;
    document.getElementById("headerSearchInput").value = val;
    document.getElementById("catalogSearchInput").value = val;
    renderProducts();
  };
  document.getElementById("headerSearchInput").addEventListener("input", e => {
    syncSearch(e.target.value);
    if (e.target.value.length === 2) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  });
  document.getElementById("catalogSearchInput").addEventListener("input", e => syncSearch(e.target.value));

  // Filter Dropdowns
  document.getElementById("brandFilterSelect").addEventListener("change", e => {
    state.filters.brand = e.target.value;
    renderBrands();
    renderProducts();
  });
  document.getElementById("categoryFilterSelect").addEventListener("change", e => {
    state.filters.category = e.target.value;
    renderProducts();
  });
  document.getElementById("priceFilterSelect").addEventListener("change", e => {
    state.filters.priceRange = e.target.value;
    renderProducts();
  });
  document.getElementById("sortSelect").addEventListener("change", e => {
    state.filters.sort = e.target.value;
    renderProducts();
  });

  // Quick Collection Pills & Bento Cards
  document.querySelectorAll("#quickCollectionPills .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#quickCollectionPills .pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      state.filters.category = btn.dataset.category;
      document.getElementById("categoryFilterSelect").value = btn.dataset.category;
      renderProducts();
    });
  });

  document.querySelectorAll("[data-cat-jump]").forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.dataset.catJump;
      state.filters.category = cat;
      document.getElementById("categoryFilterSelect").value = cat;
      document.querySelectorAll("#quickCollectionPills .pill").forEach(p => {
        p.classList.toggle("active", p.dataset.category === cat);
      });
      renderProducts();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", resetFilters);
  document.getElementById("resetAllFiltersTop").addEventListener("click", resetFilters);

  // Theme Toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "neon" ? "stealth" : "neon";
    applyTheme();
    saveState();
    showToast(`Switched to ${state.theme === "neon" ? "Cyber Neon" : "Stealth Gold"} theme`);
  });

  // Drawers & Mobile Menu
  document.getElementById("cartOpenBtn").addEventListener("click", () => openDrawer("cartDrawer"));
  document.getElementById("wishlistOpenBtn").addEventListener("click", () => openDrawer("wishlistDrawer"));
  document.getElementById("closeCartDrawer").addEventListener("click", closeAllDrawers);
  document.getElementById("closeWishlistDrawer").addEventListener("click", closeAllDrawers);
  document.getElementById("drawerBackdrop").addEventListener("click", closeAllDrawers);

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mobileDrawer").classList.add("open");
    document.getElementById("drawerBackdrop").classList.add("open");
  });
  document.getElementById("closeMobileDrawer").addEventListener("click", closeAllDrawers);
  document.querySelectorAll(".mobile-link").forEach(link => link.addEventListener("click", closeAllDrawers));

  // Checkout Simulation
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!state.cart.length) {
      showToast("Your cart is empty");
      return;
    }
    state.cart = [];
    saveState();
    updateCartUI();
    closeAllDrawers();
    showToast("VIP Order Confirmed! Insured Geneva courier dispatch initiated.");
  });

  // Product Modal Backdrop Close
  document.getElementById("productModal").addEventListener("click", e => {
    if (e.target.id === "productModal") closeProductModal();
  });

  // Auth Modal
  const authModal = document.getElementById("authModal");
  if (state.user) {
    document.getElementById("authBtnLabel").textContent = state.user.name;
  }
  document.getElementById("authOpenBtn").addEventListener("click", () => authModal.classList.add("open"));
  document.getElementById("closeAuthModal").addEventListener("click", () => authModal.classList.remove("open"));
  authModal.addEventListener("click", e => {
    if (e.target === authModal) authModal.classList.remove("open");
  });

  let authMode = "login";
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      authMode = tab.dataset.authTab;
      document.getElementById("registerNameField").style.display = authMode === "register" ? "block" : "none";
      document.getElementById("authSubmitBtn").textContent = authMode === "register" ? "Create Collector Account" : "Access VIP Vault";
    });
  });

  document.getElementById("authForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("authEmailInput").value;
    const nameInput = document.getElementById("authNameInput").value;
    const displayName = authMode === "register" && nameInput ? nameInput : email.split("@")[0];
    state.user = { name: displayName, email };
    saveState();
    document.getElementById("authBtnLabel").textContent = displayName;
    authModal.classList.remove("open");
    showToast(`Welcome to WATCH LUXE VIP Vault, ${displayName}`);
  });

  // FAQ Accordion
  document.querySelectorAll(".acc-header").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("active");
    });
  });

  // Contact & Newsletter Forms
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.reset();
    showToast("Concierge message received. A Geneva specialist will reply shortly.");
  });

  document.getElementById("newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.reset();
    showToast("Welcome to the WATCH LUXE Private Syndicate!");
  });
});

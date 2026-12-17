window.NPOINT_URL = "https://api.npoint.io/7f6d0b71607649bc24e6";
window.WILMETTE_TAX_RATE = 0.1025;
window.SHOP_STORAGE_KEY = "wilmette_shop_state_v5";
window.SHOP_BAG_KEY = "wilmette_shop_bag_v5";
window.STUDIO_PASS_CODE = "wilmette1932";
window.STUDIO_PASS_HASH = ""; // Optional SHA-256 hex override

window.SHOP_DEFAULT = {
  brandName: "Wilmette Bicycle & Sport Shop",
  tagline: "Est. 1932",
  phoneDisplay: "(847) 251-1404",
  phoneHref: "tel:+18472511404",
  email: "wilmettesportshop@comcast.net",
  addressLine1: "605 Green Bay Rd",
  addressLine2: "Wilmette, IL 60091",
  parkingNote: "Rear Parking Lot off Wilmette Ave",
  hours: {
    weekday: "9:30 AM – 6:00 PM",
    saturday: "9:00 AM – 5:00 PM",
    sunday: "11:00 AM – 4:00 PM"
  },
  defaultCheckoutUrl: "https://www.wilmettebikeandsport.com/",
  heroKicker: "Steps Off The Green Bay Trail • Wilmette, IL",
  heroHeadline: 'The North Shore’s Sports Headquarters <span class="text-amber-500">Since 1932.</span>',
  heroSubcopy: 'Four generations of neighborhood craftsmanship at <strong class="text-white">605 Green Bay Rd</strong>. Walk in for same-day bicycle repairs, precision skate sharpening, custom baseball glove re-lacing, and local team outfitting—no appointment required.',
  videoUrl: "",
  videoBadge: "Shop Reel Showcase",
  featuredProducts: [
    { id: "feat-rope-cap", tag: "Sideline Cap", team: "Shop Classics", item: "Coach's Rope Style Cap", desc: "Classic braided rope bill with structured crown and North Shore heritage styling.", price: 30, size: "OSFA", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-crusaders-shirt", tag: "Crusaders Basketball", team: "Crusaders Basketball", item: "Crusaders Shooting Shirt", desc: "Lightweight warm-up top built for pre-game shootarounds and practices.", price: 26, size: "AS", sizeMode: "apparel", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-trail-kit", tag: "Bike Bench Essential", team: "Bike Department", item: "Trail Saddle Tube & Lever Kit", desc: "Reliable inner tube plus tire levers for Green Bay Trail peace of mind.", price: 14, size: "Standard", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-skate-card", tag: "30+ Yrs Skate Bench", team: "Skate Department", item: "5-Sharpen Skate Punch Card", desc: "Multi-sharpening card for hockey, figure, or rec skates with hollow notes.", price: 45, size: "5-Pack", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" }
  ],
  gearPrices: [
    { label: "Hooded Sweatshirt", price: 35 },
    { label: "Crew Neck T-Shirt", price: 18 },
    { label: "Sweatpants", price: 24 },
    { label: "Shorts", price: 18 },
    { label: "Striped Tube Socks", price: 10 },
    { label: "Winter Beanie", price: 16 },
    { label: "Stadium Blanket", price: 28 }
  ],
  servicesInfo: {
    bike: { title: "Bicycle Flat Repair & Safety Tune-Up", turnaround: "Same-Day (Flats Often While You Wait)", bring: "Roll the bike in as-is. Call ahead for heavy e-bikes or cargo bikes.", benchNote: "Rear service bay accessible off Wilmette Ave.", items: ["Flat tube/tire inspection & rim strip check", "Front/rear brake tension & rotor/pad alignment", "Derailleur indexing, chain lube & torque check", "Optional drivetrain overhaul, wheel truing & bearing repacks"] },
    skate: { title: "Hockey, Figure & Recreational Skate Sharpening", turnaround: "While-You-Wait or Same-Day Drop-Off", bring: "Both skates (guards off at the bench) plus preferred hollow or skater age/level.", benchNote: "30+ years of North Shore sharpening experience.", items: ["Level-gauge checked hollow grinding (hockey, figure, rec)", "Custom radiusing, blade profiling & steel replacements", "Holder rivets, repairs & ice-to-inline conversions", "Multi-sharpening punch cards for regular skaters"] },
    glove: { title: "Baseball & Softball Glove Re-Lacing & Conditioning", turnaround: "24–72 Hours (Game-Day Rush Checked by Phone)", bring: "Glove/mitt as-is—leaving broken laces in helps match factory tension.", benchNote: "Tan, black, and team-matched rawhide options.", items: ["Full or partial rawhide re-lacing (webs, fingers, palm, heel)", "Cleaning & conditioning that keeps pocket structure", "Bat regripping, catcher's harness straps & helmet hardware"] },
    team: { title: "Teams, Leagues & Summer Camp Outfitters", turnaround: "Same-Day In-Stock • Scheduled Team Windows", bring: "Camp packing list, roster/sizes, or email wilmettesportshop@comcast.net.", benchNote: "Group pickup available at 605 Green Bay Rd.", items: ["Custom uniforms, jerseys, numbering & coaches' gear", "Summer camp packing checklists fitted in-store", "North Shore league & school coordinator support"] }
  },
  reviews: [
    { quote: "Fast flat repair right off the Green Bay Trail with honest mechanics.", author: "— Wilmette Cyclist" },
    { quote: "30+ years of skate sharpening experience shows every time we hit the ice.", author: "— North Shore Hockey Family" },
    { quote: "Great kids’ bike trade-in program and pro rawhide glove re-lacing.", author: "— Winnetka Baseball Parent" }
  ],
  teams: [
    { id: "crusaders-bball", name: "Crusaders Basketball", sport: "Basketball", note: "Court warm-ups & sideline spirit wear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "nt-softball", name: "New Trier Trevians Softball", sport: "Baseball & Softball", note: "Diamond hoodies & dugout gear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "nt-hockey", name: "New Trier Hockey", sport: "Hockey", note: "Rink apparel & fan essentials", url: "https://www.wilmettebikeandsport.com/" },
    { id: "nt-bulldogs", name: "NT Bulldogs Uniform Store", sport: "Schools & Camps", note: "School athletics collection", url: "https://www.wilmettebikeandsport.com/" },
    { id: "tigers-hockey", name: "Tigers Hockey", sport: "Hockey", note: "Ice season layers & socks", url: "https://www.wilmettebikeandsport.com/" },
    { id: "kwba-shop", name: "KWBA Team Shop", sport: "Baseball & Softball", note: "Kenilworth-Wilmette essentials", url: "https://www.wilmettebikeandsport.com/" },
    { id: "joseph-sears", name: "Joseph Sears School", sport: "Schools & Camps", note: "School spirit & PE gear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "grayhawks-hc", name: "Grayhawks Hockey Club", sport: "Hockey", note: "Travel hockey apparel", url: "https://www.wilmettebikeandsport.com/" },
    { id: "watts-hc", name: "Watts HC", sport: "Hockey", note: "Club training tops", url: "https://www.wilmettebikeandsport.com/" },
    { id: "snap-dance", name: "SNAP Dance", sport: "Schools & Camps", note: "Studio warm-ups", url: "https://www.wilmettebikeandsport.com/" },
    { id: "windsor-tough", name: "Windsor Tough", sport: "Schools & Camps", note: "Community & camp gear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "vaders-athletics", name: "Vaders Athletics", sport: "Basketball", note: "Court apparel & shorts", url: "https://www.wilmettebikeandsport.com/" },
    { id: "svaj", name: "SVAJ", sport: "Baseball & Softball", note: "Field program gear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "garbagemen-lax", name: "Garbagemen Lacrosse", sport: "Lacrosse", note: "Lax hoodies & shorts", url: "https://www.wilmettebikeandsport.com/" },
    { id: "saints-lax", name: "Saints LAX", sport: "Lacrosse", note: "Sideline & tournament layers", url: "https://www.wilmettebikeandsport.com/" },
    { id: "otg", name: "OTG", sport: "Lacrosse", note: "Training kits", url: "https://www.wilmettebikeandsport.com/" },
    { id: "winnetka-hockey", name: "Winnetka Hockey", sport: "Hockey", note: "Rink sweaters & gear", url: "https://www.wilmettebikeandsport.com/" },
    { id: "custom-slot-18", name: "Custom Seasonal Team Slot #18", sport: "Schools & Camps", note: "Open seasonal slot", url: "https://www.wilmettebikeandsport.com/" },
    { id: "custom-slot-19", name: "Custom Seasonal Team Slot #19", sport: "Baseball & Softball", note: "Open league slot", url: "https://www.wilmettebikeandsport.com/" },
    { id: "custom-slot-20", name: "Custom Seasonal Team Slot #20", sport: "Lacrosse", note: "Open club slot", url: "https://www.wilmettebikeandsport.com/" }
  ]
};

window.loadLocalShopState = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(window.SHOP_STORAGE_KEY) || "null");
    if (!raw) return structuredClone(window.SHOP_DEFAULT);
    return {
      ...window.SHOP_DEFAULT,
      ...raw,
      hours: { ...window.SHOP_DEFAULT.hours, ...(raw.hours || {}) },
      servicesInfo: { ...window.SHOP_DEFAULT.servicesInfo, ...(raw.servicesInfo || {}) },
      featuredProducts: Array.isArray(raw.featuredProducts) && raw.featuredProducts.length ? raw.featuredProducts : window.SHOP_DEFAULT.featuredProducts,
      gearPrices: Array.isArray(raw.gearPrices) && raw.gearPrices.length ? raw.gearPrices : window.SHOP_DEFAULT.gearPrices,
      reviews: Array.isArray(raw.reviews) && raw.reviews.length ? raw.reviews : window.SHOP_DEFAULT.reviews,
      teams: Array.isArray(raw.teams) && raw.teams.length ? raw.teams : window.SHOP_DEFAULT.teams
    };
  } catch {
    return structuredClone(window.SHOP_DEFAULT);
  }
};

window.saveLocalShopState = function (next) {
  const safe = { ...next };
  if (safe.videoUrl && safe.videoUrl.startsWith("blob:")) safe.videoUrl = "";
  localStorage.setItem(window.SHOP_STORAGE_KEY, JSON.stringify(safe));
};

window.fetchShopState = async function () {
  const local = window.loadLocalShopState();
  if (!window.NPOINT_URL) return local;
  try {
    const res = await fetch(window.NPOINT_URL, { cache: "no-store" });
    if (!res.ok) return local;
    const remote = await res.json();
    if (!remote || typeof remote !== "object" || Object.keys(remote).length === 0) return local;
    const merged = {
      ...window.SHOP_DEFAULT,
      ...remote,
      hours: { ...window.SHOP_DEFAULT.hours, ...(remote.hours || {}) },
      servicesInfo: { ...window.SHOP_DEFAULT.servicesInfo, ...(remote.servicesInfo || {}) },
      featuredProducts: Array.isArray(remote.featuredProducts) && remote.featuredProducts.length ? remote.featuredProducts : local.featuredProducts,
      gearPrices: Array.isArray(remote.gearPrices) && remote.gearPrices.length ? remote.gearPrices : local.gearPrices,
      reviews: Array.isArray(remote.reviews) && remote.reviews.length ? remote.reviews : local.reviews,
      teams: Array.isArray(remote.teams) && remote.teams.length ? remote.teams : local.teams
    };
    window.saveLocalShopState(merged);
    return merged;
  } catch {
    return local;
  }
};

window.pushShopState = async function (next) {
  const safe = { ...next };
  if (safe.videoUrl && safe.videoUrl.startsWith("blob:")) safe.videoUrl = "";
  window.saveLocalShopState(safe);
  if (!window.NPOINT_URL) return { ok: false, reason: "Missing NPOINT_URL" };
  try {
    let res = await fetch(window.NPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(safe)
    });
    if (res.status === 405) {
      res = await fetch(window.NPOINT_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(safe)
      });
    }
    return { ok: res.ok, reason: res.ok ? "" : `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, reason: err.message };
  }
};

window.sha256Hex = async function (text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
};

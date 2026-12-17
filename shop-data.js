window.NPOINT_URL = "https://api.npoint.io/7f6d0b71607649bc24e6";
window.WILMETTE_TAX_RATE = 0.1025;
// SHA-256 hex digest of your secret passcode (replace if you rotate it)
window.STUDIO_PASS_HASH = "8c2f4b8c3b9c8d0e7f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e";

window.SHOP_DEFAULT = {
  defaultCheckoutUrl: "https://www.wilmettebikeandsport.com/",
  heroHeadline: 'The North Shore’s Sports Headquarters <span class="text-amber-500">Since 1932.</span>',
  heroSubcopy: 'Four generations of neighborhood craftsmanship at <strong class="text-white">605 Green Bay Rd</strong>. Walk in for same-day bicycle repairs, precision skate sharpening, custom baseball glove re-lacing, and local team outfitting—no appointment required.',
  videoUrl: "",
  videoBadge: "Shop Reel Showcase",
  featuredProducts: [
    { id: "feat-rope-cap", tag: "Sideline Cap", team: "Shop Classics", item: "Coach's Rope Style Cap", desc: "Classic braided rope bill with structured crown.", price: 30, size: "OSFA", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-crusaders-shirt", tag: "Crusaders Basketball", team: "Crusaders Basketball", item: "Crusaders Shooting Shirt", desc: "Lightweight warm-up top for practices and games.", price: 26, size: "AS", sizeMode: "apparel", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-trail-kit", tag: "Bike Bench Essential", team: "Bike Department", item: "Trail Saddle Tube & Lever Kit", desc: "Tube and levers for Green Bay Trail rides.", price: 14, size: "Standard", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" },
    { id: "feat-skate-card", tag: "30+ Yrs Skate Bench", team: "Skate Department", item: "5-Sharpen Skate Punch Card", desc: "Multi-sharpening card with custom hollow notes.", price: 45, size: "5-Pack", sizeMode: "fixed", image: "", url: "https://www.wilmettebikeandsport.com/" }
  ],
  teams: [
    { id: "crusaders-bball", name: "Crusaders Basketball", sport: "Basketball", note: "Court warm-ups & sideline wear", url: "https://www.wilmettebikeandsport.com/" },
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

window.SHOP_STORAGE_KEY = "wilmette_shop_multipage_v1";
window.SHOP_BAG_KEY = "wilmette_shop_bag_v1";

window.loadLocalShopState = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(window.SHOP_STORAGE_KEY) || "null");
    return raw ? { ...window.SHOP_DEFAULT, ...raw } : structuredClone(window.SHOP_DEFAULT);
  } catch {
    return structuredClone(window.SHOP_DEFAULT);
  }
};

window.saveLocalShopState = function (next) {
  localStorage.setItem(window.SHOP_STORAGE_KEY, JSON.stringify(next));
};

window.fetchShopState = async function () {
  const local = window.loadLocalShopState();
  if (!window.NPOINT_URL) return local;
  try {
    const res = await fetch(window.NPOINT_URL, { cache: "no-store" });
    if (!res.ok) return local;
    const remote = await res.json();
    const merged = { ...window.SHOP_DEFAULT, ...local, ...(remote && typeof remote === "object" ? remote : {}) };
    window.saveLocalShopState(merged);
    return merged;
  } catch {
    return local;
  }
};

window.pushShopState = async function (next) {
  window.saveLocalShopState(next);
  if (!window.NPOINT_URL) return { ok: false, reason: "Missing NPOINT_URL" };
  const res = await fetch(window.NPOINT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(next)
  });
  return { ok: res.ok, reason: res.ok ? "" : `HTTP ${res.status}` };
};

window.sha256Hex = async function (text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
};

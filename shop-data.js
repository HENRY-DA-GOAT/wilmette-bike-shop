window.NPOINT_URL = "https://api.npoint.io/7f6d0b71607649bc24e6";

window.SHOP_DEFAULT = {
  checkoutUrl: "https://www.wilmettebikeandsport.com/",
  taxRate: 0.1025,
  products: [
    {
      id: "rope-cap",
      name: "Coach's Rope Style Cap",
      tag: "Sideline Cap",
      price: 30,
      image: "",
      url: "https://www.wilmettebikeandsport.com/"
    },
    {
      id: "crusaders-shirt",
      name: "Crusaders Shooting Shirt",
      tag: "Crusaders Basketball",
      price: 26,
      image: "",
      url: "https://www.wilmettebikeandsport.com/"
    }
  ],
  teams: [
    { id: "crusaders", name: "Crusaders Basketball", sport: "Basketball", url: "https://www.wilmettebikeandsport.com/" },
    { id: "nt-hockey", name: "New Trier Hockey", sport: "Hockey", url: "https://www.wilmettebikeandsport.com/" },
    { id: "nt-softball", name: "New Trier Trevians Softball", sport: "Baseball & Softball", url: "https://www.wilmettebikeandsport.com/" }
  ]
};

window.loadShopState = function () {
  try {
    const saved = JSON.parse(localStorage.getItem("wilmette_shop_v3") || "null");
    return saved ? { ...window.SHOP_DEFAULT, ...saved } : structuredClone(window.SHOP_DEFAULT);
  } catch {
    return structuredClone(window.SHOP_DEFAULT);
  }
};

window.saveShopState = function (nextState) {
  localStorage.setItem("wilmette_shop_v3", JSON.stringify(nextState));
};

window.loadShopStateRemote = async function () {
  const localState = window.loadShopState();
  if (!window.NPOINT_URL || window.NPOINT_URL.includes("YOUR_NPOINT_ID")) return localState;
  try {
    const res = await fetch(window.NPOINT_URL, { cache: "no-store" });
    if (!res.ok) return localState;
    const remote = await res.json();
    const merged = {
      ...window.SHOP_DEFAULT,
      ...localState,
      ...(remote && typeof remote === "object" ? remote : {})
    };
    window.saveShopState(merged);
    return merged;
  } catch {
    return localState;
  }
};

window.saveShopStateRemote = async function (nextState) {
  window.saveShopState(nextState);
  if (!window.NPOINT_URL || window.NPOINT_URL.includes("YOUR_NPOINT_ID")) {
    return { ok: false, reason: "Set NPOINT_URL in shop-data.js first." };
  }
  try {
    const res = await fetch(window.NPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextState)
    });
    if (!res.ok) return { ok: false, reason: `HTTP ${res.status}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err.message };
  }
};

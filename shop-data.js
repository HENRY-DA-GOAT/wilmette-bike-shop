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

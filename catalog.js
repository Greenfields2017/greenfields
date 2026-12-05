// name=price/unit  (type your price between = and /)
const data = {
"🥬 Vegetables": "Sukuma wiki=/bunch,Spinach=/bunch,Cabbage=/head,Managu=/bunch,Terere=/bunch,Saget=/bunch,Kunde leaves=/bunch,Mrenda=/bunch,Pumpkin leaves=/bunch,Tomatoes=/kg,Onions=/kg,Spring onions=/bunch,Leeks=/bunch,Garlic=/kg,Ginger=/kg,Carrots=/kg,Irish potatoes=/kg,Sweet potatoes=/kg,Cassava=/kg,Arrowroots=/kg,Yams=/kg,Beetroot=/kg,Radish=/bunch,Turnips=/kg,Cauliflower=/head,Broccoli=/head,Lettuce=/head,Cucumber=/piece,Courgette=/kg,Eggplant=/kg,Capsicum=/kg,Chilli=/kg,Okra=/kg,Pumpkin=/piece,Butternut=/kg,French beans=/kg,Snow peas=/kg,Garden peas=/kg,Coriander=/bunch,Celery=/bunch",
"🍎 Fruits": "Bananas=/kg,Mangoes=/piece,Avocados=/piece,Pawpaw=/piece,Pineapples=/piece,Watermelon=/kg,Sweet melon=/piece,Oranges=/kg,Tangerines=/kg,Lemons=/kg,Limes=/kg,Grapefruit=/piece,Passion fruit=/kg,Tree tomato=/kg,Guava=/kg,Apples=/piece,Pears=/piece,Plums=/kg,Peaches=/kg,Strawberries=/punnet,Gooseberries=/punnet,Mulberries=/punnet,Grapes=/kg,Pomegranate=/piece,Coconut=/piece,Jackfruit=/kg,Custard apple=/piece,Loquats=/kg,Tamarind=/kg,Dragon fruit=/piece",
"🌾 Cereals": "Maize=4000/bag,Green maize=/cob,Wheat=/kg,Rice=/kg,Sorghum=/kg,Finger millet=/kg,Pearl millet=/kg,Barley=/kg,Oats=/kg,Beans=/kg,Green grams=/kg,Cowpeas=/kg,Pigeon peas=/kg,Chickpeas=/kg,Lentils=/kg,Soya beans=/kg,Groundnuts=/kg,Dry peas=/kg,Dolichos=/kg,Black beans=/kg",
"🥛 Farm Foods": "Eggs=480/tray,Fresh milk=/litre,Mursik=/litre,Yoghurt=/litre,Ghee=/kg,Cheese=/kg,Honey=/kg,Chicken=/bird,Beef=/kg,Goat meat=/kg,Mutton=/kg,Pork=/kg,Rabbit meat=/kg,Fish=/kg,Mushrooms=/punnet,Maize flour=/kg,Wimbi flour=/kg,Sunflower seeds=/kg,Sesame=/kg,Macadamia nuts=/kg"
};

let chips = '<button data-g="">All</button>', cards = "";
for (const [group, list] of Object.entries(data)) {
  chips += `<button data-g="${group}">${group}</button>`;
  for (const entry of list.split(",")) {
    const [item, rest] = entry.split("=");
    const [price, unit] = rest.split("/");
    const cost = price ? `KSh ${price} / ${unit}` : "Ask for price";
    const text = encodeURIComponent(`Hello Greenfields, I am interested in ${item}. Is it available?`);
    cards += `<div class="card" data-g="${group}" data-n="${item.toLowerCase()}"><div class="pic">${group.split(" ")[0]}</div><b>${item}</b><div class="cost">${cost}</div><a class="btn" href="https://wa.me/254708146589?text=${text}">Order</a></div>`;
  }
}

const market = document.createElement("section");
market.id = "market";
market.innerHTML = `<h2>Shop</h2><input id="search" placeholder="🔍 Search products"><div class="chips">${chips}</div><div class="grid">${cards}</div>`;
document.querySelector("footer").before(market);

let chosen = "";
function filter() {
  const q = document.getElementById("search").value.toLowerCase();
  market.querySelectorAll(".card").forEach(c => {
    c.style.display = c.dataset.n.includes(q) && (!chosen || c.dataset.g === chosen) ? "" : "none";
  });
}
document.getElementById("search").addEventListener("input", filter);
market.querySelector(".chips").addEventListener("click", e => {
  if (e.target.dataset.g === undefined) return;
  chosen = e.target.dataset.g;
  filter();
});
// Even grid + pages
const css = document.createElement("style");
css.textContent = `
#market { margin: 8px; padding: 16px 8px; }
.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 12px; }
.chips button, .pager button { border: 1px solid #2e7d32; background: white; color: #1b5e20; border-radius: 20px; padding: 8px 14px; }
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; }
.card { display: flex; flex-direction: column; justify-content: space-between; align-items: center; border: 1px solid #ddd; border-radius: 10px; padding: 8px; }
.pic { width: 100%; height: 100px; display: flex; align-items: center; justify-content: center; font-size: 52px; background: #f4f8ef; border-radius: 8px; }
.cost { color: #e65100; font-weight: bold; }
.card .btn { padding: 6px 18px; }
.pager { display: flex; justify-content: center; gap: 10px; margin-top: 16px; }
.pager button.on { background: #2e7d32; color: white; }`;
document.head.appendChild(css);

const pager = document.createElement("div");
pager.className = "pager";
market.appendChild(pager);

function paginate(page = 1) {
  const q = document.getElementById("search").value.toLowerCase();
  const all = [...market.querySelectorAll(".card")];
  const match = all.filter(c => c.dataset.n.includes(q) && (!chosen || c.dataset.g === chosen));
  all.forEach(c => c.style.display = "none");
  match.slice((page - 1) * 40, page * 40).forEach(c => c.style.display = "");
  pager.innerHTML = "";
  for (let i = 1; i <= Math.ceil(match.length / 40); i++) {
    const b = document.createElement("button");
    b.textContent = "Page " + i;
    if (i === page) b.className = "on";
    b.onclick = () => { paginate(i); market.scrollIntoView(); };
    pager.appendChild(b);
  }
}
document.getElementById("search").addEventListener("input", () => paginate());
market.querySelector(".chips").addEventListener("click", () => paginate());
paginate();

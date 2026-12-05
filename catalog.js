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

const data = {
"🥬 Vegetables": "Sukuma wiki=60/bunch,Spinach=150/bunch,Cabbage=20/head,Managu=100/bunch,Terere=50/bunch,Saget=60/bunch,Kunde leaves=30/bunch,Mrenda=50/bunch,Pumpkin leaves=75/bunch,Tomatoes=120/kg,Onions=60/kg,Spring onions=90/bunch,Leeks=70/bunch,Garlic=50/kg,Ginger=50/kg,Carrots=150/kg,Irish potatoes=100/kg,Sweet potatoes=200/kg,Cassava=150/kg,Arrowroots=100/kg,Yams=100/kg,Beetroot=60/kg,Radish=50/bunch,Turnips=90/kg,Cauliflower=150/head,Broccoli=100/head,Lettuce=100/head,Cucumber=100/piece,Courgette=50/kg,Eggplant=50/kg,Capsicum=50/kg,Chilli=100/kg,Okra=100/kg,Pumpkin=100/piece,Butternut=60/kg,French beans=100/kg,Snow peas=400/kg,Garden peas=500/kg,Coriander=120/bunch,Celery=120/bunch",
"🍎 Fruits": "Bananas=300/kg,Mangoes=50/piece,Avocados=30/piece,Pawpaw=20/piece,Pineapples=20/piece,Watermelon=100/kg,Sweet melon=100/piece,Oranges=100/kg,Tangerines=150/kg,Lemons=120/kg,Limes=80/kg,Grapefruit=100/piece,Passion fruit=150/kg,Tree tomato=100/kg,Guava=75/kg,Apples=300/piece,Pears=200/piece,Plums=400/kg,Peaches=200/kg,Strawberries=90/punnet,Gooseberries=100/punnet,Mulberries=50/punnet,Grapes=80/kg,Pomegranate=150/piece,Coconut=60/piece,Jackfruit=70/kg,Custard apple=100/piece,Loquats=100/kg,Tamarind=80/kg,Dragon fruit=130/piece",
"🌾 Cereals": "Maize=4000/bag,Green maize=40/cob,Wheat=220/kg,Rice=140/kg,Sorghum=200/kg,Finger millet=100/kg,Pearl millet=120/kg,Barley=100/kg,Oats=200/kg,Beans=380/kg,Green grams=250/kg,Cowpeas=200/kg,Pigeon peas=400/kg,Chickpeas=500/kg,Lentils=500/kg,Soya beans=500/kg,Groundnuts=400/kg,Dry peas=300/kg,Dolichos=600/kg,Black beans=400/kg",
"🥛 Farm Foods": "Eggs=480/tray,Fresh milk=60/litre,Mursik=150/litre,Yoghurt=250/litre,Ghee=150/kg,Cheese=200/kg,Honey=1000/kg,Chicken=500/bird,Beef=800/kg,Goat meat=500/kg,Mutton=300/kg,Pork=400/kg,Rabbit meat=900/kg,Fish=800/kg,Mushrooms=80/punnet,Maize flour=150/kg,Wimbi flour=150/kg,Sunflower seeds=100/kg,Sesame=100/kg,Macadamia nuts=600/kg"
};
const icons = {};
"Sukuma wiki=🥬|Spinach=🥬|Cabbage=🥬|Managu=🌿|Terere=🌿|Saget=🌿|Kunde leaves=🌿|Mrenda=🌿|Pumpkin leaves=🌿|Tomatoes=🍅|Onions=🧅|Spring onions=🧅|Leeks=🌿|Garlic=🧄|Ginger=🌿|Carrots=🥕|Irish potatoes=🥔|Sweet potatoes=🍠|Cassava=🥔|Arrowroots=🥔|Yams=🍠|Beetroot=🍠|Radish=🥕|Turnips=🥔|Cauliflower=🥦|Broccoli=🥦|Lettuce=🥬|Cucumber=🥒|Courgette=🥒|Eggplant=🍆|Capsicum=🫑|Chilli=🌶️|Okra=🌿|Pumpkin=🎃|Butternut=🎃|French beans=🌿|Snow peas=🌱|Garden peas=🌱|Coriander=🌿|Celery=🥬|Bananas=🍌|Mangoes=🥭|Avocados=🥑|Pawpaw=🍈|Pineapples=🍍|Watermelon=🍉|Sweet melon=🍈|Oranges=🍊|Tangerines=🍊|Lemons=🍋|Limes=🍋|Grapefruit=🍊|Passion fruit=🍇|Tree tomato=🍅|Guava=🍐|Apples=🍎|Pears=🍐|Plums=🍑|Peaches=🍑|Strawberries=🍓|Gooseberries=🍇|Mulberries=🍇|Grapes=🍇|Pomegranate=🍎|Coconut=🥥|Jackfruit=🍈|Custard apple=🍏|Loquats=🍑|Tamarind=🌰|Dragon fruit=🍓|Maize=🌽|Green maize=🌽|Wheat=🌾|Rice=🍚|Sorghum=🌾|Finger millet=🌾|Pearl millet=🌾|Barley=🌾|Oats=🌾|Beans=🌰|Green grams=🌱|Cowpeas=🌰|Pigeon peas=🌰|Chickpeas=🌰|Lentils=🌰|Soya beans=🌱|Groundnuts=🥜|Dry peas=🌰|Dolichos=🌰|Black beans=🌰|Eggs=🥚|Fresh milk=🥛|Mursik=🥛|Yoghurt=🥛|Ghee=🧈|Cheese=🧀|Honey=🍯|Chicken=🐔|Beef=🥩|Goat meat=🥩|Mutton=🥩|Pork=🥩|Rabbit meat=🐇|Fish=🐟|Mushrooms=🍄|Maize flour=🌽|Wimbi flour=🌾|Sunflower seeds=🌻|Sesame=🌱|Macadamia nuts=🥜".split("|").forEach(p => { const i = p.lastIndexOf("="); icons[p.slice(0, i)] = p.slice(i + 1); });
const icons = {};
const addIcons = s => s.split("|").forEach(p => { const i = p.lastIndexOf("="); icons[p.slice(0, i)] = p.slice(i + 1); });
addIcons("Sukuma wiki=🥬|Spinach=🥬|Cabbage=🥬|Managu=🌿|Terere=🌿|Saget=🌿|Kunde leaves=🌿|Mrenda=🌿|Pumpkin leaves=🌿|Tomatoes=🍅|Onions=🧅|Spring onions=🧅|Leeks=🌿|Garlic=🧄|Ginger=🌿|Carrots=🥕|Irish potatoes=🥔|Sweet potatoes=🍠|Cassava=🥔|Arrowroots=🥔");
addIcons("Yams=🍠|Beetroot=🍠|Radish=🥕|Turnips=🥔|Cauliflower=🥦|Broccoli=🥦|Lettuce=🥬|Cucumber=🥒|Courgette=🥒|Eggplant=🍆|Capsicum=🫑|Chilli=🌶️|Okra=🌿|Pumpkin=🎃|Butternut=🎃|French beans=🌿|Snow peas=🌱|Garden peas=🌱|Coriander=🌿|Celery=🥬");
addIcons("Bananas=🍌|Mangoes=🥭|Avocados=🥑|Pawpaw=🍈|Pineapples=🍍|Watermelon=🍉|Sweet melon=🍈|Oranges=🍊|Tangerines=🍊|Lemons=🍋|Limes=🍋|Grapefruit=🍊|Passion fruit=🍇|Tree tomato=🍅|Guava=🍐");
addIcons("Apples=🍎|Pears=🍐|Plums=🍑|Peaches=🍑|Strawberries=🍓|Gooseberries=🍇|Mulberries=🍇|Grapes=🍇|Pomegranate=🍎|Coconut=🥥|Jackfruit=🍈|Custard apple=🍏|Loquats=🍑|Tamarind=🌰|Dragon fruit=🍓");
addIcons("Maize=🌽|Green maize=🌽|Wheat=🌾|Rice=🍚|Sorghum=🌾|Finger millet=🌾|Pearl millet=🌾|Barley=🌾|Oats=🌾|Beans=🌰|Green grams=🌱|Cowpeas=🌰|Pigeon peas=🌰|Chickpeas=🌰|Lentils=🌰|Soya beans=🌱|Groundnuts=🥜|Dry peas=🌰|Dolichos=🌰|Black beans=🌰");
addIcons("Eggs=🥚|Fresh milk=🥛|Mursik=🥛|Yoghurt=🥛|Ghee=🧈|Cheese=🧀|Honey=🍯|Chicken=🐔|Beef=🥩|Goat meat=🥩|Mutton=🥩|Pork=🥩|Rabbit meat=🐇|Fish=🐟|Mushrooms=🍄|Maize flour=🌽|Wimbi flour=🌾|Sunflower seeds=🌻|Sesame=🌱|Macadamia nuts=🥜");
let chips = '<button data-g="">All</button>', cards = "";
for (const [group, list] of Object.entries(data)) {
  chips += `<button data-g="${group}">${group}</button>`;
  for (const entry of list.split(",")) {
    const [item, rest] = entry.split("=");
    const [price, unit] = rest.split("/");
    const cost = price ? `KSh ${Number(price).toLocaleString()} / ${unit}` : "Ask for price";
    const text = encodeURIComponent(`Hello Greenfields, I am interested in ${item}. Is it available?`);
    cards += `<div class="card" data-g="${group}" data-n="${item.toLowerCase()}"><div class="pic">${icons[item] || "🌱"}</div>${group.split(" ")[0]}</div><b>${item}</b><div class="cost" style="color:#fff">${cost}</div><button class="btn add" type="button" data-item="${item}" data-price="${price}" data-unit="${unit}">Add to cart</button></div>`;
  }
}

const market = document.createElement("section");
market.id = "market";
market.innerHTML = `<h2>Shop</h2><input id="search" placeholder="🔍 Search products"><div class="chips">${chips}</div><div class="grid">${cards}</div>`;
document.querySelector("footer").before(market);

const css = document.createElement("style");
css.textContent = `
#market { margin: 8px; padding: 16px 8px; }
.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 12px; }
.chips button, .pager button { border: 1px solid #2e7d32; background: white; color: #1b5e20; border-radius: 20px; padding: 8px 14px; }
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; }
.card { display: flex; flex-direction: column; justify-content: space-between; align-items: center; border: 1px solid #ddd; border-radius: 10px; padding: 8px; }
.pic { width: 100%; height: 100px; display: flex; align-items: center; justify-content: center; font-size: 52px; background: #f4f8ef; border-radius: 8px; }
.cost { color: #ffffff; font-weight: bold; }
.card .btn { padding: 6px 18px; }
.pager { display: flex; justify-content: center; gap: 10px; margin-top: 16px; }
.pager button.on { background: #2e7d32; color: white; }`;
document.head.appendChild(css);

const pager = document.createElement("div");
pager.className = "pager";
market.appendChild(pager);

let chosen = "";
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
market.querySelector(".chips").addEventListener("click", e => {
  if (e.target.dataset.g === undefined) return;
  chosen = e.target.dataset.g;
  paginate();
});
paginate();

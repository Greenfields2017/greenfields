const priceList = `
Sukuma wiki=/bunch,Spinach=/bunch,Cabbage=/head,Managu=/bunch,Terere=/bunch,Saget=/bunch,Kunde leaves=/bunch,Mrenda=/bunch,Pumpkin leaves=/bunch,Tomatoes=/kg
Onions=/kg,Spring onions=/bunch,Leeks=/bunch,Garlic=/kg,Ginger=/kg,Carrots=/kg,Irish potatoes=/kg,Sweet potatoes=/kg,Cassava=/kg,Arrowroots=/kg
Yams=/kg,Beetroot=/kg,Radish=/bunch,Turnips=/kg,Cauliflower=/head,Broccoli=/head,Lettuce=/head,Cucumber=/piece,Courgette=/kg,Eggplant=/kg
Capsicum=/kg,Chilli=/kg,Okra=/kg,Pumpkin=/piece,Butternut=/kg,French beans=/kg,Snow peas=/kg,Garden peas=/kg,Coriander=/bunch,Celery=/bunch
Bananas=/kg,Mangoes=/piece,Avocados=/piece,Pawpaw=/piece,Pineapples=/piece,Watermelon=/kg,Sweet melon=/piece,Oranges=/kg,Tangerines=/kg,Lemons=/kg
Limes=/kg,Grapefruit=/piece,Passion fruit=/kg,Tree tomato=/kg,Guava=/kg,Apples=/piece,Pears=/piece,Plums=/kg,Peaches=/kg,Strawberries=/punnet
Gooseberries=/punnet,Mulberries=/punnet,Grapes=/kg,Pomegranate=/piece,Coconut=/piece,Jackfruit=/kg,Custard apple=/piece,Loquats=/kg,Tamarind=/kg,Dragon fruit=/piece
Maize=4000/bag,Green maize=/cob,Wheat=/kg,Rice=/kg,Sorghum=/kg,Finger millet=/kg,Pearl millet=/kg,Barley=/kg,Oats=/kg,Beans=/kg
Green grams=/kg,Cowpeas=/kg,Pigeon peas=/kg,Chickpeas=/kg,Lentils=/kg,Soya beans=/kg,Groundnuts=/kg,Dry peas=/kg,Dolichos=/kg,Black beans=/kg
Eggs=480/tray,Fresh milk=/litre,Mursik=/litre,Yoghurt=/litre,Ghee=/kg,Cheese=/kg,Honey=/kg,Chicken=/bird,Beef=/kg,Goat meat=/kg
Mutton=/kg,Pork=/kg,Rabbit meat=/kg,Fish=/kg,Mushrooms=/punnet,Maize flour=/kg,Wimbi flour=/kg,Sunflower seeds=/kg,Sesame=/kg,Macadamia nuts=/kg`;

const prices = {};
priceList.split(/[,\n]/).forEach(x => {
  const [name, rest] = x.trim().split("=");
  if (!rest) return;
  const [amount, unit] = rest.split("/");
  if (amount) prices[name] = `KSh ${amount} / ${unit}`;
});

const get = id => document.getElementById(id).value;
document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = `Hello Greenfields, I am ${get("name")}. Order: ${get("product")}, quantity ${get("qty")}. Deliver to: ${get("place")}.`;
  window.location.href = "https://wa.me/254708146589?text=" + encodeURIComponent(msg);
});

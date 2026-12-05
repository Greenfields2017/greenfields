const get = id => document.getElementById(id).value;
const prices = [4000, 300, 480]; // maize, vegetables, eggs

function total() {
  const i = document.getElementById("product").selectedIndex;
  return prices[i] * Number(get("qty"));
}

function showTotal() {
  document.getElementById("total").textContent = "Total: KSh " + total().toLocaleString();
}

document.getElementById("orderForm").addEventListener("input", showTotal);
document.addEventListener("click", showTotal);

document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = `Hello Greenfields, I am ${get("name")}. Order: ${get("product")}, quantity ${get("qty")}. Total: KSh ${total().toLocaleString()} (before any delivery fee). Deliver to: ${get("place")}.`;
  window.location.href = "https://wa.me/254708146589?text=" + encodeURIComponent(msg);
});

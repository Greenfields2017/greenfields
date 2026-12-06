(function () {
  var PAYBILL = "522522", ACCOUNT = "1341039889";
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("gf-cart") || "{}") || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem("gf-cart", JSON.stringify(cart)); } catch (e) {} }
  function money(n) { return "KSh " + n.toLocaleString(); }

  var css = document.createElement("style");
  css.textContent = `
#cartbtn { position: fixed; left: 16px; bottom: 16px; z-index: 20; background: #1b5e20; color: #fff; border: 0; border-radius: 25px; padding: 12px 18px; font-size: 1rem; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
#cartpanel { position: fixed; inset: 0; z-index: 30; background: rgba(0,0,0,.5); display: flex; align-items: flex-end; }
#cartpanel[hidden] { display: none; }
#cartpanel .sheet { background: #fff; color: #222; width: 100%; max-height: 90vh; overflow-y: auto; border-radius: 16px 16px 0 0; padding: 16px; box-sizing: border-box; text-align: left; }
#cartpanel .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
#cartpanel .line { display: grid; grid-template-columns: 1fr auto; gap: 6px; padding: 10px 0; border-bottom: 1px solid #ddd; }
#cartpanel .qty { display: flex; align-items: center; gap: 8px; }
#cartpanel .qty button { width: 34px; height: 34px; border: 1px solid #2e7d32; background: #fff; color: #1b5e20; border-radius: 8px; font-size: 1.1rem; }
#cartpanel .small { background: none; border: 0; color: #a8281f; padding: 4px 8px; }
#cartpanel .pay { background: #f4f8ef; padding: 12px; border-radius: 10px; margin: 10px 0; }
#cartpanel .pay div { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; }
#cartpanel .pay .copy { color: #1b5e20; border: 1px solid #2e7d32; border-radius: 8px; }
#ctotal { font-weight: bold; color: #1b5e20; font-size: 1.1rem; }
#cerr { color: #a8281f; min-height: 1.2em; margin: 0 0 8px; }
.add.done { background: #1b5e20; }`;
  document.head.appendChild(css);

  var fab = document.createElement("button");
  fab.id = "cartbtn"; fab.type = "button"; fab.hidden = true;
  var panel = document.createElement("div");
  panel.id = "cartpanel"; panel.hidden = true;
  panel.innerHTML = '<div class="sheet"><div class="head"><b>Your cart</b><button type="button" id="cclose" class="small" style="color:#222">Close</button></div>'
    + '<div id="clist"></div><p id="ctotal"></p>'
    + '<input id="cname" placeholder="Your name"><input id="cplace" placeholder="Delivery location">'
    + '<div class="pay"><b>Pay with M-Pesa</b>'
    + '<div><span>Amount: <b id="paytotal"></b></span></div>'
    + '<div><span>Paybill: <b>' + PAYBILL + '</b></span><button type="button" class="small copy" data-copy="' + PAYBILL + '">Copy</button></div>'
    + '<div><span>Account number: <b>' + ACCOUNT + '</b></span><button type="button" class="small copy" data-copy="' + ACCOUNT + '">Copy</button></div>'
    + '<small>Pay in your M-Pesa app, then type the M-Pesa code you receive below.</small></div>'
    + '<input id="ccode" placeholder="M-Pesa code (after you pay)">'
    + '<p id="cerr"></p><button id="csend" class="btn" type="button">Send order on WhatsApp</button> <button id="cclear" class="small" type="button">Clear cart</button></div>';
  document.body.appendChild(fab);
  document.body.appendChild(panel);

  function render() {
    var keys = Object.keys(cart);
    var count = 0, total = 0;
    keys.forEach(function (k) { count += cart[k].qty; total += cart[k].qty * cart[k].price; });
    fab.textContent = "\uD83D\uDED2 Cart (" + count + ")";
    fab.hidden = count === 0;
    var list = document.getElementById("clist");
    list.innerHTML = "";
    if (!keys.length) { var p = document.createElement("p"); p.textContent = "Your cart is empty."; list.appendChild(p); }
    keys.forEach(function (k) {
      var it = cart[k];
      var line = document.createElement("div"); line.className = "line";
      var info = document.createElement("div");
      var nm = document.createElement("b"); nm.textContent = k;
      var pr = document.createElement("div"); pr.textContent = money(it.price) + " / " + it.unit + " = " + money(it.price * it.qty);
      info.appendChild(nm); info.appendChild(pr);
      var q = document.createElement("div"); q.className = "qty";
      var dec = document.createElement("button"); dec.type = "button"; dec.textContent = "-"; dec.dataset.act = "dec"; dec.dataset.k = k; dec.setAttribute("aria-label", "Fewer " + k);
      var num = document.createElement("span"); num.textContent = String(it.qty);
      var inc = document.createElement("button"); inc.type = "button"; inc.textContent = "+"; inc.dataset.act = "inc"; inc.dataset.k = k; inc.setAttribute("aria-label", "More " + k);
      q.appendChild(dec); q.appendChild(num); q.appendChild(inc);
      line.appendChild(info); line.appendChild(q);
      list.appendChild(line);
    });
    document.getElementById("ctotal").textContent = "Total: " + money(total) + " (before any delivery fee)";
    document.getElementById("paytotal").textContent = money(total);
  }

  document.addEventListener("click", function (e) {
    var add = e.target.closest ? e.target.closest(".add") : null;
    if (!add) return;
    var name = add.dataset.item;
    if (!cart[name]) cart[name] = { price: Number(add.dataset.price) || 0, unit: add.dataset.unit, qty: 0 };
    cart[name].qty += 1;
    save(); render();
    add.textContent = "Added \u2713"; add.classList.add("done");
    setTimeout(function () { add.textContent = "Add to cart"; add.classList.remove("done"); }, 1200);
  });

  fab.addEventListener("click", function () { panel.hidden = false; });
  panel.addEventListener("click", function (e) {
    var t = e.target;
    if (t === panel || t.id === "cclose") { panel.hidden = true; return; }
    if (t.dataset && t.dataset.copy) {
      try { navigator.clipboard.writeText(t.dataset.copy).then(function () { t.textContent = "Copied"; }, function () {}); } catch (x) {}
      return;
    }
    if (t.dataset && t.dataset.act) {
      var it = cart[t.dataset.k];
      if (it) { it.qty += t.dataset.act === "inc" ? 1 : -1; if (it.qty <= 0) delete cart[t.dataset.k]; }
      save(); render(); return;
    }
    if (t.id === "cclear") { cart = {}; save(); render(); return; }
    if (t.id === "csend") {
      var name = document.getElementById("cname").value.trim();
      var place = document.getElementById("cplace").value.trim();
      var code = document.getElementById("ccode").value.trim();
      var err = document.getElementById("cerr");
      var keys = Object.keys(cart);
      if (!keys.length) { err.textContent = "Add something to your cart first."; return; }
      if (!name || !place) { err.textContent = "Please enter your name and delivery location."; return; }
      var total = 0;
      var lines = keys.map(function (k) { var i = cart[k]; total += i.qty * i.price; return "- " + i.qty + " x " + k + " (" + money(i.price) + "/" + i.unit + ") = " + money(i.qty * i.price); });
      var msg = "Hello Greenfields, I am " + name + ". I would like to order:\n" + lines.join("\n") + "\nTotal: " + money(total) + " (before any delivery fee).\nDeliver to: " + place + ".\nM-Pesa payment code: " + (code || "not paid yet");
      window.location.href = "https://wa.me/254708146589?text=" + encodeURIComponent(msg);
    }
  });
  render();
})();

/* ===== EDIT HERE: WhatsApp number, zones, prices, options ===== */
var NUMBER = "2349015808283";

// Each zone is a group of areas that share one price. Customers pick an area,
// and we find its zone. To add an area, add its name to the right zone.
var ZONES = {
  A: ["Kanshio", "Achusa", "Adeke"],
  B: ["Wurukum", "Wadata", "Modern Market", "Railway"],
  C: ["High Level", "Old GRA", "Railway Market"],
  D: ["Gyado Villa", "Villa Suites", "Coca-Cola"],
  E: ["BSU", "Wurukum Market", "Akbehe", "Saba"],
  F: ["UniAgri Gate"],
  G: ["Apir", "Yaikyo", "Lower Benue"],
  H: ["Fiidi", "Air Force Base"],
  I: ["Naka Road", "Industrial Layout", "Mobile Barracks"],
  J: ["George's Square", "Abu King Shuluwa Road"],
  K: ["Nyiman Layout"],
  L: ["Judges' Quarters"],
  M: ["Agan"],
  N: ["North Bank"],
  O: ["UniAgri South Core"]
};

// Price when pickup and drop-off are in the SAME zone. Put a number (like 1500)
// or leave null to show "confirmed on WhatsApp".
var SAME_ZONE_PRICE = 1000;

// PRICES in naira between two zones. "A-B" works both ways (A to B and B to A).
// To change a price, change only that number.
var PRICES = {
  "A-B": 2000, "A-C": 1500, "A-D": 2000, "A-E": 1500, "A-F": 3000, "A-G": 1500, "A-H": 2500,
  "A-I": 2500, "A-J": 2000, "A-K": 2000, "A-L": 2500, "A-M": 3500, "A-N": 3000, "A-O": 3500,
  "B-C": 1500, "B-D": 1500, "B-E": 2000, "B-F": 3500, "B-G": 2500, "B-H": 1500, "B-I": 2500,
  "B-J": 2000, "B-K": 2000, "B-L": 2500, "B-M": 3000, "B-N": 3000, "B-O": 3500,
  "C-D": 2000, "C-E": 1700, "C-F": 3000, "C-G": 2500, "C-H": 2500, "C-I": 2700, "C-J": 2500,
  "C-K": 2000, "C-L": 2500, "C-M": 3000, "C-N": 2500, "C-O": 3500,
  "D-E": 1500, "D-F": 3000, "D-G": 2500, "D-H": 1500, "D-I": 2700, "D-J": 2300, "D-K": 2500,
  "D-L": 2500, "D-M": 3000, "D-N": 2500, "D-O": 3500,
  "E-F": 3000, "E-G": 2000, "E-H": 2000, "E-I": 2300, "E-J": 2000, "E-K": 2000, "E-L": 2000,
  "E-M": 3000, "E-N": 2500, "E-O": 3500,
  "F-G": 3300, "F-H": 3200, "F-I": 3000, "F-J": 3000, "F-K": 3000, "F-L": 3000, "F-M": 3500,
  "F-N": 2300, "F-O": 1500,
  "G-H": 2500, "G-I": 2700, "G-J": 2000, "G-K": 2300, "G-L": 2300, "G-M": 3000, "G-N": 3000, "G-O": 3600,
  "H-I": 3000, "H-J": 2500, "H-K": 2700, "H-L": 2500, "H-M": 2500, "H-N": 2700, "H-O": 3600,
  "I-J": 2700, "I-K": 2000, "I-L": 2700, "I-M": 3000, "I-N": 2800, "I-O": 3600,
  "J-K": 2300, "J-L": 1500, "J-M": 3000, "J-N": 2700, "J-O": 3500,
  "K-L": 2000, "K-M": 3000, "K-N": 2700, "K-O": 3500,
  "L-M": 3000, "L-N": 2700, "L-O": 3500,
  "M-N": 3000, "M-O": 3500,
  "N-O": 2600
};

var TYPES = {
  "Pickup & Delivery": [
    "Parcel from a motor park",
    "Order from a vendor to a customer",
    "Package or item from one place to another",
    "Documents and envelopes"
  ],
  "Errand": [
    "Store Pickup (shop, mall or pharmacy)",
    "Food Run",
    "Laundry Run",
    "Gas Refill Run",
    "Surprise Gift"
  ]
};
// Errand prices (naira). Change any number here.
var FOOD_CHARGE_LOW = 500, FOOD_CHARGE_HIGH = 1000;
var LAUNDRY_FIRST_PAIR = 1000, LAUNDRY_EXTRA_PAIR = 500;
var GAS_FIXED_CHARGE = 1000;

// Questions for each service. Each field is [question, hint inside the box, short name for the WhatsApp message].
var ALL_FIELDS = ["vendor", "lcontact", "fromZone", "fromAddr", "toZone", "toAddr", "pairs", "task", "wash", "occasion", "extra", "name", "phone", "rname", "rphone", "time", "rtime"];
var ALWAYS = ["name", "phone", "time"];
var OPTIONAL = ["lcontact", "wash", "extra"];
var LAB = {
  vendor: ["Which store, shop, mall or pharmacy?", "Name of the store", "Store"],
  lcontact: ["Laundry contact number (optional)", "Phone number of the laundry", "Laundry contact"],
  fromZone: ["Store area", "", "Store area"],
  fromAddr: ["Store address or landmark", "Street, landmark or building", "Store address"],
  toZone: ["Delivery area", "", "Delivery area"],
  toAddr: ["Delivery address", "Street, landmark or building", "Delivery address"],
  pairs: ["Number of pairs", "e.g. 3", "Number of pairs"],
  task: ["What are we picking up?", "Item, order number or description", "Item to pick up"],
  wash: ["Special washing instructions (optional)", "e.g. gentle wash, no bleach", "Washing instructions"],
  occasion: ["What is the occasion?", "e.g. birthday, anniversary", "Occasion"],
  extra: ["Additional instructions (optional)", "Anything else we should know", "Additional instructions"],
  name: ["Your name", "Name", "Name"],
  phone: ["Your phone number", "Phone number", "Phone"],
  rname: ["Recipient name", "Who will receive it?", "Recipient name"],
  rphone: ["Recipient phone number", "Recipient phone number", "Recipient phone"],
  time: ["Preferred time", "e.g. Today 4pm, or ASAP", "Preferred time"],
  rtime: ["Expected return date and time", "e.g. Friday afternoon", "Return"]
};
var STEP_SEND = ["Tap send", "Your order opens in WhatsApp, ready to send to us."];
var STEP_PAY = ["Pay after we accept", "We’ll send our payment details on WhatsApp once we accept your order. Please don’t pay before then."];
var DEFAULT_NEXT = [STEP_SEND, ["We confirm", "We check your order and confirm the price with you on WhatsApp."], STEP_PAY];
var DEFAULT_NOTE = "Item costs are paid upfront, separate from the delivery fee. We don’t save orders on this site, so your order reaches us only when you tap send in WhatsApp.";
var SHORT_NOTE = "We don’t save orders on this site, so your request reaches us only when you tap send in WhatsApp.";

function mk(o){
  var f = { fee: "zone", feeLabel: "Estimated delivery fee", feeSuffix: "", pickH: "Store", dropH: "Delivery", show: [], lab: {},
            choice: null, intro: "", policy: [], next: DEFAULT_NEXT, note: DEFAULT_NOTE, msg: [], opt: [] };
  for (var k in o) f[k] = o[k];
  return f;
}

var DELIVERY_FORM = mk({ pickH: "Pickup", dropH: "Drop-off",
  show: ["fromZone", "fromAddr", "toZone", "toAddr", "task", "rname", "rphone"],
  lab: { fromZone: ["Pickup area", "", "Pickup area"], fromAddr: ["Pickup address", "Street, landmark or building", "Pickup address"],
         toZone: ["Drop-off area", "", "Drop-off area"], toAddr: ["Drop-off address", "Street, landmark or building", "Drop-off address"],
         task: ["What is it? (item, order or description)", "Tell us what we're moving", "Details"],
         name: ["Sender name", "Name", "Sender name"], phone: ["Sender phone number", "Phone number", "Sender phone"] } });

var FOOD_QUOTE = "Pay the service charge when placing your request. We’ll confirm the availability and actual price of your order with the restaurant before making the purchase. You’ll approve the confirmed price before we proceed.";

var ERRAND_FORMS = {
  "Store Pickup (shop, mall or pharmacy)": mk({ show: ["vendor", "fromZone", "fromAddr", "toZone", "toAddr", "task"] }),

  "Food Run": mk({ pickH: "Restaurant", fee: "food", show: ["vendor", "fromZone", "fromAddr", "toZone", "toAddr", "task"],
    lab: { vendor: ["Which restaurant?", "Name of the restaurant", "Restaurant"], fromZone: ["Restaurant area", "", "Restaurant area"],
           fromAddr: ["Restaurant address or landmark", "Street, landmark or building", "Restaurant address"],
           task: ["What food are we getting?", "List each item, the quantity, and the price if you know it", "Food order"] },
    intro: FOOD_QUOTE,
    policy: ["The service charge becomes non-refundable once the rider has started the restaurant errand.",
             "If the restaurant is closed, the items are unavailable, or SJ Express cannot fulfil the request because of our own responsibility, we arrange an appropriate refund or alternative.",
             "You approve the confirmed food price before any purchase is made. Our rider never buys food before you approve."],
    next: [STEP_SEND, ["We check with the restaurant", "A rider confirms the items and actual prices, and we send the confirmed prices to you on WhatsApp."],
           ["You approve, then we buy", "We only buy and deliver after you approve the confirmed price. We’ll send our payment details on WhatsApp once we accept your request."]],
    note: SHORT_NOTE, msg: ["Please confirm the food price with me before buying anything."] }),

  "Laundry Run": mk({ pickH: "Your preferred laundry", dropH: "Your location", fee: "pairs", feeLabel: "SJ Express service charge",
    feeSuffix: " (the laundry’s own charge is separate)",
    choice: { legend: "Laundry provider", A: "I have a preferred laundry", B: "Choose one for me" },
    show: { A: ["vendor", "lcontact", "fromAddr", "toAddr", "pairs", "task", "wash", "extra", "rtime"],
            B: ["toAddr", "pairs", "task", "wash", "extra", "rtime"] },
    lab: { vendor: ["Laundry business name", "Name of the laundry", "Laundry"], fromAddr: ["Laundry location or address", "Street, landmark or building", "Laundry address"],
           toAddr: ["Your address (where we collect it)", "Street, landmark or building", "Your address"],
           task: ["Type of clothing or garments included", "e.g. shirts, trousers, bedsheets", "Garments"],
           time: ["Pickup date and preferred pickup time", "e.g. Monday 15 Dec, 10am", "Pickup date and time"],
           rtime: ["Expected return date and preferred return time", "e.g. Friday 19 Dec, afternoon", "Return date and time"] },
    intro: "The laundry’s own charge is separate from our service charge. We’ll tell you the actual laundry cost and confirm your return time with the laundry. You approve before we proceed.",
    next: [STEP_SEND, ["We confirm the laundry cost", "We tell you the actual laundry cost and the return time, and you approve before we proceed."], STEP_PAY],
    note: SHORT_NOTE }),

  "Gas Refill Run": mk({ pickH: "Gas station", dropH: "Delivery", fee: { A: "fixed", B: "zone" }, feeLabel: "SJ Express service charge",
    feeSuffix: ". The gas cost is separate.",
    choice: { legend: "Gas station", A: "I don’t have a preferred gas station", B: "I have a preferred gas station" },
    show: { A: ["toAddr", "extra"], B: ["vendor", "fromZone", "fromAddr", "toZone", "toAddr", "extra"] },
    lab: { vendor: ["Preferred gas station name", "Name of the gas station", "Gas station"], fromZone: ["Gas station area", "", "Gas station area"],
           fromAddr: ["Gas station location or address", "Street, landmark or building", "Gas station address"],
           toZone: ["Your area", "", "Your area"] },
    intro: "The gas cost is separate from our service charge. After you send this, we’ll ask on WhatsApp how many kilograms you want, then confirm the current gas price, availability and the final amount.",
    next: [STEP_SEND, ["We confirm on WhatsApp", "We ask how many kilograms you want, then confirm the current gas price, availability and the final amount."], STEP_PAY],
    note: SHORT_NOTE, msg: ["Gas quantity (kg): to be confirmed on WhatsApp"] }),

  "Surprise Gift": mk({ pickH: "", dropH: "Recipient", fee: "none", show: ["toAddr", "occasion", "task", "rname", "rphone", "extra"],
    opt: ["rname", "rphone"],
    lab: { toAddr: ["Recipient’s location (area, street or landmark)", "Where should we deliver it?", "Recipient location"],
           task: ["Describe the gift or surprise you want", "Tell us what you have in mind", "Gift"],
           rname: ["Recipient name (if needed)", "Who will receive it?", "Recipient name"],
           rphone: ["Recipient phone number (if needed)", "Recipient phone number", "Recipient phone"],
           extra: ["Special instructions (optional)", "e.g. a message to include", "Special instructions"],
           time: ["Preferred delivery date and time", "e.g. Saturday 20 Dec, 5pm", "Delivery date and time"] },
    intro: "This service is quotation-based, with no fixed charge. After you send this, we’ll discuss your request on WhatsApp and send a quotation covering the gift, our service charge and delivery. We only go ahead after you approve it.",
    next: [STEP_SEND, ["We send a quotation", "We discuss your request on WhatsApp and quote the gift, our service charge and the delivery."],
           ["You approve first", "We only buy or arrange the gift after you approve the quotation."]],
    note: SHORT_NOTE, msg: ["Pricing: quotation requested"] })
};
/* ===== END of the part you edit ===== */

var AREAS = [];
for (var zk in ZONES){
  ZONES[zk].forEach(function(n){ AREAS.push({ name: n, zone: zk }); });
}
AREAS.sort(function(x, y){ return x.name.localeCompare(y.name); });
AREAS.push({ name: "Other area", zone: null });

var state = { service: "", choice: "" };
var form = DELIVERY_FORM;
var step = 1;
var ERRAND_ICONS = ["bag", "food", "laundry", "gas", "gift"];

function $(id){ return document.getElementById(id); }
function val(id){ return $(id).value.trim(); }
function money(n){ return "₦" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function zoneName(id){ var v = $(id).value; return v === "" ? "" : AREAS[v].name; }
function labOf(id){ return form.lab[id] || LAB[id]; }
function shownIds(){ var s = form.show; if (!Array.isArray(s)) s = s[state.choice] || []; return s.concat(ALWAYS); }
function gated(){ return !!form.choice && !state.choice; }

function priceFor(x, y){
  if (x.zone === null || y.zone === null) return null;
  if (x.zone === y.zone) return SAME_ZONE_PRICE;
  var p = PRICES[x.zone + "-" + y.zone];
  if (p === undefined) p = PRICES[y.zone + "-" + x.zone];
  return (p === undefined) ? null : p;
}

function feeMode(){ var f = form.fee; return (typeof f === "object") ? f[state.choice] : f; }

function feeText(){
  var m = feeMode();
  if (m === "none" || !m) return "";
  if (m === "food") return "Service charge: " + money(FOOD_CHARGE_LOW) + " or " + money(FOOD_CHARGE_HIGH) + ", depending on distance. We’ll confirm which applies on WhatsApp.";
  if (m === "pairs"){
    var n = parseInt(val("pairs"), 10);
    if (!(n >= 1)) return "";
    return form.feeLabel + ": " + money(LAUNDRY_FIRST_PAIR + (n - 1) * LAUNDRY_EXTRA_PAIR) + form.feeSuffix;
  }
  if (m === "fixed") return form.feeLabel + ": " + money(GAS_FIXED_CHARGE) + form.feeSuffix;
  var a = $("fromZone").value, b = $("toZone").value;
  if (a === "" || b === "") return "";
  var p = priceFor(AREAS[a], AREAS[b]);
  if (p === null) return form.feeLabel + ": confirmed on WhatsApp";
  return form.feeLabel + ": " + money(p) + form.feeSuffix;
}

function showFee(){
  var t = feeText();
  var a = $("fromZone").value, b = $("toZone").value;
  if (t && feeMode() === "zone" && a !== "" && b !== "" && (AREAS[a].zone === null || AREAS[b].zone === null)) t += ". Please name the exact place in the details.";
  ["fee3", "fee5"].forEach(function(id){ $(id).textContent = t; $(id).hidden = !t; });
}

function fillZones(id){
  var sel = $(id);
  sel.innerHTML = "";
  var first = document.createElement("option");
  first.value = "";
  first.textContent = "Choose an area";
  sel.appendChild(first);
  AREAS.forEach(function(a, i){
    var o = document.createElement("option");
    o.value = i;
    o.textContent = a.name;
    sel.appendChild(o);
  });
}
fillZones("fromZone");
fillZones("toZone");

function rows(){
  var F = form, shown = shownIds(), out = { o: [], l: [], d: [] };
  out.o.push(["Service", state.service], ["Type", val("typeSel")]);
  if (F.choice && state.choice) out.o.push([F.choice.legend, F.choice[state.choice]]);
  var map = [["l", "vendor"], ["l", "lcontact"], ["l", "fromZone"], ["l", "fromAddr"], ["l", "toZone"], ["l", "toAddr"], ["l", "pairs"],
             ["d", "task"], ["d", "wash"], ["d", "occasion"], ["d", "extra"], ["d", "name"], ["d", "phone"], ["d", "rname"], ["d", "rphone"], ["d", "time"], ["d", "rtime"]];
  map.forEach(function(m){
    var id = m[1];
    if (shown.indexOf(id) < 0) return;
    var v = (id === "fromZone" || id === "toZone") ? zoneName(id) : val(id);
    if (v !== "") out[m[0]].push([labOf(id)[2], v]);
  });
  return out;
}

function buildLink(){
  var R = rows();
  var lines = ["Hello SJ EXPRESS, I would like to place an order.", ""];
  [R.o, R.l, R.d].forEach(function(g){ g.forEach(function(r){ lines.push(r[0] + ": " + r[1]); }); });
  form.msg.forEach(function(m){ lines.push(m); });
  var t = feeText();
  if (t) lines.push(t);
  return "https://api.whatsapp.com/send?phone=" + NUMBER + "&text=" + encodeURIComponent(lines.join("\n"));
}

function refreshLink(){ $("sendBtn").href = buildLink(); }

function applyForm(F){
  form = F;
  var shown = shownIds();
  ALL_FIELDS.forEach(function(id){
    $("w_" + id).hidden = shown.indexOf(id) < 0;
    var L = labOf(id);
    $("lbl_" + id).textContent = L[0];
    if (L[1] && "placeholder" in $(id)) $(id).placeholder = L[1];
  });
  function any(ids){ return ids.some(function(i){ return shown.indexOf(i) > -1; }); }
  $("panelPick").hidden = !any(["vendor", "lcontact", "fromZone", "fromAddr"]);
  $("panelDrop").hidden = !any(["toZone", "toAddr"]);
  $("panelPairs").hidden = shown.indexOf("pairs") < 0;
  $("pickH").textContent = F.pickH;
  $("dropH").textContent = F.dropH;
  $("choiceBox").hidden = !F.choice;
  if (F.choice){
    $("choiceLegend").textContent = F.choice.legend;
    $("choiceA").textContent = F.choice.A;
    $("choiceB").textContent = F.choice.B;
  }
  $("introBox").textContent = F.intro;
  $("introBox").hidden = !F.intro || gated();
  showFee();
}

function resetChoice(){
  state.choice = "";
  document.querySelectorAll('input[name="prov"]').forEach(function(r){ r.checked = false; });
}

function stepIds(n){
  if (n === 1) return ["typeSel"];
  var sh = shownIds();
  var base = n === 2 ? ["vendor", "fromZone", "fromAddr", "toZone", "toAddr", "pairs"] : ["task", "occasion", "name", "phone", "rname", "rphone", "time", "rtime"];
  var skip = OPTIONAL.concat(form.opt);
  return base.filter(function(id){ return sh.indexOf(id) > -1 && skip.indexOf(id) < 0; });
}

function isBad(id){
  var v = val(id);
  if (id === "pairs") return !(parseInt(v, 10) >= 1);
  return v === "";
}

function checkStep(n){
  var errand = state.service === "Errand";
  var first = null;
  if (n === 2 && gated()){
    $("err2").textContent = "Please choose one of the options.";
    $("choiceBox").scrollIntoView({ block: "center" });
    return false;
  }
  stepIds(n).forEach(function(id){
    var bad = isBad(id);
    $(id).classList.toggle("bad", bad);
    $(id).setAttribute("aria-invalid", bad ? "true" : "false");
    if (bad && !first) first = $(id);
  });
  if (first){
    $("err" + n).textContent = n === 1 ? (errand ? "Please choose the kind of errand." : "Please choose what we are moving.") : "Please fill in the highlighted boxes.";
    first.focus();
    return false;
  }
  $("err" + n).textContent = "";
  return true;
}

function section(title, list, goto){
  var box = document.createElement("div");
  box.className = "rsec";
  var head = document.createElement("div");
  head.className = "rhead";
  var t = document.createElement("h3");
  t.textContent = title;
  var e = document.createElement("button");
  e.type = "button";
  e.className = "editbtn";
  e.textContent = "Edit";
  e.setAttribute("aria-label", "Edit " + title.toLowerCase());
  e.addEventListener("click", function(){ showStep(goto); });
  head.appendChild(t);
  head.appendChild(e);
  box.appendChild(head);
  list.forEach(function(r){
    var d = document.createElement("div");
    var k = document.createElement("strong");
    var v = document.createElement("span");
    k.textContent = r[0] + ": ";
    v.textContent = r[1];
    d.appendChild(k);
    d.appendChild(v);
    box.appendChild(d);
  });
  return box;
}

function buildReview(){
  var R = rows(), F = form;
  var wrap = $("review");
  wrap.innerHTML = "";
  wrap.appendChild(section("Order", R.o, 1));
  if (R.l.length) wrap.appendChild(section("Locations", R.l, 2));
  wrap.appendChild(section("Details", R.d, 3));
  showFee();
  refreshLink();
  var pl = $("policyList");
  pl.innerHTML = "";
  $("policyBox").hidden = !F.policy.length;
  if (F.policy.length) [F.intro].concat(F.policy).forEach(function(t){
    var p = document.createElement("p");
    p.textContent = t;
    pl.appendChild(p);
  });
  var nl = $("nextList");
  nl.innerHTML = "";
  F.next.forEach(function(n){
    var li = document.createElement("li");
    li.innerHTML = "<div><strong></strong><span></span></div>";
    li.querySelector("strong").textContent = n[0];
    li.querySelector("span").textContent = n[1];
    nl.appendChild(li);
  });
  $("noteText").textContent = F.note;
}

function showStep(n){
  step = n;
  for (var i = 1; i <= 4; i++) $("st" + i).hidden = (i !== n);
  document.querySelectorAll(".pstep").forEach(function(p){
    var s = +p.getAttribute("data-step");
    p.classList.toggle("done", s < n);
    p.classList.toggle("on", s === n);
    if (s === n) p.setAttribute("aria-current", "step"); else p.removeAttribute("aria-current");
  });
  $("stepNow").textContent = "Step " + n + " of 4";
  if (n === 4) buildReview();
  window.scrollTo(0, 0);
}

function setService(service){
  state.service = service;
  if (!service) return;
  var errand = service === "Errand";
  $("screenTitle").textContent = errand ? "Errands" : "Delivery";
  $("screenSub").textContent = errand ? "Tell us what you need. We’ll run it for you." : "Fast. Safe. Reliable.";
  $("typePanel").hidden = errand;
  $("etilesWrap").hidden = !errand;
  $("next1").hidden = errand;
  resetChoice();
  applyForm(errand ? ERRAND_FORMS[TYPES["Errand"][0]] : DELIVERY_FORM);
  var sel = $("typeSel");
  sel.innerHTML = '<option value="">Choose one</option>';
  var box = $("etiles");
  box.innerHTML = "";
  TYPES[service].forEach(function(t, i){
    var o = document.createElement("option");
    o.textContent = t;
    sel.appendChild(o);
    if (!errand) return;
    var k = t.indexOf(" (");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "etile";
    b.innerHTML = '<span class="eic" data-icon="' + ERRAND_ICONS[i] + '"></span><strong></strong><small></small>';
    b.querySelector("strong").textContent = k > -1 ? t.slice(0, k) : t;
    b.querySelector("small").textContent = k > -1 ? t.slice(k + 2, -1) : "";
    b.addEventListener("click", function(){
      sel.value = t;
      resetChoice();
      applyForm(ERRAND_FORMS[t]);
      document.querySelectorAll(".etile").forEach(function(x){ x.classList.toggle("on", x === b); });
      $("err1").textContent = "";
      refreshLink();
      showStep(2);
    });
    box.appendChild(b);
  });
  paintIcons(box);
  refreshLink();
  showStep(1);
}

function resetOrder(){
  ALL_FIELDS.concat(["typeSel"]).forEach(function(id){ $(id).value = ""; $(id).classList.remove("bad"); });
  resetChoice();
  [1, 2, 3].forEach(function(n){ $("err" + n).textContent = ""; });
  showFee();
  state.service = "";
}

document.querySelectorAll("[data-go]").forEach(function(b){
  b.addEventListener("click", function(){
    if (b.getAttribute("data-go") === "back"){ showStep(step - 1); return; }
    if (checkStep(step)) showStep(step + 1);
  });
});

document.querySelectorAll('input[name="prov"]').forEach(function(r){
  r.addEventListener("change", function(){
    state.choice = r.value;
    $("err2").textContent = "";
    applyForm(form);
    refreshLink();
  });
});

ALL_FIELDS.concat(["typeSel"]).forEach(function(id){
  function f(){ $(id).classList.remove("bad"); showFee(); refreshLink(); }
  $(id).addEventListener("input", f);
  $(id).addEventListener("change", f);
});

$("sendBtn").addEventListener("click", function(e){
  for (var n = 1; n <= 3; n++){
    if (!checkStep(n)){ e.preventDefault(); showStep(n); return; }
  }
  var link = buildLink();
  this.href = link;
  $("doneLink").href = link;
  setTimeout(function(){
    resetOrder();
    location.hash = "done";
  }, 700);
});

var ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5L12 12l8-4.5M12 12v9"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>',
  cart: '<path d="M3 4h2l2.4 11h10l2-8H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',
  food: '<path d="M6 3v7a2 2 0 004 0V3M8 12v9"/><path d="M17 3c-2 2-2 6 0 8v10"/>',
  laundry: '<path d="M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 01-8 0z"/>',
  gas: '<path d="M12 3s5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 1-6 1-9z"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M12 9v11M3 9h18V6H3z"/><path d="M12 6c-3 0-4-3-2-3s2 3 2 3zM12 6c3 0 4-3 2-3s-2 3-2 3z"/>'
};
function paintIcons(root){
  (root || document).querySelectorAll("[data-icon]").forEach(function(el){
    el.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[el.getAttribute("data-icon")] + '</svg>';
  });
}
paintIcons();

var VIEWS = ["homeView", "howView", "marketView", "doneView", "orderView", "helpView"];

function show(id){
  VIEWS.forEach(function(v){ $(v).hidden = (v !== id); });
  $("homeHead").hidden = (id !== "homeView");
}

function setActiveTab(name){
  document.querySelectorAll(".tabbar a").forEach(function(a){
    a.classList.toggle("on", a.getAttribute("data-tab") === name);
  });
}

function greet(){
  var hr = new Date().getHours();
  $("greet").textContent = hr < 12 ? "Good morning!" : (hr < 17 ? "Good afternoon!" : "Good evening!");
}

function openMenu(){ $("drawer").classList.add("open"); $("scrim").classList.add("open"); }
function closeMenu(){ $("drawer").classList.remove("open"); $("scrim").classList.remove("open"); }
$("menuBtn").addEventListener("click", openMenu);
$("closeMenu").addEventListener("click", closeMenu);
$("scrim").addEventListener("click", closeMenu);
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeMenu(); });

function route(){
  var h = location.hash.replace("#", "");
  var tab = "";
  if (h === "delivery" || h === "order"){ if (state.service !== "Pickup & Delivery") setService("Pickup & Delivery"); show("orderView"); tab = "delivery"; }
  else if (h === "errand"){ if (state.service !== "Errand") setService("Errand"); show("orderView"); tab = "errand"; }
  else if (h === "how"){ show("howView"); }
  else if (h === "market"){ show("marketView"); tab = "market"; }
  else if (h === "help"){ show("helpView"); tab = "help"; }
  else if (h === "done"){ show("doneView"); }
  else { show("homeView"); tab = "home"; greet(); }
  setActiveTab(tab);
  closeMenu();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();

(function(){
  var sp = $("splash");
  var seen = false;
  try { seen = sessionStorage.getItem("sjSplash") === "1"; sessionStorage.setItem("sjSplash", "1"); } catch (e) {}
  if (seen){ sp.remove(); return; }
  $("splashLogo").src = document.querySelector(".logo img").src;
  setTimeout(function(){
    sp.classList.add("hide");
    setTimeout(function(){ sp.remove(); }, 500);
  }, 1300);
})();

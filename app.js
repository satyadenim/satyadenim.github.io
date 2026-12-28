/* =====================================================================
   SATYA DENIM — App logic
   • Default view = New Arrivals
   • Right-side Offers tab auto-peeks + pulses to attract
   • Wash switch swaps to a real per-wash photo (NO tint fallback)
   • "Custom Colour" pill → passes straight into the WhatsApp order
   • Order: Wash → Waist → Length → Size → Quantity → Style/Size/Custom-Fit
   • "Custom Fit" is a simple toggle (no text box) → tags order "Custom Fit"
   • Product title shows a "tag" ribbon (e.g. New / Bestseller)
   • 11 rotating hero banners + text entrance effects
   • FOOTER is fully config-driven (blank shells in index.html, filled here)
   (Edit config.js & products.js only.)
   ===================================================================== */

const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.06 24l1.68-6.13A11.87 11.87 0 0 1 .16 11.9C.16 5.34 5.5 0 12.06 0a11.82 11.82 0 0 1 8.42 3.49 11.79 11.79 0 0 1 3.48 8.42c0 6.56-5.34 11.9-11.9 11.9a11.9 11.9 0 0 1-5.68-1.45L.06 24zM6.6 20.13c1.68 1 3.28 1.6 5.4 1.6 5.46 0 9.9-4.44 9.9-9.9 0-5.46-4.44-9.9-9.9-9.9S2.1 6.47 2.1 11.93c0 2.24.66 3.92 1.76 5.63l-.99 3.62 3.73-.98zM17.4 14.6c-.07-.12-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42z"/></svg>`;

/* ---- Shared social renderer (header + footer from config.js) ---- */
const SOCIAL_ICONS = {
  instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.05-.41-2.22C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 5.86A3.94 3.94 0 1 0 12 16a3.94 3.94 0 0 0 0-7.94Zm0 6.5A2.56 2.56 0 1 1 12 9.6a2.56 2.56 0 0 1 0 5.06Zm5.02-6.66a.92.92 0 1 1-1.84 0 .92.92 0 0 1 1.84 0Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.92 3.8-3.92 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z"/></svg>',
  threads: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.3 11.2c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.7-4.5-4.7-1.6 0-3 .7-3.8 2l1.5 1c.6-.9 1.5-1.1 2.3-1.1 1.5 0 2.3.9 2.4 2.4-.6-.1-1.2-.2-1.9-.2-2.6 0-4.3 1.4-4.2 3.4.1 1.9 1.7 3 3.6 3 1.9 0 3.4-1 3.9-3 .3.6.5 1.3.5 2.1 0 2.6-1.8 4.7-5 4.7-3.5 0-5.3-2.4-5.3-6.2S8.4 5.9 12 5.9c2 0 3.5.7 4.5 2.1l1.5-1C16.6 5 14.6 4 12 4 7.4 4 4.4 7 4.4 12s3 8 7.6 8c4.2 0 6.9-2.9 6.9-6.6 0-1.5-.5-2.9-1.6-4.2Zm-5 5.1c-.9 0-1.7-.4-1.8-1.3-.1-.9.8-1.5 2.1-1.5.6 0 1.2.1 1.7.2-.2 1.6-1 2.6-2 2.6Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.3-.4-4.9c-.2-.9-.9-1.6-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.3c-.9.2-1.6.9-1.8 1.8C1 8.7 1 12 1 12s0 3.3.4 4.9c.2.9.9 1.6 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.3c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.9.4-4.9Zm-13 3.2V8.8l5.2 3.2-5.2 3.2Z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.2 8.3L23 22h-6.6l-5.2-6.8L5.3 22H2.2l7.7-8.9L1.5 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.6-.1l.6-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.1.1.6-.2 1.1Z"/></svg>'
};

const IMG_FALLBACK = "images/content/jeans1-front.jpg";

const cfg = SITE_CONFIG;
const cleanNumber = cfg.whatsappNumber.replace(/\D/g, "");
const CUSTOM_COLOR = cfg.customColorLabel || "Custom Colour";
const CUSTOM_FIT_LABEL = cfg.customFitLabel || "Custom Fit — I'll share my measurements on chat";

const catCounters = {};
PRODUCTS.forEach((p, idx) => { catCounters[p.category] = (catCounters[p.category] || 0) + 1; p.id = idx; p.num = catCounters[p.category]; });

let activeGender = "";
let newArrivalsMode = false;
let CART = loadCart();
function loadCart() { try { return JSON.parse(localStorage.getItem("satyaCart")) || []; } catch { return []; } }
function saveCart() { localStorage.setItem("satyaCart", JSON.stringify(CART)); }

function formatPrice(n) { return cfg.currency + " " + n.toLocaleString("en-US"); }
function waLink(text) { return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`; }
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }
function lineSummary(line) {
  const parts = [];
  if (line.wash) parts.push("Wash/Colour: " + line.wash);
  if (line.waist) parts.push("Waist: " + line.waist);
  if (line.length) parts.push("Length: " + line.length);
  if (line.size) parts.push("Size: " + line.size);
  if (line.custom && line.custom.trim()) parts.push("Fit: " + line.custom.trim());
  parts.push("Qty: " + (line.qty || 1));
  return parts.join(" | ");
}

function washSwatchColor(p, wash) {
  const local = (p && p.washSwatch) ? p.washSwatch[wash] : null;
  return local || (typeof WASH_SWATCH !== "undefined" ? WASH_SWATCH[wash] : null) || "#3f6fa1";
}
function productImageForWash(p, wash) { if (p && p.images && p.images[wash]) return p.images[wash]; return p ? p.image : ""; }
// NO tint. Swap only if a real per-wash photo exists; otherwise keep the current photo.
function applyWashVisual(p, wash) {
  const img = document.getElementById("pdImg"); if (!img || !p) return;
  img.style.filter = "none";
  if (p.images && p.images[wash]) img.src = p.images[wash];
}

function highlight(t) {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc(t).replace(/[*~]([^*~]+)[*~]/g, '<span>$1</span>');
}

function renderSocials(el) {
  if (!el || !cfg.socials) return;
  const order = ["whatsapp", "instagram", "facebook", "threads", "youtube", "twitter"];
  const labels = { whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook", threads: "Threads", youtube: "YouTube", twitter: "X" };
  let html = "";
  order.forEach(key => { const url = cfg.socials[key] || ""; if (!url) return; html += `<a class="social-icon social-${key}" href="${url}" target="_blank" rel="noopener" aria-label="${labels[key]}" title="${labels[key]}">${SOCIAL_ICONS[key]}</a>`; });
  el.innerHTML = html;
}

function initHeroRotator() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const list = (cfg.heroImages || []).filter(Boolean);
  const folder = cfg.heroFolder || "images/hero/";
  const ext = cfg.heroExt || "webp";
  const content = hero.querySelector(".hero-content");
  const GRAD = 'linear-gradient(90deg, rgba(20,40,63,.88) 0%, rgba(20,40,63,.60) 42%, rgba(20,40,63,.32) 100%)';
  const GRAD_MOB = 'linear-gradient(180deg, rgba(20,40,63,.55) 0%, rgba(20,40,63,.82) 100%)';
  function fileFor(name) {
    const w = window.innerWidth;
    const suf = w <= 640 ? "-mob" : (w >= 1600 ? "@2x" : "");
    const useExt = (name === "hero") ? "jpg" : ext;
    return folder + name + suf + "." + useExt;
  }
  function show(i) {
    const g = window.innerWidth <= 640 ? GRAD_MOB : GRAD;
    hero.style.backgroundImage = `${g}, url("${fileFor(list[i])}")`;
    if (content) { content.classList.remove("hero-animate"); void content.offsetWidth; content.classList.add("hero-animate"); }
  }
  if (!list.length) { if (content) content.classList.add("hero-animate"); return; }
  list.forEach(n => { const im = new Image(); im.src = fileFor(n); });
  let idx = 0; show(0);
  window.addEventListener("resize", () => show(idx));
  if (list.length === 1) return;
  const iv = cfg.heroRotateInterval || 5000;
  setInterval(() => { idx = (idx + 1) % list.length; show(idx); }, iv);
}

// Right-side Offers: rotate text, auto-peek open to attract, click to pin.
function initOffers() {
  const tab = document.getElementById("heroOffer");
  if (!tab) return;
  const offers = (cfg.offers || []).filter(Boolean);
  if (!offers.length) { tab.style.display = "none"; return; }
  const span = tab.querySelector(".hero-offer-text");
  let i = 0; span.textContent = offers[0];
  let pinned = false;
  tab.addEventListener("click", () => { pinned = tab.classList.toggle("open"); });

  if (offers.length > 1) {
    const interval = cfg.offersInterval || 3500;
    setInterval(() => { span.classList.add("fade"); setTimeout(() => { i = (i + 1) % offers.length; span.textContent = offers[i]; span.classList.remove("fade"); }, 240); }, interval);
  }

  if (cfg.offersAutoPeek) {
    const every = cfg.offersPeekEvery || 8000;
    const hold = cfg.offersPeekHold || 3000;
    setInterval(() => {
      if (pinned) return;
      tab.classList.add("peek");
      setTimeout(() => tab.classList.remove("peek"), hold);
    }, every);
    setTimeout(() => { if (!pinned) { tab.classList.add("peek"); setTimeout(() => tab.classList.remove("peek"), hold); } }, 1200);
  }
}

function buildCartMessage() {
  const groups = {};
  CART.forEach(line => { const p = findProduct(line.id); if (!p) return; (groups[p.category] = groups[p.category] || []).push({ p, line }); });
  let out = [cfg.cartMessageHeader, ""]; let total = 0;
  Object.keys(groups).forEach(cat => {
    const items = groups[cat].sort((a, b) => a.p.num - b.p.num);
    out.push(`*${cat}:* ${items.map(i => "#" + i.p.num).join(", ")}`);
    items.forEach(({ p, line }) => { const qty = line.qty || 1; total += p.price * qty; out.push(`   • ${cat} #${p.num} — ${p.name}`); out.push(`      ${lineSummary(line)}  (${formatPrice(p.price)} each)`); });
    out.push("");
  });
  out.push(`*Estimated total:* ${formatPrice(total)}  _(Incl. Fabric+Stitch)_`);
  out.push("Please confirm availability & final price. Thank you!");
  return out.join("\n");
}
function cartWaLink() { return waLink(buildCartMessage()); }

function addLine(line) { CART.push(line); saveCart(); renderCart(); bumpCartBadge(); }
function removeLine(i) { CART.splice(i, 1); saveCart(); renderCart(); }
function clearCart() { CART = []; saveCart(); renderCart(); }
function changeQty(i, d) { CART[i].qty = Math.max(1, (CART[i].qty || 1) + d); saveCart(); renderCart(); }

function applyCursor() {
  const root = document.documentElement;
  if (cfg.cursor) { const hs = cfg.cursorHotspot || "0 0"; root.style.setProperty("--cursor", `url("${cfg.cursor}") ${hs}, auto`); root.style.setProperty("--cursor-pointer", `url("${cfg.cursor}") ${hs}, pointer`); }
  else { root.style.setProperty("--cursor", "auto"); root.style.setProperty("--cursor-pointer", "pointer"); }
}

/* ---------- Attribute + href helpers (id-guarded) ---------- */
function setText(id, v) { const el = document.getElementById(id); if (el && v != null) el.textContent = v; }
function setHref(id, url) { const el = document.getElementById(id); if (el && url) el.setAttribute("href", url); }
function setSrc(id, url) { const el = document.getElementById(id); if (el && url) el.setAttribute("src", url); }

function applyConfig() {
  document.title = cfg.brandName + " — Denim Catalog";

  /* ---- Header / hero ---- */
  setText("brandName", cfg.brandName);
  setText("brandTag", cfg.tagline);
  const slot = document.getElementById("brandLogo");
  if (slot) { if (cfg.logo) slot.innerHTML = `<img src="${cfg.logo}" alt="${cfg.brandName}" onerror="this.parentNode.textContent='S'">`; else slot.textContent = cfg.brandName.charAt(0); }
  const ht = document.getElementById("heroTitle"); if (ht) ht.innerHTML = highlight(cfg.heroTagline || "Style that *fits you*");
  const hp = document.getElementById("heroText"); if (hp) hp.innerHTML = highlight(cfg.heroSubtext || "");
  const generalMsg = waLink(`Hello ${cfg.brandName} 👋, I'd like to know more about your denim styles.`);
  document.querySelectorAll(".js-wa-general").forEach(el => (el.href = generalMsg));

  /* ---- FOOTER (all config-driven) ---- */
  // COL 1 : Brand / Tagline / Proprietor
  setText("footBrand", cfg.brandName);
  setText("footTagline", cfg.tagline || cfg.footerTagline || "");
  if (cfg.proprietor) setText("footProp", "Prop: " + cfg.proprietor);

  // COL 2 : Phone / Address / Hours / Directions
  const fp = document.getElementById("footPhone");
  if (fp && cfg.phoneDisplay) { fp.textContent = cfg.phoneDisplay; fp.href = "tel:" + cfg.phoneDisplay.replace(/\s/g, ""); }
  setText("footLocation", cfg.location);
  setText("footHours", cfg.hours);
  setHref("footDir", cfg.directionsUrl || cfg.Map ||
    ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(cfg.location || "")));

  // COL 3 : Mini map embed
  setSrc("footMap", cfg.mapEmbed);

  // COL 4 : Socials
  renderSocials(document.getElementById("socialTop"));
  renderSocials(document.getElementById("footSocials"));

  // Bottom bar : year / brand / credit
  setText("footYear", new Date().getFullYear());
  setText("footBrandBottom", cfg.brandName);
  setText("footCreditName", cfg.creditName || "Krishna Andhe");
  setHref("footCreditLink", cfg.creditUrl);

  /* ---- WhatsApp icons everywhere ---- */
  document.querySelectorAll(".js-wa-icon").forEach(el => (el.innerHTML = WA_ICON));
}

function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  const hero = document.querySelector(".hero");
  if (!header) return;
  if (!hero) { header.classList.add("scrolled"); return; }
  const threshold = () => Math.max(0, hero.offsetHeight - header.offsetHeight);
  function onScroll() { if (window.scrollY > threshold()) header.classList.add("scrolled"); else header.classList.remove("scrolled"); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function showCollection(mode, doScroll) {
  const catalog = document.getElementById("catalog");
  catalog.style.display = "";
  if (mode === "New") { newArrivalsMode = true; activeGender = ""; localStorage.removeItem("satyaGender"); setText("shopLabel", "✨ New Arrivals"); }
  else { newArrivalsMode = false; activeGender = mode; localStorage.setItem("satyaGender", mode); setText("shopLabel", mode + "'s Collection"); }
  activeFilter = "All"; buildFilters(); renderProducts();
  if (doScroll) catalog.scrollIntoView({ behavior: "smooth" });
}

let activeFilter = "All";
function buildFilters() {
  const wrap = document.getElementById("filters");
  const cats = ["All", ...CATEGORIES];
  wrap.innerHTML = cats.map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
  wrap.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    wrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); activeFilter = btn.dataset.cat; renderProducts();
  }));
}

function renderProducts() {
  const grid = document.getElementById("grid");
  const items = PRODUCTS.filter(p => {
    const genderOk = newArrivalsMode ? true : (!activeGender || p.gender === activeGender);
    const newOk = newArrivalsMode ? /new|arrival/i.test(p.tag || "") : true;
    const catOk = activeFilter === "All" || p.category === activeFilter;
    return genderOk && newOk && catOk;
  });
  if (!items.length) { grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted)">${newArrivalsMode ? "No new arrivals right now — check back soon!" : "No styles here yet."}</p>`; return; }
  grid.innerHTML = items.map(p => `
    <article class="card">
      <div class="card-media" data-id="${p.id}">
        <span class="card-num">${p.category} #${p.num}</span>
        ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
        <span class="card-gender">${p.gender || ""}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${IMG_FALLBACK}'">
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}${p.gender ? " · " + p.gender : ""}</span>
        <h3 class="card-name">${p.name}</h3>
        ${p.washes && p.washes.length ? `<div class="card-swatches">${p.washes.map(w => `<span class="card-sq" title="${w}" style="background:${washSwatchColor(p, w)}"></span>`).join("")}</div>` : ""}
        <div class="card-price">${formatPrice(p.price)} <small>Incl. Fabric+Stitch</small></div>
        <button class="btn-cart" data-id="${p.id}">Select Options</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".btn-cart").forEach(b => b.addEventListener("click", () => openProduct(Number(b.dataset.id))));
  grid.querySelectorAll(".card-media").forEach(m => m.addEventListener("click", () => openProduct(Number(m.dataset.id))));
}

function buildGallery(p) {
  const wrap = document.getElementById("pdThumbs");
  const label = document.getElementById("pdViewLabel");
  if (!wrap) return;
  const views = p.views || {};
  const order = [["front", views.front || p.image], ["back", views.back], ["detail", views.detail]].filter(v => v[1]);
  if (order.length < 2) { wrap.innerHTML = ""; if (label) label.textContent = ""; return; }
  wrap.innerHTML = order.map((v, i) => `<button class="pd-thumb ${i === 0 ? "active" : ""}" data-src="${v[1]}" data-label="${v[0]}"><img src="${v[1]}" alt="${v[0]}" onerror="this.onerror=null;this.src='${IMG_FALLBACK}'"></button>`).join("");
  if (label) label.textContent = order[0][0].toUpperCase();
  wrap.querySelectorAll(".pd-thumb").forEach(btn => btn.addEventListener("click", () => {
    wrap.querySelectorAll(".pd-thumb").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const img = document.getElementById("pdImg");
    img.style.filter = "none"; img.src = btn.dataset.src;
    if (label) label.textContent = (btn.dataset.label || "").toUpperCase();
  }));
}

let sel = {};
function openProduct(id) {
  const p = findProduct(id); if (!p) return;
  const firstWash = p.washes ? p.washes[0] : "";
  sel = { id, wash: firstWash, waist: "", length: "", size: "", customFit: false, qty: 1 };
  const img = document.getElementById("pdImg");
  img.style.filter = "none";
  img.src = productImageForWash(p, firstWash);
  img.onerror = function () { this.onerror = null; this.src = IMG_FALLBACK; };
  buildGallery(p);
  document.getElementById("pdName").textContent = p.name;
  document.getElementById("pdMeta").textContent = `${p.category} #${p.num}${p.gender ? " · " + p.gender : ""}`;
  document.getElementById("pdPrice").textContent = formatPrice(p.price);

  // Bestseller/New ribbon under the title — shows the product's tag if present
  const badge = document.getElementById("pdBadge");
  if (badge) {
    if (p.tag) { badge.textContent = p.tag; badge.style.display = "inline-flex"; }
    else { badge.textContent = ""; badge.style.display = "none"; }
  }

  // Quantity block (placed high so it never hides behind Add-to-Cart)
  const qtyHtml = `<div class="pd-block pd-qty-block"><span class="opt-label">Quantity</span><div class="qty"><button class="qty-btn" id="pdQtyMinus">−</button><span id="pdQtyVal">1</span><button class="qty-btn" id="pdQtyPlus">+</button></div></div>`;

  let html = "";
  if (p.washes && p.washes.length) {
    const washPills = p.washes.map(w => `<button class="opt-pill wash-pill ${w === sel.wash ? "active" : ""}" data-type="wash" data-val="${w}"><span class="wash-sq" style="background:${washSwatchColor(p, w)}"></span>${w}</button>`).join("");
    const customPill = `<button class="opt-pill wash-pill wash-custom ${sel.wash === CUSTOM_COLOR ? "active" : ""}" data-type="wash" data-val="${CUSTOM_COLOR}"><span class="wash-sq" style="background:conic-gradient(from 90deg,#e74c3c,#f1c40f,#2ecc71,#3498db,#9b59b6,#e74c3c)"></span>${CUSTOM_COLOR}</button>`;
    html += optBlock("Wash / Colour", `<span id="pdWashVal">${sel.wash}</span>`, washPills + customPill);
  }
  if (p.waists && p.waists.length) html += optBlock("Waist", "", p.waists.map(w => `<button class="opt-box" data-type="waist" data-val="${w}">${w}</button>`).join(""));
  if (p.lengths && p.lengths.length) html += optBlock("Length", "", p.lengths.map(l => `<button class="opt-box" data-type="length" data-val="${l}">${l}</button>`).join(""));
  if (p.sizes && p.sizes.length) html += optBlock("Size", "", p.sizes.map(s => `<button class="opt-box" data-type="size" data-val="${s}">${s}</button>`).join(""));

  // Quantity sits ABOVE the guide/custom-fit row
  html += qtyHtml;

  // Guides as inline links + a "Custom Fit" toggle button (no text box)
  html += `<div class="pd-guide">
    <a class="pd-guide-link" href="style-guide.html" target="_blank" rel="noopener">🧵 Style Guide ›</a>
    <a class="pd-guide-link" href="size-guide.html" target="_blank" rel="noopener">📏 Size Guide ›</a>
    <button type="button" class="pd-fit-btn" id="pdFitBtn" aria-pressed="false">📐 Custom Fit</button>
    <span class="pd-hint" id="pdFitHint">Prefer a tailored fit? Tap Custom Fit — we'll take measurements on WhatsApp.</span>
  </div>`;

  document.getElementById("pdOptions").innerHTML = html;

  applyWashVisual(p, firstWash);

  document.querySelectorAll("#pdOptions [data-type]").forEach(btn => btn.addEventListener("click", () => {
    const t = btn.dataset.type, v = btn.dataset.val; sel[t] = (sel[t] === v) ? "" : v;
    document.querySelectorAll(`#pdOptions [data-type="${t}"]`).forEach(b => b.classList.toggle("active", b.dataset.val === sel[t]));
    if (t === "wash") {
      const wv = document.getElementById("pdWashVal"); if (wv) wv.textContent = sel.wash || "—";
      if (sel.wash !== CUSTOM_COLOR) applyWashVisual(p, sel.wash || p.washes[0]);
    }
  }));

  // Custom Fit toggle
  const fitBtn = document.getElementById("pdFitBtn");
  const fitHint = document.getElementById("pdFitHint");
  if (fitBtn) fitBtn.addEventListener("click", () => {
    sel.customFit = !sel.customFit;
    fitBtn.classList.toggle("active", sel.customFit);
    fitBtn.setAttribute("aria-pressed", sel.customFit ? "true" : "false");
    if (fitHint) fitHint.textContent = sel.customFit
      ? "✅ Custom Fit added — share measurements when we chat."
      : "Prefer a tailored fit? Tap Custom Fit — we'll take measurements on WhatsApp.";
  });

  document.getElementById("pdQtyMinus").addEventListener("click", () => { sel.qty = Math.max(1, sel.qty - 1); document.getElementById("pdQtyVal").textContent = sel.qty; });
  document.getElementById("pdQtyPlus").addEventListener("click", () => { sel.qty += 1; document.getElementById("pdQtyVal").textContent = sel.qty; });
  document.getElementById("pdModal").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}
function optBlock(label, valHtml, inner) { return `<div class="pd-block"><span class="opt-label">${label} ${valHtml ? `<span class="opt-val">${valHtml}</span>` : ""}</span><div class="opt-row">${inner}</div></div>`; }
function closeProduct() { document.getElementById("pdModal").classList.remove("open"); if (!document.getElementById("cartDrawer").classList.contains("open")) document.getElementById("overlay").classList.remove("show"); }
function addSelectionToCart() {
  const custom = sel.customFit ? CUSTOM_FIT_LABEL : "";
  addLine({ id: sel.id, wash: sel.wash || "", waist: sel.waist || "", length: sel.length || "", size: sel.size || "", custom, qty: sel.qty || 1 });
  closeProduct(); openCart();
}

function renderCart() {
  const count = CART.reduce((s, l) => s + (l.qty || 1), 0);
  setText("cartCount", count); setText("fabCartCount", count);
  const fc = document.getElementById("fabCartCount"); if (fc) fc.style.display = count ? "grid" : "none";
  const body = document.getElementById("cartBody"), footer = document.getElementById("cartFooter");
  if (!CART.length) { body.innerHTML = `<p class="cart-empty">Your cart is empty.<br>Tap <b>Select Options</b> on a style to begin.</p>`; footer.style.display = "none"; return; }
  const groups = {};
  CART.forEach((line, i) => { const p = findProduct(line.id); if (!p) return; (groups[p.category] = groups[p.category] || []).push({ p, line, i }); });
  let total = 0, html = "";
  Object.keys(groups).forEach(cat => {
    const items = groups[cat].sort((a, b) => a.p.num - b.p.num);
    html += `<div class="cart-group"><div class="cart-group-head">${cat} <span>${items.map(i => "#" + i.p.num).join(", ")}</span></div>`;
    items.forEach(({ p, line, i }) => {
      const qty = line.qty || 1; total += p.price * qty;
      const thumb = productImageForWash(p, line.wash);
      html += `<div class="cart-item"><img src="${thumb}" alt="" onerror="this.onerror=null;this.src='${IMG_FALLBACK}'"><div class="cart-item-info"><span class="cart-item-name">${cat} #${p.num} — ${p.name}</span><span class="cart-item-opts">${lineSummary(line)}</span><div class="cart-item-bottom"><span class="cart-item-price">${formatPrice(p.price * qty)}</span><span class="cart-qty"><button data-act="minus" data-i="${i}">−</button>${qty}<button data-act="plus" data-i="${i}">+</button></span></div></div><button class="cart-remove" data-i="${i}" aria-label="Remove">✕</button></div>`;
    });
    html += `</div>`;
  });
  body.innerHTML = html;
  setText("cartTotal", formatPrice(total));
  document.getElementById("cartSendBtn").href = cartWaLink();
  footer.style.display = "block";
  body.querySelectorAll(".cart-remove").forEach(b => b.addEventListener("click", () => removeLine(Number(b.dataset.i))));
  body.querySelectorAll(".cart-qty button").forEach(b => b.addEventListener("click", () => changeQty(Number(b.dataset.i), b.dataset.act === "plus" ? 1 : -1)));
}
function openCart() { document.getElementById("cartDrawer").classList.add("open"); document.getElementById("overlay").classList.add("show"); }
function closeCart() { document.getElementById("cartDrawer").classList.remove("open"); if (!document.getElementById("pdModal").classList.contains("open")) document.getElementById("overlay").classList.remove("show"); }
function bumpCartBadge() { const fab = document.getElementById("fabCart"); fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump"); }

document.addEventListener("DOMContentLoaded", () => {
  applyCursor();
  applyConfig();
  initHeroRotator();
  initOffers();
  initHeaderScroll();
  document.querySelectorAll(".hero-btn").forEach(b => b.addEventListener("click", () => showCollection(b.dataset.collection, true)));

  // DEFAULT VIEW = New Arrivals (no scroll on first load)
  showCollection("New", false);

  renderCart();
  document.getElementById("fabCart").addEventListener("click", openCart);
  document.getElementById("headerCart").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  document.getElementById("cartClearBtn").addEventListener("click", clearCart);
  document.getElementById("pdClose").addEventListener("click", closeProduct);
  document.getElementById("pdAddBtn").addEventListener("click", addSelectionToCart);
  document.getElementById("overlay").addEventListener("click", () => { closeProduct(); closeCart(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProduct(); closeCart(); } });
});

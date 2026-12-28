/* =====================================================================
   SATYA DENIM — App logic (app.js)
   • Default view = New Arrivals (also supports All Styles, Men, Women)
   • Live catalog search + price sorting
   • Lazy next-slide hero preload + breakpoint-aware resize handling
   • Option validation before Add to Cart (waist/length/size or Custom Fit)
   • Style Guide code / custom colour note passed into WhatsApp order
   • Shared header/footer/socials/cursor via shared.js
   ===================================================================== */

const cfg = SITE_CONFIG;
const CUSTOM_COLOR = cfg.customColorLabel || "Custom Colour";
const CUSTOM_FIT_LABEL = cfg.customFitLabel || "Custom Fit — I'll share my measurements on chat";

const catCounters = {};
PRODUCTS.forEach((p, idx) => {
  catCounters[p.category] = (catCounters[p.category] || 0) + 1;
  p.id = idx;
  p.num = catCounters[p.category];
});

let collectionMode = "New"; // "New" | "All" | "Men" | "Women"
let activeFilter = "All";
let searchQuery = "";
let sortMode = "featured"; // "featured" | "price-asc" | "price-desc"
let CART = loadCart();

function loadCart() {
  try { return JSON.parse(localStorage.getItem("satyaCart")) || []; }
  catch { return []; }
}
function saveCart() {
  try { localStorage.setItem("satyaCart", JSON.stringify(CART)); }
  catch { /* ignore storage errors in private mode */ }
}

function formatPrice(n) { return sdFormatPrice(cfg, n); }
function waLink(text) { return sdWaLink(cfg, text); }
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

function fallbackFor(p) {
  if (!p) return "images/content/jeans1-front.jpg";
  if (p.category === "Shirts") return "images/content/customshirt-front.jpg";
  if (p.category === "Jackets") return "images/content/trucker-front.jpg";
  return "images/content/jeans1-front.jpg";
}

function lineSummary(line) {
  const parts = [];
  if (line.wash) parts.push("Wash/Colour: " + line.wash);
  if (line.washNote && line.washNote.trim()) parts.push("Style/Colour note: " + line.washNote.trim());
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

function productImageForWash(p, wash) {
  if (p && p.images && p.images[wash]) return p.images[wash];
  return p ? p.image : "";
}

function applyWashVisual(p, wash) {
  const img = document.getElementById("pdImg");
  if (!img || !p) return;
  img.style.filter = "none";
  if (p.images && p.images[wash]) img.src = p.images[wash];
}

function highlight(t) {
  return sdEsc(t).replace(/[*~]([^*~]+)[*~]/g, "<span>$1</span>");
}

function initHeroRotator() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const list = (cfg.heroImages || []).filter(Boolean);
  const folder = cfg.heroFolder || "images/hero/";
  const ext = cfg.heroExt || "webp";
  const content = hero.querySelector(".hero-content");
  const GRAD = "linear-gradient(90deg, rgba(20,40,63,.88) 0%, rgba(20,40,63,.60) 42%, rgba(20,40,63,.32) 100%)";
  const GRAD_MOB = "linear-gradient(180deg, rgba(20,40,63,.55) 0%, rgba(20,40,63,.82) 100%)";

  function bucket() {
    const w = window.innerWidth;
    return w <= 640 ? "mob" : (w >= 1600 ? "2x" : "1x");
  }
  function fileFor(name, b) {
    const suf = b === "mob" ? "-mob" : (b === "2x" ? "@2x" : "");
    return `${folder}${name}${suf}.${ext}`;
  }
  function preload(i) {
    if (!list.length) return;
    const im = new Image();
    im.src = fileFor(list[i % list.length], curBucket);
  }

  let curBucket = bucket();
  let idx = 0;

  function show(i, animate) {
    const g = curBucket === "mob" ? GRAD_MOB : GRAD;
    hero.style.backgroundImage = `${g}, url("${fileFor(list[i], curBucket)}")`;
    if (animate && content) {
      content.classList.remove("hero-animate");
      void content.offsetWidth;
      content.classList.add("hero-animate");
    }
    if (list.length > 1) preload(i + 1);
  }

  if (!list.length) {
    if (content) content.classList.add("hero-animate");
    return;
  }

  show(0, true);

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const next = bucket();
      if (next !== curBucket) {
        curBucket = next;
        show(idx, false);
      }
    }, 150);
  });

  if (list.length === 1) return;
  const iv = cfg.heroRotateInterval || 5000;
  setInterval(() => {
    idx = (idx + 1) % list.length;
    show(idx, false);
  }, iv);
}

function initOffers() {
  const tab = document.getElementById("heroOffer");
  if (!tab) return;
  const offers = (cfg.offers || []).filter(Boolean);
  if (!offers.length) { tab.style.display = "none"; return; }
  const span = tab.querySelector(".hero-offer-text");
  let i = 0;
  span.textContent = offers[0];

  function advance() {
    if (offers.length < 2) return;
    span.classList.add("fade");
    setTimeout(() => {
      i = (i + 1) % offers.length;
      span.textContent = offers[i];
      span.classList.remove("fade");
    }, 220);
  }

  if (offers.length > 1) {
    let timer = setInterval(advance, cfg.offersInterval || 3500);
    const stepNow = () => {
      clearInterval(timer);
      advance();
      timer = setInterval(advance, cfg.offersInterval || 3500);
    };
    tab.addEventListener("click", stepNow);
    tab.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stepNow();
      }
    });
  }
}

function buildCartMessage() {
  const groups = {};
  CART.forEach(line => {
    const p = findProduct(line.id);
    if (!p) return;
    (groups[p.category] = groups[p.category] || []).push({ p, line });
  });
  const out = [cfg.cartMessageHeader, ""];
  let total = 0;
  Object.keys(groups).forEach(cat => {
    const items = groups[cat].sort((a, b) => a.p.num - b.p.num);
    out.push(`*${cat}:* ${items.map(i => "#" + i.p.num).join(", ")}`);
    items.forEach(({ p, line }) => {
      const qty = line.qty || 1;
      total += p.price * qty;
      out.push(`   • ${cat} #${p.num} — ${p.name}`);
      out.push(`      ${lineSummary(line)}  (${formatPrice(p.price)} each)`);
    });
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

function applyConfig() {
  document.title = cfg.brandName + " — Denim Catalog";
  sdApplySharedChrome(cfg, {
    waMessage: `Hello ${cfg.brandName} 👋, I'd like to know more about your denim styles.`
  });
  const ht = document.getElementById("heroTitle");
  if (ht) ht.innerHTML = highlight(cfg.heroTagline || "Style that *fits you*");
  const hp = document.getElementById("heroText");
  if (hp) hp.innerHTML = highlight(cfg.heroSubtext || "");
}

function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  const hero = document.querySelector(".hero");
  if (!header) return;
  if (!hero) { header.classList.add("scrolled"); return; }
  const threshold = () => Math.max(0, hero.offsetHeight - header.offsetHeight);
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > threshold());
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function showCollection(mode, doScroll) {
  collectionMode = mode || "New";
  const labelMap = {
    New: "✨ New Arrivals",
    All: "All Denim Styles",
    Men: "Men's Collection",
    Women: "Women's Collection"
  };
  sdSetText("shopLabel", labelMap[collectionMode] || "Our Denim Styles");

  // Keep collection pills & hero buttons visually synced
  document.querySelectorAll("[data-collection]").forEach(btn => {
    const active = btn.dataset.collection === collectionMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  activeFilter = "All";
  buildFilters();
  renderProducts();

  if (doScroll) {
    const catalog = document.getElementById("catalog");
    if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
  }
}

function buildFilters() {
  const wrap = document.getElementById("filters");
  if (!wrap) return;
  const cats = ["All", ...CATEGORIES];
  wrap.innerHTML = cats
    .map(c => `<button type="button" class="filter-btn ${c === activeFilter ? "active" : ""}" data-cat="${sdEsc(c)}">${sdEsc(c)}</button>`)
    .join("");
  wrap.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.cat;
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById("grid");
  const countEl = document.getElementById("catalogCount");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const items = PRODUCTS.filter(p => {
    const modeOk =
      collectionMode === "All" ? true :
      collectionMode === "New" ? /new|arrival/i.test(p.tag || "") :
      p.gender === collectionMode;
    const catOk = activeFilter === "All" || p.category === activeFilter;
    const qOk = !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.gender || "").toLowerCase().includes(q) ||
      (p.tag || "").toLowerCase().includes(q) ||
      (`#${p.num}`).includes(q);
    return modeOk && catOk && qOk;
  });

  if (sortMode === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-desc") items.sort((a, b) => b.price - a.price);

  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? "style" : "styles"}`;
  }

  if (!items.length) {
    grid.innerHTML = `<p class="grid-empty">${
      q
        ? `No styles match “${sdEsc(searchQuery.trim())}”. Try switching to <b>All Styles</b> or clearing your search.`
        : collectionMode === "New"
          ? "No new arrivals right now — check back soon!"
          : "No styles here yet."
    }</p>`;
    return;
  }

  grid.innerHTML = items.map(p => {
    const fb = fallbackFor(p);
    return `
    <article class="card">
      <div class="card-media" data-id="${p.id}">
        <span class="card-num">${sdEsc(p.category)} #${p.num}</span>
        ${p.tag ? `<span class="card-tag">${sdEsc(p.tag)}</span>` : ""}
        <span class="card-gender">${sdEsc(p.gender || "")}</span>
        <img src="${sdEsc(p.image)}" alt="${sdEsc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'">
      </div>
      <div class="card-body">
        <span class="card-cat">${sdEsc(p.category)}${p.gender ? " · " + sdEsc(p.gender) : ""}</span>
        <h3 class="card-name">${sdEsc(p.name)}</h3>
        ${p.washes && p.washes.length ? `<div class="card-swatches">${p.washes.map(w => `<span class="card-sq" title="${sdEsc(w)}" style="background:${washSwatchColor(p, w)}"></span>`).join("")}</div>` : ""}
        <div class="card-price">${formatPrice(p.price)} <small>Incl. Fabric+Stitch</small></div>
        <button type="button" class="btn-cart" data-id="${p.id}">Select Options</button>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll(".btn-cart").forEach(b => b.addEventListener("click", () => openProduct(Number(b.dataset.id))));
  grid.querySelectorAll(".card-media").forEach(m => m.addEventListener("click", () => openProduct(Number(m.dataset.id))));
}

function buildGallery(p) {
  const wrap = document.getElementById("pdThumbs");
  const label = document.getElementById("pdViewLabel");
  if (!wrap) return;
  const views = p.views || {};
  const fb = fallbackFor(p);
  const order = [["front", views.front || p.image], ["back", views.back], ["detail", views.detail]].filter(v => v[1]);
  if (order.length < 2) {
    wrap.innerHTML = "";
    if (label) label.textContent = "";
    return;
  }
  wrap.innerHTML = order
    .map((v, i) => `<button type="button" class="pd-thumb ${i === 0 ? "active" : ""}" data-src="${sdEsc(v[1])}" data-label="${sdEsc(v[0])}" aria-label="View ${sdEsc(v[0])}"><img src="${sdEsc(v[1])}" alt="${sdEsc(p.name)} — ${sdEsc(v[0])}" onerror="this.onerror=null;this.src='${fb}'"></button>`)
    .join("");
  if (label) label.textContent = order[0][0].toUpperCase();
  wrap.querySelectorAll(".pd-thumb").forEach(btn => btn.addEventListener("click", () => {
    wrap.querySelectorAll(".pd-thumb").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const img = document.getElementById("pdImg");
    img.style.filter = "none";
    img.src = btn.dataset.src;
    if (label) label.textContent = (btn.dataset.label || "").toUpperCase();
  }));
}

let sel = {};
let lastFocus = null;

function openProduct(id) {
  const p = findProduct(id);
  if (!p) return;
  lastFocus = document.activeElement;

  const firstWash = p.washes ? p.washes[0] : "";
  sel = { id, wash: firstWash, washNote: "", waist: "", length: "", size: "", customFit: false, qty: 1 };

  const img = document.getElementById("pdImg");
  img.style.filter = "none";
  img.alt = p.name;
  img.src = productImageForWash(p, firstWash);
  img.onerror = function () { this.onerror = null; this.src = fallbackFor(p); };

  buildGallery(p);
  sdSetText("pdName", p.name);
  sdSetText("pdMeta", `${p.category} #${p.num}${p.gender ? " · " + p.gender : ""}`);
  sdSetText("pdPrice", formatPrice(p.price));

  const badge = document.getElementById("pdBadge");
  if (badge) {
    if (p.tag) { badge.textContent = p.tag; badge.style.display = "inline-flex"; }
    else { badge.textContent = ""; badge.style.display = "none"; }
  }

  let html = "";
  if (p.washes && p.washes.length) {
    const hasAnyWashOnly = p.washes.length === 1 && /any wash/i.test(p.washes[0]);
    const washPills = p.washes
      .map(w => `<button type="button" class="opt-pill wash-pill ${w === sel.wash ? "active" : ""}" data-type="wash" data-val="${sdEsc(w)}"><span class="wash-sq" style="background:${washSwatchColor(p, w)}"></span>${sdEsc(w)}</button>`)
      .join("");
    const customPill = hasAnyWashOnly
      ? ""
      : `<button type="button" class="opt-pill wash-pill wash-custom ${sel.wash === CUSTOM_COLOR ? "active" : ""}" data-type="wash" data-val="${sdEsc(CUSTOM_COLOR)}"><span class="wash-sq" style="background:conic-gradient(from 90deg,#e74c3c,#f1c40f,#2ecc71,#3498db,#9b59b6,#e74c3c)"></span>${sdEsc(CUSTOM_COLOR)}</button>`;
    const showNote = hasAnyWashOnly || sel.wash === CUSTOM_COLOR;
    const noteInput = `<input type="text" id="pdWashNote" class="pd-cc-input" maxlength="80" placeholder="Optional: Style Guide code (e.g. #S60) or wash colour" style="display:${showNote ? "block" : "none"}" />`;
    html += optBlock("Wash / Colour", `<span id="pdWashVal">${sdEsc(sel.wash)}</span>`, washPills + customPill + noteInput, "wash");
  }
  if (p.waists && p.waists.length) {
    html += optBlock("Waist", "", p.waists.map(w => `<button type="button" class="opt-box" data-type="waist" data-val="${sdEsc(w)}">${sdEsc(w)}</button>`).join(""), "waist");
  }
  if (p.lengths && p.lengths.length) {
    html += optBlock("Length", "", p.lengths.map(l => `<button type="button" class="opt-box" data-type="length" data-val="${sdEsc(l)}">${sdEsc(l)}</button>`).join(""), "length");
  }
  if (p.sizes && p.sizes.length) {
    html += optBlock("Size", "", p.sizes.map(s => `<button type="button" class="opt-box" data-type="size" data-val="${sdEsc(s)}">${sdEsc(s)}</button>`).join(""), "size");
  }

  html += `<div class="pd-block pd-qty-block"><span class="opt-label">Quantity</span><div class="qty"><button type="button" class="qty-btn" id="pdQtyMinus" aria-label="Decrease quantity">−</button><span id="pdQtyVal">1</span><button type="button" class="qty-btn" id="pdQtyPlus" aria-label="Increase quantity">+</button></div></div>`;

  html += `<p class="pd-error" id="pdError" role="alert" aria-live="polite"></p>`;

  html += `<div class="pd-guide">
    <a class="pd-guide-link" href="style-guide.html" target="_blank" rel="noopener">🧵 Style Guide ›</a>
    <a class="pd-guide-link" href="size-guide.html" target="_blank" rel="noopener">📏 Size Guide ›</a>
    <button type="button" class="pd-fit-btn" id="pdFitBtn" aria-pressed="false">📐 Custom Fit</button>
    <span class="pd-hint" id="pdFitHint">Prefer a tailored fit? Tap Custom Fit — we'll take measurements on WhatsApp.</span>
  </div>`;

  document.getElementById("pdOptions").innerHTML = html;
  applyWashVisual(p, firstWash);

  const errEl = document.getElementById("pdError");
  const washNoteEl = document.getElementById("pdWashNote");
  if (washNoteEl) {
    washNoteEl.addEventListener("input", () => { sel.washNote = washNoteEl.value; });
  }

  function clearError() {
    if (errEl) { errEl.textContent = ""; errEl.classList.remove("show"); }
    document.querySelectorAll("#pdOptions .pd-block.opt-missing").forEach(b => b.classList.remove("opt-missing"));
  }

  document.querySelectorAll("#pdOptions [data-type]").forEach(btn => btn.addEventListener("click", () => {
    const t = btn.dataset.type;
    const v = btn.dataset.val;
    sel[t] = (sel[t] === v) ? "" : v;
    document.querySelectorAll(`#pdOptions [data-type="${t}"]`).forEach(b => b.classList.toggle("active", b.dataset.val === sel[t]));
    clearError();

    if (t === "wash") {
      sdSetText("pdWashVal", sel.wash || "—");
      const showNote = sel.wash === CUSTOM_COLOR || /any wash/i.test(sel.wash || "");
      if (washNoteEl) {
        washNoteEl.style.display = showNote ? "block" : "none";
        if (sel.wash === CUSTOM_COLOR) washNoteEl.focus();
      }
      if (sel.wash !== CUSTOM_COLOR) applyWashVisual(p, sel.wash || p.washes[0]);
    }
  }));

  const fitBtn = document.getElementById("pdFitBtn");
  const fitHint = document.getElementById("pdFitHint");
  if (fitBtn) fitBtn.addEventListener("click", () => {
    sel.customFit = !sel.customFit;
    fitBtn.classList.toggle("active", sel.customFit);
    fitBtn.setAttribute("aria-pressed", sel.customFit ? "true" : "false");
    clearError();
    if (fitHint) {
      fitHint.textContent = sel.customFit
        ? "✅ Custom Fit added — share measurements when we chat."
        : "Prefer a tailored fit? Tap Custom Fit — we'll take measurements on WhatsApp.";
    }
  });

  document.getElementById("pdQtyMinus").addEventListener("click", () => {
    sel.qty = Math.max(1, sel.qty - 1);
    sdSetText("pdQtyVal", sel.qty);
  });
  document.getElementById("pdQtyPlus").addEventListener("click", () => {
    sel.qty += 1;
    sdSetText("pdQtyVal", sel.qty);
  });

  const modal = document.getElementById("pdModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("overlay").classList.add("show");
  const closeBtn = document.getElementById("pdClose");
  if (closeBtn) closeBtn.focus();
}

function optBlock(label, valHtml, inner, key) {
  return `<div class="pd-block" data-block="${sdEsc(key || "")}"><span class="opt-label">${sdEsc(label)} ${valHtml ? `<span class="opt-val">${valHtml}</span>` : ""}</span><div class="opt-row">${inner}</div></div>`;
}

function closeProduct() {
  const modal = document.getElementById("pdModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.getElementById("cartDrawer").classList.contains("open")) {
    document.getElementById("overlay").classList.remove("show");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
}

function addSelectionToCart() {
  const p = findProduct(sel.id);
  if (!p) return;

  // Validate required sizing unless Custom Fit is toggled on
  const missing = [];
  if (!sel.customFit) {
    if (p.waists && p.waists.length && !sel.waist) missing.push("waist");
    if (p.lengths && p.lengths.length && !sel.length) missing.push("length");
    if (p.sizes && p.sizes.length && !sel.size) missing.push("size");
  }
  if (missing.length) {
    const errEl = document.getElementById("pdError");
    const labels = missing.map(m => m.charAt(0).toUpperCase() + m.slice(1)).join(" & ");
    if (errEl) {
      errEl.textContent = `Please choose ${labels}, or tap Custom Fit below.`;
      errEl.classList.add("show");
    }
    missing.forEach(m => {
      const blk = document.querySelector(`#pdOptions [data-block="${m}"]`);
      if (blk) {
        blk.classList.add("opt-missing");
        blk.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
    return;
  }

  const custom = sel.customFit ? CUSTOM_FIT_LABEL : "";
  addLine({
    id: sel.id,
    wash: sel.wash || "",
    washNote: (sel.washNote || "").trim(),
    waist: sel.waist || "",
    length: sel.length || "",
    size: sel.size || "",
    custom,
    qty: sel.qty || 1
  });
  closeProduct();
  openCart();
}

function renderCart() {
  const count = CART.reduce((s, l) => s + (l.qty || 1), 0);
  sdSetText("cartCount", count);
  sdSetText("fabCartCount", count);
  const fc = document.getElementById("fabCartCount");
  if (fc) fc.style.display = count ? "grid" : "none";

  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");
  if (!CART.length) {
    body.innerHTML = `<p class="cart-empty">Your cart is empty.<br>Tap <b>Select Options</b> on a style to begin.</p>`;
    footer.style.display = "none";
    return;
  }

  const groups = {};
  CART.forEach((line, i) => {
    const p = findProduct(line.id);
    if (!p) return;
    (groups[p.category] = groups[p.category] || []).push({ p, line, i });
  });

  let total = 0;
  let html = "";
  Object.keys(groups).forEach(cat => {
    const items = groups[cat].sort((a, b) => a.p.num - b.p.num);
    html += `<div class="cart-group"><div class="cart-group-head">${sdEsc(cat)} <span>${items.map(i => "#" + i.p.num).join(", ")}</span></div>`;
    items.forEach(({ p, line, i }) => {
      const qty = line.qty || 1;
      total += p.price * qty;
      const thumb = productImageForWash(p, line.wash);
      const fb = fallbackFor(p);
      html += `<div class="cart-item"><img src="${sdEsc(thumb)}" alt="${sdEsc(p.name)}" onerror="this.onerror=null;this.src='${fb}'"><div class="cart-item-info"><span class="cart-item-name">${sdEsc(cat)} #${p.num} — ${sdEsc(p.name)}</span><span class="cart-item-opts">${sdEsc(lineSummary(line))}</span><div class="cart-item-bottom"><span class="cart-item-price">${formatPrice(p.price * qty)}</span><span class="cart-qty"><button type="button" data-act="minus" data-i="${i}" aria-label="Decrease quantity">−</button>${qty}<button type="button" data-act="plus" data-i="${i}" aria-label="Increase quantity">+</button></span></div></div><button type="button" class="cart-remove" data-i="${i}" aria-label="Remove item">✕</button></div>`;
    });
    html += `</div>`;
  });

  body.innerHTML = html;
  sdSetText("cartTotal", formatPrice(total));
  document.getElementById("cartSendBtn").href = cartWaLink();
  footer.style.display = "block";
  body.querySelectorAll(".cart-remove").forEach(b => b.addEventListener("click", () => removeLine(Number(b.dataset.i))));
  body.querySelectorAll(".cart-qty button").forEach(b => b.addEventListener("click", () => changeQty(Number(b.dataset.i), b.dataset.act === "plus" ? 1 : -1)));
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.getElementById("overlay").classList.add("show");
  const closeBtn = document.getElementById("cartClose");
  if (closeBtn) closeBtn.focus();
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  if (!document.getElementById("pdModal").classList.contains("open")) {
    document.getElementById("overlay").classList.remove("show");
  }
}

function bumpCartBadge() {
  const fab = document.getElementById("fabCart");
  fab.classList.remove("bump");
  void fab.offsetWidth;
  fab.classList.add("bump");
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initHeroRotator();
  initOffers();
  initHeaderScroll();

  document.querySelectorAll("[data-collection]").forEach(b => {
    b.addEventListener("click", () => {
      const shouldScroll = b.classList.contains("hero-btn");
      showCollection(b.dataset.collection, shouldScroll);
    });
  });

  const searchInput = document.getElementById("catalogSearch");
  const sortSelect = document.getElementById("catalogSort");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      // Searching from New Arrivals automatically expands across all styles if user types a query
      if (searchQuery.trim() && collectionMode === "New") {
        collectionMode = "All";
        sdSetText("shopLabel", "All Denim Styles");
        document.querySelectorAll("[data-collection]").forEach(btn => {
          const active = btn.dataset.collection === "All";
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }
      renderProducts();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortMode = sortSelect.value;
      renderProducts();
    });
  }

  // Default view = New Arrivals (no scroll on first load)
  showCollection("New", false);

  renderCart();
  document.getElementById("fabCart").addEventListener("click", openCart);
  document.getElementById("headerCart").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  document.getElementById("cartClearBtn").addEventListener("click", clearCart);
  document.getElementById("pdClose").addEventListener("click", closeProduct);
  document.getElementById("pdAddBtn").addEventListener("click", addSelectionToCart);
  document.getElementById("overlay").addEventListener("click", () => { closeProduct(); closeCart(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeProduct(); closeCart(); }
  });
});

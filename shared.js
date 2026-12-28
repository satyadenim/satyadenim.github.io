/* =====================================================================
   SATYA DENIM — Shared helpers & site chrome (shared.js)
   Used by index.html, size-guide.html, and style-guide.html so header,
   footer, socials, cursor, and WhatsApp links always stay in sync.
   ===================================================================== */

const SD_WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.06 24l1.68-6.13A11.87 11.87 0 0 1 .16 11.9C.16 5.34 5.5 0 12.06 0a11.82 11.82 0 0 1 8.42 3.49 11.79 11.79 0 0 1 3.48 8.42c0 6.56-5.34 11.9-11.9 11.9a11.9 11.9 0 0 1-5.68-1.45L.06 24zM6.6 20.13c1.68 1 3.28 1.6 5.4 1.6 5.46 0 9.9-4.44 9.9-9.9 0-5.46-4.44-9.9-9.9-9.9S2.1 6.47 2.1 11.93c0 2.24.66 3.92 1.76 5.63l-.99 3.62 3.73-.98zM17.4 14.6c-.07-.12-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42z"/></svg>`;

const SD_SOCIAL_ICONS = {
  instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.05-.41-2.22C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 5.86A3.94 3.94 0 1 0 12 16a3.94 3.94 0 0 0 0-7.94Zm0 6.5A2.56 2.56 0 1 1 12 9.6a2.56 2.56 0 0 1 0 5.06Zm5.02-6.66a.92.92 0 1 1-1.84 0 .92.92 0 0 1 1.84 0Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.92 3.8-3.92 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z"/></svg>',
  threads: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.3 11.2c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.7-4.5-4.7-1.6 0-3 .7-3.8 2l1.5 1c.6-.9 1.5-1.1 2.3-1.1 1.5 0 2.3.9 2.4 2.4-.6-.1-1.2-.2-1.9-.2-2.6 0-4.3 1.4-4.2 3.4.1 1.9 1.7 3 3.6 3 1.9 0 3.4-1 3.9-3 .3.6.5 1.3.5 2.1 0 2.6-1.8 4.7-5 4.7-3.5 0-5.3-2.4-5.3-6.2S8.4 5.9 12 5.9c2 0 3.5.7 4.5 2.1l1.5-1C16.6 5 14.6 4 12 4 7.4 4 4.4 7 4.4 12s3 8 7.6 8c4.2 0 6.9-2.9 6.9-6.6 0-1.5-.5-2.9-1.6-4.2Zm-5 5.1c-.9 0-1.7-.4-1.8-1.3-.1-.9.8-1.5 2.1-1.5.6 0 1.2.1 1.7.2-.2 1.6-1 2.6-2 2.6Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.3-.4-4.9c-.2-.9-.9-1.6-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.3c-.9.2-1.6.9-1.8 1.8C1 8.7 1 12 1 12s0 3.3.4 4.9c.2.9.9 1.6 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.3c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.9.4-4.9Zm-13 3.2V8.8l5.2 3.2-5.2 3.2Z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.2 8.3L23 22h-6.6l-5.2-6.8L5.3 22H2.2l7.7-8.9L1.5 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20Z"/></svg>',
  whatsapp: SD_WA_ICON
};

function sdEsc(val) {
  return String(val == null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sdSetText(id, v) {
  const el = document.getElementById(id);
  if (el && v != null) el.textContent = v;
}

function sdSetHref(id, url) {
  const el = document.getElementById(id);
  if (el && url) el.setAttribute("href", url);
}

function sdSetSrc(id, url) {
  const el = document.getElementById(id);
  if (el && url) el.setAttribute("src", url);
}

function sdCleanPhone(num) {
  return String(num || "").replace(/\D/g, "");
}

function sdWaLink(cfg, text) {
  return `https://wa.me/${sdCleanPhone(cfg.whatsappNumber)}?text=${encodeURIComponent(text)}`;
}

function sdFormatPrice(cfg, n) {
  const cur = (cfg && cfg.currency) || "₹";
  return `${cur} ${Number(n || 0).toLocaleString("en-IN")}`;
}

function sdApplyCursor(cfg) {
  const root = document.documentElement;
  if (cfg && cfg.cursor) {
    const hs = cfg.cursorHotspot || "4 4";
    root.style.setProperty("--cursor", `url("${cfg.cursor}") ${hs}, auto`);
    root.style.setProperty("--cursor-pointer", `url("${cfg.cursor}") ${hs}, pointer`);
  } else {
    root.style.setProperty("--cursor", "auto");
    root.style.setProperty("--cursor-pointer", "pointer");
  }
}

function sdRenderSocials(el, cfg) {
  if (!el || !cfg || !cfg.socials) return;
  const order = ["whatsapp", "instagram", "facebook", "threads", "youtube", "twitter"];
  const labels = {
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    facebook: "Facebook",
    threads: "Threads",
    youtube: "YouTube",
    twitter: "X"
  };
  const html = order
    .filter(key => cfg.socials[key])
    .map(key => {
      const url = sdEsc(cfg.socials[key]);
      const label = labels[key];
      return `<a class="social-icon social-${key}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">${SD_SOCIAL_ICONS[key]}</a>`;
    })
    .join("");
  el.innerHTML = html;
}

function sdApplySharedChrome(cfg, opts) {
  opts = opts || {};
  const brand = cfg.brandName || "Satya Denim";

  sdApplyCursor(cfg);

  // Header brand
  sdSetText("brandName", brand);
  sdSetText("brandTag", cfg.tagline || "");
  const slot = document.getElementById("brandLogo");
  if (slot) {
    if (cfg.logo) {
      const img = document.createElement("img");
      img.src = cfg.logo;
      img.alt = brand;
      img.onerror = function () { slot.textContent = brand.charAt(0); };
      slot.innerHTML = "";
      slot.appendChild(img);
    } else {
      slot.textContent = brand.charAt(0);
    }
  }

  // WhatsApp links & icons
  const msg = opts.waMessage || `Hello ${brand} 👋, I'd like to know more about your denim styles.`;
  const generalMsg = sdWaLink(cfg, msg);
  document.querySelectorAll(".js-wa-general").forEach(el => { el.href = generalMsg; });
  document.querySelectorAll(".js-wa-icon").forEach(el => { el.innerHTML = SD_WA_ICON; });

  // Social icons (header + footer)
  sdRenderSocials(document.getElementById("socialTop"), cfg);
  sdRenderSocials(document.getElementById("footSocials"), cfg);

  // Footer (all config-driven; footerTagline takes priority over tagline)
  sdSetText("footBrand", brand);
  sdSetText("footTagline", cfg.footerTagline || cfg.tagline || "");
  if (cfg.proprietor) sdSetText("footProp", "Prop: " + cfg.proprietor);

  const fp = document.getElementById("footPhone");
  if (fp && cfg.phoneDisplay) {
    fp.textContent = cfg.phoneDisplay;
    fp.href = "tel:" + cfg.phoneDisplay.replace(/\s+/g, "");
  }
  sdSetText("footLocation", cfg.location || "");
  sdSetText("footHours", cfg.hours || "");
  sdSetHref(
    "footDir",
    cfg.directionsUrl ||
      ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(cfg.location || ""))
  );
  sdSetSrc("footMap", cfg.mapEmbed || "");

  sdSetText("footYear", new Date().getFullYear());
  sdSetText("footBrandBottom", brand);
  sdSetText("footCreditName", cfg.creditName || "");
  sdSetHref("footCreditLink", cfg.creditUrl || "");
}

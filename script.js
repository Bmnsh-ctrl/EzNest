(function () {
  "use strict";

  /* ---------- Icons ---------- */
  const P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    wifi: `<svg viewBox="0 0 24 24" ${P}><path d="M2 8.8a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8" fill="currentColor"/></svg>`,
    bed: `<svg viewBox="0 0 24 24" ${P}><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 15h18"/><path d="M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/><path d="M3 18v2M21 18v2"/></svg>`,
    box: `<svg viewBox="0 0 24 24" ${P}><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>`,
    wind: `<svg viewBox="0 0 24 24" ${P}><path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/></svg>`,
    car: `<svg viewBox="0 0 24 24" ${P}><path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" ${P}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" ${P}><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>`,
    sos: `<svg viewBox="0 0 24 24" ${P}><path d="M12 3v3M4.2 6.2l2.1 2.1M19.8 6.2l-2.1 2.1"/><path d="M6 20v-6a6 6 0 0 1 12 0v6"/><path d="M4 20h16"/></svg>`,
    cart: `<svg viewBox="0 0 24 24" ${P}><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>`,
    pill: `<svg viewBox="0 0 24 24" ${P}><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m9 9 6 6"/></svg>`,
    cup: `<svg viewBox="0 0 24 24" ${P}><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/></svg>`,
    fuel: `<svg viewBox="0 0 24 24" ${P}><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h12M4 10h10"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" ${P}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" ${P}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`
  };
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ""; });

  /* ---------- Helpers ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const maps = (name, addr) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " " + addr);
  const tel = p => "tel:+1" + p.replace(/\D/g, "");

  function card(item) {
    const timeChip = `<span class="chip frost">${esc(item.time)}</span>`;
    const badge = item.badge ? `<span class="chip badge">${esc(item.badge)}</span>` : "<span></span>";
    const media = item.img
      ? `<div class="card-media"><img src="images/${esc(item.img)}" alt="${esc(item.name)}" loading="lazy" decoding="async"><div class="chips">${badge}${timeChip}</div></div>`
      : `<div class="card-plain" aria-hidden="true"><div class="chips">${timeChip}</div></div>`;
    const info = [
      item.addr ? `<span>${esc(item.addr)}</span>` : "",
      item.hours ? `<span>${esc(item.hours)}</span>` : ""
    ].join("");
    const actions = `<div class="actions"><a href="${maps(item.name, item.addr || "Ottawa")}" target="_blank" rel="noopener">Directions</a>${item.phone ? `<a href="${tel(item.phone)}">Call</a>` : ""}</div>`;
    return `<article class="card reveal" data-tags="${esc((item.tags || []).join(" "))}">
      ${media}
      <div class="card-body">
        <h3>${esc(item.name)}${item.area ? ` <span class="area">· ${esc(item.area)}</span>` : ""}</h3>
        <p class="kind">${esc(item.kind)}</p>
        <p class="desc">${esc(item.desc)}</p>
        ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
        <div class="info">${info}</div>
        ${actions}
      </div>
    </article>`;
  }

  document.getElementById("eatGrid").innerHTML = (window.EAT || []).map(i => card(i)).join("");
  document.getElementById("visitGrid").innerHTML = (window.VISIT || []).map(i => card(i)).join("");

  /* ---------- Star guide ---------- */
  const starText = [
    "Nobody is perfect, but I enjoyed my stay here!",
    "There are several issues that need to be corrected.",
    "There are major problems with this listing.",
    "This listing should be removed.",
    "Ban these hosts for life."
  ];
  /* soft, rounded star: round joins + caps on a filled path */
  const STAR = on => `<svg class="star${on ? "" : " off"}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.1 5.6.8-4.05 3.95.95 5.6L12 16.4l-5 2.65.95-5.6L3.9 9.5l5.6-.8z" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  document.getElementById("stars").innerHTML = starText.map((t, i) => {
    const n = 5 - i;
    return `<li><span class="s" role="img" aria-label="${n} stars">${STAR(true).repeat(n)}${STAR(false).repeat(5 - n)}</span><span>${t}</span></li>`;
  }).join("");

  /* ---------- Credits ---------- */
  document.getElementById("creditList").innerHTML = (window.CREDITS || []).map(c =>
    `<li><a href="https://commons.wikimedia.org/wiki/${encodeURI(c[4])}" target="_blank" rel="noopener">${esc(c[1])}</a> · ${esc(c[2])} · ${esc(c[3])}</li>`
  ).join("");

  /* ---------- Sliding glass pill (nav + filters) ---------- */
  function movePill(pill, target) {
    if (!pill || !target) return;
    pill.style.width = target.offsetWidth + "px";
    pill.style.transform = `translateX(${target.offsetLeft}px)`;
    pill.style.opacity = 1;
  }

  document.querySelectorAll(".seg").forEach(group => {
    const pill = group.querySelector(".seg-pill");
    const grid = document.getElementById(group.dataset.target);
    const buttons = group.querySelectorAll("button");
    const sync = () => movePill(pill, group.querySelector('[aria-selected="true"]'));
    buttons.forEach(btn => btn.addEventListener("click", () => {
      buttons.forEach(b => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
      sync();
      const f = btn.dataset.filter;
      grid.querySelectorAll(".card").forEach(c => {
        const show = f === "all" || c.dataset.tags.split(" ").includes(f);
        c.classList.toggle("hide", !show);
        if (show) c.classList.add("in");
      });
    }));
    requestAnimationFrame(sync);
    window.addEventListener("resize", sync);
    document.fonts && document.fonts.ready.then(sync);
  });

  /* ---------- Nav: active section + mobile toggle ---------- */
  const navLinks = document.getElementById("navLinks");
  const navPill = navLinks.querySelector(".nav-pill");
  const links = [...navLinks.querySelectorAll("a")];
  const toggle = document.getElementById("navToggle");
  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  function setActive() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = null;
    sections.forEach((s, i) => { if (s.offsetTop <= y) current = links[i]; });
    links.forEach(a => a.classList.toggle("active", a === current));
    if (current) movePill(navPill, current); else navPill.style.opacity = 0;
  }
  window.addEventListener("scroll", setActive, { passive: true });
  window.addEventListener("resize", setActive);
  setActive();

  /* ---------- Eased scrolling for in-page links ----------
     Starts slow, speeds up, then settles gently (ease-in-out). */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const NAV_OFFSET = 92;
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let scrollAnim = null;

  function glideTo(targetY) {
    const startY = window.scrollY;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const endY = Math.max(0, Math.min(targetY, maxY));
    const dist = endY - startY;
    if (Math.abs(dist) < 2) return;
    if (reduceMotion.matches) { window.scrollTo(0, endY); return; }
    const duration = Math.min(1600, Math.max(700, Math.abs(dist) * 0.35));
    const t0 = performance.now();
    if (scrollAnim) cancelAnimationFrame(scrollAnim);
    const stop = () => { cancelAnimationFrame(scrollAnim); scrollAnim = null; cleanup(); };
    const cleanup = () => ["wheel", "touchstart", "keydown"].forEach(ev => window.removeEventListener(ev, stop));
    ["wheel", "touchstart", "keydown"].forEach(ev => window.addEventListener(ev, stop, { passive: true }));
    const step = now => {
      const p = Math.min(1, (now - t0) / duration);
      window.scrollTo(0, startY + dist * easeInOut(p));
      if (p < 1) scrollAnim = requestAnimationFrame(step); else { scrollAnim = null; cleanup(); }
    };
    scrollAnim = requestAnimationFrame(step);
  }

  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href");
    const target = id === "#top" ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const y = id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    glideTo(y);
    try { history.replaceState(null, "", id); } catch (_) {}
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---------- Floor plan lightbox ---------- */
  const lb = document.getElementById("lightbox");
  document.getElementById("planOpen").addEventListener("click", () => lb.showModal());
  document.getElementById("lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
})();

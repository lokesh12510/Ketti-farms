(function () {
  const D = window.KETTI, S = window.Sprouts;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rupee = n => "₹" + n.toLocaleString("en-IN");
  const wa = (num, text) => `https://wa.me/${num}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const COLORS = { radish: "#c9577f", amaranth: "#941c58", mustard: "#c9b23c", pea: "#7cb152", sunflower: "#e2b93b", broccoli: "#4e8a44" };

  /* ---------- hero tray: the signature grow ---------- */
  const narrow = innerWidth < 700;
  $("#heroTray").innerHTML = S.tray({ w: 1440, h: 200, base: 176, count: narrow ? 120 : 190, seed: 11, patches: 12, stagger: 1.4, jitter: .5, start: .35, scale: 1.05 });
  $("#footTray").innerHTML = S.tray({ w: 1440, h: 90, base: 86, count: 150, seed: 3, patches: 18, scale: .62, par: "xMidYMax slice" });
  $("#footTray svg rect").setAttribute("fill", "#0e3d25");
  $$("#footTray svg circle").forEach(c => c.remove());
  $("#footTray svg > path:last-child").setAttribute("fill", "#0e3d25");
  $("#chefArt").innerHTML = S.tray({ w: 420, h: 92, base: 90, count: 46, seed: 9, types: ["amaranth", "radish", "pea"], patches: 6, scale: .75 });
  $("#chefArt svg rect").setAttribute("fill", "transparent");
  $$("#chefArt svg circle").forEach(c => c.remove());
  $("#chefArt svg > path:last-child").remove();

  requestAnimationFrame(() => {
    document.body.classList.add("loaded");
    $("#heroTray").classList.add("grow");
  });

  /* ---------- ticker ---------- */
  const words = D.varieties.map(v => v.name).concat(["Grown in Ketti", "Delivered Tuesday & Friday"]);
  const run = words.map(w => `<span>${w}</span>`).join("");
  $("#ticker").innerHTML = run + run;

  /* ---------- seed packets ---------- */
  $("#packets").innerHTML = D.varieties.map((v, i) => `
    <article class="packet reveal" style="--tint:${v.tint};--rd:${(i % 3) * .08}s">
      <div class="win photo"><picture><source srcset="assets/img/varieties/${v.id}.webp" type="image/webp"><img src="assets/img/varieties/${v.id}.jpg" alt="${v.alt}" width="640" height="420" loading="lazy" decoding="async"></picture></div>
      <h3>${v.name}</h3>
      <p class="taste">${v.taste}</p>
      <p class="uses"><b>Try it in:</b> ${v.uses}</p>
    </article>`).join("");
  $("#credits").innerHTML = D.varieties.map(v => `<li>${v.name}: <a href="${v.credit.source}" target="_blank" rel="noopener">${v.credit.by}</a>, <a href="${v.credit.licenseUrl}" target="_blank" rel="noopener">${v.credit.license}</a></li>`).join("");

  /* ---------- scattered sprout drawings ---------- */
  $$(".scatter").forEach(el => S.scatter(el, +el.dataset.count, +el.dataset.seed));

  /* ---------- in-view: reveal, grow, play videos ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const win = e.target.querySelector(".win");
      if (win) win.classList.add("grow");
      if (e.target.id === "chefArt" || e.target.id === "footTray") e.target.classList.add("grow");
      io.unobserve(e.target);
    });
  }, { threshold: .2, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));
  io.observe($("#chefArt")); io.observe($("#footTray"));
  [".step", ".story-photo", ".story-copy", ".price-board", ".chef", ".contact-cards", ".map-card"].forEach((s, k) =>
    $$(s).forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--rd", (i * .1) + "s"); io.observe(el); }));

  const vio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !reduce) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: .25 });
  $$("video").forEach(v => { v.muted = true; vio.observe(v); });

  /* ---------- header, nav, scroll progress ---------- */
  const header = $(".site-header"), waFloat = $("#waFloat");
  const links = $$(".nav a[href^='#']:not(.btn)");
  const secs = links.map(a => $(a.getAttribute("href")));
  let ticking = false, formInView = false;
  new IntersectionObserver(([e]) => { formInView = e.isIntersecting; onScroll(); }, { rootMargin: "0px 0px -80px 0px" }).observe($("#orderForm"));
  function onScroll() {
    const y = scrollY;
    header.classList.toggle("scrolled", y > 30);
    waFloat.classList.toggle("show", y > innerHeight * .8 && !formInView);
    let cur = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === cur));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const menuBtn = $(".menu-btn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$(".nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- prices ---------- */
  $("#priceList").innerHTML = D.prices.map(p => `
    <li><span class="name">${p.name}<span class="note">${p.note}</span></span><span class="dots"></span>
    <span class="amt">${rupee(p.min)}–${p.max.toLocaleString("en-IN")}<small>/ ${p.unit}</small></span></li>`).join("");

  /* ---------- contacts & places ---------- */
  const main = D.contacts[0];
  $("#chefWa").href = wa(main.wa, "Hello Ketti Microgreens! I run a kitchen and would like to try samples of your microgreens.");
  waFloat.href = wa(main.wa, "Hello Ketti Microgreens! ");
  $("#contacts").innerHTML = D.contacts.map(c => `
    <a class="contact" href="${wa(c.wa, "Hello Ketti Microgreens! ")}" target="_blank" rel="noopener">
      <span class="av">${c.name[0]}</span><span><strong>${c.name}</strong><span>WhatsApp or call ${c.phone}</span></span></a>`).join("");
  $("#areas").innerHTML = D.areas.map(a => `<li>${a}</li>`).join("");
  $("#addr").textContent = D.address;
  $("#mapLink").href = D.mapUrl;
  $("#footContacts").innerHTML = D.contacts.map(c => `${c.name} <a href="tel:+91${c.phone.replace(/\s/g, "")}">${c.phone}</a>`).join(" &nbsp;·&nbsp; ");
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- order builder ---------- */
  const chips = $("#varChips"), packSel = $("#packSel"), qtyOut = $("#qtyOut");
  let variety = D.varieties[0].id, qty = 1;
  const basket = [];

  chips.innerHTML = D.varieties.map((v, i) =>
    `<button type="button" class="chip" role="radio" aria-checked="${i === 0}" data-v="${v.id}" style="--c:${COLORS[v.id]}" tabindex="${i === 0 ? 0 : -1}"><i></i>${v.name}</button>`).join("");
  packSel.innerHTML = D.orderPacks.map(p => `<option value="${p.id}">${p.label} · ${rupee(p.min)}–${p.max}</option>`).join("");
  $("#fArea").innerHTML = D.areas.map(a => `<option>${a}</option>`).join("") +
    (D.areasOnRequest || []).map(a => `<option>${a} (on request)</option>`).join("") + `<option>Somewhere else</option>`;
  /* date picker: earliest tomorrow, latest 60 days out, defaults to the next Tuesday or Friday (local dates) */
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const day = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  const fDate = $("#fDate");
  fDate.min = ymd(day(1)); fDate.max = ymd(day(60));
  const next = day(1); while (![2, 5].includes(next.getDay())) next.setDate(next.getDate() + 1);
  fDate.value = ymd(next);

  function pickChip(btn) {
    if (btn.getAttribute("aria-disabled") === "true") return;
    $$(".chip", chips).forEach(c => { c.setAttribute("aria-checked", c === btn); c.tabIndex = c === btn ? 0 : -1; });
    variety = btn.dataset.v;
  }
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) pickChip(b); });
  chips.addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const all = $$(".chip", chips), i = all.indexOf(document.activeElement);
    const n = all[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + all.length) % all.length];
    n.focus(); pickChip(n);
  });
  packSel.addEventListener("change", () => {
    const mixed = D.orderPacks.find(p => p.id === packSel.value).mixed;
    $$(".chip", chips).forEach(c => c.setAttribute("aria-disabled", mixed));
  });
  $$(".qty button").forEach(b => b.addEventListener("click", () => {
    qty = Math.min(50, Math.max(1, qty + +b.dataset.q)); qtyOut.textContent = qty;
  }));

  function render() {
    $("#emptyMsg").hidden = basket.length > 0;
    $("#basketList").innerHTML = basket.map((it, i) => {
      const v = D.varieties.find(x => x.id === it.v);
      return `<li><span class="dot" style="--c:${it.mixed ? "#93ac6f" : COLORS[it.v]}"></span>
        <span class="what">${it.q} × ${it.mixed ? "Mixed" : v.name} <small>· ${it.label}</small></span>
        <button type="button" class="rm" data-i="${i}" aria-label="Remove ${it.mixed ? "weekly box" : v.name}">Remove</button></li>`;
    }).join("");
    const lo = basket.reduce((s, it) => s + it.min * it.q, 0), hi = basket.reduce((s, it) => s + it.max * it.q, 0);
    const t = $("#total");
    t.hidden = !basket.length;
    t.innerHTML = `Estimated total ${rupee(lo)}–${hi.toLocaleString("en-IN")} <small>· we confirm the final price on WhatsApp</small>`;
  }
  $("#addBtn").addEventListener("click", () => {
    const p = D.orderPacks.find(x => x.id === packSel.value);
    const key = (p.mixed ? "mixed" : variety) + "|" + p.id;
    const found = basket.find(it => it.key === key);
    if (found) found.q += qty;
    else basket.push({ key, v: variety, q: qty, label: p.label, min: p.min, max: p.max, mixed: !!p.mixed });
    qty = 1; qtyOut.textContent = 1; $("#formMsg").textContent = "";
    render();
  });
  $("#basketList").addEventListener("click", e => {
    const b = e.target.closest(".rm"); if (!b) return;
    basket.splice(+b.dataset.i, 1); render();
  });

  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!basket.length) { $("#formMsg").textContent = "Add at least one item to your order first."; return; }
    const name = $("#fName").value.trim();
    if (!name) { $("#formMsg").textContent = "Add your name so we know who the order is for."; $("#fName").focus(); return; }
    const to = D.contacts[0];
    const dv = fDate.value;
    if (!dv || dv < fDate.min || dv > fDate.max) { $("#formMsg").textContent = "Pick a delivery date from tomorrow onwards."; fDate.focus(); return; }
    const [yy, mm, dd] = dv.split("-").map(Number);
    const dateText = new Date(yy, mm - 1, dd).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const lines = basket.map(it => `• ${it.q} × ${it.mixed ? "Mixed" : D.varieties.find(v => v.id === it.v).name} – ${it.label}`);
    const note = $("#fNote").value.trim();
    const msg = ["Hello Ketti Microgreens! I'd like to order:", ...lines, "",
      `Name: ${name}`, `Area: ${$("#fArea").value}`, `Delivery date: ${dateText}`,
      note ? `Note: ${note}` : "", "", "(Sent from kettifarms.com)"].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    const url = wa(to.wa, msg);
    const win = window.open(url, "_blank");
    if (win) { win.opener = null; $("#formMsg").textContent = ""; }
    else $("#formMsg").innerHTML = `Your order is ready. <a href="${url}" target="_blank" rel="noopener">Open WhatsApp to send it</a>.`;
  });
  render();
})();

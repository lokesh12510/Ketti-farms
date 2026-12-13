/* Hand-drawn microgreen sprouts, generated as SVG.
   sprout(type, x, y, size, rnd, opts) -> SVG string
   opts.line  : outline drawing (for the scattered background motif)
   opts.delay : seconds, used by the grow animation                       */
(function () {
  const T = {
    radish:    { stem: "#c9577f", leaf: ["#4f8f3a", "#62a046"], shape: "heart", h: [62, 92], lw: 11, ll: 15, sw: 2.2 },
    amaranth:  { stem: "#941c58", leaf: ["#7d1a4a", "#a52a63"], shape: "oval",  h: [42, 62], lw: 7,  ll: 12, sw: 1.8 },
    mustard:   { stem: "#b6c98a", leaf: ["#5c9440", "#6fa64e"], shape: "oval",  h: [52, 76], lw: 9,  ll: 13, sw: 1.9 },
    pea:       { stem: "#9cbf6a", leaf: ["#6aa045", "#7cb152"], shape: "round", h: [84, 122], lw: 10, ll: 11, sw: 2.6, tendril: true },
    sunflower: { stem: "#e4dfbc", leaf: ["#3f7a34", "#4b8a3c"], shape: "long",  h: [70, 100], lw: 11, ll: 22, sw: 3.6, hull: true },
    broccoli:  { stem: "#cfc3c9", leaf: ["#4e8a44", "#5a9a4c"], shape: "heart", h: [50, 70], lw: 10, ll: 13, sw: 2.0 }
  };
  const TYPES = Object.keys(T);

  function leafPath(shape, w, l) {
    switch (shape) {
      case "heart":
        return `M0,0 C${w},${-l * .25} ${w * 1.15},${-l * 1.05} ${w * .18},${-l * .98} L0,${-l * .8} L${-w * .18},${-l * .98} C${-w * 1.15},${-l * 1.05} ${-w},${-l * .25} 0,0Z`;
      case "round":
        return `M0,0 C${w * 1.1},${-l * .1} ${w * 1.1},${-l} 0,${-l} C${-w * 1.1},${-l} ${-w * 1.1},${-l * .1} 0,0Z`;
      case "long":
        return `M0,0 C${w * .75},${-l * .2} ${w * .7},${-l * .85} 0,${-l} C${-w * .7},${-l * .85} ${-w * .75},${-l * .2} 0,0Z`;
      default:
        return `M0,0 C${w * .8},${-l * .25} ${w * .8},${-l * .9} 0,${-l} C${-w * .8},${-l * .9} ${-w * .8},${-l * .25} 0,0Z`;
    }
  }

  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function sprout(type, x, y, size, rnd, opts) {
    opts = opts || {};
    const c = T[type];
    const s = size || 1;
    const h = (c.h[0] + rnd() * (c.h[1] - c.h[0])) * s;
    const lean = (rnd() - .5) * h * .35;
    const tx = x + lean, ty = y - h;
    const cx = x + lean * .2 + (rnd() - .5) * 10 * s, cy = y - h * .55;
    const d = opts.delay != null ? opts.delay : 0;
    const line = !!opts.line;
    const stroke = line ? "currentColor" : c.stem;
    const sw = (line ? 1.4 : c.sw) * (line ? 1 : s);
    let out = `<g class="sp" style="--d:${d.toFixed(2)}s">`;
    out += `<path class="st" pathLength="1" d="M${x.toFixed(1)},${y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw.toFixed(2)}" stroke-linecap="round"/>`;
    const spread = 38 + rnd() * 28;
    const tilt = (lean / h) * 40;
    const w = c.lw * s * (.85 + rnd() * .3), l = c.ll * s * (.85 + rnd() * .3);
    [-1, 1].forEach((side, i) => {
      const ang = side * spread + tilt;
      const fill = line ? "none" : c.leaf[i];
      const st = line ? ` stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"` : "";
      out += `<g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)}) rotate(${ang.toFixed(1)})"><g class="lf"><path d="${leafPath(c.shape, w, l)}" fill="${fill}"${st}/>`;
      if (!line && c.shape !== "round") out += `<path d="M0,-1 L0,${(-l * .72).toFixed(1)}" stroke="rgba(255,255,255,.28)" stroke-width="${(.7 * s).toFixed(2)}"/>`;
      out += `</g></g>`;
    });
    if (c.tendril && rnd() > .35) {
      const tl = h * .25;
      out += `<g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)})"><g class="lf"><path d="M0,0 C${(tl * .2).toFixed(1)},${(-tl * .7).toFixed(1)} ${(tl * .9).toFixed(1)},${(-tl * .9).toFixed(1)} ${(tl * .6).toFixed(1)},${(-tl * .4).toFixed(1)} C${(tl * .45).toFixed(1)},${(-tl * .2).toFixed(1)} ${(tl * .3).toFixed(1)},${(-tl * .45).toFixed(1)} ${(tl * .45).toFixed(1)},${(-tl * .55).toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${(1.1 * (line ? 1 : s)).toFixed(2)}" stroke-linecap="round"/></g></g>`;
    }
    if (c.hull && !line && rnd() > .7) {
      out += `<g transform="translate(${tx.toFixed(1)},${(ty - l * .55).toFixed(1)}) rotate(${(tilt + (rnd() - .5) * 30).toFixed(1)})"><g class="lf"><path d="M0,${(-l * .55).toFixed(1)} C${(w * .55).toFixed(1)},${(-l * .4).toFixed(1)} ${(w * .5).toFixed(1)},${(l * .35).toFixed(1)} 0,${(l * .4).toFixed(1)} C${(-w * .5).toFixed(1)},${(l * .35).toFixed(1)} ${(-w * .55).toFixed(1)},${(-l * .4).toFixed(1)} 0,${(-l * .55).toFixed(1)}Z" fill="#2c2a28"/><path d="M0,${(-l * .45).toFixed(1)} L0,${(l * .3).toFixed(1)}" stroke="#e9e4cf" stroke-width="${(1 * s).toFixed(2)}"/></g></g>`;
    }
    return out + `</g>`;
  }

  /* A strip of soil with a mixed crop growing out of it */
  function tray(opts) {
    const W = opts.w, H = opts.h, base = opts.base;
    const rnd = mulberry(opts.seed || 7);
    const types = opts.types || TYPES;
    let soil = `<rect x="0" y="${base}" width="${W}" height="${H - base}" fill="#3a2a21"/>`;
    for (let i = 0; i < W / 3; i++) {
      const sx = rnd() * W, sy = base + 2 + rnd() * (H - base - 2);
      soil += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(0.6 + rnd() * 1.6).toFixed(1)}" fill="${rnd() > .5 ? "#4a3629" : "#2b1f19"}"/>`;
    }
    soil += `<path d="M0,${base} ${Array.from({ length: 60 }, (_, i) => `L${(i * W / 59).toFixed(1)},${(base - 1 + rnd() * 3).toFixed(1)}`).join(" ")} L${W},${base + 4} L0,${base + 4}Z" fill="#3a2a21"/>`;
    let plants = "";
    const n = opts.count;
    const patch = Math.max(1, Math.round(n / (opts.patches || types.length)));
    const items = [];
    for (let i = 0; i < n; i++) {
      const t = types[Math.floor(i / patch) % types.length];
      const x = ((i + rnd() * .9) / n) * W;
      items.push({ t, x });
    }
    items.sort(() => rnd() - .5);
    items.forEach((it, i) => {
      const delay = (opts.stagger || 0) * (it.x / W) + rnd() * (opts.jitter || 0) + (opts.start || 0);
      plants += sprout(it.t, it.x, base + 2, opts.scale || 1, rnd, { delay });
    });
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="${opts.par || "xMidYMax slice"}" aria-hidden="true" focusable="false">${plants}${soil}</svg>`;
  }

  /* Scattered line drawings: a random mix of different sprouts */
  function scatter(el, count, seed) {
    const rnd = mulberry(seed);
    let html = "";
    const order = TYPES.slice().sort(() => rnd() - .5);
    for (let i = 0; i < count; i++) {
      const t = order[i % order.length];
      const left = rnd() * 96, top = rnd() * 92;
      const rot = (rnd() - .5) * 50;
      const sz = 44 + rnd() * 34;
      html += `<svg class="sc" style="left:${left}%;top:${top}%;width:${sz}px;transform:rotate(${rot.toFixed(0)}deg)" viewBox="-40 -130 80 135" aria-hidden="true">${sprout(t, 0, 0, 1, rnd, { line: true })}</svg>`;
    }
    el.insertAdjacentHTML("afterbegin", html);
  }

  window.Sprouts = { sprout, tray, scatter, mulberry, TYPES };
})();

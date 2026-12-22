/* Dein Leben – Landschaft (ab 3.0.0): reine Zeichenfunktionen, liefert SVG als Text
   Pflanze = Gewohnheit, Baum im Wald = Trainingseinheit, Strauch = kurze Bewegung, Blume = goldene (gelb) oder gute Woche (weiß) */
(function (root) {
  'use strict';
  const PAL = {
    dark: { sky: '#122B26', orb: '#F3E6BC', far: '#194037', mid: '#205044', near: '#286354', front: '#317663', bird: '#8FC4B2', stem: '#9AD3BF', star: '#CFE9DF', tree: ['#4FA083', '#438D73', '#5DB192'], bush: '#79C4A6', bark: '#A98A6C', shade: '#0F2A24', gold: '#FFCF4D' },
    dim: { sky: '#3B5258', orb: '#F2BE8C', far: '#45655F', mid: '#4D756C', near: '#578579', front: '#629586', bird: '#C3DAD2', stem: '#C9E8DC', star: null, tree: ['#7FC2A8', '#71B299', '#90D0B7'], bush: '#A9DCC6', bark: '#C0A184', shade: '#233B37', gold: '#FFD566' },
    light: { sky: '#D5F0EA', orb: '#F7C64F', far: '#BCE2D7', mid: '#A2D3C3', near: '#86C1AD', front: '#6DB098', bird: '#2F6655', stem: '#2F7460', star: null, tree: ['#3F8A72', '#4C9A81', '#357A64'], bush: '#4F9A82', bark: '#7B5A41', shade: '#1E3A33', gold: '#E9A800' }
  };
  const n1 = v => v.toFixed(1);
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  function ell(cx, cy, rx, ry, rot = 0) {
    const r = rot * Math.PI / 180, dx = rx * Math.cos(r), dy = rx * Math.sin(r);
    return `M${n1(cx - dx)} ${n1(cy - dy)}A${n1(rx)} ${n1(ry)} ${rot} 1 0 ${n1(cx + dx)} ${n1(cy + dy)}A${n1(rx)} ${n1(ry)} ${rot} 1 0 ${n1(cx - dx)} ${n1(cy - dy)}Z`;
  }
  // Pflanzenart k (0 Eiche, 1 Blütenbaum, 2 Pappel, 3 Fichte, 4 Fächer), Wuchs g 0–1, Fuß bei x/y, Höhe h
  function plant(k, g, x, y, h, col, theme) {
    const P = PAL[theme] || PAL.dark, li = theme === 'light', lo = mix(col, P.shade, li ? .34 : .3), base = li ? mix(col, P.shade, .12) : col, hi = mix(col, '#FFFFFF', li ? .42 : .3), out = [];
    const add = (d, f) => out.push(`<path d="${d}" fill="${f}"/>`), E = (cx, cy, rx, ry, rot, f) => add(ell(x + cx * h, y + cy * h, rx * h, ry * h, rot), f);
    const trunk = (top, w) => add(`M${n1(x - w * h)} ${n1(y + 3)}L${n1(x - w * h * .5)} ${n1(y - top * h)}H${n1(x + w * h * .5)}L${n1(x + w * h)} ${n1(y + 3)}Z`, P.bark);
    if (g < .25) {
      add(`M${n1(x - 1.3)} ${n1(y + 3)}L${n1(x - .9)} ${n1(y - h * .72)}H${n1(x + .9)}L${n1(x + 1.3)} ${n1(y + 3)}Z`, li ? '#3F7D66' : '#7FB79F');
      E(-.3, -.72, .34, .16, 28, base); E(.3, -.8, .34, .16, -28, hi); if (g > .11) E(0, -1.02, .13, .22, 0, base);
      return out.join('');
    }
    if (k === 0) {
      trunk(.5, .05); E(-.2, -.5, .2, .18, 0, lo); E(.21, -.5, .2, .18, 0, lo); E(0, -.46, .2, .15, 0, lo);
      E(-.15, -.62, .2, .19, 0, base); E(.16, -.63, .2, .19, 0, base); E(0, -.78, .2, .19, 0, base);
      E(-.1, -.8, .09, .07, -20, hi); E(.13, -.7, .07, .05, -20, hi); E(-.21, -.64, .05, .04, -20, hi);
    } else if (k === 1) {
      trunk(.55, .055); E(-.1, -.42, .16, .025, 50, P.bark); E(.1, -.42, .16, .025, -50, P.bark);
      E(-.26, -.58, .17, .13, 0, lo); E(.26, -.6, .17, .13, 0, lo); E(0, -.6, .2, .13, 0, lo);
      E(-.18, -.7, .17, .13, 0, base); E(.18, -.71, .17, .13, 0, base); E(0, -.82, .18, .14, 0, base);
      for (const p of [[-.28, -.64], [-.14, -.76], [0, -.88], [.12, -.78], [.27, -.66], [.02, -.68], [-.06, -.56], [.17, -.58]]) E(p[0], p[1], .03, .03, 0, hi);
    } else if (k === 2) { trunk(.4, .045); E(0, -.56, .17, .43, 0, lo); E(-.02, -.58, .145, .38, 0, base); E(-.05, -.66, .055, .2, 6, hi); }
    else if (k === 3) {
      trunk(.3, .045);
      const tri = (w, t, b, f) => add(`M${n1(x)} ${n1(y - t * h)}L${n1(x + w * h)} ${n1(y - b * h)}Q${n1(x)} ${n1(y - (b - .07) * h)} ${n1(x - w * h)} ${n1(y - b * h)}Z`, f);
      tri(.29, .66, .17, lo); tri(.24, .84, .4, base); tri(.17, 1, .62, hi);
    } else for (const q of [[-62, .5, lo], [62, .5, lo], [-38, .66, base], [38, .66, base], [-16, .84, lo], [16, .84, base], [0, .96, hi]]) { const a = q[0] * Math.PI / 180, L = q[1] / 2; E(Math.sin(a) * L, -Math.cos(a) * L, L, .085, q[0] - 90, q[2]); }
    return out.join('');
  }
  const icon = (k, col, theme, size = 44) => `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true">${plant(k, .8, 22, 38, 34, col, theme)}</svg>`;
  // Hügellinien als Funktion, damit Bäume genau auf dem Hang stehen
  const farY = x => 98 - 11 * Math.sin(x / 52 + .5) - 4 * Math.sin(x / 21), midY = x => 130 - 8 * Math.sin(x / 66 + 2.2) - 3 * Math.sin(x / 27), nearY = x => 147 - 4 * Math.sin(x / 60 + 1);
  const hill = f => { let d = `M0 ${n1(f(0))}`; for (let x = 10; x <= 380; x += 10) d += `L${x} ${n1(f(x))}`; return d + 'V190H0Z'; };
  const frac = v => v - Math.floor(v);
  // Wald: Baum i hat immer denselben Platz, neue kommen dazu
  function spot(i) { const row = [0, 2, 1][i % 3], x = 8 + frac(.31 + i * .6180339) * 364; return { row, x, y: row === 0 ? farY(x) + 5 : row === 1 ? farY(x) + 17 : midY(x) + 6, h: 15 + row * 3 + (i * 7 % 4) }; }
  // o: { theme, plants:[{k,g,col,lit}], trees:[{gold}], bushes, gold, white, tall, label, fresh }
  function draw(o) {
    const c = PAL[o.theme] || PAL.dark, T = o.tall || 190, up = T - 190, k0 = 1 + Math.max(0, up) / 190 * .7, by = { };
    let s = `<svg class="scene" viewBox="0 ${-up} 380 ${T}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${o.label || 'Landschaft'}"><rect y="-200" width="380" height="390" fill="${c.sky}"/>`;
    if (c.star) for (const q of [[24, 22, 1.1], [66, 44, .8], [104, 18, 1.2], [150, 36, .8], [188, 14, 1], [226, 42, 1.1], [268, 20, .8], [360, 66, .9], [286, 58, .7]]) s += `<circle cx="${q[0]}" cy="${n1(q[1] - up * .8)}" r="${q[2]}" fill="${c.star}"/>`;
    const oy = 36 - up * .85, sun = o.theme === 'dim' ? 62 - up * .6 : oy;
    s += `<circle cx="322" cy="${n1(sun)}" r="${o.theme === 'dim' ? 20 : 17}" fill="${c.orb}"/>`; if (c.star) s += `<path d="${ell(329, oy - 5, 15, 15)}" fill="${c.sky}"/>`;
    s += `<path d="${hill(farY)}" fill="${c.far}"/>`;
    const trees = (o.trees || []).slice(0, 160).map((t, i) => ({ ...t, ...spot(i), i }));
    const tree = t => { const w = t.h * .36, cols = t.gold ? [c.gold, mix(c.gold, '#FFFFFF', .3)] : [c.tree[t.i % 3], mix(c.tree[t.i % 3], '#FFFFFF', .14)], X = t.x, Y = t.y;
      return `<g${t.i === trees.length - 1 && o.fresh ? ' class="fresh"' : ''}><path d="M${n1(X - .9)} ${n1(Y + 2)}h1.8v-5h-1.8z" fill="${c.bark}"/><path d="M${n1(X)} ${n1(Y - t.h * .72)}L${n1(X + w)} ${n1(Y - 2)}H${n1(X - w)}Z" fill="${cols[0]}"/><path d="M${n1(X)} ${n1(Y - t.h)}L${n1(X + w * .76)} ${n1(Y - t.h * .42)}H${n1(X - w * .76)}Z" fill="${cols[1]}"/></g>`; };
    const row = r => trees.filter(t => t.row === r).sort((a, b) => a.y - b.y).map(tree).join('');
    s += row(0) + row(1) + `<path d="${hill(midY)}" fill="${c.mid}"/>` + row(2);
    if ((o.plants || []).some(p => p.g > .5)) s += `<path d="M228 ${n1(34 - up * .8)}q5 -5 8 0q4 -5 8 0M250 ${n1(46 - up * .8)}q4 -4 6 0q3 -4 6 0" fill="none" stroke="${c.bird}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="${hill(nearY)}" fill="${c.near}"/>`;
    let bs = ''; for (let i = 0; i < Math.min(o.bushes || 0, 80); i++) { const x = 6 + frac(.12 + i * .7548777) * 368, y = nearY(x) + 3 + (i * 5 % 6); bs += ell(x - 2.4, y, 2.6, 2.4) + ell(x + 2.2, y, 2.8, 2.6) + ell(x, y - 1.8, 2.6, 2.4); }
    if (bs) s += `<path d="${bs}" fill="${c.bush}"/>`;
    const L = o.plants || [], N = L.length, step = N > 1 ? Math.min(74, 268 / (N - 1)) : 0, x0 = 190 - step * (N - 1) / 2, sc = N > 5 ? .8 : 1;
    L.forEach((p, i) => {
      const x = x0 + i * step, y = nearY(x) + 6 + (i % 2) * 3, h = p.g < .25 ? 13 + p.g * 60 : (30 + p.g * 84) * k0 * sc;
      s += `<g>${plant(p.k, p.g, x, y, h, p.col, o.theme)}`;
      if (p.lit) for (const q of [[-.36, 1.02, 2.1], [.34, .96, 1.7], [.04, 1.16, 1.5]]) s += `<path d="${ell(x + q[0] * Math.max(h, 34), y - q[1] * h - 3, q[2], q[2])}" fill="${o.theme === 'light' ? '#FFFFFF' : '#FFE79A'}"/>`;
      s += '</g>';
    });
    s += `<path d="M0 172C90 160 170 166 236 170C296 164 344 164 380 169V190H0Z" fill="${c.front}"/>`;
    const G = o.gold || 0, F = G + (o.white || 0), st = [], fl = { a: '', b: '', ca: '', cb: '' };
    for (let k = 0; k < F; k++) {
      const x = 12 + (k + .5 + ((k * 7) % 5 - 2) * .12) * 356 / F, y = 172 + (k * 5) % 11, g = Math.floor((k + 1) * G / F) > Math.floor(k * G / F);
      st.push(`M${n1(x)} ${n1(y)}v6`); for (let j = 0; j < 5; j++) { const a = j * 1.2566; fl[g ? 'a' : 'b'] += ell(x + 2.3 * Math.sin(a), y - 2.3 * Math.cos(a), 1.7, 1.7); } fl[g ? 'ca' : 'cb'] += ell(x, y, 1.2, 1.2);
    }
    if (F) s += `<path d="${st.join('')}" stroke="${c.stem}" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="${fl.a}" fill="${c.gold}"/><path d="${fl.b}" fill="#FFFFFF"/><path d="${fl.ca}" fill="#A25E00"/><path d="${fl.cb}" fill="#E0A21F"/>`;
    return s + '</svg>';
  }
  let medalD = ''; for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * Math.PI, r = 25.5 + 1.8 * Math.cos(a * 12); medalD += (i ? 'L' : 'M') + n1(29 + r * Math.sin(a)) + ' ' + n1(29 - r * Math.cos(a)); } medalD += 'Z';
  let bloomD = ''; for (let j = 0; j < 5; j++) { const a = j * 1.2566; bloomD += ell(8 + 4 * Math.sin(a), 8 - 4 * Math.cos(a), 3.2, 3.2); }
  const api = { draw, icon, plant, spot, medalD, bloomD, PAL, mix };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Scene = api;
})(typeof self !== 'undefined' ? self : this);

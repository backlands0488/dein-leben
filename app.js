/* Dein Leben – Oberfläche */
(function () {
  'use strict';
  const C = window.Core;
  const KEY = 'dein-leben-v1';
  const $app = document.getElementById('app');
  const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const COLORS = ['#9C735B', '#C9A9DD', '#E9E4DA', '#8FB3A0', '#E3B66F', '#7FA6D6', '#E5806F', '#B8C27A'];

  const INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.01" stroke-linecap="round"/></svg>';
  const CLOCK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>';
  const infoBtn = topic => `<button class="info" data-act="sheet" data-arg="info:${topic}" aria-label="Erklärung">${INFO}</button>`;
  const CATCOL = { Druck: '#E5806F', Zug: '#7FA6D6', Beine: '#8FB3A0', Rumpf: '#E3B66F', Ausdauer: '#C9A9DD', Reha: '#B8C27A' };
  const ICONS = {
    heute: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
    ziele: '<path d="M6 21V4h11l-2 3.75L17 11.5H6"/>',
    training: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
    gewicht: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M8.6 10a4.2 4.2 0 0 1 6.8 0M12 12.2l1.4-2.2"/>',
    mehr: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>'
  };
  const THEMES = [['light', 'Hell'], ['dim', 'Gedimmt'], ['dark', 'Dunkel']];
  // Akzentfarben je Farbschema: [Akzent, Schrift auf Akzent, Fläche, Schrift auf Fläche]. Minze = Standard aus styles.css
  const ACCENTS = {
    mint: ['Minze', '#86D7C0', null],
    tuerkis: ['Türkis', '#7FD6E6', { dark: ['#7FD6E6', '#00363F', '#173C44', '#C4F1FA'], dim: ['#8CDCEA', '#00363F', '#2E5560', '#CFF4FB'], light: ['#00687A', '#FFFFFF', '#C4ECF4', '#001F26'] }],
    blau: ['Blau', '#8EC5FF', { dark: ['#8EC5FF', '#00325A', '#16324C', '#CDE5FF'], dim: ['#9CCBFF', '#00325A', '#2E4A63', '#D6EAFF'], light: ['#1F5FA8', '#FFFFFF', '#D3E4FF', '#001C3A'] }],
    indigo: ['Indigo', '#B3BCFF', { dark: ['#B3BCFF', '#1A2266', '#262C50', '#DEE1FF'], dim: ['#BCC4FF', '#1A2266', '#40466B', '#E3E6FF'], light: ['#4A55A8', '#FFFFFF', '#DEE1FF', '#0A1250'] }],
    violett: ['Violett', '#C9B3FF', { dark: ['#C9B3FF', '#2E1A63', '#30264F', '#E6DEFF'], dim: ['#CFBCFF', '#2E1A63', '#4A3E6B', '#EBE3FF'], light: ['#6A4FB3', '#FFFFFF', '#E6DEFF', '#22104F'] }],
    rose: ['Rosé', '#F4A8CF', { dark: ['#F4A8CF', '#5B1140', '#4A2440', '#FFD8EA'], dim: ['#F6B3D5', '#5B1140', '#63405A', '#FFE0EF'], light: ['#A2386F', '#FFFFFF', '#FFD8EA', '#3A0024'] }],
    himbeere: ['Himbeere', '#FFA8B8', { dark: ['#FFA8B8', '#5E0F26', '#4C2530', '#FFD9E0'], dim: ['#FFB3C1', '#5E0F26', '#653F49', '#FFE0E6'], light: ['#B0284E', '#FFFFFF', '#FFD9E0', '#3F0016'] }],
    koralle: ['Koralle', '#FFB4A2', { dark: ['#FFB4A2', '#5C1A0D', '#4A2620', '#FFDAD2'], dim: ['#FFBDAD', '#5C1A0D', '#64403A', '#FFE1D9'], light: ['#A63A22', '#FFFFFF', '#FFDAD2', '#3B0A00'] }],
    bernstein: ['Bernstein', '#F2C46D', { dark: ['#F2C46D', '#3F2E00', '#40331A', '#FFE3A8'], dim: ['#F5CB7E', '#3F2E00', '#5A4C30', '#FFE8B8'], light: ['#7A5A00', '#FFFFFF', '#FFE3A8', '#261A00'] }],
    limette: ['Limette', '#C3DC72', { dark: ['#C3DC72', '#2C3A00', '#33401A', '#E1F5A6'], dim: ['#CBE17F', '#2C3A00', '#4C5A30', '#E7F8B4'], light: ['#4F6A00', '#FFFFFF', '#D9EDA0', '#162000'] }],
    sand: ['Sand', '#D9C3A5', { dark: ['#D9C3A5', '#3A2C17', '#3B3328', '#F2E2CC'], dim: ['#DFCBAE', '#3A2C17', '#554B3E', '#F5E7D3'], light: ['#6B5638', '#FFFFFF', '#EDE0CC', '#231A0B'] }],
    graphit: ['Graphit', '#E1E8E5', { dark: ['#E1E8E5', '#18201E', '#2D3734', '#E1E8E5'], dim: ['#E4ECE9', '#252D2B', '#4A5552', '#E4ECE9'], light: ['#2A3330', '#FFFFFF', '#DCE5E2', '#0F1C19'] }]
  };
  const TAB_LABELS = { heute: 'Heute', ziele: 'Ziele', training: 'Training', gewicht: 'Gewicht', mehr: 'Mehr' };
  const TAB_DEFAULT = ['heute', 'ziele', 'training', 'gewicht', 'mehr'];
  // Gespeicherte Reihenfolge nur übernehmen, wenn sie genau die fünf Seiten enthält
  function tabOrderAll() {
    const o = S && S.settings && S.settings.tabOrder;
    return Array.isArray(o) && o.length === TAB_DEFAULT.length && TAB_DEFAULT.every(k => o.includes(k)) ? o : TAB_DEFAULT;
  }
  // „Mehr“ bleibt immer sichtbar, sonst wären die Einstellungen nicht mehr erreichbar
  const tabHidden = () => { const h = S && S.settings && S.settings.tabHidden; return Array.isArray(h) ? h.filter(k => k !== 'mehr' && TAB_DEFAULT.includes(k)) : []; };
  function tabOrder() { const h = tabHidden(); return tabOrderAll().filter(k => !h.includes(k)); }
  // Einstellungen mit Standardwert
  const setting = (k, def) => (S && S.settings && S.settings[k] !== undefined && S.settings[k] !== null ? S.settings[k] : def);
  const SETTABLE = { heuteView: ['tiles', 'list', 'year'], dotShape: ['bar', 'square', 'circle'], dotLabel: ['none', 'wd', 'date'], trainStart: ['ask', 'repeat', 'empty'], weightRange: ['auto', '7T', '1M', '3M', '6M', '1J', 'Alles'], backupDays: [1, 3, 7, 14, 30], weighStale: [2, 3, 4, 5, 7] };
  const WEIGHT_LINES = [99, 92, 88, 85];
  const weightLines = () => { const l = setting('weightLines', WEIGHT_LINES); if (!wGoals()) return []; return Array.isArray(l) ? l.filter(v => typeof v === 'number' && v >= 30 && v <= 300) : WEIGHT_LINES; };
  const backupDays = () => { const v = Number(setting('backupDays', 7)); return SETTABLE.backupDays.includes(v) ? v : 7; };
  // Ab so vielen Tagen ohne Messung wird „gewogen vor X Tagen“ auf „Heute“ hervorgehoben (nur Anzeige, keine Benachrichtigung)
  const weighStale = () => { const v = Number(setting('weighStale', 3)); return SETTABLE.weighStale.includes(v) ? v : 3; };
  const showAltFat = () => setting('showAltFat', false) === true;
  // Soll-Linie und 30-Tage-Ø im Gewichtsdiagramm (ab 2.13.0, standardmäßig an)
  // Gewichtsziele (Marken, Phasen, Kurs) sind ab 3.0.0 standardmäßig aus: tägliches Wiegen ohne Zielvorgabe
  const wGoals = () => setting('wGoals', false) === true;
  function wStat(d) { const w = C.weightStatus(S.weights, d); if (!wGoals()) { w.phase = 1; w.due = !w.lastDay || w.lastDay < d; } return w; }
  const vacIcon = v => v && v.kind === 'krank' ? '🤒' : '🏖';
  const showSoll = () => wGoals() && setting('chartSoll', true) !== false;
  const goalHabit = () => S.habits.find(h => !h.archived && h.link === 'weightgoal' && h.goal) || null;
  const kgWeek = v => `${v < -0.004 ? '−' : v > 0.004 ? '+' : '±'}${C.fmt(Math.abs(v), 2)} kg/Woche`;
  // Kurs als eine Zeile: „Ø 30 Tage 110,4 · Soll 110,6 kg · auf Kurs“ (ab 2.12.0: 30-Tage-Ø gegen Soll-Linie)
  function courseTxt(c) {
    if (!c || c.status === 'nogoal') return '';
    if (c.status === 'few') return c.line ? `zu wenig Daten (unter ${C.GOAL.minDays} Wiegetagen in 30 Tagen)` : 'zu wenig Daten für die Soll-Linie';
    if (c.status === 'reached') return 'Trend am Ziel';
    if (c.status === 'late') return 'Stichtag vorbei';
    const tail = c.status === 'on' ? 'auf Kurs' : `${C.fmt(c.diff, c.diff < 0.05 ? 2 : 1)} kg darüber`;
    return `Ø 30 Tage ${C.fmt(c.avg)} · Soll ${C.fmt(c.soll)} kg · ${tail}`;
  }
  const courseCls = c => !c ? '' : c.status === 'on' || c.status === 'reached' ? 'good' : c.status === 'off' || c.status === 'late' ? 'bad' : 'faint';
  // Gewohnheiten in eigener Reihenfolge; noch nicht einsortierte kommen in alter Reihenfolge ans Ende
  function activeHabits() {
    const ord = setting('habitOrder', []), act = S.habits.filter(h => !h.archived), base = new Map(act.map((h, i) => [h.id, i]));
    const pos = h => { const i = ord.indexOf(h.id); return i < 0 ? 1e6 + base.get(h.id) : i; };
    return act.sort((a, b) => pos(a) - pos(b));
  }
  const inRing = h => !setting('ringExclude', []).includes(h.id);
  // Schalter mit Standardwert; „aufgeräumt“ = alles aus bis auf die Tönung
  const FLAGS = { dotCheck: false, tintDone: true, anim: true, confirmBackfill: true, scene: true, plantIcons: true, trainCard: true, recap: true, tabTint: true };
  const flag = k => setting(k, FLAGS[k]) === true;
  // Trainingskategorien: eigene Liste mit Farben; Kategorien aus Übungen, die (noch) fehlen, werden grau ergänzt
  const CAT_DEFAULT = C.CATS.map(n => ({ name: n, color: CATCOL[n] }));
  const CAT_COLORS = ['#E5806F', '#7FA6D6', '#8FB3A0', '#E3B66F', '#C9A9DD', '#B8C27A', '#F4A8CF', '#86D7C0', '#C49A80', '#9AA8A3'];
  function cats() {
    const st = setting('cats', null), list = (Array.isArray(st) && st.length ? st : CAT_DEFAULT).map(c => ({ ...c }));
    for (const e of (S ? S.exercises : [])) if (e.cat && !list.some(c => c.name === e.cat)) list.push({ name: e.cat, color: '#9AA8A3' });
    return list;
  }
  const catNames = () => cats().map(c => c.name);
  const catCol = n => (cats().find(c => c.name === n) || {}).color || 'var(--fa)';
  function applyTheme() {
    const t = (S && S.settings && S.settings.theme) || 'dark';
    document.documentElement.dataset.theme = t;
    const ac = ACCENTS[S && S.settings && S.settings.accent], st = document.documentElement.style;
    const props = ['--accent', '--on-accent', '--pc', '--on-pc', '--sage', '--good-bg', '--good-tx'];
    if (!ac || !ac[2]) props.forEach(p => st.removeProperty(p));
    else { const [a, oa, pc, opc] = ac[2][t]; [a, oa, pc, opc, a, pc, opc].forEach((v, i) => st.setProperty(props[i], v)); }
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  }
  let S = load();
  const ui = { tab: tabOrder()[0], stack: [], sheet: null, range: null, cal: {}, metric: {}, scroll: {}, f: { pick: { q: '', eq: '', mu: '' }, ex: { q: '', eq: '', mu: '' } }, sRange: '30T', mMetric: 'n' };
  // Standard: 1 Monat, solange der 30-Tage-Ø über 92 kg liegt, sonst 3 Monate
  const RANGES = ['7T', '1M', '3M', '6M', '1J', 'Alles'];
  const RANGE_DAYS = { '7T': 7, '1M': 30, '3M': 91, '6M': 182, '1J': 365 };
  // Beginn eines Zeitraums; „Alles“ beginnt beim ersten Wiegetag
  const rangeFrom = (r, ws, d) => r === 'Alles' ? (ws.daily.length ? ws.daily[0].d : d) : C.addDays(d, -(RANGE_DAYS[r] || 30));
  const rangeFor = ws => ui.range || (setting('weightRange', 'auto') !== 'auto' ? setting('weightRange', 'auto') : (ws.avg !== null && ws.avg <= 92 ? '3M' : '1M'));

  // ---------- Speicher ----------
  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? C.validate(JSON.parse(raw)) : null; }
    catch (e) { console.error(e); return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Speichern fehlgeschlagen. Bitte sofort ein Backup erstellen.'); console.error(e); }
  }
  let saveTimer = null;
  const saveSoon = () => { clearTimeout(saveTimer); saveTimer = setTimeout(save, 300); };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  // ---------- Hilfen ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => C.todayStr();
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const dLong = s => { const d = C.parseDay(s); return `${DAYS[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`; };
  const dShort = s => { const d = C.parseDay(s); return `${DAYS[d.getDay()].slice(0, 2)} ${C.pad(d.getDate())}.${C.pad(d.getMonth() + 1)}.${String(d.getFullYear()).slice(2)}`; };
  const dNum = s => { const d = C.parseDay(s); return `${C.pad(d.getDate())}.${C.pad(d.getMonth() + 1)}.${d.getFullYear()}`; };
  const pct = q => q ? `${Math.round(q.pct * 100)} %` : '–';
  function toast(msg) {
    const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  // Verlauf: jede Unterseite und jedes Sheet bekommt einen Eintrag, damit die Zurück-Taste von Android funktioniert
  function push(name, args = {}) {
    ui.stack.push({ name, ...args });
    const st = { depth: ui.stack.length, sheet: false };
    if (ui.sheet) { ui.sheet = null; history.replaceState(st, ''); } else history.pushState(st, '');
    render(); window.scrollTo(0, 0);
  }
  const pop = (n = 1) => history.go(-n);
  function openSheet(obj) { ui.sheet = obj; history.pushState({ depth: ui.stack.length, sheet: true }, ''); render(); }
  const closeSheet = () => history.back();
  const top = () => ui.stack[ui.stack.length - 1];
  const header = (title, right = '') => `<div class="top"><button class="iconbtn" data-act="back" aria-label="Zurück">‹</button><h3 class="grow">${title}</h3>${right}</div>`;

  // ---------- Render ----------
  function render() {
    applyTheme();
    if (!S) { $app.innerHTML = viewWelcome(); return; }
    const hn = C.tickHard(S, today()); if (hn.length) { S.notices.push(...hn); save(); }
    if (C.settleProg(S)) save();
    const t = top();
    saveScroll();
    let html;
    if (t) html = `<main>${SCREENS[t.name](t)}</main>`;
    else html = `<div class="pager" id="pager">${tabOrder().map(k => `<section class="page" data-tab="${k}" style="${tabVars(k)}"><main>${TABS[k]()}</main></section>`).join('')}</div>${tabbar()}`;
    if (ui.sheet) html += `<div class="scrim" data-act="closeSheet"><div class="sheet" data-stop>${SHEETS[ui.sheet.name](ui.sheet)}</div></div>`;
    document.body.classList.toggle('paged', !t);
    $app.innerHTML = html;
    if (!t) restoreScroll();
    document.querySelectorAll('.sheet .chips').forEach(c => { const b = c.querySelector('[aria-pressed=true]'); if (!b) return; const cr = c.getBoundingClientRect(), br = b.getBoundingClientRect(); if (br.right > cr.right) c.scrollLeft += br.left - cr.left - 16; });
    if (ui.pop) { document.querySelectorAll(`[data-arg="${ui.pop}"]`).forEach(el => el.classList.add('pop')); ui.pop = null; }
    const ps = document.getElementById('persist');
    if (ps && navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { ps.textContent = p ? 'Speicher dauerhaft ✓' : 'Speicher nicht dauerhaft bestätigt · Backups wichtig'; });
    else if (ps) ps.textContent = '';
    const pm = document.getElementById('persistMini');
    if (pm && navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { pm.textContent = p ? '' : '· Speicher nicht dauerhaft'; });
  }
  // Seiten nebeneinander mit nativem Scroll-Einrasten: folgt dem Finger, flüssig wie eine native App
  function saveScroll() {
    const pg = document.getElementById('pager'); if (!pg) return;
    pg.querySelectorAll('.page').forEach(p => { ui.scroll[p.dataset.tab] = p.scrollTop; });
  }
  function restoreScroll() {
    const pg = document.getElementById('pager'); if (!pg) return;
    pg.scrollLeft = tabOrder().indexOf(ui.tab) * pg.clientWidth;
    pg.querySelectorAll('.page').forEach(p => { p.scrollTop = ui.scroll[p.dataset.tab] || 0; });
  }
  function syncTabbar() {
    document.querySelectorAll('nav.tabs button').forEach(b => { if (b.dataset.arg === ui.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  }
  // Eigene Farbe je Seite (abschaltbar); „Heute“ und „Mehr“ behalten die Akzentfarbe
  const TAB_ACC = { ziele: 'bernstein', training: 'koralle', gewicht: 'blau' };
  function tabVars(k) {
    const a = flag('tabTint') && ACCENTS[TAB_ACC[k]]; if (!a) return '';
    const [ac, oa, pc, opc] = a[2][themeNow()]; return `--accent:${ac};--on-accent:${oa};--pc:${pc};--on-pc:${opc}`;
  }
  function tabbar() {
    const b = (id, ic, l) => `<button data-act="tab" data-arg="${id}" style="${tabVars(id)}" ${ui.tab === id ? 'aria-current="page"' : ''}><span class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id]}</svg></span>${l}</button>`;
    return `<nav class="tabs" style="grid-template-columns:repeat(${tabOrder().length},1fr)">${tabOrder().map(k => b(k, '', TAB_LABELS[k])).join('')}</nav>`;
  }

  function viewWelcome() {
    return `<main class="welcome"><div class="big">Dein Leben</div>
      <p class="sub">Gewohnheiten, Gewicht und Training an einem Ort. Alles bleibt auf diesem Handy.</p>
      <label class="btn primary block" style="display:grid;place-items:center;margin:0 0 10px">Importdatei oder Backup laden
        <input type="file" accept=".json,application/json" data-change="restore" hidden></label>
      <button class="btn ghost block" data-act="startEmpty">Ohne Daten beginnen</button></main>`;
  }

  // ===== HEUTE =====
  // Gemeinsame Hilfen für die Entwürfe
  function ring(frac, size, sw, color, inner = '', soll = null) {
    const r = (size - sw) / 2, c = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac || 0)), m = size / 2;
    let tick = '';
    if (soll !== null && soll !== undefined && !Number.isNaN(soll)) {
      const a = 2 * Math.PI * Math.max(0, Math.min(1, soll)) - Math.PI / 2, r1 = r - sw / 2 - 2, r2 = r + sw / 2 + 2;
      tick = `<line x1="${(m + r1 * Math.cos(a)).toFixed(1)}" y1="${(m + r1 * Math.sin(a)).toFixed(1)}" x2="${(m + r2 * Math.cos(a)).toFixed(1)}" y2="${(m + r2 * Math.sin(a)).toFixed(1)}" style="stroke:var(--tx)" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${m}" cy="${m}" r="${r}" fill="none" style="stroke:var(--track)" stroke-width="${sw}"/>${f > 0 ? `<circle cx="${m}" cy="${m}" r="${r}" fill="none" style="stroke:${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${m} ${m})"/>` : ''}${tick}</svg><div class="ring-in">${inner}</div></div>`;
  }
  function weightModel(ws, tp, d) {
    const m = { phase: ws.phase, avg: ws.avg };
    const mon = s => `${MONTHS[C.parseDay(s).getMonth()].slice(0, 3)} ${s.slice(2, 4)}`;
    if (ws.phase === 1 && ws.avg !== null) {
      const sw = [...ws.switches].reverse().find(s => s.to === 1);
      const a0 = Math.max(C.avg30(ws.daily, sw ? sw.d : ws.daily[0].d), ws.avg);
      m.left = Math.max(0, ws.avg - C.T.p1to3);
      m.rl = ws.relapse ? Math.max(0, C.T.relapseDays - ws.relapse.n) : 0;
      const fc = C.forecast(ws.avg, tp, C.T.p1to3, d);
      m.when = m.left > 0 && fc && fc.date ? `≈ ${mon(fc.date)}` : '';
      m.frac = a0 > C.T.p1to3 ? (a0 - ws.avg) / (a0 - C.T.p1to3) : 1;
    } else if (ws.phase === 3 && ws.daily.length) m.buffer = C.T.relapse - ws.daily[ws.daily.length - 1].kg;
    return m;
  }
  const MORE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // ===== LANDSCHAFT UND HEUTE (ab 3.0.0) =====
  const themeNow = () => (S.settings.theme || 'dark');
  // Jede Gewohnheit behält ihre Pflanzenart (h.plant): Sport = Pappel, Verzicht = Eiche, sonst die nächste freie
  function plantOf(h) {
    if (Number.isInteger(h.plant)) return h.plant;
    const used = S.habits.filter(x => x !== h && !x.archived && Number.isInteger(x.plant)).map(x => x.plant);
    const pref = h.link === 'sport' ? [2] : h.kind === 'verzicht' ? [0] : [];
    h.plant = [...pref, 1, 3, 4, 0, 2].find(k => !used.includes(k)); if (h.plant === undefined) h.plant = S.habits.indexOf(h) % 5;
    return h.plant;
  }
  function assignPlants() { let n = 0; for (const h of [...S.habits].sort((a, b) => (b.link === 'sport' || b.kind === 'verzicht') - (a.link === 'sport' || a.kind === 'verzicht'))) if (!Number.isInteger(h.plant)) { plantOf(h); n++; } return n; }
  const plantIcon = (h, cls = 'tile-emo') => `<span class="${cls}" style="--hc:${h.color}">${flag('plantIcons') ? Scene.icon(plantOf(h), h.color, themeNow(), 40) : esc(h.emoji)}</span>`;
  // Ergebnis einer Woche: Anteil des Wochenrings, voll, Urlaub
  function weekRes(ws, d) {
    const all = S.habits.filter(inRing), we = C.addDays(ws, 6), end = we < d ? we : d;
    const hs = all.filter(h => h.start <= we && (!h.archived || (h.archivedOn && h.archivedOn >= we)));
    return weekProgress(hs, hs.map(h => ({ days: C.checkedDays(S, h), off: C.offDays(S, h) })), end);
  }
  const GOOD = 0.85;
  // Goldene (100 %) und gute Wochen (ab 85 %) eines Zeitraums; Serie: Wochen in Folge ab 85 %
  let weekMemo = { k: null, m: null };
  function weekLog(d) {
    const k = `${d}|${JSON.stringify(S.checks).length}|${JSON.stringify(S.sessions.map(s => [s.date, s.done, s.min]))}|${JSON.stringify([S.habits, S.vacations, setting('ringExclude', [])])}|${Object.values(S.checks).reduce((a, x) => a + Object.keys(x).join('').length, 0)}|${Object.values(S.checks).map(x => Object.keys(x).sort().slice(-9).join()).join()}`;
    if (weekMemo.k === k) return weekMemo.m;
    const first = S.habits.map(h => h.start).sort()[0], out = [];
    if (first) for (let w = C.weekStart(first); w <= d; w = C.addDays(w, 7)) { const r = weekRes(w, d); out.push({ w, frac: r.frac, n: r.n, full: r.full, vac: r.vac, good: r.n > 0 && r.frac >= GOOD - 1e-9 }); }
    weekMemo = { k, m: out }; return out;
  }
  function weekSums(d, y) {
    const L = weekLog(d), inY = L.filter(x => x.w.startsWith(y)), cur = C.weekStart(d); let run = 0;
    for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.good) run++; else if (x.w === cur || x.vac) continue; else break; }
    return { gold: inY.filter(x => x.full).length, white: inY.filter(x => x.good && !x.full).length, run };
  }
  const goldWeeks = d => weekLog(d).filter(x => x.full).map(x => x.w);
  // Landschaft eines Jahres: Pflanzen wachsen mit jedem geschafften Tag, je Einheit steht ein Baum im Wald
  function sceneOf(year, d, opt = {}) {
    const a = `${year}-01-01`, b = `${year}-12-31`, end = b < d ? b : d;
    const hs = [...activeHabits(), ...S.habits.filter(h => h.archived)].filter(h => h.start <= b && (!h.archived || (h.archivedOn || '') >= a)).slice(0, 7);
    const plants = hs.map(h => {
      const days = C.checkedDays(S, h); let n = 0; for (const x of days) if (x >= a && x <= end) n++;
      const p = Math.min(1, n / (h.type === 'weekly' ? 48 * C.targetAt(h, end < a ? a : end) : 340));
      return { k: plantOf(h), g: n ? .1 + .9 * Math.pow(p, .7) : .04, col: h.color, lit: opt.lit && days.has(d) };
    });
    const cb = C.comebacks(S), us = end >= a ? C.units(S, a, end) : [], ids = new Set(us.map(s => s.id));
    const mini = S.sessions.filter(s => s.date >= a && s.date <= end && C.isMoved(s) && !ids.has(s.id)).length, wk = weekSums(d, String(year));
    return { svg: Scene.draw({ theme: themeNow(), plants, trees: us.map(s => ({ gold: s.date >= C.UNIT.from && cb.has(s.id) })), bushes: mini, gold: wk.gold, white: wk.white, tall: opt.tall, fresh: opt.fresh, label: `Landschaft ${year}: ${us.length} Bäume, ${plants.length} Pflanzen` }), units: us.length, mini, ...wk };
  }
  const bloom = cls => `<svg class="bl ${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="${Scene.bloomD}"/><circle cx="8" cy="8" r="2"/></svg>`;
  const TREE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.5l5.2 7.2h-2.4l4.2 6.3H13.2V21h-2.4v-5H5l4.2-6.3H6.8z"/></svg>';
  const BUSH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="8" cy="15" r="4.6"/><circle cx="16" cy="15" r="4.6"/><circle cx="12" cy="10.5" r="4.8"/></svg>';
  const trainGoal = y => S.goals.find(g => String(g.year) === String(y) && g.type === 'trainings') || null;

  // Trainingskarte: nächster Schritt, Wochenplan zum Antippen, Start ohne Umweg
  function trainCard(d) {
    const y = d.slice(0, 4), g = trainGoal(y), n = C.units(S, `${y}-01-01`, d).length, gap = C.trainGap(S, d), v = C.vacOn(S, d);
    const running = S.sessions.find(s => s.kind === 'training' && !s.done);
    if (v && v.kind === 'krank') return `<section class="card tc"><div class="row between"><div><div class="lbl">Training ruht</div><b class="tc-name">Gute Besserung</b></div><button class="btn sm" data-act="open" data-arg="vacations">bis ${dNum(v.to).slice(0, 6)}</button></div></section>`;
    const r = C.rotation(S), t = r && r.next, ws = C.weekStart(d), on = S.sessions.filter(s => s.date >= ws && s.date <= C.addDays(ws, 6) && C.isTrain(s));
    const cells = WD.map((w, i) => {
      const day = C.addDays(ws, i), ss = on.filter(s => s.date === day), unit = ss.some(C.isUnit), plan = !!(S.plans || {})[day];
      const st = unit ? 'unit' : ss.length ? 'mini' : plan && day >= d ? 'plan' : '';
      const lbl = `${DAYS[C.parseDay(day).getDay()]}: ${unit ? 'Einheit' : ss.length ? 'kurze Einheit' : plan && day >= d ? 'geplant' : 'frei'}`;
      return `<button class="wd ${st} ${day === d ? 'now' : ''}" data-act="planDay" data-arg="${day}" aria-label="${lbl}" ${day < d || ss.length ? 'disabled' : `aria-pressed="${plan}"`}><i>${unit ? TREE : ss.length ? BUSH : ''}</i><span>${w}</span></button>`;
    }).join('');
    const today1 = on.some(s => s.date === d), nU = on.filter(C.isUnit).length;
    const msg = today1 ? (on.some(s => s.date === d && C.isUnit(s)) ? 'heute geschafft' : 'heute bewegt') : (S.plans || {})[d] ? 'heute geplant' : gap.n === null ? '' : gap.n >= C.UNIT.gap ? 'Comeback: kurz genügt' : gap.n <= 1 ? 'gestern trainiert' : `zuletzt vor ${gap.n} Tagen`;
    return `<section class="card tc" aria-label="Training"><div class="row between" style="align-items:flex-start"><div style="min-width:0"><div class="lbl num">Training${msg ? ` · ${msg}` : ''}</div><b class="tc-name">${t ? `${esc(C.tplLetter(S, t))} · ${esc(t.name)}` : 'Nächste Einheit'}</b></div>
      <button class="tc-n num" data-act="tab" data-arg="ziele" aria-label="${n} ${g ? `von ${g.target} ` : ''}Einheiten ${y}"><b>${n}</b>${g ? `<span>/${g.target}</span>` : `<span> ${y}</span>`}</button></div>
      <div class="wds" title="${nU} Einheiten diese Woche">${cells}</div>
      <div class="row" style="gap:8px">${running ? `<button class="btn primary grow" data-act="open" data-arg="session:${running.id}">Einheit läuft · öffnen</button>` : `<button class="btn ${today1 ? '' : 'primary'} grow" data-act="${t ? 'startTpl' : 'startTraining'}" data-arg="${t ? t.id + ':' : 'empty:'}">Starten</button><button class="btn grow" data-act="sheet" data-arg="quick">Kurz oder anderes</button>`}</div></section>`;
  }
  // Wochenrückblick: montags bis mittwochs, bis er geschlossen wird
  function recapCard(d) {
    const ws = C.weekStart(d), prev = C.addDays(ws, -7), end = C.addDays(ws, -1);
    if (!flag('recap') || setting('recapSeen', '') === ws || C.diffDays(ws, d) > 2) return '';
    const L = weekLog(d), a = L.find(x => x.w === prev), b = L.find(x => x.w === C.addDays(ws, -14)); if (!a || !a.n) return '';
    const p = Math.round(a.frac * 100), dp = b && b.n ? p - Math.round(b.frac * 100) : null, us = C.units(S, prev, end).length, mv = S.sessions.filter(s => s.date >= prev && s.date <= end && C.isMoved(s)).length - us;
    const rec = C.records(S).filter(r => r.d >= prev && r.d <= end)[0], cells = [[`${p} %`, dp === null ? 'Wochenring' : dp > 0 ? `${dp} mehr als davor` : dp === 0 ? 'wie davor' : 'Wochenring']];
    const wd = new Set(S.weights.filter(w => w.t.slice(0, 10) >= prev && w.t.slice(0, 10) <= end).map(w => w.t.slice(0, 10))).size;
    if (us || mv) cells.push([us ? `${us}` : `${mv}×`, us ? (us === 1 ? 'Einheit' : 'Einheiten') : 'bewegt']); else if (wd) cells.push([`${wd} von 7`, 'Tagen gewogen']);
    if (rec) { const e = C.exById(S, rec.ex), m = mUnit(e, rec.m); cells.push([`${mVal(e, rec.m, rec.v)}${m[2] ? ' ' + m[2] : ''}`, `Rekord ${esc(e.name.replace(/ \(.*/, ''))}`]); }
    else { const best = activeHabits().filter(h => h.start <= end && h.link !== 'weightgoal').map(h => ({ h, st: C.habitStats(S, h, end) })).sort((x, z) => z.st.cur * (z.h.type === 'weekly' ? 7 : 1) - x.st.cur * (x.h.type === 'weekly' ? 7 : 1))[0]; if (best && best.st.cur) cells.push([`${best.st.cur}`, `${best.h.type === 'weekly' ? 'Wochen' : 'Tage'} in Folge ${esc(best.h.emoji)}`]); }
    return `<section class="recap"><div class="row between"><h2>Deine letzte Woche</h2><button class="x" data-act="recapDone" aria-label="Rückblick schließen">✕</button></div><div class="recap-g">${cells.map(x => `<div><b class="num">${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>`;
  }
  const medal = (m, size = 44) => `<svg class="md c${m.c} ${m.d ? '' : 'open'}" viewBox="0 0 58 58" width="${size}" height="${size}" aria-hidden="true"><path d="${Scene.medalD}"/>${m.d ? '<circle cx="29" cy="29" r="19"/>' : ''}<text x="29" y="35" text-anchor="middle" font-size="${String(m.n).length > 3 ? 14 : 17}">${m.d || !m.secret ? m.n : '?'}</text></svg>`;
  const miles = d => C.milestones(S, d, goldWeeks(d));
  // Neue Meilensteine einmal zeigen; beim ersten Start gilt alles Bisherige als gesehen
  function mileNews(d) {
    const got = miles(d).filter(m => m.d), seen = S.settings.msSeen;
    if (!Array.isArray(seen)) { S.settings.msSeen = got.map(m => m.id); saveSoon(); return ''; }
    const m = got.find(x => !seen.includes(x.id)); if (!m) return '';
    return `<section class="card mnew">${medal(m, 56)}<div class="grow" style="min-width:0"><div class="lbl">${m.secret ? 'Überraschung' : 'Meilenstein'}</div><b>${esc(m.name)}</b></div><button class="btn sm" data-act="mileSeen" data-arg="${esc(m.id)}">OK</button></section>`;
  }

  function viewHeute() {
    const d = today(), pd = C.parseDay(d), y = d.slice(0, 4), ws = wStat(d), active = activeHabits();
    const stats = active.map(h => C.habitStats(S, h, d));
    const vac = C.vacOn(S, d);
    let out = `<div class="ph"><h1>${DAYS[pd.getDay()]}</h1><span class="meta num">${pd.getDate()}. ${MONTHS[pd.getMonth()]}${vac ? ` · ${vacIcon(vac)} bis ${dNum(vac.to).slice(0, 6)}` : ''}</span></div>`;
    for (const [i, n] of (S.notices || []).entries()) out += `<div class="notice good row"><span class="grow">${esc(n)}</span><button class="btn sm ghost" data-act="dismiss" data-arg="${i}">OK</button></div>`;
    for (const v of C.hardViolations(S)) out += `<button class="notice due row" style="width:100%;border:0;text-align:left" data-act="open" data-arg="habits"><span class="grow">${esc(v)}</span><b>›</b></button>`;
    out += mileNews(d);
    const ri = active.map((h, i) => i).filter(i => inRing(active[i])), rh = ri.map(i => active[i]), rs = ri.map(i => stats[i]);
    const wk = rh.length ? weekProgress(rh, rs, d) : null, showScene = flag('scene');
    if (wk || showScene) {
      const sc = showScene ? sceneOf(y, d, { lit: true, tall: 164, fresh: ui.fresh }) : weekSums(d, y); ui.fresh = false;
      const p = wk ? Math.round(wk.frac * 100) : 0, sp = wk ? Math.round(wk.soll * 100) : 0;
      const inner = !wk ? '' : wk.vac ? `<span style="font-size:20px" aria-hidden="true">${vac ? vacIcon(vac) : '🏖'}</span>` : wk.full ? CHECK : '';
      const line = !wk || !wk.n ? '' : wk.full ? 'goldene Woche' : p === sp ? 'im Soll' : p > sp ? `${p - sp} % über Soll` : `noch ${sp - p} % bis Soll`;
      out += `<section class="hero-s">${showScene ? `<button class="hero-pic" data-act="open" data-arg="album:${y}" aria-label="Landschaft ${y} ansehen">${sc.svg}</button>` : ''}
        ${wk ? `<div class="hero-r">${ring(wk.vac ? 0 : wk.frac, 54, 7, 'var(--accent)', inner, wk.n && wk.soll > 0 ? wk.soll : null)}
        <div class="grow"><b class="hero-p num">${wk.vac ? 'Pause' : `${p} %`}</b><span class="num">${line || 'diese Woche'}</span></div>
        <div class="hero-f num"><b>${bloom('g')}${sc.gold}</b><span>goldene</span></div><div class="hero-f num"><b>${bloom('w')}${sc.run}</b><span>gute in Folge</span></div></div>` : ''}</section>`;
    }
    out += recapCard(d);
    if (flag('trainCard')) out += trainCard(d);
    else { const running = S.sessions.find(s => s.kind === 'training' && !s.done); if (running) out += `<button class="notice due row" style="width:100%;border:0;text-align:left" data-act="open" data-arg="session:${running.id}"><span class="grow">Einheit ${running.num} läuft</span><b>›</b></button>`; }
    const v = setting('heuteView', 'list'), tint = flag('tintDone') ? 'tint' : '';
    if (!active.length) out += `<div class="card"><button class="btn primary block" data-act="open" data-arg="habitEdit">Erste Gewohnheit anlegen</button></div>`;
    else if (v === 'list') out += `<div class="hlist2 ${tint}">${active.map((h, i) => habitRow(h, stats[i], d)).join('')}</div>`;
    else if (v === 'year') out += `<div class="years ${tint}">${active.map((h, i) => habitYear(h, stats[i], d)).join('')}</div>`;
    else out += `<div class="tiles ${tint}">${active.map((h, i) => habitTile(h, stats[i], d)).join('')}</div>`;
    return out + heuteWeight(d, ws);
  }
  // Gewicht als eine schmale Zeile unter den Gewohnheiten; Eingabe nur, solange heute noch nicht gewogen wurde
  function heuteWeight(d, ws) {
    const last = C.lastWeighDay(S.weights), ago = last ? C.diffDays(last, d) : null, stale = ago === null || ago >= weighStale();
    const agoTxt = ago === null ? 'noch nie gewogen' : ago <= 0 ? 'heute gewogen' : ago === 1 ? 'gestern gewogen' : `gewogen vor ${ago} Tagen`;
    const h = wGoals() ? goalHabit() : null, c = h ? C.goalCourse(S.weights, h, d) : null, tr = C.trendAt(S.weights, d);
    const nav = tabOrder().includes('gewicht') ? 'data-act="tab" data-arg="gewicht"' : '', waistDue = S.settings.heightCm && C.measurementDue(S.measurements, d);
    return `<div class="wrow"><button class="wrow-t" ${nav}><span><b class="num">${tr.kg === null ? '–' : C.fmt(tr.kg)} kg</b> <span class="faint small">Trend</span></span><span class="small num ${stale ? 'stale' : 'faint'}">${agoTxt}</span>${c ? `<span class="wl-course num ${courseCls(c)}">${courseTxt(c)}</span>` : ''}</button>
      ${ws.due ? `<input type="text" inputmode="decimal" placeholder="kg" id="quickKg" aria-label="Gewicht heute in kg"><button class="fab" data-act="quickWeight" aria-label="Gewicht speichern">${CHECK}</button>` : ''}
      ${waistDue ? `<button class="btn sm" data-act="open" data-arg="measure">Taille</button>` : ''}</div>`;
  }
  // Jahresbild groß, mit Zahlen; darunter weitere Jahre
  function screenAlbum({ year }) {
    const d = today(), y = year || d.slice(0, 4), sc = sceneOf(y, d, { tall: 230 }), first = [...S.sessions.map(s => s.date), ...S.habits.map(h => h.start), d].sort()[0].slice(0, 4);
    const ys = []; for (let v = Number(d.slice(0, 4)); v >= Number(first); v--) ys.push(String(v));
    const q = (l, v) => `<div class="stat"><b class="num">${v}</b><span>${l}</span></div>`;
    const hs = activeHabits().filter(h => h.start <= `${y}-12-31`);
    return `${header(`Landschaft ${y}`, infoBtn('scene'))}<div class="hero-s big">${sc.svg}</div>
      <div class="stats">${q('Bäume', sc.units)}${q('Sträucher', sc.mini)}${q('Blumen', sc.gold + sc.white)}</div>
      ${hs.length ? `<div class="lbl mon">Pflanzen</div><div class="wlist">${hs.map(h => { const n = [...C.checkedDays(S, h)].filter(x => x.startsWith(y)).length; return `<button class="srow" data-act="open" data-arg="habit:${h.id}">${plantIcon(h, 'sn pl')}<b class="grow">${esc(h.name)}</b><span class="muted num">${n} ${n === 1 ? 'Tag' : 'Tage'}</span></button>`; }).join('')}</div>` : ''}
      ${ys.length > 1 ? `<div class="lbl mon">Album</div><div class="album">${ys.map(v => `<button data-act="albumYear" data-arg="${v}" aria-pressed="${v === y}">${sceneOf(v, d).svg}<span><b class="num">${v}</b><span class="num">${C.units(S, `${v}-01-01`, `${v}-12-31`).length} Einheiten</span></span></button>`).join('')}</div>` : ''}`;
  }
  function screenMiles() {
    const L = miles(today()), got = L.filter(m => m.d).sort((a, b) => b.d.localeCompare(a.d)), hid = L.filter(m => m.secret && !m.d).length;
    const next = [...new Set([C.nextMile(L, m => m.year === today().slice(0, 4)), C.nextMile(L, m => m.c === 0 && !m.year), C.nextMile(L, m => m.c === 1), C.nextMile(L, m => m.c >= 2)].filter(Boolean))];
    return `${header('Meilensteine')}${next.length ? `<div class="lbl mon" style="margin-top:4px">Als Nächstes</div><div class="wlist">${next.map(m => mileRow(m)).join('')}</div>` : ''}
      <div class="lbl mon num">Erreicht · ${got.length}</div>${got.length ? `<div class="wlist">${got.map(m => `<div class="srow">${medal(m)}<span class="grow" style="min-width:0"><b>${esc(m.name)}</b><span class="ssub num">${dNum(m.d)}</span></span></div>`).join('')}</div>` : '<p class="muted">Noch keine.</p>'}
      ${hid ? `<p class="faint small num" style="margin:14px 4px">${hid} ${hid === 1 ? 'Überraschung ist' : 'Überraschungen sind'} noch versteckt.</p>` : ''}`;
  }
  const mileRow = m => `<div class="srow">${medal(m, 50)}<span class="grow" style="min-width:0"><b class="clamp1">${esc(m.name)}</b><span class="mbar"><i style="width:${Math.min(100, m.have / m.n * 100).toFixed(1)}%"></i></span></span><b class="num mleft">noch ${m.n - m.have}</b></div>`;
  // Wochenring, gewichtet nach Schwierigkeit (1–5, zusammen 100 %).
  // Je Gewohnheit: Möglichkeiten P (täglich: Tage ab Beginn; X-mal pro Woche: das Wochenziel, Mehrleistung zählt nicht doppelt),
  // erledigt D, Soll bis gestern E (ab 3.0.0 ohne den laufenden Tag). Ring = Σ Anteil × D/P, Strich = Σ Anteil × E/P.
  // Urlaub: Für pausierte Gewohnheiten zählen Urlaubstage im Ring gar nicht (auch nicht abgehakt); „X-mal pro Woche“
  // fällt nur in einer ganzen Urlaubswoche heraus. vac = in dieser Woche läuft wegen Urlaub nichts.
  function weekProgress(active, stats, d) {
    const ws = C.weekStart(d), we = C.addDays(ws, 6), elapsed = C.diffDays(ws, d) + 1;
    const rows = []; let vac = 0;
    active.forEach((h, i) => {
      const days = stats[i].days, off = stats[i].off || C.offDays(S, h);
      if (h.start > we) return;
      let P = 0, D = 0, E = 0;
      if (h.type === 'weekly') {
        const t = C.targetAt(h, ws), c = C.weekCount(days, ws);
        if (C.weekOff(off, ws)) { vac++; return; }
        P = t; D = Math.min(t, c); E = t * (elapsed - 1) / 7;
      } else {
        const from = h.start > ws ? h.start : ws;
        for (const day of C.dayRange(from, we)) if (!off.has(day)) P++;
        if (from <= d) for (const day of C.dayRange(from, d)) if (!off.has(day)) { if (day < d) E++; if (days.has(day)) D++; }
        if (!P) vac++;
      }
      if (P > 0) rows.push({ h, P, D, E });
    });
    const sh = C.shares(rows.map(r => r.h));
    let frac = 0, soll = 0;
    for (const r of rows) { frac += sh.get(r.h.id) * r.D / r.P; soll += sh.get(r.h.id) * Math.min(1, r.E / r.P); }
    return { n: rows.length, frac, soll, full: rows.length > 0 && rows.every(r => r.D >= r.P), vac: !rows.length && vac > 0 };
  }
  // Tagespunkte der Woche: Form, Beschriftung und Häkchen nach Einstellung
  function weekBars(h, st, d, mini = false) {
    const ws = C.weekStart(d), shape = mini ? 'bar' : setting('dotShape', 'bar'), lab = mini ? 'none' : setting('dotLabel', 'none'), chk = shape !== 'bar' && flag('dotCheck');
    return `<span class="wbar ${shape}">${WD.map((w, i) => {
      const day = C.addDays(ws, i), on = st.days.has(day), txt = lab === 'wd' ? w : lab === 'date' ? Number(day.slice(8)) : '';
      const cls = `${on ? 'on' : ''} ${day === d ? 'today' : ''} ${day > d || day < h.start ? 'off' : ''} ${!on && st.off && st.off.has(day) ? 'vac' : ''}`;
      if (shape === 'bar') return txt ? `<span class="c"><i class="${cls}"></i><em class="${day === d ? 'now' : ''}">${txt}</em></span>` : `<i class="${cls}" title="${w}"></i>`;
      return `<i class="${cls}" title="${w}">${on && chk ? CHECK_SM : txt}</i>`;
    }).join('')}</span>`;
  }
  const CHECK_SM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  // Jahresansicht: die letzten 26 Wochen als Raster, Spalten = Wochen, Zeilen = Mo bis So
  const YEAR_WEEKS = 26;
  function yearGrid(h, st, d) {
    const first = C.addDays(C.weekStart(d), -7 * (YEAR_WEEKS - 1)), cell = 10, gap = 3, r = setting('dotShape', 'bar') === 'circle' ? 5 : 2.5;
    let rects = '';
    for (let w = 0; w < YEAR_WEEKS; w++) for (let i = 0; i < 7; i++) {
      const day = C.addDays(first, w * 7 + i); if (day > d) continue;
      const x = w * (cell + gap), y = i * (cell + gap), on = st.days.has(day), pre = day < h.start || (!on && st.off && st.off.has(day));
      rects += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="${r}" style="fill:${on ? 'var(--hc)' : 'var(--s3)'}${pre ? ';opacity:.35' : ''}"${day === d ? ' class="now"' : ''}/>`;
    }
    return `<svg class="ygrid" viewBox="-1.5 -1.5 ${YEAR_WEEKS * (cell + gap) - gap + 3} ${7 * (cell + gap) - gap + 3}" role="img" aria-label="${esc(h.name)}: letzte ${YEAR_WEEKS} Wochen">${rects}</svg>`;
  }
  function habitYear(h, st, d) {
    const on = st.days.has(d);
    return `<div class="tile yr ${on ? 'done' : ''}" style="--hc:${h.color}">${yearGrid(h, st, d)}
      <div class="yr-row"><button class="hl-main" data-act="open" data-arg="habit:${h.id}">${plantIcon(h)}
      <span class="hl-txt"><span class="tile-name">${esc(h.name)}</span><span class="tile-streak num">${streakTxt(h, st)}</span></span></button>${tickBtn(h, on, d)}</div></div>`;
  }
  function streakTxt(h, st) {
    const weekly = h.type === 'weekly';
    const hs = C.hardStatus(S, h, today()), buf = hs && hs.buf;
    const pausedToday = st.off && st.off.has(today()) && !st.days.has(today());
    return `<b>${st.cur}</b> ${weekly ? (st.cur === 1 ? 'Woche' : 'Wochen') : (st.cur === 1 ? 'Tag' : 'Tage')}${weekly ? ` · ${st.week.n}/${st.week.t}` : ''}${pausedToday ? ` · ${vacIcon(C.vacOn(S, today()))}` : ''}${buf ? ` · <span class="buf ${buf.rest > 0 ? '' : 'low'}" title="Puffer bis 98 %">Puffer ${Math.max(0, buf.rest)}</span>` : ''}`;
  }
  const tickBtn = (h, on, d) => C.autoGoal(h) && d >= h.autoFrom ? autoTick(h, on, d) : `<button class="tick ${on ? 'on' : ''}" data-act="${h.link === 'sport' ? 'sportSheet' : 'toggle'}" data-arg="${h.id}:${d}" aria-label="${esc(h.name)} heute abhaken" aria-pressed="${on}">${CHECK}</button>`;
  // Gewichtsziel ab Stichtag: kein Abhaken, sondern Status aus dem Kurs; Tippen öffnet die Gewohnheit
  function autoTick(h, on, d) {
    const few = !on && C.goalDays(S, h, d).few.has(d), lbl = on ? 'auf Kurs' : few ? 'zu wenig Daten, zählt nicht' : 'nicht auf Kurs';
    return `<button class="tick auto ${on ? 'on' : ''} ${few ? 'few' : ''}" data-act="open" data-arg="habit:${h.id}" aria-label="${esc(h.name)}: ${lbl} (automatisch)">${few ? '<b aria-hidden="true">–</b>' : CHECK}</button>`;
  }
  function habitTile(h, st, d) {
    const on = st.days.has(d);
    return `<div class="tile ${on ? 'done' : ''}" style="--hc:${h.color}">
      <div class="tile-top">${plantIcon(h)}${tickBtn(h, on, d)}</div>
      <button class="tile-body" data-act="open" data-arg="habit:${h.id}"><span class="tile-name">${esc(h.name)}</span>
      <span class="tile-streak num">${streakTxt(h, st)}</span>
      ${weekBars(h, st, d)}</button></div>`;
  }
  function habitRow(h, st, d) {
    const on = st.days.has(d), soon = h.start > d;
    return `<div class="hl ${on ? 'done' : ''}" style="--hc:${h.color}">
      <button class="hl-main" data-act="open" data-arg="habit:${h.id}">${plantIcon(h)}
      <span class="hl-txt"><span class="tile-name">${esc(h.name)}</span><span class="hl-sub"><span class="tile-streak num">${soon ? `ab ${dNum(h.start).slice(0, 6)}` : streakTxt(h, st)}</span>${soon ? '' : weekBars(h, st, d, true)}</span></span></button>
      ${soon ? '' : tickBtn(h, on, d)}</div>`;
  }

  // ===== GEWOHNHEIT DETAIL =====
  function screenHabit({ id }) {
    const h = S.habits.find(x => x.id === id); if (!h) return header('Nicht gefunden');
    const d = today(), st = C.habitStats(S, h, d);
    const unit = h.type === 'weekly' ? 'Wochen' : 'Tage';
    let goal = '';
    if (h.link === 'weightgoal' && h.goal) {
      const c = C.goalCourse(S.weights, h, d);
      goal = `<div class="card"><div class="lbl">Trend · 7 Tage</div><div class="big num">${c.trend === null ? '–' : C.fmt(c.trend) + ' kg'}</div>
        <div class="pills">${c.trend !== null && c.trend > h.goal.kg ? `<span class="pill">noch ${C.fmt(c.trend - h.goal.kg)} kg</span>` : ''}<span class="pill">${C.fmt(h.goal.kg)} kg bis ${dNum(h.goal.deadline)}</span></div>
        <p class="num ${courseCls(c)}" style="margin:10px 0 0">${courseTxt(c)}</p>
        ${h.autoFrom ? `<p class="faint small" style="margin:6px 0 0">Seit ${dNum(h.autoFrom)} automatisch: erfüllt, wenn dein 30-Tage-Ø auf oder unter der Soll-Linie liegt${c.line ? ` (${C.fmt(c.line.kg)} kg am ${dNum(c.line.d)} → ${C.fmt(h.goal.kg)} kg am ${dNum(h.goal.deadline)})` : ''}; unter ${C.GOAL.minDays} Wiegetagen in 30 Tagen zählt der Tag nicht. Häkchen davor bleiben, wie sie sind.</p>` : ''}</div>`;
    }
    const tNow = C.targetAt(h, C.weekStart(d));
    const pills = [h.type === 'weekly' ? `${tNow}× pro Woche` : (h.kind === 'verzicht' ? 'täglich · Verzicht' : 'täglich'), h.link === 'sport' ? 'automatisch aus Training' : '', `seit ${dNum(h.start)}`, h.archived ? `archiviert${h.result ? ' · ' + esc(h.result) : ''}` : ''].filter(Boolean);
    const q = (lbl, v, w) => `<div class="stat"><b class="num">${v}</b><span>${lbl}${w ? ` · ${w}` : ''}</span></div>`;
    const wk = h.type === 'weekly' ? `${st.week.n}/${st.week.t}` : pct(st.week);
    const mo = st.month ? `${pct(st.month)}` : '–', yr = st.year ? pct(st.year) : '–';
    const y = ui.cal[h.id + 'y'] || d.slice(0, 4);
    return `${header(`${esc(h.emoji)} ${esc(h.name)}`, `${infoBtn('habit')}<button class="iconbtn" data-act="open" data-arg="habitEdit:${h.id}" aria-label="Bearbeiten">${PEN}</button>`)}
      <div style="--hc:${h.color}">
      <div class="pills" style="margin:0 0 14px">${pills.map(p => `<span class="pill">${p}</span>`).join('')}</div>
      ${goal}${hardCard(h)}
      ${h.plan ? `<div class="card plan"><span class="lbl">Wenn-dann-Plan</span><p>${esc(h.plan)}</p></div>` : ''}
      <div class="stats">${q('Gesamt', st.total)}${q('Serie', st.cur, unit)}${q('Beste', st.best, unit)}</div>
      <div class="stats" style="margin-top:8px">${q('Woche', wk)}${q('Monat', mo)}${q('Jahr', yr)}</div>
      <div class="card" style="margin-top:12px">${calendar(h, st)}</div>
      <div class="card"><div class="lbl" style="margin:0 0 10px">${y}</div>${heatmap(h, st, y)}</div>
      </div>`;
  }
  // ---------- Feste Regeln für schwere Gewohnheiten ----------
  const dMini = s => `${s.slice(8, 10)}.${s.slice(5, 7)}.${s.slice(2, 4)}`;
  const missTxt = (b, n) => b.unit === 'Tage' ? (n === 1 ? 'Fehltag' : 'Fehltage') : (n === 1 ? 'Einheit' : 'Einheiten');
  const tomorrow = () => C.addDays(today(), 1);
  // Frühester Tag, ab dem wieder eine schwere oder sehr schwere Gewohnheit möglich ist, wenn alles nach Plan läuft
  function unlockAt(st) {
    if (!st) return null;
    if (st.phase === 'arch') return st.until;
    if (st.phase === 4) return st.buf && st.buf.at;
    if (st.phase === 5) {
      const d1 = st.pend ? C.addDays(C.addMonths(st.p.start5, C.HARD.m5), -1) : st.ok ? today() : st.buf && st.buf.at;
      return d1 ? C.addDays(C.addMonths(d1, C.HARD.m4), -1) : null;
    }
    return null;
  }
  function hardCard(h) {
    const st = C.hardStatus(S, h, today()); if (!st || st.phase === 'done') return '';
    const q = (lbl, v) => `<div class="stat"><b class="num">${v}</b><span>${lbl}</span></div>`;
    const head = (t, sub) => `<div class="row between" style="margin:0 0 10px"><b>🔒 ${t}</b>${infoBtn('hard')}</div>${sub ? `<p class="faint small" style="margin:-6px 0 10px">${sub}</p>` : ''}`;
    if (st.phase === 'arch') return `<div class="card hard">${head('Sperre läuft weiter', `Neue schwere oder sehr schwere Gewohnheit ab ${dNum(st.until)}.`)}</div>`;
    if (st.phase === 5 && st.pend) return `<div class="card hard">${head('Sehr schwer · Bedenkzeit', 'Bis heute Abend kannst du die Stufe noch ändern.')}
      <div class="stats">${q('Beginn', dMini(st.p.start5))}${q('Fest bis mind.', dMini(st.from))}${q('Neue schwere', dMini(unlockAt(st)))}</div></div>`;
    const b = st.buf, r = Math.max(0, b.rest);
    if (st.phase === 5) return `<div class="card hard">${head('Sehr schwer', st.ok ? 'Mindestens 98 % geschafft: Du darfst auf „schwer“ herabstufen.' : '')}
      <div class="stats">${q(`Puffer · ${missTxt(b, r)}`, r)}${q(st.ok ? 'Herabstufen' : 'Herabstufbar ab', st.ok ? 'jetzt' : b.at ? dMini(b.at) : '–')}${q('Neue schwere', unlockAt(st) ? dMini(unlockAt(st)) : '–')}</div></div>`;
    return `<div class="card hard">${head('Bewährung · schwer', '')}
      <div class="stats">${q(`Puffer · ${missTxt(b, r)}`, r)}${q('Bestanden ab', b.at ? dMini(b.at) : '–')}${q('Schwer seit', dMini(st.p.start4))}</div></div>`;
  }
  // Warum Stufen gesperrt sind, in einer Zeile
  function gateNote(h) {
    const g = C.diffGate(S, h, today()), st = g.st;
    if (st && st.phase === 5 && !st.pend) return st.ok ? 'Mindestens 98 % geschafft: „schwer“ ist jetzt möglich.' : `Fest auf „sehr schwer“ bis mindestens ${dNum(st.from)}, danach mit mindestens 98 %.`;
    if (st && st.phase === 4) return `Bewährung: bleibt „schwer“, bis die letzten 2 Monate mindestens 98 % ergeben.`;
    if (g.blocker) { const u = unlockAt(C.hardStatus(S, g.blocker, today())); return `4 und 5 gesperrt, bis „${esc(g.blocker.name)}“ die Bewährung besteht${u ? ` (frühestens ${dNum(u)})` : ''}.`; }
    if (g.five) return `5 gesperrt: „${esc(g.five.name)}“ ist schon sehr schwer.`;
    return '';
  }
  const diffOpts = (h, cur) => { const g = C.diffGate(S, h, today()); return DIFF.map((l, i) => `<option value="${i + 1}" ${cur === i + 1 ? 'selected' : ''} ${g.ok.has(i + 1) ? '' : 'disabled'}>${i + 1} · ${l}${g.ok.has(i + 1) ? '' : ' · gesperrt'}</option>`).join(''); };
  // Hinweise beim Festlegen; f = { diff, type, target, start } aus dem Formular
  function hardHint(h, f) {
    if (f.diff < 4) return '';
    if (h && C.diffOf(h) === f.diff) return '';
    if (f.diff === 4) return `<div class="hard-hint"><b class="t">Schwer</b>Keine feste Bindung. Prüffrage: Schaffst du sie auch an einem schlechten Tag?</div>`;
    const s5 = h ? tomorrow() : (f.start > tomorrow() ? f.start : tomorrow());
    const tmp = { id: '_tmp', type: f.type === 'weekly' ? 'weekly' : 'daily', target: f.target || 3, targets: [], start: s5 };
    const b = C.bufferInfo({ habits: [tmp], checks: {}, sessions: [] }, tmp, s5, C.HARD.m5, today());
    const from = C.addMonths(s5, C.HARD.m5), until = C.addMonths(s5, C.HARD.block);
    const fake = { phase: 5, pend: true, p: { start5: s5 } };
    return `<div class="hard-hint"><b class="t">Sehr schwer ist verbindlich</b><ul>
      <li>Beginn ${dNum(s5)}, fest bis mindestens <b>${dNum(from)}</b>.</li>
      <li>Herabstufen erst mit mindestens 98 %: in 4 Monaten höchstens <b>${b.miss} ${missTxt(b, b.miss)}</b>${tmp.type === 'weekly' ? ' (verpasste Einheiten)' : ''}.</li>
      <li>Dann 2 Monate „schwer“, wieder mindestens 98 %. Erst danach eine weitere schwere oder sehr schwere, frühestens <b>${dNum(unlockAt(fake))}</b>.</li>
      <li>Archivieren geht, die Sperre bleibt bis ${dNum(until)}. Löschen nur bis zum Beginn.</li></ul>
      <div class="lbl">Prüffragen</div><ul>
      <li>Schaffst du sie auch an einem schlechten Tag, krank oder auf Reisen?</li>
      <li>Was ist dein fester Auslöser? Trag ihn als Wenn-dann-Plan ein.</li>
      <li>Willst du dich wirklich die nächsten 4 Monate ohne Ausnahme daran binden?</li></ul></div>`;
  }
  function readHardForm() {
    const v = id => document.getElementById(id);
    return { diff: Number((v('hDiff') || {}).value) || 3, type: v('hType') ? v('hType').value : null, target: v('hTarget') ? Math.round(C.num(v('hTarget').value) || 3) : 3, start: v('hStart') ? v('hStart').value : today() };
  }
  function updateHardHint() {
    const el = document.getElementById('hHint'); if (!el) return;
    const id = el.dataset.id || null, h = id ? S.habits.find(x => x.id === id) : null, f = readHardForm();
    if (h && h.link === 'sport') f.type = 'weekly';
    const st = document.getElementById('hStart');
    if (st && !h) { const nf = f.diff === 5; st.min = nf ? tomorrow() : ''; if (nf && st.value < tomorrow()) { st.value = tomorrow(); f.start = st.value; } }
    el.innerHTML = hardHint(h, f);
  }
  function calendar(h, st) {
    const d = today(); const m = ui.cal[h.id] || C.monthStart(d);
    const first = C.parseDay(m), off = (first.getDay() + 6) % 7, end = C.monthEnd(m);
    let cells = WD.map(w => `<span class="dl">${w}</span>`).join('') + '<span></span>'.repeat(off);
    for (const day of C.dayRange(m, end)) {
      const dis = day > d || day < h.start || h.link === 'sport' || (C.autoGoal(h) && day >= h.autoFrom);
      cells += `<button class="${st.days.has(day) ? 'on' : ''} ${day === d ? 'today' : ''}" ${dis ? 'disabled' : ''} data-act="toggle" data-arg="${h.id}:${day}">${Number(day.slice(8))}</button>`;
    }
    const prev = C.monthStart(C.addDays(m, -1)), next = C.addDays(end, 1);
    return `<div class="row between" style="margin:0 0 10px"><button class="iconbtn" data-act="cal" data-arg="${h.id}:${prev}" aria-label="Vormonat">‹</button>
      <b>${MONTHS[first.getMonth()]} ${m.slice(0, 4)}</b><button class="iconbtn" data-act="cal" data-arg="${h.id}:${next}" aria-label="Nächster Monat" ${next > d ? 'disabled' : ''}>›</button></div>
      <div class="cal">${cells}</div>`;
  }
  function heatmap(h, st, y) {
    const start = C.weekStart(`${y}-01-01`), end = `${y}-12-31`, cell = 11, gap = 2;
    let x = 0, rects = '';
    for (let w = start; w <= end; w = C.addDays(w, 7), x++) {
      for (let i = 0; i < 7; i++) {
        const day = C.addDays(w, i); if (day.slice(0, 4) !== y) continue;
        const on = st.days.has(day);
        rects += `<rect x="${x * (cell + gap)}" y="${i * (cell + gap)}" width="${cell}" height="${cell}" rx="2.5" style="fill:${on ? h.color : 'var(--grid)'}"/>`;
      }
    }
    const W = x * (cell + gap), H = 7 * (cell + gap);
    const py = String(Number(y) - 1), ny = String(Number(y) + 1);
    return `<svg class="heat" viewBox="0 0 ${W} ${H}" role="img" aria-label="Jahresübersicht ${y}">${rects}</svg>
      <div class="row between" style="margin-top:8px"><button class="btn sm ghost" data-act="year" data-arg="${h.id}:${py}">${py}</button>
      <span class="muted small num">${[...st.days].filter(d => d.startsWith(y)).length} Tage</span>
      <button class="btn sm ghost" data-act="year" data-arg="${h.id}:${ny}" ${ny > today().slice(0, 4) ? 'disabled' : ''}>${ny}</button></div>`;
  }
  function targetFields(h) {
    const cur = h ? C.targetAt(h, C.weekStart(today())) : 3;
    return `<div class="fields" ${h && h.type === 'weekly' ? 'style="grid-template-columns:minmax(0,1fr) minmax(0,1.8fr)"' : ''}><label class="f"><span>Mal pro Woche</span><input type="text" inputmode="numeric" id="hTarget" data-input="hardHint" value="${cur || 3}"></label>
      ${h && h.type === 'weekly' ? `<label class="f"><span>Änderung gilt</span><select id="hTargetFrom"><option value="now">ab dieser Woche</option><option value="all">rückwirkend für alle Wochen</option></select></label>` : ''}</div>
      ${h && h.type === 'weekly' ? '<p class="faint small" style="margin-top:-6px">„Ab dieser Woche“ lässt deine bisherigen Serien und Quoten unverändert.</p>' : '<p class="faint small" style="margin-top:-6px">Nur relevant bei „X-mal pro Woche“.</p>'}`;
  }
  function screenHabitEdit({ id }) {
    const h = id ? S.habits.find(x => x.id === id) : null;
    const dr = ui.habitDraft && !ui.habitDraft.ringOnly && (ui.habitDraft.id || null) === (id || null) ? ui.habitDraft : null;
    const base = h || { name: '', emoji: '✓', color: COLORS[3], type: 'daily', target: 3, start: today(), diff: 3, plan: '', vac: false };
    const v = dr ? { ...base, name: dr.name, emoji: dr.emoji, start: dr.start, plan: dr.plan, diff: dr.diff, vac: dr.vac === null ? base.vac : dr.vac, type: dr.typeVal === 'weekly' ? 'weekly' : dr.typeVal ? 'daily' : base.type, kind: dr.typeVal ? (dr.typeVal === 'verzicht' ? 'verzicht' : undefined) : base.kind } : base;
    ui.draftColor = ui.draftColor || v.color;
    const st = h ? C.hardStatus(S, h, today()) : null, bound = C.hardBound(st), full = !h && C.activeCount(S) >= C.HARD.maxActive;
    const diff = dr ? dr.diff : C.diffOf(v), note = gateNote(h);
    const ftype = v.kind === 'verzicht' ? 'verzicht' : v.type;
    return `${header(h ? 'Gewohnheit bearbeiten' : 'Neue Gewohnheit')}
      ${full ? `<div class="notice due">Schon ${C.HARD.maxActive} aktive Gewohnheiten. Archiviere erst eine, dann kannst du eine neue anlegen.</div>` : ''}
      <label class="f"><span>Name</span><input type="text" id="hName" value="${esc(v.name)}" placeholder="Ich lese heute 10 Seiten"></label>
      <label class="f"><span>Wenn-dann-Plan (optional)</span><input type="text" id="hPlan" value="${esc(v.plan || '')}" placeholder="Wenn ich vom Frühstück aufstehe, dann …"></label>
      <label class="f"><span class="row between">Schwierigkeit ${infoBtn('hard')}</span><select id="hDiff" data-change="hardHint">${diffOpts(h, diff)}</select></label>
      ${note ? `<p class="faint small" style="margin:-6px 0 12px">${note}</p>` : ''}
      <div id="hHint" data-id="${h ? h.id : ''}">${hardHint(h, { diff, type: ftype, target: h ? C.targetAt(h, C.weekStart(today())) : 3, start: v.start })}</div>
      <div class="row between" style="margin:0 0 14px"><label class="check"><input type="checkbox" id="hVac" ${v.vac !== false ? 'checked' : ''}> Auch im Urlaub</label>${infoBtn('vac')}</div>
      <div class="fields"><label class="f"><span>Symbol (Emoji)</span><input type="text" id="hEmoji" value="${esc(v.emoji)}"></label>
      <label class="f"><span>Beginn</span><input type="date" id="hStart" data-change="hardHint" value="${v.start}" ${!h && diff === 5 ? `min="${tomorrow()}"` : ''}></label></div>
      ${h && h.link === 'sport' ? `<p class="faint small">Wird automatisch durch deine Trainings abgehakt. Die Art bleibt deshalb „X-mal pro Woche“.</p>${targetFields(h)}` : ''}
      ${h && h.link === 'weightgoal' ? `<p class="faint small">Verknüpft mit deinem Gewicht: Ein Tag gilt als erfüllt, wenn dein 30-Tage-Ø auf oder unter der Soll-Linie liegt; unter ${C.GOAL.minDays} Wiegetagen in 30 Tagen zählt er nicht. Liegt der 7-Tage-Trend am Ziel oder ist der Stichtag vorbei, wird die Gewohnheit archiviert. Den Namen passt du bei Bedarf oben selbst an.</p>
      <div class="fields"><label class="f"><span>Zielgewicht (kg)</span><input type="text" inputmode="decimal" id="hGoalKg" value="${C.fmt(h.goal.kg)}"></label>
      <label class="f"><span>Stichtag</span><input type="date" id="hGoalDate" value="${h.goal.deadline}"></label></div>` : ''}
      ${h && h.link ? '' : `
      <div><label class="f"><span>Art</span><select id="hType" data-change="hardHint" ${bound ? 'disabled' : ''}><option value="daily" ${v.type === 'daily' && v.kind !== 'verzicht' ? 'selected' : ''}>Täglich</option><option value="verzicht" ${v.kind === 'verzicht' ? 'selected' : ''}>Täglich (Verzicht)</option><option value="weekly" ${v.type === 'weekly' ? 'selected' : ''}>X-mal pro Woche</option></select></label></div>
      ${targetFields(h)}`}
      ${bound ? `<p class="faint small" style="margin:-6px 0 12px">Während der Bindung bleibt die Art fest und das Wochenziel kann nicht sinken.</p>` : ''}
      <label class="f"><span>Farbe</span><div class="swatches">${COLORS.map(c => `<button class="swatch" style="background:${c}" aria-pressed="${c === ui.draftColor}" data-act="color" data-arg="${c}" aria-label="Farbe ${c}"></button>`).join('')}</div></label>
      <button class="btn primary block" data-act="saveHabit" data-arg="${h ? h.id : ''}" ${full ? 'disabled' : ''}>Speichern</button>
      ${h ? `<div style="height:10px"></div><button class="btn ghost block" data-act="archiveHabit" data-arg="${h.id}">${h.archived ? 'Wieder aktivieren' : 'Archivieren'}</button>
      <div style="height:10px"></div><button class="btn danger block" data-act="deleteHabit" data-arg="${h.id}" ${bound ? 'disabled' : ''}>Löschen</button>
      ${bound ? '<p class="faint small" style="margin:8px 4px">Löschen ist während der Bindung nicht möglich.</p>' : ''}` : ''}`;
  }

  // ===== TRAINING =====
  function viewTraining() {
    const d = today(), y = d.slice(0, 4);
    const pauses = S.pauses.filter(p => !p.to || p.to >= d);
    const nEx = S.exercises.filter(e => C.exHistory(S, e.id).length).length;
    const ts = setting('trainStart', 'ask');
    const startBtn = ts === 'ask' ? '<button class="btn primary block xl" data-act="sheet" data-arg="startTraining">Einheit starten</button>'
      : `<div class="row" style="gap:10px"><button class="btn primary xl grow" data-act="startTraining" data-arg="${ts}:">Einheit starten · ${ts === 'repeat' ? 'wie zuletzt' : 'leer'}</button><button class="iconbtn" style="width:56px;height:56px;flex:none" data-act="sheet" data-arg="startTraining" aria-label="Andere Startmöglichkeiten">${MORE}</button></div>`;
    let out = `<div class="ph"><h1>Training</h1><div class="meta"><span class="pill num">${C.units(S, `${y}-01-01`, d).length} in ${y}</span></div></div>
      ${rotCard() || startBtn}
      <div class="quad" style="margin:10px 0 0"><button class="card tilebtn act" data-act="sheet" data-arg="quick"><span class="tile-emo" style="--hc:var(--sage)">🏃</span><b>Kurz / anderes</b><span class="faint small">eintragen</span></button>
      <button class="card tilebtn act" data-act="open" data-arg="stats"><span class="tile-emo" style="--hc:#E3B66F">📊</span><b>Statistik</b><span class="faint small num">${MONTHS[Number(d.slice(5, 7)) - 1]}</span></button>
      <button class="card tilebtn act" data-act="open" data-arg="progress"><span class="tile-emo" style="--hc:var(--umber)">📈</span><b>Fortschritt</b><span class="faint small num">${nEx} mit Verlauf</span></button>
      <button class="card tilebtn act" data-act="open" data-arg="exercises"><span class="tile-emo" style="--hc:#7FA6D6">🏋️</span><b>Übungen</b><span class="faint small num">${S.exercises.length} · ${C.CATALOG.length} im Katalog</span></button></div>`;
    for (const p of pauses) out += `<div class="notice row"><span class="grow">${esc(p.cat)} pausiert seit ${dNum(p.from).slice(0, 6)}</span><button class="btn sm ghost" data-act="endPause" data-arg="${p.id}">Beenden</button></div>`;
    const list = [...S.sessions].sort((a, b) => (b.date + C.pad(b.num || 0)).localeCompare(a.date + C.pad(a.num || 0)));
    let month = '', rows = '';
    const flush = () => { if (rows) out += `<div class="wlist">${rows}</div>`; rows = ''; };
    for (const s of list.slice(0, ui.trainMore ? 9999 : 40)) {
      const m = s.date.slice(0, 7);
      if (m !== month) { flush(); month = m; out += `<div class="lbl mon">${MONTHS[Number(m.slice(5)) - 1]} ${m.slice(0, 4)}</div>`; }
      const day = dShort(s.date).slice(0, 9);
      if (s.kind === 'move') {
        rows += `<button class="srow" data-act="open" data-arg="move:${s.id}"><span class="sn mv">${/spazier|wander/i.test(s.activity) ? '🚶' : '🏃'}</span><span class="grow"><b>${day}</b><span class="cats">${esc(s.activity)} · ${s.min} Min.${C.isUnit(s) ? ' · Einheit' : s.min >= 60 ? ' · zählt' : ''}</span></span><span class="chev">›</span></button>`;
      } else {
        const cats = catNames().filter(c => s.items.some(i => (C.exById(S, i.ex) || {}).cat === c));
        rows += `<button class="srow" data-act="open" data-arg="session:${s.id}"><span class="sn num">${s.num}</span><span class="grow"><b>${day}</b>${s.done ? '' : ' <span class="pill due">läuft</span>'}${s.done && s.date >= C.UNIT.from ? ` <span class="ukind ${C.isUnit(s) ? 'ok' : ''}">${C.isUnit(s) ? TREE : BUSH}</span>` : ''}<span class="cats">${cats.length ? cats.map(c => `<span class="ct"><i style="--c:${catCol(c)}"></i>${c}</span>`).join('') : 'noch leer'}</span></span><span class="chev">›</span></button>`;
      }
    }
    flush();
    if (list.length > 40 && !ui.trainMore) out += `<button class="linkbtn" data-act="trainMore">Alle ${list.length} Einträge ›</button>`;
    if (!list.length) out += `<p class="muted">Noch keine Einheiten.</p>`;
    return out;
  }
  const FIELDS = {
    weight: [['w', 'kg'], ['r', 'Wdh.']], assist: [['w', 'Hilfe kg'], ['r', 'Wdh.']], reps: [['r', 'Wdh.']],
    time: [['s', 'Sek.']], wtime: [['w', 'kg'], ['s', 'Sek.']], cardio: [['min', 'Min.'], ['kmh', 'km/h'], ['incl', 'Steig.'], ['km', 'km']], sled: [['w', 'kg'], ['m', 'Meter']]
  };
  function screenSession({ id }) {
    const s = S.sessions.find(x => x.id === id); if (!s) return header('Nicht gefunden');
    const t = s.tpl ? C.tplOf(S, s.tpl) : null, title = s.tpl ? `${esc(t ? tplLabel(t) : s.tplName || 'Vorlage')}<span class="faint small num" style="display:block;font-weight:500">Einheit ${s.num}</span>` : `Einheit ${s.num}`;
    let out = header(title, s.done ? '' : `<button class="btn sm primary" data-act="finish" data-arg="${s.id}">Fertig</button>`);
    const dur = C.sessDur(s), durTxt = s.done ? (dur === null ? 'Dauer unbekannt' : `Dauer ${fmtDur(dur)}`) : s.startedAt ? `läuft seit ${s.startedAt.slice(11, 16)}` : s.date < today() ? 'nachgetragen · ohne Dauer' : 'Start beim ersten Satz';
    out += `<label class="f"><span>Datum</span><input type="date" value="${s.date}" data-change="sessDate" data-arg="${s.id}"></label><p class="faint small num" style="margin:-6px 4px 12px">${durTxt}</p>`;
    if (s.done && s.date >= C.UNIT.from) out += unitEdit(s);
    s.items.forEach((it, idx) => { out += exCard(s, it, idx); });
    out += `<button class="btn block" data-act="sheet" data-arg="picker:${s.id}">Übung hinzufügen</button>
      <label class="f" style="margin-top:16px"><span>Notiz zur Einheit</span><textarea data-input="sessNote" data-arg="${s.id}" placeholder="Wie lief es?">${esc(s.note || '')}</textarea></label>
      ${s.done ? (s.items.length ? `<button class="btn block" data-act="sheet" data-arg="tplSave:${s.id}">Als Vorlage speichern</button><div style="height:10px"></div>` : '') : `<button class="btn primary block" data-act="finish" data-arg="${s.id}">Einheit abschließen</button><div style="height:10px"></div>`}
      <button class="btn danger block" data-act="deleteSession" data-arg="${s.id}">Einheit löschen</button>`;
    return out;
  }
  const unitEdit = s => { const ok = C.isUnit(s), m = C.unitMins(s); return `<div class="card uedit"><div class="uout ${ok ? 'ok' : ''}">${ok ? TREE : BUSH}<b>${ok ? 'zählt als Einheit' : 'kurze Einheit'}</b><span>ab ${C.UNIT.min} Min. und geschwitzt</span></div>
    <div class="row"><label class="f grow" style="margin:0"><span>Minuten</span><input type="text" inputmode="numeric" value="${m || ''}" data-change="sessUnit" data-arg="${s.id}:min"></label><label class="usw2"><span>Geschwitzt</span><input type="checkbox" class="sw" ${s.sweat ? 'checked' : ''} data-change="sessUnit" data-arg="${s.id}:sweat" aria-label="Geschwitzt"></label></div></div>`; };
  function exCard(s, it, idx) {
    const ex = C.exById(S, it.ex) || { name: 'Unbekannte Übung', type: 'weight', cat: '' };
    const run = !s.done, fromTpl = it.ti !== undefined && it.ti !== null;
    if (it.skip) return `<div class="ex skipped"><div class="row"><span class="grow" style="min-width:0"><b>${esc(ex.name)}</b><span class="faint small" style="display:block">Ausgelassen</span></span><button class="btn sm" data-act="unskipItem" data-arg="${s.id}:${idx}">Rückgängig</button></div></div>`;
    const ci = C.LOADED[ex.type] ? capInfo(s, it) : null;
    const lastSets = run ? (C.lastItem(S, it.ex, s.id) || { item: { sets: [] } }).item.sets : [];
    const ph = (si, k) => { const x = lastSets[si] || lastSets[lastSets.length - 1]; if (!x || x[k] === null || x[k] === undefined || k === 'w') return ''; return k === 's' ? C.timeInput(x[k], ex.unit) : String(x[k]).replace('.', ','); };
    const paused = C.pauseFor(S, ex.cat, s.date);
    const last = C.lastItem(S, it.ex, s.id);
    const lastTxt = last ? `<span class="faint">${dShort(last.session.date).slice(3, 9)}</span> ${esc(C.setSummary(ex, last.item.sets))}${last.item.note ? ' – ' + esc(last.item.note) : ''}` : 'Zum ersten Mal';
    let body = '';
    if (ex.type === 'done') {
      body = `<label class="check" style="margin:12px 0"><input type="checkbox" ${it.done ? 'checked' : ''} data-change="itemDone" data-arg="${s.id}:${idx}"> Erledigt</label>`;
    } else {
      const timed = ex.type === 'time' || ex.type === 'wtime', mins = timed && ex.unit === 'min';
      const f = (FIELDS[ex.type] || FIELDS.weight).map(([k, l]) => [k, k === 's' && mins ? 'Min.' : l]);
      body = `<div class="sets ${timed ? 'tm' : ''}" style="--cols:${f.length}"><div class="set-head"><span>#</span>${f.map(x => `<span>${x[1]}</span>`).join('')}${timed ? '<span></span>' : ''}<span></span></div>` +
        it.sets.map((st, si) => `<div class="set"><span class="i">${si + 1}</span>${f.map(([k, l]) => `<input type="text" inputmode="${k === 'incl' ? 'text' : 'decimal'}" aria-label="${l} Satz ${si + 1}" value="${st[k] === null || st[k] === undefined ? '' : k === 's' ? esc(C.timeInput(st[k], ex.unit)) : esc(String(ex.type === 'assist' && k === 'w' ? Math.abs(st[k]) : st[k]).replace('.', ','))}"${(st[k] === null || st[k] === undefined) && ph(si, k) ? ` placeholder="${esc(ph(si, k))}"` : ''}${ci && k === 'w' && typeof st.w === 'number' && st.w > ci.lim + 1e-9 ? ' class="over"' : ''} data-input="set" data-arg="${s.id}:${idx}:${si}:${k}">`).join('')}${timed ? swBtn(`${s.id}:${idx}:${si}:s`) : ''}<button class="x" data-act="delSet" data-arg="${s.id}:${idx}:${si}" aria-label="Satz löschen">×</button></div>`).join('') +
        `</div>${capHint(s, idx, ci)}<button class="btn sm" data-act="addSet" data-arg="${s.id}:${idx}">+ Satz</button>`;
    }
    const badges = `${paused ? '<span class="badge pause">pausiert</span> ' : ''}<span class="badge"><i class="cdot" style="--c:${catCol(ex.cat)}"></i>${esc(ex.cat)}</span>`;
    const head = run
      ? `<div class="row" style="align-items:flex-start;gap:6px"><h3 class="grow" style="min-width:0">${esc(ex.name)}${ex.uni ? ' <span class="faint small nw">pro Seite</span>' : ''}</h3><button class="iconbtn sm" data-act="swapItem" data-arg="${s.id}:${idx}" aria-label="${esc(ex.name)} tauschen">${SWAP}</button>${fromTpl ? `<button class="iconbtn sm" data-act="skipItem" data-arg="${s.id}:${idx}" aria-label="${esc(ex.name)} auslassen">${SKIP}</button>` : ''}</div>
        <div class="row between" style="gap:8px;align-items:flex-start"><p class="last" style="min-width:0">${lastTxt}</p><span style="flex:none;margin-top:4px">${badges}</span></div>`
      : `<div class="row between"><h3>${esc(ex.name)}${ex.uni ? ' <span class="faint small nw">pro Seite</span>' : ''}</h3><span>${badges}</span></div><p class="last">${lastTxt}</p>`;
    return `<div class="ex ${paused ? 'paused' : ''}">${head}${it.tnote ? `<p class="tnote">${PIN}<span>${esc(it.tnote)}</span></p>` : ''}${progAutoBanner(s, it, idx, ex)}${progBanner(s, it, idx, ex)}${body}
      <input type="text" style="margin-top:10px;min-height:40px;font-size:14px" placeholder="Notiz zur Übung" value="${esc(it.note || '')}" data-input="itemNote" data-arg="${s.id}:${idx}">
      <div class="ex-acts"><span class="grp">${last ? `<button class="btn sm ghost rd" data-act="open" data-arg="exStats:${it.ex}" aria-label="Verlauf" title="Verlauf">${HIST}</button>` : ''}${C.progable(ex) ? `<button class="btn sm ${it.pain ? 'danger' : 'ghost'}" data-act="pain" data-arg="${s.id}:${idx}" aria-pressed="${!!it.pain}">Beschwerden</button>` : ''}</span><span class="grp end"><button class="btn sm ghost rd" data-act="moveItem" data-arg="${s.id}:${idx}:-1" aria-label="Nach oben">↑</button><button class="btn sm ghost rd" data-act="moveItem" data-arg="${s.id}:${idx}:1" aria-label="Nach unten">↓</button><button class="btn sm danger rd" data-act="delItem" data-arg="${s.id}:${idx}" aria-label="Übung entfernen">✕</button></span></div></div>`;
  }
  // ---------- Vorlagen ----------
  const HIST = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h16M6 15l4-5 3 3 5-6"/></svg>';
  const SWAP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>';
  const SKIP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h12M12 6l6 6-6 6M20 5v14"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/></svg>';
  const TPLICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="3"/><path d="M9 9h6M9 13h6"/></svg>';
  const WARN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9 16H3zM12 10v4M12 17v.5"/></svg>';
  const MAX_SETS = 10;
  const tplLabel = t => { const l = C.tplLetter(S, t); return l ? `${l} · ${t.name}` : t.name; };
  const tplBadge = t => { const l = C.tplLetter(S, t); return `<span class="tl">${l || TPLICON}</span>`; };
  const nEx = t => `${t.items.length} ${t.items.length === 1 ? 'Übung' : 'Übungen'}`;
  const nSets = n => `${n} ${n === 1 ? 'Satz' : 'Sätze'}`;
  const tplCats = t => catNames().filter(c => t.items.some(i => (C.exById(S, i.ex) || {}).cat === c));
  const catDots = list => list.length ? `<span class="cats">${list.map(c => `<span class="ct"><i style="--c:${catCol(c)}"></i>${esc(c)}</span>`).join('')}</span>` : '';
  const ck = '<span class="ck">' + CHECK_SM + '</span>';
  // Rotationskarte im Training-Tab (ersetzt „Einheit starten“, solange es eine Rotation gibt)
  function rotCard() {
    const r = C.rotation(S); if (!r) return '';
    const t = r.next, l = C.tplLetter(S, t), last = C.tplLast(S, t.id);
    const chips = r.list.map(x => { const xl = esc(C.tplLetter(S, x)); return r.done.has(x.id) ? `<span class="rchip">${xl}${ck}</span>` : x === t ? `<span class="rchip next">${xl} offen</span>` : `<span class="rchip">${xl}</span>`; }).join('');
    return `<section class="card rot" aria-label="Rotation"><div class="row" style="align-items:flex-start"><div class="grow" style="min-width:0"><div class="lbl">Als Nächstes</div><div class="rot-name">${esc(t.name)}</div><div class="faint small num">${nEx(t)}${last ? ` · zuletzt ${dShort(last).slice(0, 9)}` : ''}</div></div><span class="tl big">${l}</span></div>
      <div class="rchips"><span class="faint small num">Runde ${r.round}</span>${chips}</div>
      <button class="btn primary block xl" data-act="startTpl" data-arg="${t.id}:">${l} starten</button>
      <div class="row" style="gap:10px"><button class="btn ghost grow" data-act="sheet" data-arg="startTraining">Andere oder leer</button><button class="btn ghost grow" data-act="open" data-arg="templates">Vorlagen</button></div></section>`;
  }
  // Startmöglichkeiten im Sheet: Rotation, weitere Vorlagen, wie zuletzt, leer
  function startOptions(date) {
    const r = C.rotation(S), loose = S.templates.filter(t => !t.archived && !t.rot);
    if (!r && !loose.length) return `<button class="btn primary block" data-act="startTraining" data-arg="repeat:${date}">Letzte Einheit wiederholen</button>
      <button class="btn block" data-act="startTraining" data-arg="empty:${date}">Leer starten</button>`;
    const row = (t, next) => {
      const last = C.tplLast(S, t.id), right = next ? '<span class="pill nx">Als Nächstes</span>' : r && r.done.has(t.id) ? `<span class="faint small row num" style="gap:4px">${ck}${last ? dShort(last).slice(0, 9) : ''}</span>` : '';
      return `<button class="tplrow ${next ? 'next' : ''}" data-act="startTpl" data-arg="${t.id}:${date}">${tplBadge(t)}<span class="grow" style="min-width:0"><b>${esc(t.name)}</b><span class="faint small" style="display:block">${nEx(t)}</span></span>${right}</button>`;
    };
    let out = '';
    if (r) out += `<div class="row between lbl-row"><span class="lbl">Rotation</span><span class="faint small num">Runde ${r.round}</span></div>${r.list.map(t => row(t, t === r.next)).join('')}`;
    if (loose.length) out += `<div class="lbl lbl-row">Weitere Vorlagen</div>${loose.map(t => row(t, false)).join('')}`;
    return out + `<div class="row" style="gap:10px;margin-top:8px"><button class="btn grow" data-act="startTraining" data-arg="repeat:${date}">Wie zuletzt</button><button class="btn grow" data-act="startTraining" data-arg="empty:${date}">Leer starten</button></div>`;
  }
  function screenTemplates() {
    const act = S.templates.filter(t => !t.archived), rot = act.filter(t => t.rot), loose = act.filter(t => !t.rot), arch = S.templates.filter(t => t.archived);
    const r = C.rotation(S);
    const row = t => `<div class="srow tplr">${tplBadge(t)}<button class="grow rowbtn" data-act="open" data-arg="tplEdit:${t.id}"><b>${esc(t.name)}</b><span class="faint small" style="display:block">${nEx(t)}</span>${catDots(tplCats(t))}</button><button class="iconbtn sm" data-act="sheet" data-arg="tplMenu:${t.id}" aria-label="Mehr zu ${esc(t.name)}">${MORE}</button></div>`;
    let out = header('Vorlagen', `<button class="btn sm primary" data-act="newTpl">+ Neu</button>`);
    if (rot.length) out += `<div class="row between lbl mon"><span>Rotation · Reihenfolge</span><span class="num">Runde ${r.round}</span></div><div class="wlist">${rot.map(row).join('')}</div>`;
    if (loose.length) out += `<div class="lbl mon">Weitere Vorlagen</div><div class="wlist">${loose.map(row).join('')}</div>`;
    if (!act.length) out += `<p class="muted">Noch keine Vorlagen. Lege eine an oder speichere eine abgeschlossene Einheit als Vorlage.</p>`;
    if (arch.length) out += `<div style="height:16px"></div><button class="btn ghost block" data-act="open" data-arg="tplArchive">Archiviert <span class="badge num">${arch.length}</span> ›</button>`;
    return out;
  }
  function screenTplArchive() {
    const arch = S.templates.filter(t => t.archived);
    let out = header('Archivierte Vorlagen');
    if (!arch.length) return out + '<p class="muted">Keine archivierten Vorlagen.</p>';
    return out + `<div class="wlist">${arch.map(t => `<div class="srow tplr">${tplBadge(t)}<span class="grow"><b>${esc(t.name)}</b><span class="faint small" style="display:block">${nEx(t)}</span></span><button class="iconbtn sm" data-act="sheet" data-arg="tplMenu:${t.id}" aria-label="Mehr zu ${esc(t.name)}">${MORE}</button></div>`).join('')}</div>`;
  }
  function screenTplEdit({ id }) {
    const t = id ? C.tplOf(S, id) : null;
    if (id && !t) return header('Nicht gefunden');
    if (!ui.tplDraft || ui.tplDraft.key !== (id || 'new')) ui.tplDraft = { key: id || 'new', name: t ? t.name : '', rot: t ? !!t.rot : !t, items: t ? t.items.map(x => ({ ...x })) : [] };
    const d = ui.tplDraft, rl = C.rotTemplates(S), inRot = t && t.rot && !t.archived, pos = inRot ? rl.indexOf(t) : rl.length, total = inRot ? rl.length : rl.length + 1;
    let out = header(t ? 'Vorlage' : 'Neue Vorlage', `<button class="btn sm primary" data-act="tplSave" data-arg="${id || ''}">Speichern</button>`);
    out += `<label class="f"><span>Name</span><input type="text" value="${esc(d.name)}" data-input="tplName" placeholder="z. B. Oberkörper Zug" maxlength="40"></label>
      <label class="card row" style="cursor:pointer;padding:12px 16px"><span class="grow"><b>In Rotation</b><span class="faint small num" style="display:block">${d.rot ? `Position ${C.LETTERS[pos] || '?'} von ${total}` : 'nur einzeln startbar'}</span></span><input type="checkbox" class="sw" data-change="tplRot" ${d.rot ? 'checked' : ''} aria-label="In Rotation"></label>
      <div class="row between lbl mon" style="align-items:center"><span class="num">Übungen · ${d.items.length}</span>${infoBtn('tpl')}</div>`;
    d.items.forEach((it, i) => {
      const ex = C.exById(S, it.ex) || { name: 'Unbekannte Übung', cat: '', type: 'weight' };
      const stepper = ex.type === 'done' ? '<span class="stepper muted small" style="padding:0 16px">erledigt</span>'
        : `<div class="stepper"><button data-act="tplSets" data-arg="${i}:-1" aria-label="Ein Satz weniger" ${it.sets <= 1 ? 'disabled' : ''}>−</button><span class="num"><b>${it.sets}</b> <span class="faint small">${it.sets === 1 ? 'Satz' : 'Sätze'}</span></span><button data-act="tplSets" data-arg="${i}:1" aria-label="Ein Satz mehr" ${it.sets >= MAX_SETS ? 'disabled' : ''}>+</button></div>`;
      out += `<div class="ex tpl-it"><div class="row" style="gap:6px"><span class="tn num">${i + 1}</span><span class="grow" style="min-width:0"><b>${esc(ex.name)}</b><span class="faint small" style="display:block"><i class="cdot" style="--c:${catCol(ex.cat)}"></i>${esc(ex.cat)}</span></span>
        <button class="iconbtn sm" data-act="tplItMove" data-arg="${i}:-1" aria-label="Nach oben" ${i === 0 ? 'disabled' : ''}>↑</button><button class="iconbtn sm" data-act="tplItMove" data-arg="${i}:1" aria-label="Nach unten" ${i === d.items.length - 1 ? 'disabled' : ''}>↓</button><button class="iconbtn sm del" data-act="tplItDel" data-arg="${i}" aria-label="Entfernen">✕</button></div>
        <div class="row" style="gap:10px;margin-top:10px">${stepper}<input type="text" class="grow tnote-in" value="${esc(it.note || '')}" placeholder="Notiz" data-input="tplNote" data-arg="${i}" aria-label="Notiz zur Übung" maxlength="80"></div></div>`;
    });
    out += `<button class="btn block" data-act="sheet" data-arg="picker:tpl">Übung hinzufügen</button>`;
    if (t) out += `<div class="row" style="gap:10px;margin-top:10px"><button class="btn ghost grow" data-act="tplDup" data-arg="${t.id}">Duplizieren</button><button class="btn ghost grow" data-act="tplArchive" data-arg="${t.id}">${t.archived ? 'Wiederherstellen' : 'Archivieren'}</button></div>`;
    return out;
  }
  // Vorbefüllen aus der Vorlage: Gewicht aus dem Progressionsvorschlag, sonst aus der letzten Einheit; alles andere bleibt leer.
  // Unberührte Sätze tragen pre und fallen beim Abschluss weg.
  function prefill(s, it, n) {
    const ex = C.exById(S, it.ex);
    delete it.progOk; delete it.progNo; delete it.progAuto;
    if (!ex || ex.type === 'done') { it.sets = []; return; }
    let w = null;
    if (C.LOADED[ex.type]) {
      const sign = ex.type === 'assist' ? -1 : 1, p = C.progFor(S, it.ex, s, it), l = C.lastItem(S, it.ex, s.id), ws = l ? C.workSets(ex, l.item.sets) : null;
      if (p && p.w !== undefined && ['up', 'down', 'back'].includes(p.k)) { w = sign * p.w; it.progAuto = { k: p.k, from: p.from, w: p.w }; it.progOk = p.k; }
      else if (ws && ws.load !== null) w = sign * ws.load;
    }
    it.sets = Array.from({ length: Math.max(1, n) }, () => (w !== null ? { w, pre: 1 } : { pre: 1 }));
  }
  // Beim Abschluss: unberührte vorbefüllte Sätze entfernen; Übungen, die dadurch leer werden, gelten als ausgelassen
  function cleanSession(s) {
    for (const it of s.items) {
      if (!it.sets || !it.sets.some(x => x.pre)) continue;
      it.sets = it.sets.filter(x => !x.pre);
      const ex = C.exById(S, it.ex);
      if (!it.sets.length && it.ti !== undefined && it.ti !== null && ex && ex.type !== 'done') it.skip = true;
    }
  }
  // Hinweis auf zu großen Sprung (10-%-Grenze)
  function capInfo(s, it) {
    if (s.done) return null;
    const lim = C.capLimit(S, it.ex, s); if (lim === null) return null;
    return { lim, over: it.sets.some(x => typeof x.w === 'number' && x.w > lim + 1e-9) };
  }
  const capHint = (s, idx, ci) => ci ? `<div class="caphint" id="cap-${s.id}-${idx}" ${ci.over ? '' : 'hidden'}>${WARN}<span class="grow">Über 10-%-Grenze · max. <b class="num">${C.fmtW(ci.lim)} kg</b></span></div>` : '';
  function changeText(c) {
    const nm = id => esc((C.exById(S, id) || {}).name || 'Übung');
    if (c.k === 'swap') return [`${nm(c.ex)} statt ${nm(c.old)}`, 'getauscht'];
    if (c.k === 'skip') return [`${nm(c.ex)} entfernen`, 'ausgelassen'];
    if (c.k === 'add') return [`${nm(c.ex)} ergänzen`, `hinzugefügt · ${nSets(c.n)}`];
    if (c.k === 'sets') return [`${nm(c.ex)}: ${nSets(c.n)}`, `bisher ${c.old}`];
    return ['Reihenfolge wie heute', 'umgestellt'];
  }
  const CHG_SYM = { swap: '⇄', skip: '−', add: '+', sets: '#', order: '↕' };
  const TPL_SHEETS = {
    tplMenu: ({ sid }) => {
      const t = C.tplOf(S, sid); if (!t) return '<h3>Nicht gefunden</h3><button class="btn ghost block" data-act="closeSheet">Schließen</button>';
      const rl = C.rotTemplates(S), i = rl.indexOf(t), b = (act, l, cls = '', arg = t.id) => `<button class="btn block ${cls}" data-act="${act}" data-arg="${arg}">${l}</button>`;
      const main = t.archived ? b('tplArchive', 'Wiederherstellen')
        : b('tplDup', 'Duplizieren') + b('tplRot', t.rot ? 'Aus Rotation nehmen' : 'In Rotation aufnehmen')
          + (t.rot && i > 0 ? b('tplMove', 'Früher in der Rotation', '', `${t.id}:-1`) : '') + (t.rot && i < rl.length - 1 ? b('tplMove', 'Später in der Rotation', '', `${t.id}:1`) : '') + b('tplArchive', 'Archivieren');
      return `<h3>${esc(tplLabel(t))}</h3>${b('tplOpen', 'Bearbeiten')}${main}${b('tplDelete', 'Löschen', 'danger')}<button class="btn ghost block" data-act="closeSheet">Schließen</button>`;
    },
    tplAdjust: ({ sid }) => {
      const s = S.sessions.find(x => x.id === sid), t = s && C.tplOf(S, s.tpl), L = ui.tplDiffs && ui.tplDiffs.sid === sid ? ui.tplDiffs.list : [];
      if (!s || !t) return `<h3>Gespeichert</h3><button class="btn block" data-act="tplKeep" data-arg="${sid}">OK</button>`;
      const l = C.tplLetter(S, t);
      return `<span class="pill ok">${ck}Einheit ${s.num} gespeichert</span><h3 style="margin:12px 0 2px">${l ? `Vorlage ${l}` : `„${esc(t.name)}“`} anpassen?</h3><p class="faint small num" style="margin:0 0 12px">${L.length} ${L.length === 1 ? 'Abweichung' : 'Abweichungen'}</p>
        <div class="wlist" style="margin:0 0 14px">${L.map((c, i) => { const [a, b] = changeText(c); return `<label class="srow chg"><span class="sym" aria-hidden="true">${CHG_SYM[c.k]}</span><span class="grow" style="min-width:0"><b>${a}</b><span class="faint small" style="display:block">${b}</span></span><input type="checkbox" class="cb" id="chg${i}" ${c.on ? 'checked' : ''}></label>`; }).join('')}</div>
        <button class="btn primary block" data-act="tplApply" data-arg="${sid}">Auswahl in Vorlage übernehmen</button><button class="btn ghost block" data-act="tplKeep" data-arg="${sid}">Vorlage lassen, wie sie ist</button>`;
    },
    tplSave: ({ sid }) => {
      const s = S.sessions.find(x => x.id === sid); if (!s) return '';
      const items = s.items.filter(it => C.exById(S, it.ex)), rl = C.rotTemplates(S), nl = C.LETTERS[rl.length] || '';
      return `<h3 style="margin-bottom:2px">Als Vorlage speichern</h3><p class="faint small num" style="margin:0 0 14px">Aus Einheit ${s.num} · ${dShort(s.date).slice(0, 9)}</p>
        <label class="f"><span>Name</span><input type="text" id="tsName" placeholder="z. B. Ganzkörper kurz" maxlength="40"></label>
        <div class="wlist" style="margin:0 0 14px">${items.map(it => { const ex = C.exById(S, it.ex); return `<div class="r"><span style="min-width:0"><i class="cdot" style="--c:${catCol(ex.cat)}"></i>${esc(ex.name)}</span><span class="faint small num" style="flex:none;margin-left:10px">${ex.type === 'done' ? 'erledigt' : nSets(setsOf(it))}</span></div>`; }).join('')}</div>
        <label class="row between" style="cursor:pointer;margin:0 4px 16px"><span><b>In Rotation aufnehmen</b><span class="faint small" style="display:block">als ${nl}${rl.length ? `, nach ${C.LETTERS[rl.length - 1]}` : ''}</span></span><input type="checkbox" class="sw" id="tsRot" aria-label="In Rotation aufnehmen"></label>
        <button class="btn primary block" data-act="tplFromSession" data-arg="${sid}">Vorlage speichern</button><button class="btn ghost block" data-act="closeSheet">Abbrechen</button>`;
    }
  };
  const setsOf = it => Math.min(MAX_SETS, Math.max(1, (it.sets || []).filter(C.filled).length));
  // Nach Änderungen im Menü: Sheet schließen, sonst neu zeichnen
  const tplDone = () => { if (ui.sheet) closeSheet(); else render(); };
  const TPL_ACTIONS = {
    startTpl: a => { const [id, date] = a.split(':'); newSession('tpl', date || today(), id); },
    newTpl: () => { ui.tplDraft = null; push('tplEdit', { id: null }); },
    tplOpen: a => { ui.tplDraft = null; push('tplEdit', { id: a }); },
    tplSave: a => {
      const d = ui.tplDraft; if (!d) return;
      const name = d.name.trim(); if (!name) return toast('Gib der Vorlage einen Namen.');
      if (!d.items.length) return toast('Füge mindestens eine Übung hinzu.');
      const t = a ? C.tplOf(S, a) : { id: uid('t'), archived: false, created: today() };
      if (!t) return;
      t.name = name; t.rot = d.rot; t.items = d.items.map(x => ({ ex: x.ex, sets: x.sets, note: (x.note || '').trim() }));
      if (!a) S.templates.push(t);
      ui.tplDraft = null; save(); pop(); toast('Vorlage gespeichert');
    },
    tplItMove: a => { const d = ui.tplDraft; if (!d) return; const [i, dir] = a.split(':').map(Number), j = i + dir; if (j < 0 || j >= d.items.length) return; [d.items[i], d.items[j]] = [d.items[j], d.items[i]]; render(); },
    tplItDel: a => { const d = ui.tplDraft; if (!d) return; d.items.splice(Number(a), 1); render(); },
    tplSets: a => { const d = ui.tplDraft; if (!d) return; const [i, dir] = a.split(':').map(Number), it = d.items[i]; if (!it) return; it.sets = Math.max(1, Math.min(MAX_SETS, it.sets + dir)); render(); },
    tplDup: a => {
      const t = C.tplOf(S, a); if (!t) return;
      const c = { id: uid('t'), name: `${t.name} (Kopie)`.slice(0, 40), rot: false, archived: false, created: today(), items: t.items.map(x => ({ ...x })) };
      S.templates.splice(S.templates.indexOf(t) + 1, 0, c); save(); tplDone(); toast(`„${c.name}“ angelegt`);
    },
    tplRot: a => { const t = C.tplOf(S, a); if (!t) return; t.rot = !t.rot; save(); tplDone(); toast(t.rot ? 'In die Rotation aufgenommen' : 'Aus der Rotation genommen'); },
    tplMove: a => {
      const [id, dir] = a.split(':'), rl = C.rotTemplates(S), t = C.tplOf(S, id), i = rl.indexOf(t), o = rl[i + Number(dir)];
      if (!t || !o) return;
      const x = S.templates.indexOf(t), y = S.templates.indexOf(o); [S.templates[x], S.templates[y]] = [S.templates[y], S.templates[x]];
      save(); tplDone();
    },
    tplArchive: a => {
      const t = C.tplOf(S, a); if (!t) return;
      t.archived = !t.archived; if (t.archived) t.rot = false;
      save(); toast(t.archived ? 'Archiviert' : 'Wiederhergestellt');
      if (ui.sheet) closeSheet(); else { ui.tplDraft = null; pop(); }
    },
    tplDelete: a => {
      const t = C.tplOf(S, a); if (!t || !confirm(`Vorlage „${t.name}“ löschen? Bisherige Einheiten bleiben erhalten.`)) return;
      S.templates = S.templates.filter(x => x !== t); save(); closeSheet();
    },
    swapItem: a => {
      const [sid, idx] = a.split(':'), s = S.sessions.find(x => x.id === sid), it = s && s.items[Number(idx)]; if (!it) return;
      const ex = C.exById(S, it.ex) || {};
      ui.f.pick = { q: '', eq: '', mu: ex.muscle && C.MUSCLES[ex.muscle] ? ex.muscle : '', sid, swap: Number(idx) };
      openSheet({ name: 'picker', sid });
    },
    skipItem: a => { const { it } = findSet(a + ':0:x'); if (!it) return; if (ui.sw) stopSw(); it.skipSets = it.sets; it.sets = []; it.skip = true; save(); render(); },
    unskipItem: a => { const { it } = findSet(a + ':0:x'); if (!it) return; it.sets = it.skipSets || []; delete it.skipSets; delete it.skip; save(); render(); },
    progUndo: a => {
      const { it } = findSet(a + ':0:x'); if (!it || !it.progAuto) return;
      const ex = C.exById(S, it.ex), sign = ex && ex.type === 'assist' ? -1 : 1, sug = it.progAuto.w !== undefined ? sign * it.progAuto.w : (it.sets.find(x => typeof x.w === 'number') || {}).w;
      for (const x of it.sets) if (x.w === sug) x.w = sign * it.progAuto.from;
      delete it.progAuto; delete it.progOk; it.progNo = true; save(); render();
    },
    tplApply: a => {
      const s = S.sessions.find(x => x.id === a), L = ui.tplDiffs && ui.tplDiffs.sid === a ? ui.tplDiffs.list : [];
      const sel = L.filter((c, i) => { const el = document.getElementById('chg' + i); return el && el.checked; });
      if (s && sel.length) C.tplApply(S, s, sel);
      ui.tplDiffs = null; ui.sheet = null; save(); history.go(-2);
      toast(s && s.date >= C.UNIT.from ? unitToast(s) : sel.length ? 'Vorlage angepasst' : 'Vorlage unverändert');
    },
    tplKeep: () => { const s = ui.tplDiffs && S.sessions.find(x => x.id === ui.tplDiffs.sid); ui.tplDiffs = null; ui.sheet = null; history.go(-2); if (s) toast(unitToast(s)); },
    tplFromSession: a => {
      const s = S.sessions.find(x => x.id === a); if (!s) return;
      const name = document.getElementById('tsName').value.trim(); if (!name) return toast('Gib der Vorlage einen Namen.');
      const items = s.items.filter(it => C.exById(S, it.ex)).map(it => ({ ex: it.ex, sets: setsOf(it), note: '' }));
      if (!items.length) return toast('Diese Einheit enthält keine Übungen.');
      S.templates.push({ id: uid('t'), name, rot: document.getElementById('tsRot').checked, archived: false, created: today(), items });
      save(); closeSheet(); toast('Vorlage gespeichert');
    },
    sTpl: a => { ui.sTpl = a; render(); }
  };
  // ---------- Progression ----------
  const fmtPerf = (ex, v) => { const k = C.perfKey(ex); return k === 's' ? C.timeTxt(v, ex.unit) : `${C.fmtW(v)} ${C.PERF_UNIT[k]}`; };
  const fmtLoad = (ex, v) => ex.type === 'assist' ? (v === 0 ? 'ohne Hilfe' : `${C.fmtW(v)} kg Hilfe`) : `${C.fmtW(v)} kg`;
  function progAutoBanner(s, it, idx, ex) {
    const p = it.progAuto; if (s.done || !p) return '';
    const cur = p.w !== undefined ? p.w : (it.sets.find(x => typeof x.w === 'number') || {}).w; if (cur === undefined) return '';
    const arrow = p.k === 'up' ? '↑' : p.k === 'down' ? '↓' : 'Wiedereinstieg', unit = ex.type === 'assist' ? ' kg Hilfe' : ' kg';
    return `<div class="prog ${p.k === 'up' ? '' : 'warn'}"><span class="grow">${arrow} <b class="num">${fmtLoad(ex, Math.abs(cur))}</b> vorgeschlagen<span class="faint num"> statt ${C.fmtW(p.from)}</span></span><button class="btn sm ghost" data-act="progUndo" data-arg="${s.id}:${idx}">${C.fmtW(p.from)}${unit} behalten</button></div>`;
  }
  function progBanner(s, it, idx, ex) {
    if (s.done || it.progNo || it.progOk) return '';
    const p = C.progFor(S, it.ex, s, it); if (!p) return '';
    const btns = `<button class="btn sm primary" data-act="progOk" data-arg="${s.id}:${idx}">Übernehmen</button><button class="btn sm ghost" data-act="progNo" data-arg="${s.id}:${idx}">Noch nicht</button>`;
    const was = v => `<span class="faint num"> statt ${C.fmtW(v)}</span>`;
    if (p.k === 'up') return `<div class="prog"><span class="grow">↑ <b class="num">${fmtLoad(ex, p.w)}</b>${was(p.from)}</span>${btns}</div>`;
    if (p.k === 'down') return `<div class="prog warn"><span class="grow">↓ <b class="num">${fmtLoad(ex, p.w)}</b>${was(p.from)}</span>${btns}</div>`;
    if (p.k === 'goal') return `<div class="prog"><span class="grow">Ziel ↑ <b class="num">${fmtPerf(ex, p.hi)}</b><span class="faint num"> statt ${fmtPerf(ex, p.from)}</span></span>${btns}</div>`;
    if (p.k === 'back') return p.w !== undefined
      ? `<div class="prog warn"><span class="grow">Wiedereinstieg <b class="num">${fmtLoad(ex, p.w)}</b>${was(p.from)}</span>${btns}</div>`
      : `<div class="prog warn"><span class="grow">Wiedereinstieg · Ziel ca. <b class="num">${fmtPerf(ex, p.hi)}</b></span><button class="btn sm ghost" data-act="progNo" data-arg="${s.id}:${idx}">OK</button></div>`;
    if (p.k === 'pain') return `<p class="faint small num" style="margin:6px 0 0">Beschwerden · keine Steigerung bis ${dNum(p.until).slice(0, 6)}</p>`;
    return '';
  }
  // Kurzstand für Übung und Verlauf
  function progStatus(ex) {
    const p = C.progFor(S, ex.id, { id: null, date: today() }); if (!p) return '';
    const at = v => dNum(v).slice(0, 6);
    if (p.k === 'up' || p.k === 'down') return `${p.k === 'up' ? '↑' : '↓'} ${fmtLoad(ex, p.w)} in der nächsten Einheit`;
    if (p.k === 'goal') return `Ziel ↑ ${fmtPerf(ex, p.hi)} in der nächsten Einheit`;
    if (p.k === 'back') return p.w !== undefined ? `Wiedereinstieg mit ${fmtLoad(ex, p.w)}` : `Wiedereinstieg, Ziel ca. ${fmtPerf(ex, p.hi)}`;
    if (p.k === 'pain') return `Beschwerden · gesperrt bis ${at(p.until)}`;
    if (p.k === 'pause') return 'Kategorie pausiert';
    if (p.k === 'once') return `Nächste Steigerung frühestens ${at(p.until)}`;
    if (p.need === undefined) return `${p.have}/${p.n} Einheiten`;
    return `${p.have}/${p.n} Einheiten mit ${fmtPerf(ex, p.need)}${p.W !== undefined && p.W !== null ? ` · ${fmtLoad(ex, p.W)}` : ''}`;
  }
  function progFields(e) {
    const c = C.progCfg(S, e), pk = C.perfKey(e), loaded = !!C.LOADED[e.type], unit = C.PERF_UNIT[pk];
    const tv = v => pk === 's' ? C.timeInput(v, e.unit) : C.fmtW(v), su = loaded ? 'kg' : pk === 's' && e.unit === 'min' ? 'Min.' : unit, vu = pk === 's' && e.unit === 'min' ? 'Min.' : unit;
    const inp = (id, l, v, mode = 'decimal') => `<label class="f"><span>${l}</span><input type="text" inputmode="${mode}" id="${id}" value="${esc(v)}"></label>`;
    const src = c.src === 'abg' ? 'aus deinen Einheiten abgeleitet' : c.src === 'std' ? 'Standard, wird aus deinen Einheiten abgeleitet' : '';
    const stat = e.id && C.exHistory(S, e.id).length ? progStatus(e) : '';
    return `<div class="lbl mon row between" style="align-items:center"><span>Progression</span>${infoBtn('prog')}</div>
      <div class="card"><label class="row between" style="cursor:pointer;margin:0 0 12px"><b>Steigerung vorschlagen</b><input type="checkbox" class="sw" id="pOn" ${c.on ? 'checked' : ''}></label>
      ${stat ? `<p class="faint small num" style="margin:-4px 0 12px">${esc(stat)}</p>` : ''}
      <div class="fields">${loaded ? inp('pLo', `Untergrenze (${vu})`, tv(c.lo)) : ''}${inp('pHi', loaded ? `Obergrenze (${vu})` : `Ziel (${vu})`, tv(c.hi))}
      ${inp('pStep', `Schritt (${su})`, pk === 's' && !loaded ? C.timeInput(c.step, e.unit) : C.fmtW(c.step))}${inp('pN', 'Einheiten', c.n, 'numeric')}${inp('pDays', 'innerhalb von Tagen', c.days, 'numeric')}</div>
      ${src ? `<p class="faint small" style="margin:2px 0 0">Bereich: ${src}</p>` : ''}</div>`;
  }
  // Werte aus dem Formular übernehmen; liefert eine Fehlermeldung oder null
  function readProg(e, oldType) {
    const g = id => document.getElementById(id);
    if (!g('pOn') || !C.progable(e)) return null;
    if (oldType && oldType !== e.type) { delete e.prog; return null; }
    const old = C.progCfg(S, e), pk = C.perfKey(e), loaded = !!C.LOADED[e.type];
    const rd = (id, t) => { const el = g(id); if (!el) return null; return t ? C.parseTime(el.value, e.unit) : C.num(el.value); };
    const hi = rd('pHi', pk === 's'), lo = loaded ? rd('pLo', pk === 's') : (hi === null ? null : Math.max(0, hi - (old.hi - old.lo)));
    const step = rd('pStep', pk === 's' && !loaded), n = rd('pN'), days = rd('pDays');
    if (!(hi > 0) || lo === null || lo < 0 || lo > hi || !(step > 0) || !Number.isInteger(n) || n < 2 || n > 12 || !Number.isInteger(days) || days < 7 || days > 120) return 'Prüfe die Werte unter Progression (Einheiten 2–12, Tage 7–120).';
    const P = { ...(e.prog || {}) }, on = g('pOn').checked;
    if (on !== C.progDefaultOn(e)) P.on = on; else delete P.on;
    if (hi !== old.hi || lo !== old.lo) { P.lo = lo; P.hi = hi; P.src = 'user'; }
    if (step !== old.step) P.step = step;
    if (n !== old.n) P.n = n;
    if (days !== old.days) P.days = days;
    e.prog = P;
    return null;
  }
  // Stoppuhr für Zeit-Sätze: läuft über Zeitstempel weiter, auch wenn der Bildschirm kurz ausgeht
  const PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  const clock = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const swSec = () => ui.sw ? Math.floor((Date.now() - ui.sw.t0) / 1000) : 0;
  const swBtn = key => { const run = ui.sw && ui.sw.key === key; return `<button class="swt ${run ? 'run' : ''}" data-act="stopwatch" data-arg="${key}" aria-label="${run ? 'Stoppuhr anhalten und eintragen' : 'Stoppuhr starten'}">${run ? `<span class="num swrun">${clock(swSec())}</span>` : PLAY}</button>`; };
  function stopSw() {
    clearInterval(ui.swTimer); ui.swTimer = null; ui.sw = null;
    if (ui.wake) { ui.wake.release().catch(() => {}); ui.wake = null; }
  }
  function startSw(key) {
    stopSw(); ui.sw = { key, t0: Date.now() };
    ui.swTimer = setInterval(() => document.querySelectorAll('.swrun').forEach(el => { el.textContent = clock(swSec()); }), 250);
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { ui.wake = l; }).catch(() => {}); } catch (e) {}
  }
  function screenMove({ id }) {
    const m = S.sessions.find(x => x.id === id); if (!m) return header('Nicht gefunden');
    return `${header('Bewegung')}
      <label class="f"><span>Datum</span><input type="date" value="${m.date}" data-change="moveField" data-arg="${m.id}:date"></label>
      <label class="f"><span>Aktivität</span><input type="text" value="${esc(m.activity)}" list="acts" data-input="moveField" data-arg="${m.id}:activity" placeholder="Spaziergang"></label>
      <datalist id="acts"><option>Spaziergang</option><option>Wandern</option><option>Radfahren</option><option>Schwimmen</option></datalist>
      ${m.date >= C.UNIT.from ? unitEdit(m) : `<label class="f"><span>Minuten (ab 60 zählt es für Sport)</span><input type="text" inputmode="numeric" value="${m.min || ''}" data-input="moveField" data-arg="${m.id}:min"></label>`}
      <label class="f"><span>Notiz</span><input type="text" value="${esc(m.note || '')}" data-input="moveField" data-arg="${m.id}:note"></label>
      <button class="btn primary block" data-act="back">Fertig</button><div style="height:10px"></div>
      <button class="btn danger block" data-act="deleteSession" data-arg="${m.id}">Löschen</button>`;
  }
  // ---------- Übungen finden ----------
  const MUSCLE_FILTER = ['brust', 'ruecken', 'trapez', 'schultern', 'bizeps', 'trizeps', 'unterarme', 'bauch', 'ur', 'gesaess', 'quad', 'beinbeuger', 'waden', 'ausdauer', 'mobil'];
  const STAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  function equipOn() { const v = setting('equipOn', null); return Array.isArray(v) ? v : Object.keys(C.EQUIP).filter(k => !C.EQUIP_OFF.includes(k)); }
  function usage() {
    const m = new Map();
    for (const s of S.sessions) if (s.kind === 'training') for (const it of s.items || []) { const u = m.get(it.ex) || { n: 0, last: '' }; u.n++; if (s.date > u.last) u.last = s.date; m.set(it.ex, u); }
    return m;
  }
  const exSub = e => [C.MUSCLES[e.muscle], e.equip && e.equip !== 'sonst' && !/\(/.test(e.name) ? C.EQUIP[e.equip] : ''].filter(Boolean).join(' · ');
  function sortEx(list, u) {
    const by = setting('exSort', 'name'), nm = (a, b) => a.name.localeCompare(b.name, 'de');
    if (by === 'freq') return list.sort((a, b) => ((u.get(b.id) || {}).n || 0) - ((u.get(a.id) || {}).n || 0) || nm(a, b));
    if (by === 'recent') return list.sort((a, b) => ((u.get(b.id) || {}).last || '').localeCompare((u.get(a.id) || {}).last || '') || nm(a, b));
    return list.sort(nm);
  }
  function filterBar(ctx) {
    const f = ui.f[ctx], on = equipOn();
    const chip = (kind, k, l) => `<button class="chip" aria-pressed="${f[kind] === k}" data-act="exFilter" data-arg="${ctx}:${kind}:${k}">${l}</button>`;
    return `<input type="search" class="search" placeholder="Übung suchen, z. B. BP oder Kurzhantel" value="${esc(f.q)}" data-input="exSearch" data-arg="${ctx}" aria-label="Übung suchen" autocomplete="off">
      <div class="chips" role="group" aria-label="Gerät">${chip('eq', '', 'Alle Geräte')}${Object.keys(C.EQUIP).filter(k => on.includes(k)).map(k => chip('eq', k, C.EQUIP[k])).join('')}</div>
      <div class="chips" role="group" aria-label="Muskelgruppe">${chip('mu', '', 'Alle Muskeln')}${MUSCLE_FILTER.map(k => chip('mu', k, C.MUSCLES[k])).join('')}</div>`;
  }
  function exListBody(ctx) {
    const f = ui.f[ctx], u = usage(), on = equipOn(), sid = f.sid;
    const ok = e => C.matches(e, f.q) && (!f.eq || e.equip === f.eq) && (!f.mu || e.muscle === f.mu);
    const pausedTag = e => C.pauseFor(S, e.cat, sid ? (S.sessions.find(x => x.id === sid) || {}).date : today()) ? ' <span class="badge pause">pausiert</span>' : '';
    const txt = (name, sub) => `<span class="pk"><span>${name}</span>${sub ? `<span class="faint small">${sub}</span>` : ''}</span>`;
    const own = e => ctx === 'pick'
      ? `<button class="pick" data-act="addItem" data-arg="${sid}:${e.id}">${txt(esc(e.name) + pausedTag(e), esc(exSub(e)))}<span class="faint">+</span></button>`
      : `<div class="pick exrow"><button class="star ${e.fav ? 'on' : ''}" data-act="fav" data-arg="${e.id}" aria-label="${esc(e.name)} als Favorit" aria-pressed="${!!e.fav}">${STAR}</button><button class="grow rowbtn" data-act="open" data-arg="exEdit:${e.id}">${txt(esc(e.name), esc([exSub(e), C.TYPES[e.type]].filter(Boolean).join(' · ')) + ((u.get(e.id) || {}).n ? ` · <span class="num">${u.get(e.id).n}×</span>` : ''))}</button></div>`;
    const cat = k => `<button class="pick cat" data-act="${ctx === 'pick' ? 'addItem' : 'adoptEx'}" data-arg="${ctx === 'pick' ? sid + ':cat~' : ''}${k.key}">${txt(esc(k.name), esc([C.MUSCLES[k.muscle], C.TYPES[k.type]].filter(Boolean).join(' · ')))}<span class="tag">${ctx === 'pick' ? '+ Katalog' : 'Übernehmen'}</span></button>`;
    const sec = (l, html) => html ? `<h2 class="exh">${l}</h2>${html}` : '';
    if (!f.q && !f.eq && !f.mu) {
      const favs = S.exercises.filter(e => e.fav).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      const recent = ctx === 'pick' ? [...u.entries()].filter(([id]) => C.exById(S, id)).sort((a, b) => b[1].last.localeCompare(a[1].last)).slice(0, 6).map(([id]) => C.exById(S, id)) : [];
      let out = sec('★ Favoriten', favs.map(own).join('')) + sec('Zuletzt', recent.map(own).join(''));
      if (setting('exGroup', 'cat') === 'muscle') {
        for (const m of [...MUSCLE_FILTER, 'ganz']) out += sec(C.MUSCLES[m], sortEx(S.exercises.filter(e => e.muscle === m), u).map(own).join(''));
        out += sec('Ohne Muskelgruppe', sortEx(S.exercises.filter(e => !C.MUSCLES[e.muscle]), u).map(own).join(''));
      } else for (const c of catNames()) out += sec(c + (C.pauseFor(S, c) ? ' <span class="badge pause">pausiert</span>' : ''), sortEx(S.exercises.filter(e => e.cat === c), u).map(own).join(''));
      const nCat = C.CATALOG.filter(k => !C.adoptedRef(S, k) && on.includes(k.equip)).length;
      return out + `<p class="faint small hint">Suche oder Filter zeigen auch die ${nCat} Katalogübungen.</p>`;
    }
    const mine = sortEx(S.exercises.filter(ok), u), more = C.CATALOG.filter(k => !C.adoptedRef(S, k) && on.includes(k.equip) && ok(k)).sort((a, b) => a.name.localeCompare(b.name, 'de'));
    if (!mine.length && !more.length) return `<p class="muted hint">Nichts gefunden.${f.eq || f.mu ? ' Filter lockern?' : ''}</p>`;
    return sec(`Deine Übungen · ${mine.length}`, mine.map(own).join('')) + sec(`Aus dem Katalog · ${more.length}`, more.map(cat).join(''));
  }
  function screenExercises() {
    const seg = (key, def, opts) => `<div class="seg wide">${opts.map(([k, l]) => `<button aria-pressed="${setting(key, def) === k}" data-act="exView" data-arg="${key}:${k}">${l}</button>`).join('')}</div>`;
    return header('Übungen', `<button class="iconbtn" data-act="open" data-arg="equip" aria-label="Geräte">⚙︎</button>`) + `<button class="btn primary block" data-act="open" data-arg="exEdit">Eigene Übung anlegen</button>
      <div style="height:12px"></div>${filterBar('ex')}
      <div class="duo" style="margin:10px 0 0">${seg('exGroup', 'cat', [['cat', 'Kategorie'], ['muscle', 'Muskel']])}${seg('exSort', 'name', [['name', 'A–Z'], ['freq', 'Häufig'], ['recent', 'Zuletzt']])}</div>
      <div id="exl-ex">${exListBody('ex')}</div>`;
  }
  function screenEquip() {
    const on = equipOn(), n = k => C.CATALOG.filter(x => x.equip === k).length;
    return `${header('Geräte')}
      <div class="wlist">${Object.entries(C.EQUIP).map(([k, l]) => `<label class="srow" style="cursor:pointer"><b class="grow">${l}</b><span class="faint small num">${n(k)}</span><input type="checkbox" class="sw" ${on.includes(k) ? 'checked' : ''} data-change="equip" data-arg="${k}" aria-label="${l} anzeigen"></label>`).join('')}</div>
      <p class="faint small" style="margin:12px 4px">Ausgeschaltete Geräte blenden nur Katalogübungen aus. Deine eigenen Übungen bleiben immer sichtbar.</p>`;
  }
  function screenExEdit({ id, sessionId }) {
    const e = id ? C.exById(S, id) : { name: '', cat: 'Beine', type: 'weight', uni: false, equip: 'kh', muscle: '', m2: [], aliases: [] };
    const used = id && S.sessions.some(s => s.items && s.items.some(i => i.ex === id));
    const m2 = e.m2 || [], timed = ['time', 'wtime'].includes(e.type);
    return `${header(id ? 'Übung bearbeiten' : 'Neue Übung')}
      <label class="f"><span>Name</span><input type="text" id="eName" value="${esc(e.name)}" placeholder="Bewegung Variante (Gerät)"></label>
      <div class="fields"><label class="f"><span>Kategorie</span><select id="eCat">${catNames().map(c => `<option ${c === e.cat ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
      <label class="f"><span>Messart</span><select id="eType" data-change="exTypeShow">${Object.entries(C.TYPES).map(([k, v]) => `<option value="${k}" ${k === e.type ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div>
      <div id="eUnitWrap" ${timed ? '' : 'hidden'}><label class="f"><span>Zeit in</span><select id="eUnit"><option value="s" ${e.unit !== 'min' ? 'selected' : ''}>Sekunden</option><option value="min" ${e.unit === 'min' ? 'selected' : ''}>Minuten (1,5 oder 1:30)</option></select></label></div>
      <div class="fields"><label class="f"><span>Muskelgruppe</span><select id="eMuscle"><option value="">–</option>${[...MUSCLE_FILTER, 'ganz'].map(k => `<option value="${k}" ${k === e.muscle ? 'selected' : ''}>${C.MUSCLES[k]}</option>`).join('')}</select></label>
      <label class="f"><span>Gerät</span><select id="eEquip">${Object.entries(C.EQUIP).map(([k, v]) => `<option value="${k}" ${k === e.equip ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div>
      <div class="f"><span>Nebenmuskeln <span class="faint">(zählen in der Statistik halb)</span></span><div class="chips wrap">${MUSCLE_FILTER.filter(k => !['ausdauer', 'mobil'].includes(k)).map(k => `<label class="chip"><input type="checkbox" name="eM2" value="${k}" ${m2.includes(k) ? 'checked' : ''}>${C.MUSCLES[k]}</label>`).join('')}</div></div>
      <label class="f"><span>Suchbegriffe <span class="faint">(mit Komma)</span></span><input type="text" id="eAlias" value="${esc((e.aliases || []).join(', '))}" placeholder="BP, Bench"></label>
      <label class="check" style="margin:0 0 10px"><input type="checkbox" id="eUni" ${e.uni ? 'checked' : ''}> Einseitig (Gewicht pro Hantel, Wdh. pro Seite)</label>
      <label class="check" style="margin:0 0 18px"><input type="checkbox" id="eFav" ${e.fav ? 'checked' : ''}> Favorit</label>
      ${C.progable(e) ? progFields(e) : ''}
      <button class="btn primary block" data-act="saveEx" data-arg="${id || ''}:${sessionId || ''}">Speichern</button>
      ${id && !used ? `<div style="height:10px"></div><button class="btn danger block" data-act="deleteEx" data-arg="${id}">Löschen</button>` : ''}
      ${used ? '<p class="faint small">Diese Übung kommt in Einheiten vor und kann deshalb nicht gelöscht werden.</p>' : ''}`;
  }
  function screenPauses() {
    const d = today();
    let out = header('Pausen', infoBtn('pauses'));
    for (const p of [...S.pauses].reverse()) out += `<div class="card row between"><span><b>${esc(p.cat)}</b><br><span class="muted small">${dNum(p.from)} – ${p.to ? dNum(p.to) : 'offen'}</span></span>${!p.to || p.to >= d ? `<button class="btn sm ghost" data-act="endPause" data-arg="${p.id}">Beenden</button>` : ''}</div>`;
    out += `<h2>Neue Pause</h2><div class="fields"><select id="pCat">${catNames().map(c => `<option>${c}</option>`).join('')}</select><button class="btn primary" data-act="addPause">Pausieren</button></div>`;
    return out;
  }

  // ===== LEISTUNGSENTWICKLUNG =====
  const fmtM = (v, unit) => v === undefined || v === null ? '–' : (unit === 'Sek.' && v >= 120 ? `${C.fmtW(Math.round(v / 6) / 10)} Min.` : `${unit === 'kg' && v >= 100 ? Math.round(v).toLocaleString('de-DE') : C.fmtW(Math.round(v * 10) / 10)} ${unit}`);
  function metricOf(ex) {
    const list = C.METRICS[ex.type] || []; if (!list.length) return null;
    return list.find(m => m[0] === ui.metric[ex.id]) || list[0];
  }
  // Zeit-Kennzahlen in Minuten, wenn die Übung so eingestellt ist
  const inMin = (ex, m) => !!m && m[2] === 'Sek.' && ex.unit === 'min';
  const mUnit = (ex, m) => inMin(ex, m) ? [m[0], m[1], 'Min.', m[3]] : m;
  const mVal = (ex, m, v) => inMin(ex, m) ? v / 60 : v;
  function lineChart(pts, { invert = false, color = '#9C735B', W = 400, H = 200, spark = false } = {}) {
    if (pts.length < 2) return '';
    const L = spark ? 2 : 34, R = spark ? 2 : 8, Tp = spark ? 3 : 10, B = spark ? 3 : 22;
    const vals = pts.map(p => p.v); let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = (hi - lo) * 0.12 || Math.max(1, Math.abs(hi) * 0.1); lo -= pad; hi += pad;
    const a = pts[0].d, b = pts[pts.length - 1].d, span = Math.max(1, C.diffDays(a, b));
    const X = d => L + (W - L - R) * C.diffDays(a, d) / span;
    const Y = v => { const f = (hi - v) / (hi - lo); return Tp + (H - Tp - B) * (invert ? 1 - f : f); };
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.d).toFixed(1)},${Y(p.v).toFixed(1)}`).join('');
    if (spark) return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
    let g = '';
    const step = niceStep((hi - lo) / 4);
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
      const lbl = Math.abs(v) >= 1000 ? `${Math.round(v / 100) / 10}k` : (Math.round(v * 10) / 10).toLocaleString('de-DE');
      g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" style="stroke:var(--grid)"/><text x="${L - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" style="fill:var(--fa)">${lbl}</text>`;
    }
    g += [[a, 'start'], [b, 'end']].map(([d, an]) => `<text x="${X(d)}" y="${H - 6}" font-size="11" style="fill:var(--fa)" text-anchor="${an}">${dNum(d)}</text>`).join('');
    const best = invert ? Math.min(...vals) : Math.max(...vals);
    const dots = pts.map(p => `<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${p.v === best ? 4.5 : 3}" style="fill:${p.v === best ? 'var(--warn)' : color}"/>`).join('');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf">${g}<path d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>${dots}</svg>`;
  }
  function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(x || 1))); const f = x / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; }
  function screenProgress() {
    let out = header('Fortschritt');
    for (const cat of catNames()) {
      const rows = S.exercises.filter(e => e.cat === cat).map(e => ({ e, h: C.exHistory(S, e.id) })).filter(x => x.h.length)
        .sort((a, b) => b.h[b.h.length - 1].d.localeCompare(a.h[a.h.length - 1].d));
      if (!rows.length) continue;
      out += `<h2>${cat}${C.pauseFor(S, cat) ? ' <span class="badge pause">pausiert</span>' : ''}</h2>`;
      for (const { e, h } of rows) {
        const m0 = metricOf(e), m = mUnit(e, m0), pts = m ? h.filter(x => x.v[m[0]] !== undefined).map(x => ({ d: x.d, v: mVal(e, m0, x.v[m[0]]) })) : [];
        const lastV = pts.length ? fmtM(pts[pts.length - 1].v, m[2]) : `${h.length}× erledigt`;
        out += `<button class="pick" data-act="open" data-arg="exStats:${e.id}"><span class="grow" style="min-width:0"><span style="display:block">${esc(e.name)}</span><span class="faint small">${m ? esc(m[1]) + ': ' : ''}${lastV} · ${h.length} Einheiten</span></span>
          <span style="flex:0 0 auto;margin-left:10px">${pts.length >= 2 ? lineChart(pts.slice(-20), { invert: !!m[3], W: 84, H: 30, spark: true }) : ''}</span></button>`;
      }
    }
    return out;
  }
  function screenExStats({ id }) {
    const ex = C.exById(S, id); if (!ex) return header('Nicht gefunden');
    const h = C.exHistory(S, id), m0 = metricOf(ex), m = mUnit(ex, m0), list = C.METRICS[ex.type] || [];
    let out = header(esc(ex.name), infoBtn('ex')) + `<div class="pills" style="margin:0 0 14px"><span class="pill"><i class="cdot" style="--c:${catCol(ex.cat)}"></i>${esc(ex.cat)}</span>${ex.muscle && C.MUSCLES[ex.muscle] ? `<span class="pill">${C.MUSCLES[ex.muscle]}</span>` : ''}<span class="pill">${C.TYPES[ex.type]}</span>${ex.uni ? '<span class="pill">pro Seite</span>' : ''}</div>`;
    if (!h.length) return out + '<p class="muted">Noch keine Einträge.</p>';
    const ps = progStatus(ex); if (ps) out += `<button class="pick" style="margin:0 0 14px" data-act="open" data-arg="exEdit:${ex.id}"><span class="grow small num">${esc(ps)}</span><span class="chev">›</span></button>`;
    if (!m) {
      return out + `<div class="stats"><div class="stat"><b class="num">${h.length}</b><span>Mal erledigt</span></div><div class="stat"><b class="num" style="font-size:18px">${dNum(h[0].d)}</b><span>Erstes Mal</span></div><div class="stat"><b class="num" style="font-size:18px">${dNum(h[h.length - 1].d)}</b><span>Zuletzt</span></div></div>`;
    }
    if (list.length > 1) out += `<div class="seg" style="margin:0 0 12px;flex-wrap:wrap">${list.map(x => `<button aria-pressed="${x[0] === m[0]}" data-act="metric" data-arg="${ex.id}:${x[0]}">${x[1]}</button>`).join('')}</div>`;
    const pts = h.filter(x => x.v[m[0]] !== undefined).map(x => ({ d: x.d, v: mVal(ex, m0, x.v[m[0]]) }));
    if (!pts.length) return out + '<p class="muted">Für diese Kennzahl gibt es noch keine Werte.</p>';
    const inv = !!m[3], first = pts[0], lastP = pts[pts.length - 1];
    const bestP = pts.reduce((a, p) => (inv ? p.v < a.v : p.v > a.v) ? p : a, pts[0]);
    const delta = lastP.v - first.v, better = inv ? delta < 0 : delta > 0;
    out += `<div class="stats"><div class="stat"><b class="num" style="font-size:20px">${fmtM(lastP.v, m[2])}</b><span>Zuletzt · ${dNum(lastP.d)}</span></div>
      <div class="stat"><b class="num" style="font-size:20px;color:var(--warn)">${fmtM(bestP.v, m[2])}</b><span>Bestwert · ${dNum(bestP.d)}</span></div>
      <div class="stat"><b class="num" style="font-size:20px;${delta === 0 ? '' : better ? 'color:var(--sage)' : 'color:var(--danger)'}">${delta > 0 ? '+' : delta < 0 ? '−' : '±'}${fmtM(Math.abs(delta), m[2])}</b><span>Seit ${dNum(first.d)}</span></div></div>`;
    out += pts.length >= 2 ? lineChart(pts, { invert: inv }) : '<p class="muted">Ab zwei Einträgen erscheint hier der Verlauf.</p>';

    if (ex.type === 'weight') {
      const rec = C.repRecords(h);
      if (rec.length) out += `<h2>Bestwerte je Wdh.</h2><table class="t num">${rec.map(r => `<tr><td>${r.r} Wdh.</td><td><b>${C.fmtW(r.w)} kg</b> <span class="faint small">${dNum(r.d)}</span></td></tr>`).join('')}</table>`;
    }
    out += `<h2>Einheiten</h2><table class="t">${h.slice().reverse().slice(0, 30).map(x => `<tr><td class="num">${dShort(x.d)}</td><td class="small">${esc(C.setSummary(ex, x.sets) || 'erledigt')}${x.note ? `<br><span class="faint">${esc(x.note)}</span>` : ''}</td></tr>`).join('')}</table>`;
    return out;
  }

  // ===== TRAININGSSTATISTIK =====
  const SR = { '30T': 30, '3M': 91, '1J': 365, 'Alles': 0 };
  const fmtDur = m => m >= 60 ? `${C.fmtW(Math.round(m / 6) / 10)} Std.` : `${m} Min.`;
  const fmtKg = v => v >= 10000 ? `${C.fmtW(Math.round(v / 100) / 10)} t` : `${Math.round(v).toLocaleString('de-DE')} kg`;
  const SMETRICS = [['n', 'Einheiten', st => st.n, v => String(v)], ['min', 'Dauer', st => st.min, v => v ? fmtDur(v) : '–'], ['vol', 'Volumen', st => st.vol, v => fmtKg(v)], ['sets', 'Sätze', st => st.sets, v => String(v)]];
  function mtiles(st, pv) {
    return `<div class="duo mt">${SMETRICS.map(([k, l, get, f]) => `<div class="mtile"><span>${l}</span><b class="num">${f(get(st))}</b>${pv ? `<em class="num">vorher ${f(get(pv))}</em>` : ''}</div>`).join('')}</div>`;
  }
  function radar(cur, prev, labels = ['Aktuell', 'Vorher']) {
    const W = 340, H = 268, cx = W / 2, cy = H / 2, R = 92, n = cur.length;
    const ang = i => (-60 + i * 60) * Math.PI / 180, pt = (i, r) => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
    const max = Math.max(1e-9, ...cur.map(x => x[1]), ...(prev || []).map(x => x[1]));
    let g = '';
    for (let l = 1; l <= 4; l++) g += `<polygon points="${cur.map((_, i) => pt(i, R * l / 4).map(v => v.toFixed(1)).join(',')).join(' ')}" style="fill:none;stroke:var(--line)"/>`;
    g += cur.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--line)"/>`; }).join('');
    g += cur.map(([l, v], i) => { const [x, y] = pt(i, R + 22), c = Math.cos(ang(i)); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="12" text-anchor="${c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'}" style="fill:var(--mu)">${l}</text>`; }).join('');
    const poly = (arr, col, op) => arr.some(x => x[1] > 0) ? `<polygon points="${arr.map((x, i) => pt(i, R * x[1] / max).map(v => v.toFixed(1)).join(',')).join(' ')}" style="fill:${col};fill-opacity:${op};stroke:${col};stroke-width:2;stroke-linejoin:round"/>` : '';
    const empty = !cur.some(x => x[1] > 0) && !(prev || []).some(x => x[1] > 0);
    return `<svg class="radar" viewBox="0 0 ${W} ${H}" role="img" aria-label="Muskelverteilung: ${cur.map(([l, v]) => `${l} ${C.fmtW(Math.round(v * 10) / 10)}`).join(', ')}">${g}${prev ? poly(prev, 'var(--fa)', .15) : ''}${poly(cur, 'var(--accent)', .3)}${empty ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="13" style="fill:var(--fa)">Noch keine Sätze</text>` : ''}</svg>
      <div class="legend"><span><i style="background:var(--accent)"></i>${labels[0]}</span>${prev ? `<span><i style="background:var(--fa)"></i>${labels[1]}</span>` : ''}</div>`;
  }
  function barChart(vals, labels, sel, fmtv) {
    const W = 400, H = 170, L = 6, R = 6, T = 20, B = 22, n = vals.length, bw = (W - L - R) / n, max = Math.max(1e-9, ...vals);
    let g = `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" style="stroke:var(--line)"/>`;
    vals.forEach((v, i) => {
      const h = (H - T - B) * v / max, x = L + i * bw + bw * .18, w = bw * .64, on = i === sel;
      if (v > 0) g += `<rect x="${x.toFixed(1)}" y="${(H - B - h).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(2, h).toFixed(1)}" rx="4" style="fill:${on ? 'var(--accent)' : 'var(--s3)'}"/>`;
      if (v > 0) g += `<text x="${(x + w / 2).toFixed(1)}" y="${(H - B - h - 5).toFixed(1)}" text-anchor="middle" font-size="10" style="fill:${on ? 'var(--tx)' : 'var(--fa)'}">${fmtv(v)}</text>`;
      g += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="11" style="fill:${on ? 'var(--tx)' : 'var(--fa)'}">${labels[i]}</text>`;
    });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf über ${n} Monate">${g}</svg>`;
  }
  const short = v => v >= 10000 ? `${Math.round(v / 1000)}k` : v >= 1000 ? `${C.fmtW(Math.round(v / 100) / 10)}k` : String(Math.round(v));
  function muscleBars(st, days) {
    const wk = Math.max(1, days / 7), keys = MUSCLE_FILTER.filter(k => !['ausdauer', 'mobil'].includes(k) && st.muscles[k] > 0);
    if (!keys.length) return '<p class="muted">Noch keine Sätze mit Muskelgruppe.</p>';
    const max = Math.max(...keys.map(k => st.muscles[k]));
    return `<div class="mbars">${keys.sort((a, b) => st.muscles[b] - st.muscles[a]).map(k => `<div class="mbar"><span>${C.MUSCLES[k]}</span><i><b style="width:${(100 * st.muscles[k] / max).toFixed(1)}%"></b></i><em class="num">${C.fmtW(Math.round(st.muscles[k] / wk * 10) / 10)}</em></div>`).join('')}</div>`;
  }
  // Statistik nach Vorlage: B = Einheiten aus Vorlage B; Weitere = alle Einheiten außerhalb der Rotation
  function statsState() {
    const f = ui.sTpl; if (!f) return S;
    const rot = new Set(C.rotTemplates(S).map(t => t.id));
    return { ...S, sessions: S.sessions.filter(x => x.kind === 'training' && (f === 'other' ? !rot.has(x.tpl) : x.tpl === f)) };
  }
  function screenStats() {
    const rl = C.rotTemplates(S);
    if (ui.sTpl && ui.sTpl !== 'other' && !rl.some(t => t.id === ui.sTpl)) ui.sTpl = '';
    const SF = statsState(), d = today(), r = ui.sRange, ts = C.trainings(SF).filter(C.counted);
    const first = ts.length ? ts[0].date : d, days = SR[r] || C.diffDays(first, d) + 1;
    const a = SR[r] ? C.addDays(d, -(days - 1)) : first, pa = C.addDays(a, -days), pb = C.addDays(a, -1);
    const st = C.trainStats(SF, a, d), pv = SR[r] ? C.trainStats(SF, pa, pb) : null;
    const best = [...st.ex.entries()].sort((x, y) => y[1].n - x[1].n || y[1].last.localeCompare(x[1].last)).slice(0, 8);
    const recs = C.records(SF).filter(x => x.d >= a && x.d <= d).slice(0, 10);
    const ym = d.slice(0, 7);
    let out = header('Statistik', infoBtn('tstats')) + `<button class="srow card-row" data-act="open" data-arg="month:${ym}"><span class="sn">📅</span><span class="grow"><b>Monatsbericht</b><span class="faint small" style="display:block">${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}</span></span><span class="chev">›</span></button>
      <div class="seg wide rng" style="margin:14px 0 10px">${Object.keys(SR).map(k => `<button aria-pressed="${k === r}" data-act="sRange" data-arg="${k}">${k}</button>`).join('')}</div>
      ${rl.length ? `<div class="chips" role="group" aria-label="Vorlage" style="margin:0 0 10px">${[['', 'Alle', 'Alle Einheiten'], ...rl.map(t => [t.id, C.tplLetter(S, t), tplLabel(t)]), ['other', 'Weitere', 'Weitere Einheiten']].map(([k, l, al]) => `<button class="chip" aria-pressed="${(ui.sTpl || '') === k}" data-act="sTpl" data-arg="${k}" aria-label="${esc(al)}">${esc(l)}</button>`).join('')}</div>` : ''}
      ${mtiles(st, pv)}
      <h2>Muskelverteilung</h2>${radar(C.radarOf(st.muscles), pv ? C.radarOf(pv.muscles) : null)}
      <h2>Sätze pro Woche je Muskel</h2>${muscleBars(st, days)}
      <h2>Hauptübungen</h2>${best.length ? `<div class="wlist">${best.map(([id, u]) => { const e = C.exById(S, id); return `<button class="srow" data-act="open" data-arg="exStats:${id}"><span class="sn num">${u.n}×</span><span class="grow"><b>${esc(e.name)}</b><span class="faint small" style="display:block">zuletzt ${dNum(u.last).slice(0, 6)}</span></span><span class="chev">›</span></button>`; }).join('')}</div>` : '<p class="muted">Noch keine Einheiten im Zeitraum.</p>'}
      <h2>Rekorde</h2>${recs.length ? `<div class="wlist">${recs.map(x => { const e = C.exById(S, x.ex), m = mUnit(e, x.m), v = mVal(e, x.m, x.v), p = mVal(e, x.m, x.prev); return `<button class="srow" data-act="open" data-arg="exStats:${x.ex}"><span class="sn">🏆</span><span class="grow"><b>${esc(e.name)}</b><span class="faint small" style="display:block">${esc(m[1])} · ${dNum(x.d).slice(0, 6)} · vorher ${fmtM(p, m[2])}</span></span><b class="num">${fmtM(v, m[2])}</b></button>`; }).join('')}</div>` : '<p class="muted">Keine neuen Bestwerte im Zeitraum.</p>'}`;
    return out;
  }
  const ymAdd = (ym, n) => { const d = new Date(Number(ym.slice(0, 4)), Number(ym.slice(5)) - 1 + n, 1); return `${d.getFullYear()}-${C.pad(d.getMonth() + 1)}`; };
  const ymRange = ym => [ym + '-01', C.monthEnd(ym + '-01')];
  function screenMonth({ ym }) {
    const d = today(), cur = d.slice(0, 7), mName = ym => MONTHS[Number(ym.slice(5)) - 1];
    const months = Array.from({ length: 12 }, (_, i) => ymAdd(ym, i - 11));
    const stOf = m => { const [a, b] = ymRange(m); return C.trainStats(S, a, b < d ? b : d); };
    const all = months.map(stOf), st = all[11], pv = all[10];
    const sm = SMETRICS.find(x => x[0] === ui.mMetric) || SMETRICS[0];
    const nav = `<button class="iconbtn" data-act="month" data-arg="${ymAdd(ym, -1)}" aria-label="Vormonat">‹</button><button class="iconbtn" data-act="month" data-arg="${ymAdd(ym, 1)}" aria-label="Nächster Monat" ${ym >= cur ? 'disabled' : ''}>›</button>`;
    let out = header(`${mName(ym)}-Bericht`, nav);
    out += `<div class="mhead"><div class="lbl">${mName(ym)} ${ym.slice(0, 4)} · ${sm[1]}</div><div class="hero-num num">${sm[3](sm[2](st))} <span class="faint small" style="font-weight:500">vorher ${sm[3](sm[2](pv))}</span></div></div>
      ${barChart(all.map(sm[2]), months.map(m => mName(m)[0]), 11, sm[0] === 'min' ? v => short(v / 60) + 'h' : sm[0] === 'vol' ? short : v => String(Math.round(v)))}
      <div class="chips" style="margin:6px 0 4px">${SMETRICS.map(([k, l]) => `<button class="chip" aria-pressed="${k === sm[0]}" data-act="mMetric" data-arg="${k}">${l}</button>`).join('')}</div>
      <h2>Zusammenfassung</h2>${mtiles(st, pv)}`;
    // Trainingstagebuch: Kalender und Wochenserie
    const [a, b] = ymRange(ym), end = b < d ? b : d, streak = C.weekStreak(S, end);
    const move = new Set(S.sessions.filter(s => s.kind === 'move' && (s.min || 0) >= 60).map(s => s.date));
    const lead = (C.parseDay(a).getDay() + 6) % 7;
    let cells = Array.from({ length: lead }, () => '<span></span>').join('');
    for (const day of C.dayRange(a, b)) {
      const t = st.days.has(day), mv = move.has(day);
      cells += `<span class="cd ${t ? 'on' : mv ? 'mv' : ''} ${day === d ? 'now' : ''} ${day > d ? 'fut' : ''}">${Number(day.slice(8))}</span>`;
    }
    out += `<h2>Trainingstagebuch</h2><div class="card"><div class="streak"><span class="flame">🔥</span><b class="num">${streak}</b><span>${streak === 1 ? 'Woche' : 'Wochen'} in Folge</span></div>
      <div class="mcal">${WD.map(w => `<span class="wd">${w}</span>`).join('')}${cells}</div>
      <div class="legend"><span><i style="background:var(--accent)"></i>Training</span><span><i style="background:var(--sage);opacity:.5"></i>Bewegung ab 60 Min.</span></div></div>
      <h2>Muskelverteilung</h2>${radar(C.radarOf(st.muscles), C.radarOf(pv.muscles), [`${mName(ym)}`, `${mName(ymAdd(ym, -1))}`])}`;
    return out;
  }

  // ===== GEWICHT =====
  function weightTargets(ws) {
    const t = new Set();
    for (const h of S.habits) if (!h.archived && h.link === 'weightgoal' && h.goal) t.add(h.goal.kg);
    for (const g of S.goals) if (g.type === 'weight' && Number(g.year) >= Number(today().slice(0, 4))) t.add(g.target);
    t.add(88);
    return [...t].filter(k => ws.avg !== null && k < ws.avg).sort((a, b) => b - a);
  }
  function viewGewicht() {
    const d = today(), ws = wStat(d), tr = C.trendAt(S.weights, d), pace = C.paceAt(S.weights, d);
    const fp = measures(), lastFat = fp[fp.length - 1];
    const tp = pace.kgWeek, m = weightModel(ws, tp, d), bmiNow = bmi(tr.kg === null ? ws.avg : tr.kg), st = weightStats(ws, rangeFor(ws), d);
    const fat = lastFat ? `${C.fmt(lastFat.fat)} %${lastFat.est ? ' geschätzt' : ''}` : '';
    // Marken gelten erst als unterschritten, wenn der Trend darunter liegt
    const lines = weightLines(), passed = tr.kg === null ? [] : lines.filter(l => tr.kg < l), next = tr.kg === null ? null : lines.filter(l => l <= tr.kg).sort((x, y) => y - x)[0];
    const chips = !wGoals() ? '' : [m.phase === 1 ? `<span class="chip-b num">${m.left > 0 ? `noch ${C.fmt(m.left)} kg` : (m.rl ? `noch ${m.rl} Wiegetage` : 'Phase-Ziel erreicht')}${m.when ? ' · ' + m.when : ''}</span>` : `<span class="chip-b num">Puffer ${C.fmt(m.buffer)} kg</span>`,
      next !== undefined && next !== null ? `<span class="chip-b num">noch ${C.fmt(tr.kg - next)} kg bis ${C.fmtW(next)}</span>` : '',
      passed.length ? `<span class="chip-b num good">✓ ${C.fmtW(Math.min(...passed))} unterschritten</span>` : ''].join('');
    const wset = new Set(ws.daily.map(x => x.d)), week7 = [...C.dayRange(C.addDays(d, -6), d)].map(x => ({ d: x, on: wset.has(x), l: DAYS[C.parseDay(x).getDay()].slice(0, 2) }));
    const gh = wGoals() ? goalHabit() : null, c = gh ? C.goalCourse(S.weights, gh, d) : null, wd = C.weekdayDiff(S.weights, d);
    const wdName = wd ? DAYS[C.parseDay(wd.d).getDay()] : '';
    const wdTxt = !wd ? '' : wd.d === d ? `gegenüber letztem ${wdName}: ${wd.diff === null ? 'keine Messung' : signed(wd.diff)}` : `${wdName}, ${dNum(wd.d).slice(0, 6)} gegenüber ${wdName} davor: ${wd.diff === null ? 'keine Messung' : signed(wd.diff)}`;
    const paceTxt = c ? courseTxt(c) : tp === null ? 'zu wenig Daten für eine Prognose' : `Aktuell ${kgWeek(tp)}`;
    return `<div class="ph"><h1>Gewicht</h1><div class="meta">${ws.due ? '<span class="pill due">heute offen</span>' : '<span class="pill">heute gewogen</span>'}<button class="info" data-act="sheet" data-arg="infoWeight" aria-label="Erklärung">${INFO}</button></div></div>
      <div class="card hero-n"><div class="lbl">Trend · 7 Tage</div><div class="hero-kg num"><b>${tr.kg === null ? '–' : C.fmt(tr.kg)}</b> ${tr.kg === null ? 'zu wenig Daten' : 'kg'}</div>
      <div class="ring-cap num" style="margin:2px 0 14px">Ø 30 Tage ${C.fmt(ws.avg)} kg</div>
      <div class="wdays" role="img" aria-label="Gewogen an ${week7.filter(x => x.on).length} der letzten 7 Tage">${week7.map(x => `<span class="${x.on ? 'on' : ''} ${x.d === d ? 'now' : ''}"><i>${x.on ? CHECK_SM : ''}</i>${x.l}</span>`).join('')}</div>
      ${wGoals() ? `<div class="mbar big" style="margin-top:16px"><i style="width:${(Math.max(0, Math.min(1, m.phase === 1 ? m.frac || 0 : 1)) * 100).toFixed(1)}%"></i></div><div class="ring-cap num">Ø 30 Tage auf dem Weg zu ${C.fmt(m.phase === 1 ? C.T.p1to3 : C.T.relapse)} kg</div><div class="chips-b">${chips}</div>` : ''}</div>
      <div class="card course"><div class="row between"><span class="lbl">${gh ? `Kurs · ${C.fmtW(gh.goal.kg)} kg bis ${dNum(gh.goal.deadline)}` : 'Tempo · 28 Tage'}</span>${infoBtn('course')}</div>
      <p class="num ${courseCls(c)}" style="margin:6px 0 0;font-weight:600">${paceTxt}</p>
      ${c && c.pace !== null ? `<p class="num muted" style="margin:6px 0 0">Tempo 28 Tage: ${kgWeek(c.pace)}</p>` : ''}
      ${wdTxt ? `<p class="num muted" style="margin:6px 0 0">${wdTxt}</p>` : ''}</div>
      <div class="entry-b"><input type="text" inputmode="decimal" placeholder="Gewicht, kg" id="wKg" aria-label="Gewicht in kg"><button class="iconbtn lg" data-act="toggleWhen" aria-label="Anderer Zeitpunkt">${CLOCK}</button><button class="fab" data-act="addWeight" aria-label="Gewicht speichern">${CHECK}</button></div>
      <input type="datetime-local" id="wWhen" hidden style="margin:-4px 0 12px" value="${C.nowLocal()}">
      <div class="card"><h2 style="margin:0 0 10px">Verlauf</h2>${rangeSeg(rangeFor(ws), 'range')}
      ${chart(ws, d)}</div>
      ${waistCard()}
      <div class="trio"><button class="card tilebtn" data-act="open" data-arg="body"><span class="lbl">Körper</span><b class="num">${bmiNow === null ? '–' : C.fmt(bmiNow)}</b><span class="faint small num">${bmiNow === null ? 'Größe fehlt' : 'BMI'}${fat ? ' · ' + fat : ''}</span></button>
      <button class="card tilebtn" data-act="open" data-arg="wstats"><span class="lbl">Statistik</span><b class="num">${st.dAvg === null ? '–' : signed(st.dAvg)}</b><span class="faint small num">Ø · ${rangeFor(ws)}</span></button>
      <button class="card tilebtn" data-act="open" data-arg="weights"><span class="lbl">Einträge</span><b class="num">${S.weights.length}</b><span class="faint small num">${ws.lastDay ? dShort(ws.lastDay).slice(3, 9) : '–'}</span></button></div>`;
  }
  // Taille: letzter Wert und kleiner Verlauf
  const waists = () => [...S.measurements].filter(m => typeof m.waist === 'number').sort((a, b) => a.t.localeCompare(b.t));
  function waistCard() {
    const w = waists(), last = w[w.length - 1];
    if (!last) return `<button class="card srow" style="width:100%" data-act="open" data-arg="measure"><span class="grow"><b>Taille</b> <span class="faint small">noch keine Messung</span></span><span class="chev">›</span></button>`;
    const first = w[0], pts = w.map(m => ({ d: m.t.slice(0, 10), v: m.waist }));
    return `<button class="card waist" style="width:100%;text-align:left" data-act="open" data-arg="measure"><div class="row between"><span class="lbl">Taille</span><span class="faint small num">${dNum(last.t)}</span></div>
      <div class="row between" style="align-items:flex-end"><b class="big num">${C.fmtW(last.waist)} <span class="unit">cm</span></b>${w.length >= 2 ? `<span class="faint small num">${signed(last.waist - first.waist, ' cm')} seit ${dNum(first.t).slice(0, 6)}</span>` : ''}</div>
      ${w.length >= 2 ? lineChart(pts, { W: 400, H: 120 }) : '<p class="faint small" style="margin:6px 0 0">Ab zwei Messungen erscheint hier der Verlauf.</p>'}</button>`;
  }
  function kfaChart(ms) {
    if (ms.length < 2) return '';
    const W = 400, H = 160, L = 30, R = 10, Tp = 10, B = 22;
    const vals = ms.map(m => m.fat); let lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
    const a = ms[0].t.slice(0, 10), b = ms[ms.length - 1].t.slice(0, 10), span = Math.max(1, C.diffDays(a, b));
    const X = t => L + (W - L - R) * C.diffDays(a, t.slice(0, 10)) / span, Y = v => Tp + (H - Tp - B) * (hi - v) / (hi - lo);
    let g = '';
    for (let v = lo; v <= hi; v += (hi - lo > 6 ? 2 : 1)) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--grid)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" style="fill:var(--fa)">${v}</text>`;
    const line = ms.map((m, i) => `${i ? 'L' : 'M'}${X(m.t).toFixed(1)},${Y(m.fat).toFixed(1)}`).join('');
    const dots = ms.map(m => m.est ? `<circle cx="${X(m.t).toFixed(1)}" cy="${Y(m.fat).toFixed(1)}" r="3" fill="none" style="stroke:var(--fa)" stroke-width="1.2"/>` : `<circle cx="${X(m.t).toFixed(1)}" cy="${Y(m.fat).toFixed(1)}" r="4" style="fill:var(--warn)"/>`).join('');
    const lbl = [ms[0], ms[ms.length - 1]].map((m, i) => `<text x="${X(m.t)}" y="${H - 6}" font-size="11" style="fill:var(--fa)" text-anchor="${i ? 'end' : 'start'}">${dNum(m.t)}</text>`).join('');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="KFA-Verlauf">${g}<path d="${line}" fill="none" style="stroke:var(--warn)" stroke-width="2"/>${dots}${lbl}</svg>`;
  }
  function weightTable(n) {
    const list = [...S.weights].sort((a, b) => b.t.localeCompare(a.t)).slice(0, n);
    return `<table class="t num">${list.map(w => `<tr><td>${dShort(w.t)} <span class="faint small">${w.t.slice(11, 16)}</span>${w.src === 'alt' ? ' <span class="badge">alte App</span>' : ''}${typeof w.fat === 'number' && (w.src !== 'alt' || showAltFat()) ? ` <span class="faint small">${C.fmt(w.fat)} %${w.src === 'alt' ? ' geschätzt (Altdaten)' : ''}</span>` : ''}</td><td><b>${C.fmt(w.kg)}</b> kg <button class="btn sm ghost" style="min-height:30px;padding:2px 8px;margin-left:6px" data-act="delWeight" data-arg="${w.t}:${w.kg}" aria-label="Eintrag löschen">×</button></td></tr>`).join('')}</table>`;
  }
  function chart(ws, d) {
    if (!ws.daily.length) return '<p class="muted">Noch keine Werte.</p>';
    const from = rangeFrom(rangeFor(ws), ws, d);
    // Punkte: jede einzelne Messung (blass); Linie: 7-Tage-Trend, mit Lücken, wo weniger als 3 Messungen im Fenster liegen
    const pts = [...S.weights].filter(w => w.t.slice(0, 10) >= from && w.t.slice(0, 10) <= d).map(w => ({ d: w.t.slice(0, 10), kg: w.kg }));
    const avg = C.trendSeries(S.weights, from < ws.daily[0].d ? ws.daily[0].d : from, d);
    const trNow = C.trendAt(S.weights, d).kg;
    // Soll-Linie der Gewichtsziel-Gewohnheit und 30-Tage-Ø (danach wird gewertet), beide ab Beginn der Linie
    const gh = showSoll() ? goalHabit() : null, gl = gh ? C.goalLine(S.weights, gh, d) : null;
    const sFrom = gl ? (gl.d > from ? gl.d : from) : null, soll = [], a30 = [];
    if (gl && sFrom <= d) {
      const sAt = day => gl.kg + (gh.goal.kg - gl.kg) * Math.min(1, Math.max(0, C.diffDays(gl.d, day) / Math.max(1, C.diffDays(gl.d, gh.goal.deadline))));
      soll.push({ d: sFrom, kg: sAt(sFrom) }, { d, kg: sAt(d) });
      for (const day of C.dayRange(sFrom, d)) a30.push({ d: day, kg: C.avg30At(S.weights, day).kg });
    }
    const vals = pts.map(p => p.kg).concat(avg.filter(a => a.kg !== null).map(a => a.kg), soll.map(s => s.kg), a30.filter(a => a.kg !== null).map(a => a.kg));
    if (!vals.length) return '<p class="muted">Keine Werte in diesem Zeitraum.</p>';
    let lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
    const W = 400, H = 220, L = 30, R = 6, Tp = 8, B = 22;
    const span = Math.max(1, C.diffDays(from, d));
    const X = day => L + (W - L - R) * C.diffDays(from, day) / span;
    const Y = kg => Tp + (H - Tp - B) * (hi - kg) / (hi - lo);
    let g = '';
    const stepY = hi - lo > 20 ? 5 : 2;
    for (let v = Math.ceil(lo / stepY) * stepY; v <= hi; v += stepY) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--grid)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" style="fill:var(--fa)">${v}</text>`;
    for (const ref of weightLines()) if (ref >= lo && ref <= hi) {
      const ok = trNow !== null && trNow < ref, col = ok ? 'var(--accent)' : 'var(--warn)';
      g += `<line x1="${L}" x2="${W - R}" y1="${Y(ref)}" y2="${Y(ref)}" style="stroke:${col}" ${ok ? '' : 'stroke-dasharray="4 5"'} stroke-width="1" stroke-opacity=".8"/><text class="ref" x="${W - R}" y="${Y(ref) - 4}" text-anchor="end" style="fill:${col}">${ok ? '✓ ' : ''}${C.fmtW(ref)}</text>`;
    }
    // Monatsmarken
    let mk = C.monthStart(C.addDays(from, 31)), lastLabel = -99;
    if (span <= 31) { for (let k = 0; k <= 4; k++) { const dd = C.addDays(from, Math.round(span * k / 4)); g += `<text x="${X(dd)}" y="${H - 6}" font-size="11" style="fill:var(--fa)" text-anchor="${k === 0 ? 'start' : k === 4 ? 'end' : 'middle'}">${Number(dd.slice(8))}.${Number(dd.slice(5, 7))}.</text>`; } mk = '9999'; }
    while (mk <= d) { const x = X(mk); if (x - lastLabel > 46) { g += `<text x="${x}" y="${H - 6}" font-size="11" style="fill:var(--fa)" text-anchor="middle">${MONTHS[Number(mk.slice(5, 7)) - 1].slice(0, 3)}${mk.slice(5, 7) === '01' ? ' ' + mk.slice(2, 4) : ''}</text>`; lastLabel = x; } mk = C.monthStart(C.addDays(C.monthEnd(mk), 1)); }
    const dots = pts.map(p => `<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}" r="${pts.length > 150 ? 1.4 : 2.2}" style="fill:var(--fa)" fill-opacity=".4"/>`).join('');
    const path = ser => { let p = '', pen = false; for (const a of ser) { if (a.kg === null) { pen = false; continue; } p += `${pen ? 'L' : 'M'}${X(a.d).toFixed(1)},${Y(a.kg).toFixed(1)}`; pen = true; } return p; };
    const line = path(avg);
    const extra = soll.length ? `<path d="${path(a30)}" fill="none" style="stroke:var(--umber)" stroke-width="1.6" stroke-linejoin="round"/><path d="${path(soll)}" fill="none" style="stroke:var(--umber)" stroke-width="1.6" stroke-dasharray="5 4"/>` : '';
    const legend = soll.length ? `<div class="legend"><span><i class="ln" style="border-color:var(--sage)"></i>Trend 7 Tage</span><span><i class="ln" style="border-color:var(--umber)"></i>Ø 30 Tage</span><span><i class="ln dash" style="border-color:var(--umber)"></i>Soll</span></div>` : '';
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gewichtsverlauf${soll.length ? ' mit 30-Tage-Ø und Soll-Linie' : ''}">${g}${dots}${extra}<path d="${line}" fill="none" style="stroke:var(--sage)" stroke-width="2.5" stroke-linejoin="round"/></svg>${legend}`;
  }
  // ---------- Körperwerte und Statistik ----------
  const rangeSeg = (cur, act) => `<div class="seg wide rng">${RANGES.map(r => `<button aria-pressed="${cur === r}" data-act="${act}" data-arg="${r}">${r}</button>`).join('')}</div>`;
  const signed = (v, unit = ' kg') => `${v > 0.04 ? '+' : v < -0.04 ? '−' : '±'}${C.fmt(Math.abs(v), 1)}${unit}`;
  const heightM = () => S.settings.heightCm ? S.settings.heightCm / 100 : null;
  const bmi = kg => { const h = heightM(); return h && kg ? kg / (h * h) : null; };
  // Gewicht an einem Tag: 30-Tage-Ø, sonst nächster Tageswert
  function weightAt(ws, day) {
    const a = C.avg30(ws.daily, day); if (a !== null) return a;
    let best = null; for (const x of ws.daily) if (!best || Math.abs(C.diffDays(x.d, day)) < Math.abs(C.diffDays(best.d, day))) best = x;
    return best ? best.kg : null;
  }
  // Körperfett-Messungen; geschätzte Altdaten (src "alt") nur mit Schalter unter Mehr › Gewicht
  const measures = () => C.fatPoints(S, showAltFat());
  // Fett- und Magermasse zum Messzeitpunkt
  function bodyAt(ws, m) { const kg = weightAt(ws, m.t.slice(0, 10)); return kg === null ? null : { kg, fatKg: kg * m.fat / 100, leanKg: kg * (1 - m.fat / 100) }; }
  function weightStats(ws, r, d) {
    const from = rangeFrom(r, ws, d), pts = ws.daily.filter(x => x.d >= from && x.d <= d);
    const a0 = C.avg30(ws.daily, from < (ws.daily[0] || {}).d ? ws.daily[0].d : from), a1 = C.avg30(ws.daily, d);
    const out = { from, n: pts.length, dAvg: a0 !== null && a1 !== null && pts.length ? a1 - a0 : null, a0, a1 };
    if (pts.length) {
      out.min = pts.reduce((x, y) => y.kg < x.kg ? y : x); out.max = pts.reduce((x, y) => y.kg > x.kg ? y : x);
      out.mean = pts.reduce((s, x) => s + x.kg, 0) / pts.length;
    }
    const ms = measures().filter(m => m.t.slice(0, 10) >= from && m.t.slice(0, 10) <= d);
    if (ms.length >= 2) {
      const f = ms[0], l = ms[ms.length - 1], bf = bodyAt(ws, f), bl = bodyAt(ws, l);
      out.fat = { d: l.fat - f.fat, since: f.t.slice(0, 10) };
      if (bf && bl) { out.fat.fatKg = bl.fatKg - bf.fatKg; out.fat.leanKg = bl.leanKg - bf.leanKg; }
    }
    return out;
  }
  // Farbige Skala mit Markierung; segs = [[bis, Farbe, Name], …], Grenzen darunter
  function scale(v, lo, segs, dg = 1) {
    const hi = segs[segs.length - 1][0], pos = x => Math.max(0, Math.min(100, (x - lo) / (hi - lo) * 100));
    let prev = lo, bars = '', ticks = '';
    segs.forEach(([to, col], i) => { bars += `<i style="left:${pos(prev)}%;width:${pos(to) - pos(prev)}%;background:${col}"></i>`; if (i < segs.length - 1) ticks += `<span style="left:${pos(to)}%">${C.fmtW(to)}</span>`; prev = to; });
    return `<div class="scale"><div class="sbar">${bars}${v === null ? '' : `<b style="left:${pos(v)}%"></b>`}</div><div class="sticks num">${ticks}</div></div>`;
  }
  const segOf = (v, segs) => segs.find(s => v < s[0]) || segs[segs.length - 1];
  const SC = { blue: '#7FA6D6', green: '#6FC2A0', yellow: '#E3C36F', orange: '#E8A06A', red: '#E5806F', deep: '#C9637A' };
  // WHO-Einteilung für Erwachsene
  const BMI_SEGS = [[18.5, SC.blue, 'Untergewicht'], [25, SC.green, 'Normalgewicht'], [30, SC.yellow, 'Präadipositas'], [35, SC.orange, 'Adipositas Grad I'], [40, SC.red, 'Adipositas Grad II'], [45, SC.deep, 'Adipositas Grad III']];
  // NICE: unter 0,5 gesund, 0,5–0,59 erhöhtes, ab 0,6 weiter erhöhtes Risiko
  const WHTR_SEGS = [[0.5, SC.green, 'gesund'], [0.6, SC.yellow, 'erhöhtes Risiko'], [0.8, SC.red, 'weiter erhöhtes Risiko']];
  // Einteilung wie in Gewichtskontrolle (Männer)
  const KFA_SEGS = [[8, SC.blue, 'niedrig'], [19, SC.green, 'normal'], [25, SC.yellow, 'hoch'], [45, SC.red, 'sehr hoch']];
  const chip = (seg) => `<span class="pill" style="background:color-mix(in srgb,${seg[1]} 26%,var(--s2))"><i class="cdot" style="--c:${seg[1]}"></i>${seg[2]}</span>`;
  function screenBody() {
    const d = today(), ws = wStat(d), h = heightM();
    let out = header('Körper', infoBtn('body'));
    if (!h) return out + `<div class="card"><p class="muted">Trag unter „Mehr“ › „Gewicht“ deine Körpergröße ein.</p></div>`;
    const b = bmi(ws.avg), lo = 18.5 * h * h, hi = 25 * h * h;
    out += `<div class="card"><div class="row between"><span class="lbl">BMI</span>${b === null ? '' : chip(segOf(b, BMI_SEGS))}</div>
      <div class="hero-num num">${b === null ? '–' : C.fmt(b)}</div>${scale(b, 15, BMI_SEGS)}
      <div class="kv num"><span>Normalbereich</span><b>${C.fmt(lo)}–${C.fmt(hi)} kg</b></div>
      ${wGoals() && ws.avg !== null && ws.avg > hi ? `<div class="kv num"><span>darüber</span><b>${C.fmt(ws.avg - hi)} kg</b></div>` : ''}</div>`;
    const ms = measures(), last = ms[ms.length - 1], lw = waists().pop();
    if (lw) {
      const r = lw.waist / S.settings.heightCm;
      out += `<div class="card"><div class="row between"><span class="lbl">Taille zu Größe</span>${chip(segOf(r, WHTR_SEGS))}</div>
        <div class="hero-num num">${C.fmt(r, 2)}</div>${scale(r, 0.3, WHTR_SEGS)}
        <div class="kv num"><span>Taille</span><b>${C.fmtW(lw.waist)} cm</b></div>
        <div class="kv num" ${wGoals() ? '' : 'hidden'}><span>Ziel unter</span><b>${C.fmtW(S.settings.heightCm / 2)} cm</b></div></div>`;
    }
    if (last) {
      const bd = bodyAt(ws, last);
      out += `<div class="card"><div class="row between"><span class="lbl">Körperfett · ${dNum(last.t)}${last.est ? ' · geschätzt (Altdaten)' : ''}</span>${chip(segOf(last.fat, KFA_SEGS))}</div>
        <div class="hero-num num">${C.fmt(last.fat)} %</div>${scale(last.fat, 0, KFA_SEGS, 0)}
        ${bd ? `<div class="stats" style="margin-top:12px"><div class="stat"><b class="num">${C.fmt(bd.fatKg)}</b><span>Fett kg</span></div><div class="stat"><b class="num">${C.fmt(bd.leanKg)}</b><span>Mager kg</span></div></div>` : ''}
        ${ms.length >= 2 ? `<div style="margin-top:12px">${kfaChart(ms)}</div>` : ''}</div>`;
    }
    return out + `<button class="btn primary block" data-act="open" data-arg="measure">Taille messen</button>`;
  }
  function screenWStats() {
    const d = today(), ws = wStat(d), r = ui.range || rangeFor(ws), st = weightStats(ws, r, d), h = heightM();
    const tone = (v, goodDown = true) => !wGoals() || v === null || v === undefined || Math.abs(v) < 0.05 ? '' : ((v < 0) === goodDown ? 'good' : 'bad');
    const row = (l, v, cls = '', sub = '') => `<div class="kv num"><span>${l}${sub ? ` <span class="faint small">${sub}</span>` : ''}</span><b class="${cls}">${v}</b></div>`;
    let out = header('Statistik', infoBtn('wstats')) + rangeSeg(r, 'range');
    if (!st.n) return out + `<div class="card"><p class="muted">Keine Werte in diesem Zeitraum.</p></div>`;
    out += `<div class="card"><div class="lbl" style="margin:0 0 6px">Veränderung</div>
      ${row('Ø 30 Tage', st.dAvg === null ? '–' : signed(st.dAvg), tone(st.dAvg))}
      ${h && st.dAvg !== null ? row('BMI', signed(st.dAvg / (h * h), ''), tone(st.dAvg)) : ''}
      ${st.fat ? row('Körperfett', signed(st.fat.d, ' %'), tone(st.fat.d), `seit ${dNum(st.fat.since).slice(0, 6)}`) : row('Körperfett', '–', '', 'ab 2 Messungen')}
      ${st.fat && st.fat.fatKg !== undefined ? row('Fettmasse', signed(st.fat.fatKg), tone(st.fat.fatKg)) + row('Magermasse', signed(st.fat.leanKg), tone(st.fat.leanKg, false)) : ''}</div>
      <div class="card"><div class="lbl" style="margin:0 0 6px">Wiegungen</div>
      ${row('Tiefster Wert', `${C.fmt(st.min.kg)} kg`, '', dNum(st.min.d).slice(0, 6))}
      ${row('Höchster Wert', `${C.fmt(st.max.kg)} kg`, '', dNum(st.max.d).slice(0, 6))}
      ${row('Durchschnitt', `${C.fmt(st.mean)} kg`)}
      ${row('Wiegetage', st.n)}</div>`;
    return out;
  }
  function screenWeights() { return header('Alle Einträge') + weightTable(99999); }
  // Prüfliste: Einträge der alten App mit derselben Uhrzeit wie der vorherige Eintrag. Nichts wird automatisch gelöscht.
  function screenDups() {
    const list = C.altDuplicates(S.weights, setting('dupKeep', [])), open = list.filter(x => !x.kept), kept = list.filter(x => x.kept);
    const row = x => `<div class="srow dup"><span class="grow" style="min-width:0"><b class="num">${dShort(x.w.t)} ${x.w.t.slice(11, 16)} · ${C.fmt(x.w.kg)} kg</b>
      <span class="faint small num" style="display:block">davor ${dShort(x.prev.t)} ${x.prev.t.slice(11, 16)} · ${C.fmt(x.prev.kg)} kg</span></span>
      ${x.kept ? `<button class="btn sm ghost" data-act="dupUndo" data-arg="${esc(x.key)}">Neu prüfen</button>` : `<button class="btn sm" data-act="dupKeep" data-arg="${esc(x.key)}">Behalten</button><button class="btn sm danger" data-act="dupDel" data-arg="${esc(x.key)}">Löschen</button>`}</div>`;
    return `${header('Mögliche Duplikate')}
      <p class="faint small" style="margin:0 4px 12px">Einträge aus der alten App mit genau derselben Uhrzeit wie der Eintrag davor. Oft doppelt übernommen, manchmal echt.</p>
      ${open.length ? `<div class="wlist">${open.map(row).join('')}</div>` : '<div class="card"><p class="muted">Nichts mehr offen.</p></div>'}
      ${kept.length ? `<div class="lbl mon">Behalten</div><div class="wlist">${kept.map(row).join('')}</div>` : ''}`;
  }
  function screenMeasure() {
    const h = S.settings.heightCm;
    return `${header('Taille messen', infoBtn('measure'))}
      ${h ? '' : `<label class="f"><span>Körpergröße in cm (nur für Körperfett)</span><input type="text" inputmode="decimal" id="mH" placeholder="188"></label>`}
      <div class="fields"><label class="f"><span>Taille (cm)</span><input type="text" inputmode="decimal" id="mWaist" data-input="navyPreview"></label>
      <label class="f"><span>Hals (cm, optional)</span><input type="text" inputmode="decimal" id="mNeck" data-input="navyPreview"></label></div>
      <p class="faint small" style="margin:-4px 4px 10px">Mit Hals und Körpergröße rechnet die App zusätzlich Körperfett aus.</p>
      <label class="f"><span>Datum</span><input type="date" id="mDate" value="${today()}"></label>
      <p class="big num" id="navyOut" style="font-size:34px;margin:6px 0 18px">– %</p>
      <button class="btn primary block" data-act="saveMeasure">Speichern</button>
      ${S.measurements.length ? `<h2>Messungen</h2><table class="t num">${[...S.measurements].sort((a, b) => b.t.localeCompare(a.t)).map(m => `<tr><td>${dNum(m.t)} <span class="faint small">${[typeof m.waist === 'number' ? `Taille ${C.fmt(m.waist)}` : '', typeof m.neck === 'number' ? `Hals ${C.fmt(m.neck)}` : ''].filter(Boolean).join(', ') || (m.src === 'alt' ? 'geschätzt (Altdaten)' : 'ohne Umfänge')}</span></td><td><b>${typeof m.fat === 'number' ? C.fmt(m.fat) + ' %' : '–'}</b> <button class="btn sm ghost" style="min-height:30px;padding:2px 8px" data-act="delMeasure" data-arg="${m.t}" aria-label="Messung löschen">×</button></td></tr>`).join('')}</table>` : ''}`;
  }

  // ===== MEHR =====
  // ===== MEHR (ab 2.14.0): Übersicht nach Android-Einstellungsrichtlinien – Gruppen, je Zeile Titel + aktueller Wert,
  // Details auf Unterseiten; Auswahl mit mehr als 5 Möglichkeiten als Chips statt Segmentleiste
  const SICONS = {
    backup: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    habits: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
    ring: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 8 8"/><circle cx="12" cy="12" r="3.5"/>',
    training: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
    gewicht: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M8.6 10a4.2 4.2 0 0 1 6.8 0M12 12.2l1.4-2.2"/>',
    look: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 3.5a8.5 8.5 0 0 1 0 17" fill="currentColor"/>',
    heute: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    tabs: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 15h17M9.2 15v4M14.8 15v4"/>'
  };
  const sic = k => `<span class="sn"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SICONS[k]}</svg></span>`;
  // Zeile: Symbol, Titel, aktueller Wert darunter, Pfeil
  const mrow = (arg, ic, title, sub, warn) => `<button class="srow" data-act="open" data-arg="${arg}">${sic(ic)}<span class="grow" style="min-width:0"><b>${title}</b><span class="ssub ${warn ? 'warn' : ''}">${sub}</span></span><span class="chev">›</span></button>`;
  const backupAgo = () => { const ago = S.lastBackup ? C.diffDays(S.lastBackup.slice(0, 10), today()) : null; return ago === null ? 'noch nie' : ago === 0 ? 'heute' : ago === 1 ? 'gestern' : `vor ${ago} Tagen`; };
  const RANGE_LABELS = { auto: 'Automatisch', '7T': '7 Tage', '1M': '1 Monat', '3M': '3 Monate', '6M': '6 Monate', '1J': '1 Jahr', Alles: 'Alles' };
  function viewMehr() {
    const act = activeHabits(), nIn = act.filter(inRing).length, hidN = tabHidden().length;
    const acc = ACCENTS[S.settings.accent] ? S.settings.accent : 'mint', th = (THEMES.find(t => t[0] === (S.settings.theme || 'dark')) || THEMES[2])[1];
    const vac = vacLabel(), due = !S.lastBackup || C.diffDays(S.lastBackup.slice(0, 10), today()) >= backupDays(), wl = weightLines().length;
    const dupN = C.altDuplicates(S.weights, setting('dupKeep', [])).filter(x => !x.kept).length;
    const tStart = { ask: 'Fragen', repeat: 'Wie zuletzt', empty: 'Leer' }[setting('trainStart', DEFAULTS.trainStart)];
    return `<div class="ph"><h1>Mehr</h1></div>
      <div class="lbl mon" style="margin-top:4px">Daten</div>
      <div class="wlist">${mrow('backup', 'backup', 'Backup', `${backupAgo()} · alle ${backupDays()} Tage <span id="persistMini"></span>`, due)}</div>
      <div class="lbl mon">Gewohnheiten</div>
      <div class="wlist">${mrow('habits', 'habits', 'Gewohnheiten', `${act.length} von ${C.HARD.maxActive} aktiv${vac ? ` · Urlaub ${vac}` : ''}`)}${mrow('ring', 'ring', 'Wochenring', `${nIn} von ${act.length} Gewohnheiten`)}</div>
      <div class="lbl mon">Training & Gewicht</div>
      <div class="wlist">${mrow('setTraining', 'training', 'Training', `${S.exercises.length} Übungen · ${equipOn().length} Geräte · Start: ${tStart}`)}${mrow('setWeight', 'gewicht', 'Gewicht', `${S.settings.heightCm ? C.fmt(S.settings.heightCm, 0) + ' cm' : 'Größe fehlt'} · ${wGoals() ? `${wl} ${wl === 1 ? 'Markierung' : 'Markierungen'}` : 'ohne Ziele'}${dupN ? ` · ${dupN} Duplikate` : ''}`, !S.settings.heightCm || dupN)}</div>
      <div class="lbl mon">Darstellung</div>
      <div class="wlist">${mrow('look', 'look', 'Farben', `${th} · ${ACCENTS[acc][0]}`)}${mrow('heuteLook', 'heute', '„Heute“ gestalten', VIEW_LABELS[setting('heuteView', 'list')] || 'Kacheln')}${mrow('tabOrder', 'tabs', 'Seiten', `Start: ${TAB_LABELS[tabOrder()[0]]}${hidN ? ` · ${hidN} ausgeblendet` : ''}`)}</div>
      <p class="faint small" style="margin:18px 4px 0">Dein Leben 3.0.0</p>`;
  }
  const stSeg = (key, opts) => `<div class="seg wide">${opts.map(([k, l]) => `<button aria-pressed="${String(setting(key, DEFAULTS[key])) === String(k)}" data-act="setting" data-arg="${key}:${k}">${l}</button>`).join('')}</div>`;
  const stChips = (key, opts) => `<div class="chips wrap" role="radiogroup">${opts.map(([k, l]) => `<button class="chip" role="radio" aria-checked="${String(setting(key, DEFAULTS[key])) === String(k)}" aria-pressed="${String(setting(key, DEFAULTS[key])) === String(k)}" data-act="setting" data-arg="${key}:${k}">${l}</button>`).join('')}</div>`;
  const stOpt = (label, inner) => `<div class="opt"><span class="lbl">${label}</span>${inner}</div>`;
  function screenBackup() {
    return `${header('Backup', infoBtn('backup'))}
      <div class="card"><span class="lbl">Letztes Backup</span>
      <div class="hero-num num" style="margin:2px 0 14px">${backupAgo()}${S.lastBackup ? ` <span class="faint small" style="font-weight:500">${dNum(S.lastBackup)}</span>` : ''}</div>
      <button class="btn primary block" data-act="backup">Jetzt sichern</button>
      ${navigator.canShare ? '<div style="height:10px"></div><button class="btn block" data-act="shareBackup">Teilen</button>' : ''}</div>
      <div class="card">${stOpt('Automatisch alle … Tage', stSeg('backupDays', SETTABLE.backupDays.map(v => [v, v])))}
      <p class="faint small" id="persist" style="margin:14px 0 0">…</p></div>
      <div class="lbl mon">Wiederherstellen</div>
      <div class="card"><p class="faint small" style="margin:0 0 12px">Ersetzt alle Daten in der App durch die gewählte Datei.</p>
      <label class="btn ghost block" style="display:grid;place-items:center">Datei wählen<input type="file" accept=".json,application/json" data-change="restore" hidden></label></div>`;
  }
  function screenSetTraining() {
    const row = (arg, l, v) => `<button class="srow" data-act="open" data-arg="${arg}"><b class="grow">${l}</b><span class="muted num">${v}</span><span class="chev">›</span></button>`;
    return `${header('Training')}
      <div class="wlist">${row('exercises', 'Übungen', S.exercises.length)}${row('equip', 'Geräte', `${equipOn().length} von ${Object.keys(C.EQUIP).length}`)}${row('cats', 'Kategorien', cats().length)}${row('pauses', 'Pausen', `${S.pauses.filter(p => !p.to).length} aktiv`)}</div>
      <div class="card" style="margin-top:12px">${stOpt('„Einheit starten“', stSeg('trainStart', [['ask', 'Fragen'], ['repeat', 'Wie zuletzt'], ['empty', 'Leer']]))}</div>`;
  }
  function screenSetWeight() {
    const dupN = C.altDuplicates(S.weights, setting('dupKeep', [])).filter(x => !x.kept).length;
    const sw = (ch, on, l, sub, al) => `<label class="srow" style="cursor:pointer"><span class="grow"><b>${l}</b><span class="ssub">${sub}</span></span><input type="checkbox" class="sw" ${on ? 'checked' : ''} data-change="${ch}" aria-label="${al}"></label>`;
    return `${header('Gewicht')}
      <div class="card"><div class="opt"><label class="lbl" for="hCm">Körpergröße in cm</label><input type="text" id="hCm" inputmode="decimal" value="${S.settings.heightCm || ''}" data-change="height" placeholder="cm"></div>
      ${wGoals() ? `<div class="opt"><label class="lbl" for="wLines">Markierungen in kg</label><input type="text" id="wLines" inputmode="decimal" value="${weightLines().map(C.fmtW).join(' ')}" data-change="weightLines" placeholder="z. B. 99 92 88"></div>` : ''}</div>
      <div class="wlist" style="margin-top:12px">${sw('wGoals', wGoals(), 'Gewichtsziele zeigen', 'Marken, Phasen, Kurs und Zielfarben', 'Gewichtsziele zeigen')}</div>
      <div class="lbl mon">Diagramm</div>
      <div class="card">${stOpt('Zeitraum beim Öffnen', stChips('weightRange', [['auto', 'Automatisch'], ...RANGES.map(r => [r, RANGE_LABELS[r]])]))}</div>
      <div class="wlist" style="margin-top:12px">${!wGoals() ? '' : sw('chartSoll', showSoll(), 'Soll-Linie', 'mit 30-Tage-Ø, ab Beginn der Linie', 'Soll-Linie und 30-Tage-Ø im Diagramm zeigen')}${sw('altFat', showAltFat(), 'KFA-Altdaten', 'geschätzt von der alten App', 'Geschätzte KFA-Altdaten zeigen')}</div>
      <div class="lbl mon">Auf „Heute“</div>
      <div class="card">${stOpt('„Gewogen vor …“ hervorheben ab Tagen', stSeg('weighStale', SETTABLE.weighStale.map(v => [v, v])))}</div>
      <div class="lbl mon">Daten</div>
      <div class="wlist"><button class="srow" data-act="open" data-arg="dups"><b class="grow">Mögliche Duplikate</b><span class="muted num">${dupN} offen</span><span class="chev">›</span></button></div>`;
  }
  function screenLook() {
    const acc = ACCENTS[S.settings.accent] ? S.settings.accent : 'mint';
    return `${header('Farben')}
      <div class="card">${stOpt('Farbschema', `<div class="seg wide">${THEMES.map(([k, l]) => `<button aria-pressed="${(S.settings.theme || 'dark') === k}" data-act="theme" data-arg="${k}">${l}</button>`).join('')}</div>`)}</div>
      <div class="card accents"><div class="row between"><span class="lbl">Akzentfarbe</span><span class="muted small">${ACCENTS[acc][0]}</span></div>
      <div class="swatches">${Object.entries(ACCENTS).map(([k, v]) => `<button class="swatch" style="background:${v[1]}" aria-pressed="${k === acc}" data-act="accent" data-arg="${k}" aria-label="Akzentfarbe ${v[0]}">${k === acc ? CHECK : ''}</button>`).join('')}</div></div>
      <div class="wlist"><label class="srow" style="cursor:pointer"><span class="grow"><b>Eigene Farbe je Seite</b><span class="ssub">Ziele, Training und Gewicht</span></span><input type="checkbox" class="sw" ${flag('tabTint') ? 'checked' : ''} data-change="flag" data-arg="tabTint" aria-label="Eigene Farbe je Seite"></label></div>`;
  }
  const DEFAULTS = { dotShape: 'bar', dotLabel: 'none', heuteView: 'list', trainStart: 'ask', weightRange: 'auto', backupDays: 7, weighStale: 3 };
  const iconOf = k => `<span class="sn"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg></span>`;
  const emoOf = h => `<span class="sn" style="background:color-mix(in srgb,${h.color} 28%,var(--s2));font-size:20px">${esc(h.emoji)}</span>`;
  const upDown = (act, i, last, name) => `<button class="iconbtn sm" data-act="${act}" data-arg="${i}:-1" aria-label="${name} nach oben" ${i === 0 ? 'disabled' : ''}>↑</button><button class="iconbtn sm" data-act="${act}" data-arg="${i}:1" aria-label="${name} nach unten" ${i === last ? 'disabled' : ''}>↓</button>`;
  const VIEW_LABELS = { tiles: 'Kacheln', list: 'Liste', year: 'Jahr' };
  const LOOK_KEYS = ['heuteView', 'dotShape', 'dotLabel', ...Object.keys(FLAGS)];
  function screenHeuteLook() {
    const seg = (key, opts, dis) => `<div class="seg wide">${opts.map(([k, l]) => `<button aria-pressed="${String(setting(key, DEFAULTS[key])) === String(k)}" data-act="setting" data-arg="${key}:${k}" ${dis ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
    const sw = (k, l, dis) => `<label class="srow" style="cursor:pointer"><b class="grow">${l}</b><input type="checkbox" class="sw" ${flag(k) ? 'checked' : ''} ${dis ? 'disabled' : ''} data-change="flag" data-arg="${k}" aria-label="${l}"></label>`;
    const d = today(), h = activeHabits()[0], bar = setting('dotShape', 'bar') === 'bar';
    let prev = '';
    if (h) {
      const st = C.habitStats(S, h, d), v = setting('heuteView', 'list'), tint = flag('tintDone') ? 'tint' : '';
      prev = v === 'list' ? `<div class="card"><div class="hlist2 ${tint}">${habitRow(h, st, d)}</div></div>` : v === 'year' ? `<div class="years ${tint}">${habitYear(h, st, d)}</div>` : `<div class="tiles ${tint}" style="grid-template-columns:1fr">${habitTile(h, st, d)}</div>`;
    }
    const changed = LOOK_KEYS.some(k => S.settings[k] !== undefined);
    return `${header('„Heute“ gestalten')}<div class="preview">${prev}</div>
      <div class="lbl mon">Bausteine</div><div class="wlist">${sw('scene', 'Landschaft')}${sw('trainCard', 'Trainingskarte')}${sw('recap', 'Wochenrückblick')}${sw('plantIcons', 'Pflanzen statt Emojis')}</div>
      <div class="lbl mon">Ansicht der Gewohnheiten</div>${seg('heuteView', Object.entries(VIEW_LABELS))}
      <div class="lbl mon">Tagespunkte</div>${seg('dotShape', [['bar', 'Balken'], ['square', 'Quadrat'], ['circle', 'Kreis']])}
      <div style="height:8px"></div>${seg('dotLabel', [['none', 'Ohne'], ['wd', 'Wochentag'], ['date', 'Datum']])}
      <div class="wlist" style="margin-top:8px">${sw('dotCheck', 'Häkchen in erledigten Punkten', bar)}${sw('tintDone', 'Erledigte farbig hinterlegen')}${sw('anim', 'Animation beim Abhaken')}${sw('confirmBackfill', 'Nachfrage beim Nachtragen')}</div>
      ${bar ? '<p class="faint small" style="margin:8px 4px 0">Häkchen gibt es bei Quadrat und Kreis.</p>' : ''}
      <div style="height:14px"></div><button class="btn ghost block" data-act="resetLook" ${changed ? '' : 'disabled'}>Zurücksetzen</button>`;
  }
  function screenTabOrder() {
    const o = tabOrderAll(), last = o.length - 1, hid = tabHidden(), first = tabOrder()[0];
    return `${header('Seiten')}
      <div class="wlist">${o.map((k, i) => `<div class="srow ${hid.includes(k) ? 'off' : ''}">${iconOf(k)}<span class="grow"><b>${TAB_LABELS[k]}</b>${k === first ? ' <span class="pill">Start</span>' : ''}</span>
        ${k === 'mehr' ? '<span style="width:52px;flex:none"></span>' : `<input type="checkbox" class="sw" ${hid.includes(k) ? '' : 'checked'} data-change="tabShow" data-arg="${k}" aria-label="${TAB_LABELS[k]} anzeigen">`}
        ${upDown('moveTab', i, last, TAB_LABELS[k])}</div>`).join('')}</div>
      <p class="faint small" style="margin:12px 4px">Die oberste sichtbare Seite öffnet sich beim Start. „Mehr“ bleibt immer sichtbar.</p>
      <button class="btn ghost block" data-act="resetTabs" ${o === TAB_DEFAULT && !hid.length ? 'disabled' : ''}>Zurücksetzen</button>`;
  }
  function screenHabits() {
    const a = activeHabits(), z = S.habits.filter(h => h.archived), last = a.length - 1;
    const open = h => `<button class="row grow rowbtn" data-act="open" data-arg="habit:${h.id}">${emoOf(h)}<b class="grow">${esc(h.name)}</b></button>`;
    return `${header('Gewohnheiten')}
      <button class="btn primary block xl" data-act="open" data-arg="habitEdit" ${a.length >= C.HARD.maxActive ? 'disabled' : ''}>Neue Gewohnheit</button>
      <p class="faint small num" style="margin:8px 4px 0">${a.length} von ${C.HARD.maxActive} aktiv${a.length >= C.HARD.maxActive ? ' · für eine neue erst eine archivieren' : ''}</p>
      <div class="wlist" style="margin-top:12px"><button class="srow" data-act="open" data-arg="vacations"><span class="sn" style="font-size:20px">🏖</span><b class="grow">Urlaub und Krankheit</b><span class="muted small num">${vacLabel()}</span><span class="chev">›</span></button></div>
      ${a.length ? `<div class="lbl mon">Reihenfolge auf „Heute“</div><div class="wlist">${a.map((h, i) => `<div class="srow">${open(h)}${upDown('moveHabit', i, last, esc(h.name))}</div>`).join('')}</div>` : ''}
      ${z.length ? `<div class="lbl mon">Archiviert</div><div class="wlist">${z.map(h => `<div class="srow">${open(h)}<span class="chev">›</span></div>`).join('')}</div>` : ''}`;
  }
  // ===== URLAUB =====
  function vacLabel() {
    const d = today(), now = C.vacOn(S, d), next = (S.vacations || []).filter(v => v.from > d).sort((x, y) => x.from.localeCompare(y.from))[0];
    return now ? `bis ${dNum(now.to).slice(0, 6)}` : next ? `ab ${dNum(next.from).slice(0, 6)}` : '';
  }
  function screenVacations() {
    const d = today(), min = C.addDays(d, -C.VAC_BACK), act = activeHabits(), n = act.filter(h => h.vac === false).length;
    const list = [...(S.vacations || [])].sort((x, y) => y.from.localeCompare(x.from));
    let out = `${header('Urlaub und Krankheit', infoBtn('vac'))}
      <p class="faint small num" style="margin:0 4px 12px">${n} von ${act.length} Gewohnheiten pausieren dann</p>
      <div class="card"><label class="f"><span>Grund</span><select id="vKind"><option value="">🏖 Urlaub</option><option value="krank">🤒 Krankheit</option></select></label><div class="fields"><label class="f"><span>Von</span><input type="date" id="vFrom" min="${min}" value="${d}"></label>
      <label class="f"><span>Bis</span><input type="date" id="vTo" min="${min}" value="${C.addDays(d, 6)}"></label></div>
      <button class="btn primary block" data-act="addVac">Eintragen</button></div>`;
    if (list.length) out += `<div class="lbl mon">Zeiträume</div><div class="wlist">${list.map(v => {
      const tag = v.from <= d && v.to >= d ? ' · läuft' : v.from > d ? ' · geplant' : '', edit = v.to >= C.addDays(min, -1);
      const yr = v.to.slice(0, 4) !== d.slice(0, 4) ? ` · ${v.to.slice(0, 4)}` : '';
      return `<div class="srow"><span class="grow" style="min-width:0"><b class="num">${vacIcon(v)} ${dNum(v.from).slice(0, 6)}–${dNum(v.to).slice(0, 6)}</b><span class="faint small num" style="display:block">${C.diffDays(v.from, v.to) + 1} Tage${tag}${yr}</span></span>
        ${edit ? `<input type="date" class="vto" aria-label="Ende ändern" value="${v.to}" min="${v.from}" data-change="vacTo" data-arg="${v.id}">` : ''}
        <button class="iconbtn sm" data-act="delVac" data-arg="${v.id}" aria-label="Zeitraum löschen">✕</button></div>`;
    }).join('')}</div>`;
    return out;
  }
  const DIFF = ['Leicht', 'Eher leicht', 'Mittel', 'Schwer', 'Sehr schwer'];
  function screenRing() {
    const a = activeHabits(), ex = setting('ringExclude', []), sh = C.shares(a.filter(inRing));
    const notes = [...new Set(a.map(h => gateNote(h)).filter(Boolean))];
    return `${header('Wochenring', infoBtn('ring'))}
      ${notes.length ? `<p class="faint small" style="margin:0 4px 12px">${notes.join('<br>')}</p>` : ''}
      <div class="wlist">${a.map(h => { const on = !ex.includes(h.id); return `<div class="srow ring-row ${on ? '' : 'off'}">${emoOf(h)}<span class="grow" style="min-width:0"><b>${esc(h.name)}</b>
        <span class="ring-ctl"><select data-change="habitDiff" data-arg="${h.id}" aria-label="Schwierigkeit von ${esc(h.name)}" ${on ? '' : 'disabled'}>${diffOpts(h, C.diffOf(h))}</select>
        <b class="num share">${on ? Math.round(sh.get(h.id) * 100) : 0} %</b></span></span>
        <input type="checkbox" class="sw" ${on ? 'checked' : ''} data-change="ringToggle" data-arg="${h.id}" aria-label="${esc(h.name)} im Wochenring zählen"></div>`; }).join('')}</div>`;
  }
  function screenCats() {
    const list = cats(), last = list.length - 1, n = c => S.exercises.filter(e => e.cat === c).length;
    return `${header('Kategorien')}
      <button class="btn primary block xl" data-act="open" data-arg="catEdit:">Neue Kategorie</button>
      <div class="wlist" style="margin-top:12px">${list.map((c, i) => `<div class="srow"><button class="row grow rowbtn" data-act="open" data-arg="catEdit:${i}"><span class="sn" style="background:color-mix(in srgb,${c.color} 30%,var(--s2))"><i class="cdot" style="--c:${c.color};margin:0;width:12px;height:12px"></i></span><span class="grow"><b>${esc(c.name)}</b> <span class="faint small num">${n(c.name)}</span></span></button>
        ${upDown('moveCat', i, last, esc(c.name))}</div>`).join('')}</div>
      <p class="faint small" style="margin:12px 4px">Die Reihenfolge gilt für alle Listen im Training.</p>`;
  }
  function screenCatEdit({ idx }) {
    const list = cats(), c = idx === null || idx === undefined ? null : list[idx];
    const used = c ? S.exercises.filter(e => e.cat === c.name).length : 0;
    ui.draftColor = ui.draftColor || (c ? c.color : CAT_COLORS[7]);
    return `${header(c ? 'Kategorie bearbeiten' : 'Neue Kategorie')}
      <label class="f"><span>Name</span><input type="text" id="cName" value="${c ? esc(c.name) : ''}" placeholder="Mobilität"></label>
      <label class="f"><span>Farbe</span><div class="swatches">${CAT_COLORS.map(col => `<button class="swatch" style="background:${col}" aria-pressed="${col === ui.draftColor}" data-act="color" data-arg="${col}" aria-label="Farbe ${col}"></button>`).join('')}</div></label>
      ${used ? `<p class="faint small">${used} Übungen · ein neuer Name gilt auch für sie</p>` : ''}
      <button class="btn primary block" data-act="saveCat" data-arg="${c ? idx : ''}">Speichern</button>
      ${c && !used ? `<div style="height:10px"></div><button class="btn danger block" data-act="deleteCat" data-arg="${idx}">Löschen</button>` : ''}`;
  }

  // ===== ZIELE =====
  const GTYPES = { habit: 'Gewohnheit: Tage oder Wochen im Jahr', trainings: 'Trainingseinheiten', weight: 'Gewicht: 7-Tage-Trend am 31.12.' };
  function goalYears() { const y = Number(today().slice(0, 4)); return [String(y), String(y + 1)]; }
  function defaultGoalYear() { const [a, b] = goalYears(); return S.goals.some(g => String(g.year) === a) ? a : b; }
  function lockShort(lock) {
    if (lock.editable) return lock.needsReason ? 'Fenster bis 30.06.' : `offen bis ${lock.until.split('-').reverse().slice(0, 2).join('.')}.`;
    return `🔒 bis ${lock.next ? lock.next.split('-').reverse().slice(0, 2).join('.') + '.' : '31.12.'}`;
  }
  // Ziel als Zeile: Ring mit Soll-Strich, Stand, Abstand zum Soll
  function goalRow(g, lock) {
    const p = C.goalProgress(S, g, today());
    let frac = 0, soll = null, val = '–', of = '', sub = '', color = 'var(--accent)', title = g.title;
    const off = (v, s, u = '') => { const x = Math.round(v - s); return x === 0 ? 'im Soll' : x > 0 ? `${x}${u} über Soll` : `${-x}${u} bis Soll`; };
    if (g.type === 'habit') {
      const h = S.habits.find(x => x.id === g.habitId);
      if (p.missing) sub = 'Gewohnheit fehlt';
      else { color = h.color; val = p.started ? p.value : 0; of = `${g.target} ${p.unit}`; if (p.started) { frac = p.value / g.target; soll = p.soll / g.target; sub = off(p.value, p.soll); } else sub = p.streak ? `Serie ${p.streak} ${p.unit}` : 'ab 1. Januar'; }
    } else if (g.type === 'trainings') {
      val = p.started ? p.value : 0; of = String(g.target);
      if (p.started) { frac = p.value / g.target; soll = p.soll / g.target; sub = off(p.value, p.soll); } else sub = `rund ${C.fmtW(Math.round(g.target / 52 * 2) / 2)} pro Woche`;
    } else {
      val = C.fmt(p.value); of = `${C.fmt(g.target)} kg`; sub = `Trend am 31.12.${g.year}`;
      if (p.started && p.value !== null && p.startAvg !== null && p.startAvg > g.target) { frac = (p.startAvg - p.value) / (p.startAvg - g.target); soll = (p.startAvg - p.soll) / (p.startAvg - g.target); sub = `Soll ${C.fmt(p.soll)} kg`; }
    }
    return `<div class="grow-row">${ring(frac, 46, 6, color, '', p.started && soll > 0 ? soll : null)}<div class="grow" style="min-width:0"><b class="clamp2">${esc(title)}</b><span class="ssub num">${sub}</span></div>
      <div class="gv num"><b>${val}</b><span> / ${of}</span></div>${lock.editable ? `<button class="iconbtn sm" data-act="open" data-arg="goalEdit:${g.id}" aria-label="${esc(g.title)} ändern">${PEN}</button>` : ''}</div>`;
  }
  const QN = ['Jan–Mär', 'Apr–Jun', 'Jul–Sep', 'Okt–Dez'];
  const goalShort = g => g.type === 'trainings' ? 'Training' : ((S.habits.find(h => h.id === g.habitId) || {}).name || g.title);
  function stageCard(y) {
    const d = today(), st = [1, 2, 3, 4].map(q => C.stageOf(S, y, q, d)); if (!st[0]) return '';
    const q = d < `${y}-01-01` ? 1 : d > `${y}-12-31` ? 4 : C.qOf(d), s = st[q - 1], many = s.t > 39, n = Math.min(s.n, s.t), soll = Math.round(s.soll);
    const dots = many ? `<div class="mbar big"><i style="width:${(n / s.t * 100).toFixed(1)}%"></i>${s.soll > 0 ? `<em style="left:${Math.min(100, s.soll / s.t * 100).toFixed(1)}%"></em>` : ''}</div>`
      : `<div class="sdots" role="img" aria-label="${s.n} von ${s.t}, Soll ${soll}">${Array.from({ length: s.t }, (_, i) => `<i class="${i < s.n ? 'on' : ''} ${i === soll - 1 ? 'soll' : ''}"></i>`).join('')}</div>`;
    return `<section class="card stage"><div class="row between" style="align-items:flex-end"><div style="min-width:0"><div class="small">Etappe ${q} von 4${s.started ? '' : ' · ab 1. Januar'}</div><b class="stage-n clamp1">${esc(goalShort(s.g))}</b></div><div class="num" style="white-space:nowrap"><b class="stage-n">${s.n}</b> <b>/ ${s.t}</b></div></div>${dots}
      <div class="qs">${st.map((x, i) => `<button class="${i === q - 1 ? 'now' : ''}" data-act="sheet" data-arg="stage:${y}-${i + 1}" ${x.over ? 'disabled' : ''}><span>${QN[i]}</span><b class="num">${x.over ? `${x.n}/${x.t}${x.ok ? ' ✓' : ''}` : x.t}</b></button>`).join('')}</div></section>`;
  }
  function viewZiele() {
    const d = today(), years = goalYears(); ui.goalYear = ui.goalYear || defaultGoalYear();
    const y = ui.goalYear, lock = C.lockState(y, d), gs = S.goals.filter(g => String(g.year) === y);
    let out = `<div class="ph"><h1>Ziele</h1><div class="meta"><span class="pill">${lockShort(lock)}</span>${infoBtn('ziele')}</div></div>
      <div class="seg wide" style="margin:0 0 12px">${years.map(v => `<button aria-pressed="${v === y}" data-act="goalYear" data-arg="${v}">${v}</button>`).join('')}</div>`;
    if (Number(y) >= Number(C.UNIT.from.slice(0, 4))) out += stageCard(y);
    if (gs.length) out += `<div class="card glist">${[...gs].sort((a, b) => (b.type === 'trainings') - (a.type === 'trainings')).map(g => goalRow(g, lock)).join('')}</div>`;
    else out += `<div class="card"><p class="muted" style="margin:0">Noch keine Ziele für ${y}.</p></div>`;
    if (lock.editable && gs.length < 3) out += `<button class="btn primary block" style="margin-bottom:12px" data-act="open" data-arg="goalEdit::${y}">Ziel hinzufügen · ${gs.length}/3</button>`;
    if (y <= d.slice(0, 4)) { const lg = C.longestGap(S, y, d), gp = C.trainGap(S, d); if (lg !== null) out += `<div class="duo" style="margin-bottom:12px"><div class="card kpi"><span>Letztes Training</span><b class="num">${gp.n === null ? '–' : gp.n === 0 ? 'heute' : gp.n === 1 ? 'gestern' : `vor ${gp.n} Tagen`}</b></div><div class="card kpi"><span>Längste Lücke ${y}</span><b class="num">${lg} ${lg === 1 ? 'Tag' : 'Tage'}</b></div></div>`; }
    const L = miles(d), got = L.filter(m => m.d).sort((a, b) => b.d.localeCompare(a.d)), nx = C.nextMile(L, m => m.year === y && Number(y) === Number(d.slice(0, 4))) || C.nextMile(L, m => m.c === 0 && !m.year);
    out += `<button class="card mcard" data-act="open" data-arg="miles" aria-label="Alle Meilensteine">${nx ? mileRow(nx) : ''}<span class="mrow">${got.filter((m, i) => got.findIndex(x => x.id.replace(/\d+$/, '') === m.id.replace(/\d+$/, '')) === i).slice(0, 5).map(m => `<span>${medal(m)}<small>${esc(m.unit)}</small></span>`).join('')}<span>${medal({ n: '?', secret: true, c: 5 })}<small>geheim</small></span></span></button>`;
    const cy = Number(d.slice(0, 4));
    out += `<div class="album">${[cy - 1, cy].map(v => { const sc = sceneOf(String(v), d); return `<button data-act="open" data-arg="album:${v}">${sc.svg}<span><b class="num">${v}</b><span>${v === cy ? 'wächst' : 'Album'}</span></span></button>`; }).join('')}</div>`;
    const log = S.goalLog.filter(l => String(l.year) === y).slice().reverse();
    if (log.length) out += `<details class="glog"><summary>Änderungen · ${log.length}</summary><div class="wlist">` + log.map(l => `<div class="r" style="display:block"><b class="num">${dNum(l.t)}</b> <span class="muted small">${{ add: 'hinzugefügt', edit: 'geändert', delete: 'gelöscht' }[l.action]}: ${esc(l.title)}</span>${l.reason ? `<div class="faint small">${esc(l.reason)}</div>` : ''}</div>`).join('') + '</div></details>';
    return out;
  }
  const goalHabLbl = (h, y) => h.type === 'weekly' ? `Ziel: Wochen in ${y} mit ${C.targetAt(h, `${y}-01-04`)}× erledigt (höchstens ${C.weeksInYear(y)})` : `Ziel: Tage in ${y} (alle Tage = ${C.daysInYear(y)})`;
  function screenGoalEdit({ id, year }) {
    const g = id ? S.goals.find(x => x.id === id) : null;
    const y = g ? String(g.year) : year, lock = C.lockState(y, today());
    if (!lock.editable) return header('Ziel') + `<p class="muted">${lock.label}.</p>`;
    const v = g || { title: '', type: 'trainings', target: 100, habitId: '' };
    const habits = S.habits.filter(h => !h.archived), selH = habits.find(h => h.id === v.habitId) || habits[0], types = Object.entries(GTYPES).filter(([k]) => k !== 'weight' || wGoals() || v.type === 'weight');
    const show = t => v.type === t ? '' : 'hidden';
    return `${header(g ? 'Ziel ändern' : `Neues Ziel ${y}`)}
      <label class="f"><span>Titel</span><input type="text" id="gTitle" value="${esc(v.title)}" placeholder="100 Trainingseinheiten"></label>
      <label class="f"><span>Art</span><select id="gType" data-change="goalType">${types.map(([k, l]) => `<option value="${k}" ${k === v.type ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="f" data-gtype="habit" ${show('habit')}><span>Gewohnheit</span><select id="gHabit" data-change="goalHabit" data-arg="${y}">${habits.map(h => `<option value="${h.id}" ${h.id === v.habitId ? 'selected' : ''}>${esc(h.emoji)} ${esc(h.name)}</option>`).join('')}</select></label>
      <label class="f" data-gtype="habit" ${show('habit')}><span id="gHabLbl">${selH ? goalHabLbl(selH, y) : ''}</span><input type="text" inputmode="numeric" id="gTargetHabit" value="${v.type === 'habit' ? v.target : selH && selH.type === 'weekly' ? Math.min(46, C.weeksInYear(y)) : C.daysInYear(y)}"></label>
      <label class="f" data-gtype="trainings" ${show('trainings')}><span>Ziel: Einheiten in ${y}${Number(y) >= 2027 ? ` (ab ${C.UNIT.min} Min. und geschwitzt)` : ''}</span><input type="text" inputmode="numeric" id="gTargetTr" value="${v.type === 'trainings' ? v.target : 100}"></label>
      <label class="f" data-gtype="weight" ${show('weight')}><span>Ziel: 7-Tage-Trend am 31.12.${y} höchstens (kg)</span><input type="text" inputmode="decimal" id="gTargetW" value="${v.type === 'weight' ? C.fmt(v.target) : ''}" placeholder="92"></label>
      ${lock.needsReason ? `<label class="f"><span>Begründung (Pflicht im Halbjahresfenster)</span><textarea id="gReason" placeholder="Warum passt du das Ziel an?"></textarea></label>` : ''}
      <button class="btn primary block" data-act="saveGoal" data-arg="${g ? g.id : ''}:${y}">Speichern</button>
      ${g ? `<div style="height:10px"></div><button class="btn danger block" data-act="deleteGoal" data-arg="${g.id}">Ziel löschen</button>` : ''}`;
  }
  function logGoal(year, action, title, reason) { S.goalLog.push({ t: C.nowLocal(), year: String(year), action, title, reason: reason || '' }); }

  const TABS = { heute: viewHeute, ziele: viewZiele, training: viewTraining, gewicht: viewGewicht, mehr: viewMehr };
  const SCREENS = { album: screenAlbum, miles: screenMiles, backup: screenBackup, setTraining: screenSetTraining, setWeight: screenSetWeight, look: screenLook, templates: screenTemplates, tplEdit: screenTplEdit, tplArchive: screenTplArchive, vacations: screenVacations, stats: screenStats, month: screenMonth, equip: screenEquip, tabOrder: screenTabOrder, ring: screenRing, cats: screenCats, catEdit: screenCatEdit, habit: screenHabit, habitEdit: screenHabitEdit, session: screenSession, move: screenMove, exercises: screenExercises, exEdit: screenExEdit, pauses: screenPauses, weights: screenWeights, dups: screenDups, measure: screenMeasure, heuteLook: screenHeuteLook, body: screenBody, wstats: screenWStats, habits: screenHabits, goalEdit: screenGoalEdit, progress: screenProgress, exStats: screenExStats };

  // ---------- Sheets ----------
  const INFOS = {
    ziele: ['Wie Ziele funktionieren', () => `<p><b>Arten:</b> ${Object.values(GTYPES).join(' · ').replace(/\.$/, '')}.</p>
      <p><b>Einheit</b> ab 2027: mindestens ${C.UNIT.min} Minuten und geschwitzt, im Studio oder anderswo. Kürzeres ist eine „kurze Einheit“: Sie zählt nicht zum Jahresziel, beendet aber eine Lücke.</p>
      <p><b>Etappen:</b> Das Trainingsziel verteilt sich auf vier Quartale, das erste bewusst leichter. Tippe ein Quartal an, um Schwerpunkt oder Zielwert zu ändern.</p>
      <p><b>Ring:</b> Anteil am Jahresziel. Der Strich ist das Soll bis gestern, beim Training nach deinen Etappen.</p>
      <p><b>Wochengewohnheiten:</b> Es zählen Wochen, in denen du das Wochenziel erreichst.</p>
      <p><b>Lücke:</b> Tage ohne Training. Krankheitstage und Spaziergänge zählen dafür nicht.</p>
      ${wGoals() ? '' : '<!--'}<p><b>Gewicht:</b> Es zählt der 7-Tage-Trend am 31.12. (Mittel aller Messungen der letzten 7 Tage, ab 3 Messungen). Der Plan läuft linear vom Trend am Jahresanfang bis zum Ziel; die Prognose schreibt dein Tempo der letzten 8 Wochen fort.</p>${wGoals() ? '' : '-->'}
      <p><b>Sperre:</b> Bis 31.12. des Vorjahres frei änderbar, höchstens drei Ziele. Ab 01.01. gesperrt, außer vom 24. bis 30.06. mit schriftlicher Begründung.</p>`],
    backup: ['Backup', () => `<p>Deine Daten liegen nur auf diesem Handy. ${backupDays() === 1 ? 'Jeden Tag' : `Alle ${backupDays()} Tage`} speichert die App beim ersten Tippen nach dem Öffnen automatisch ein Backup in „Downloads“.</p>
      <p><b>Wiederherstellen</b> ersetzt alle Daten in der App durch die gewählte Datei.</p>`],
    habit: ['Gewohnheit', () => `<p><b>Kalender:</b> Tippe auf einen Tag, um ihn nachzutragen oder zu entfernen. Sport ergibt sich automatisch aus Trainings und Bewegung ab 60 Minuten.</p>
      <p><b>Quote:</b> Bei „X-mal pro Woche“ zählen Monat und Jahr den Anteil der Wochen mit erreichtem Ziel.</p>`],
    scene: ['Deine Landschaft', () => `<p><b>Pflanzen</b> sind deine Gewohnheiten. Sie wachsen mit jedem geschafften Tag und schrumpfen nie. Lichtpunkte heißen: heute erledigt.</p>
      <p><b>Bäume im Wald</b> sind Trainingseinheiten. Ein goldener Baum steht für ein Comeback nach mindestens ${C.UNIT.gap} Tagen Pause (ab 2027).</p>
      <p><b>Sträucher</b> sind kurze Einheiten und Spaziergänge.</p>
      <p><b>Blumen:</b> gelb für goldene Wochen (100 %), weiß für gute (ab 85 %).</p>
      <p><b>Jahreswechsel:</b> Am 1. Januar beginnt ein neues Feld, das alte bleibt im Album.</p>`],
    body: ['Körperwerte', () => `<p><b>BMI:</b> aus deinem 30-Tage-Ø und der Körpergröße. Einteilung nach WHO: unter 18,5 Untergewicht, bis 24,9 Normalgewicht, bis 29,9 Präadipositas, dann Adipositas Grad I (bis 34,9), II (bis 39,9) und III. Der BMI unterscheidet nicht zwischen Fett und Muskeln.</p>
      <p><b>Bauch zu Größe:</b> Bauchumfang aus deiner letzten Messung geteilt durch die Größe. Nach NICE: unter 0,5 gesund, 0,5 bis 0,59 erhöhtes, ab 0,6 weiter erhöhtes Gesundheitsrisiko.</p>
      <p><b>Körperfett:</b> Navy-Methode, eine Schätzung mit einigen Prozentpunkten Unsicherheit. Fett- und Magermasse rechnen mit dem 30-Tage-Ø am Messtag. Die Einteilung (unter 8 %, bis 19 %, bis 25 %, darüber) stammt aus Gewichtskontrolle; eine Primärquelle dafür ist nicht geprüft.</p>`],
    wstats: ['Statistik', () => `<p><b>Veränderung:</b> 30-Tage-Ø heute gegen den 30-Tage-Ø am Beginn des Zeitraums. Einzelwerte schwanken von Tag zu Tag zu stark für einen fairen Vergleich.</p>
      <p><b>Körperfett:</b> erste gegen letzte Messung im Zeitraum, deshalb erst ab zwei Messungen.</p>
      <p><b>Wiegungen:</b> pro Tag zählt die erste Messung.</p>`],
    course: ['Kurs zum Ziel', () => { const gh = goalHabit(), l = gh ? C.goalLine(S.weights, gh) : null; return `<p><b>Soll-Linie:</b> gerade Linie vom 30-Tage-Ø am Beginn der automatischen Wertung zum Zielgewicht am Stichtag.${l && gh ? ` Bei dir: ${C.fmt(l.kg)} kg am ${dNum(l.d)} → ${C.fmt(gh.goal.kg)} kg am ${dNum(gh.goal.deadline)}.` : ''}</p>
      <p><b>Auf Kurs:</b> Dein 30-Tage-Ø (erste Messung je Tag) liegt auf oder unter dem Soll des Tages. Sonst steht da, wie viel darüber.</p>
      <p><b>Ziel erreicht:</b> zählt nach dem 7-Tage-Trend. Die große Zahl bleibt der 7-Tage-Trend.</p>
      <p><b>Tempo:</b> Gerade durch alle Messungen der letzten 28 Tage, nur zur Info.</p>
      <p><b>Gewohnheit:</b> Ein Tag gilt als erfüllt, wenn du an diesem Tag auf Kurs warst. Unter ${C.GOAL.minDays} Wiegetagen in 30 Tagen zählt er nicht.</p>`; }],
    measure: ['Taille und Navy-Methode', () => `<p>Taille auf Nabelhöhe messen, Hals knapp unter dem Kehlkopf. Die Taille allein reicht; mit Hals und Körpergröße kommt Körperfett dazu. Immer gleich messen, dann ist der Verlauf aussagekräftig.</p><p>Der Wert ist eine Schätzung mit einigen Prozentpunkten Unsicherheit.</p>`],
    pauses: ['Pausen', () => `<p>Pausierte Kategorien erscheinen in Einheiten markiert. Du beendest eine Pause selbst.</p>`],
    ring: ['Gewichtung', () => `<p><b>Schwierigkeit 1–5</b> legt fest, wie stark eine Gewohnheit den Wochenring füllt. Die Anteile ergeben zusammen immer 100 %.</p>
      <p><b>Rechnung:</b> Jede Gewohnheit trägt ihren Anteil × ihre Erfüllung bei. Beispiel: Sport 3× pro Woche mit 50 %, einmal erledigt → 1/3 × 50 % ≈ 17 %.</p>
      <p><b>Ausgeschaltet:</b> bleibt auf „Heute“, zählt aber nicht im Ring.</p>`],
    vac: ['Urlaub und Krankheit', () => `<p><b>Krankheit</b> wirkt wie Urlaub. Zusätzlich zählen die Tage nicht als Trainingslücke, und die Trainingskarte ruht.</p><p><b>Pausiert</b> eine Gewohnheit im Urlaub, zählen Urlaubstage weder als erledigt noch als verpasst. Serien laufen weiter, Quoten rechnen ohne diese Tage. Abhaken geht trotzdem und zählt.</p>
      <p><b>X-mal pro Woche:</b> Nur eine ganze Urlaubswoche (Mo–So) ist frei, sonst gilt das volle Wochenziel.</p>
      <p><b>Wochenring:</b> Urlaubstage pausierter Gewohnheiten zählen hier gar nicht. Läuft wegen Urlaub nichts, zeigt er 🏖, und die Serie pausiert.</p>
      <p><b>Feste Regeln:</b> Mindestdauer und 98-%-Fenster verlängern sich um pausierte Urlaubstage.</p>
      <p><b>Umschalten:</b> „Auch im Urlaub“ lässt sich bei jeder Gewohnheit ändern, auch bei schweren in der Bindung. Die Änderung gilt ab Beginn des laufenden Urlaubs (sonst ab heute); abgeschlossene Urlaube bleiben, wie sie gewertet wurden.</p>
      <p><b>Eintragen</b> höchstens ${C.VAC_BACK} Tage rückwirkend. Verkürzen und Löschen gehen immer.</p>`],
    prog: ['Progression', () => `<p><b>Steigerung</b> schlägt die App vor, wenn du in den letzten ${C.PROG.n} Einheiten innerhalb von ${C.PROG.days} Tagen mit demselben Gewicht in allen Arbeitssätzen (mind. ${C.PROG.minSets}) die Obergrenze geschafft hast. Leichtere Aufwärmsätze zählen nicht.</p>
      <p><b>Schritt:</b> immer der kleinste. Ist er größer als 10 % des Gewichts, brauchst du vorher ${C.PROG.extraR} Wdh. mehr (bei Zeit und Strecke 20 % mehr). Höchstens eine Steigerung je 4 Wochen.</p>
      <p><b>Beschwerden</b> in einer Einheit sperren Steigerungen für 4 Wochen, danach zählen die Einheiten neu. Leichter werden geht immer. Pausierte Kategorien bekommen keine Vorschläge.</p>
      <p><b>Über 3 Wochen Pause:</b> Vorschlag mit etwa 90 % (Vorsichtsregel). <b>Rückschritt:</b> Liegt in 2 Einheiten nacheinander mit demselben Gewicht mindestens die Hälfte der Sätze unter der Untergrenze, schlägt die App das vorige Gewicht vor.</p>
      <p><b>Bereich:</b> aus deinen letzten 8 Einheiten abgeleitet (Obergrenze = typische Zahl), ohne Daten 8–12. Je Übung änderbar. Nichts ändert sich ohne dein „Übernehmen“.</p>`],
    hard: ['Feste Regeln', () => `<p><b>Höchstens ${C.HARD.maxActive}</b> aktive Gewohnheiten, davon <b>eine</b> sehr schwere (Stufe 5).</p>
      <p><b>Sehr schwer</b> bleibt mindestens 4 Monate. Herabstufen auf „schwer“, sobald die letzten 4 Monate zu mindestens 98 % erfüllt sind.</p>
      <p><b>Bewährung:</b> danach 2 Monate „schwer“, wieder mindestens 98 %. Bis dahin keine weitere schwere oder sehr schwere Gewohnheit.</p>
      <p><b>Puffer:</b> so viele Fehltage (bei „X-mal pro Woche“: verpasste Einheiten) erlaubt die 98-%-Grenze noch. Verfehlt? Das Fenster rollt weiter, ein Ausrutscher verschiebt den Termin, statt alles zurückzusetzen.</p>
      <p><b>Bedenkzeit:</b> Eine neue sehr schwere beginnt frühestens morgen; bis dahin lässt sie sich zurücknehmen. Archivieren geht später, die Sperre bleibt dann 6 Monate ab Beginn.</p>`],
    tpl: ['Vorlagen', () => `<p><b>Vorlage:</b> Übungen, Reihenfolge, Satzzahl und Notizen. Gewicht und Wiederholungen kommen aus deinen Daten: Beim Start ist das vorgeschlagene Gewicht eingetragen, sonst das der letzten Einheit.</p>
      <p><b>Rotation:</b> Eine Runde ist fertig, wenn jede Vorlage der Rotation einmal trainiert wurde. Vorgeschlagen wird die erste noch offene, Ausgelassenes bleibt als Nächstes stehen.</p>
      <p><b>Großer Sprung:</b> Liegt ein Gewicht mehr als 10 % über dem letzten Arbeitsgewicht, erscheint ein Hinweis. Ein Schritt ist immer frei.</p>
      <p><b>Nach dem Training</b> fragt die App nur bei Abweichungen, ob die Vorlage angepasst werden soll. Unausgefüllte Sätze fallen weg. Alte Einheiten ändern sich nie.</p>`],
    tstats: ['Trainingsstatistik', () => `<p><b>Vergleich:</b> der gleich lange Zeitraum direkt davor.</p>
      <p><b>Sätze:</b> Sätze mit mindestens einem Wert. Hauptmuskel zählt ganz, Nebenmuskeln halb. Ausdauer und Mobilität zählen nicht.</p>
      <p><b>Dauer:</b> vom ersten eingetragenen Satz bis „Fertig“, nur bei Einheiten für heute. Unter 10 Minuten (meist nachgetragen) oder über 4 Stunden gilt als „Dauer unbekannt“ und zählt nicht. Importierte und nachgetragene Einheiten haben keine Uhrzeit.</p>
      <p><b>Volumen:</b> Gewicht × Wiederholungen bei „Gewicht × Wdh.“.</p>
      <p><b>Rekorde:</b> jedes Mal, wenn die erste Kennzahl einer Übung den bisherigen Bestwert übertrifft.</p>`],
    ex: ['Kennzahlen', () => `<p><b>Geschätztes 1RM:</b> Epley-Formel aus dem besten Satz, ab etwa 12 Wiederholungen ungenauer.</p><p><b>Volumen:</b> Gewicht × Wiederholungen über alle Sätze.</p><p><b>Gegengewicht:</b> Achse umgekehrt, weniger Hilfe liegt oben, weil es der Fortschritt ist.</p><p><b>Gelber Punkt:</b> Bestwert.</p>`]
  };
  const SHEETS = {
    hardConfirm: () => {
      const f = ui.habitDraft; if (!f) return '';
      const h = f.id ? S.habits.find(x => x.id === f.id) : null, s5 = h ? tomorrow() : f.start;
      const fake = { phase: 5, pend: true, p: { start5: s5 } }, plan = h && f.ringOnly ? h.plan : f.plan;
      const kv = (k, v) => `<div class="kv num"><span>${k}</span><b>${v}</b></div>`;
      return `<h3>Sehr schwer – verbindlich?</h3><div style="margin:0 0 14px">
        ${kv('Gewohnheit', esc(f.ringOnly ? h.name : f.name))}${kv('Beginn', dNum(s5))}${kv('Fest bis mindestens', dNum(C.addMonths(s5, C.HARD.m5)))}
        ${kv('Neue schwere frühestens', dNum(unlockAt(fake)))}${kv('Wenn-dann-Plan', plan ? '✓' : 'fehlt noch')}</div>
        <p class="faint small" style="margin:0 4px 14px">Bis zum Beginn kannst du die Entscheidung zurücknehmen. Danach gelten die Regeln ohne Ausnahme.</p>
        <button class="btn primary block" data-act="hardCommit">Verbindlich festlegen</button>
        <button class="btn ghost block" data-act="closeSheet">Noch einmal überlegen</button>`;
    },
    info: ({ sid }) => `<h3>${INFOS[sid][0]}</h3><div class="ex-txt">${INFOS[sid][1]()}</div><button class="btn block" data-act="closeSheet">Verstanden</button>`,
    infoWeight: () => {
      const d = today(), ws = wStat(d), th = C.thresholds(ws.phase, ws), tp = C.paceAt(S.weights, d).kgWeek;
      const fcs = weightTargets(ws).map(k => { const f = C.forecast(ws.avg, tp, k, d); return f && f.date ? `${C.fmt(k)} kg voraussichtlich ${MONTHS[C.parseDay(f.date).getMonth()]} ${f.date.slice(0, 4)}` : null; }).filter(Boolean);
      return `<h3>So rechnet diese Seite</h3><div class="ex-txt">
        <p><b>Trend:</b> Durchschnitt aller Messungen der letzten 7 Tage, ab 3 Messungen. Er glättet deinen Wochenrhythmus. ${wGoals() ? 'Deine Marken gelten erst als unterschritten, wenn der Trend darunter liegt.' : ''}</p>
        <p><b>Ø 30 Tage:</b> Durchschnitt der letzten 30 Tage, pro Tag die erste Messung. ${wGoals() ? 'Er bleibt für deine Phasen maßgeblich.' : ''}</p>
        <p ${wGoals() ? '' : 'hidden'}><b>Phasen:</b> ${[th.down ? 'Weiter: ' + th.down : '', th.up ? 'Zurück: ' + th.up : ''].filter(Boolean).join('<br>')}</p>
        <p><b>Tempo und Prognose:</b> Gerade durch alle Messungen der letzten 28 Tage (ab 8 Messungen), ${wGoals() ? `linear fortgeschrieben. Abnehmen wird mit der Zeit meist langsamer.${fcs.length ? '<br>' + fcs.join('<br>') : ''}` : 'nur zur Einordnung.'}</p>
        <p><b>Diagramm:</b> Punkte sind einzelne Messungen, die Linie ist der Trend${weightLines().length ? `, gestrichelt deine Marken ${weightLines().map(C.fmtW).join(' · ')} kg (durchgezogen mit ✓, sobald der Trend darunter liegt)` : ''}.</p>
        <p><b>Wochentag:</b> Verglichen wird mit demselben Wochentag der Vorwoche, weil dein Gewicht im Wochenrhythmus schwankt.</p>
        <p><b>Körperfett:</b> Navy-Methode aus Taille und Hals. Schätzungen der alten App sind ausgeblendet (Schalter unter Mehr › Gewicht).</p>
        <p><b>Einträge löschen:</b> unter „Alle Einträge“.</p></div>
        <button class="btn block" data-act="closeSheet">Verstanden</button>`;
    },
    sport: ({ date }) => `<h3>Sport am ${dNum(date)}</h3>${startOptions(date)}
      <button class="btn block" data-act="sheet3" data-arg="${date}">Kurz oder anderes eintragen</button>
      <button class="btn ghost block" data-act="closeSheet">Abbrechen</button>`,
    unit: ({ sid }) => {
      const s = S.sessions.find(x => x.id === sid); if (!s) return '';
      const run = s.startedAt ? Math.round((Date.now() - new Date(s.endedAt || s.startedAt)) / 6e4) : null, pre = s.mins || C.sessDur(s) || (!s.endedAt && run >= 5 && run <= 240 ? run : '');
      setTimeout(unitPreview, 0);
      return `<h3>Einheit abschließen</h3><label class="f"><span>Dauer in Minuten</span><input type="text" inputmode="numeric" id="uMin" value="${pre}" data-input="unitPrev" placeholder="50"></label>
        <label class="srow usw"><b class="grow">Geschwitzt</b><input type="checkbox" class="sw" id="uSweat" ${s.sweat ? 'checked' : ''} data-change="unitPrev" aria-label="Geschwitzt"></label>
        <div id="uOut" class="uout"></div><button class="btn primary block" data-act="unitSave" data-arg="${sid}">Speichern</button><button class="btn ghost block" data-act="closeSheet">Weiter trainieren</button>`;
    },
    quick: ({ sid }) => {
      setTimeout(unitPreview, 0);
      return `<h3>Kurz oder anderes</h3><label class="f"><span>Was</span><input type="text" id="uAct" list="acts2" placeholder="Kurze Einheit"></label><datalist id="acts2"><option>Kurze Einheit</option><option>Radfahren</option><option>Laufen</option><option>Schwimmen</option><option>Seilspringen</option><option>Spaziergang</option><option>Wandern</option></datalist>
        <label class="f" style="margin-bottom:8px"><span>Dauer in Minuten</span><input type="text" inputmode="numeric" id="uMin" value="10" data-input="unitPrev"></label>
        <div class="chips wrap" style="margin:0 0 12px">${[10, 20, 30, 45, 60].map(v => `<button class="chip" data-act="quickMin" data-arg="${v}">${v}</button>`).join('')}</div>
        <label class="srow usw"><b class="grow">Geschwitzt</b><input type="checkbox" class="sw" id="uSweat" data-change="unitPrev" aria-label="Geschwitzt"></label>
        <label class="f" style="margin-top:12px"><span>Datum</span><input type="date" id="uDate" value="${sid || today()}" max="${today()}"></label>
        <div id="uOut" class="uout"></div><button class="btn primary block" data-act="quickSave">Speichern</button><button class="btn block" data-act="sheet2" data-arg="startTraining">Andere Vorlage oder leer</button><button class="btn ghost block" data-act="closeSheet">Abbrechen</button>`;
    },
    stage: ({ sid }) => {
      const [y, q] = sid.split('-'), s = C.stageOf(S, y, Number(q), today()), gs = S.goals.filter(g => String(g.year) === y && g.type !== 'weight'); if (!s) return '';
      return `<h3>${QN[q - 1]} ${y}</h3><label class="f"><span>Schwerpunkt</span><select id="sGoal" data-change="stageGoal" data-arg="${sid}">${gs.map(g => `<option value="${g.id}" ${g.id === s.g.id ? 'selected' : ''}>${esc(goalShort(g))}</option>`).join('')}</select></label>
        <label class="f"><span>Etappenziel (<span id="sUnit">${s.unit}</span>)</span><input type="text" inputmode="numeric" id="sT" value="${s.t}"></label>
        <p class="faint small" style="margin:-4px 4px 14px">Beim Training verteilt sich der Rest auf die übrigen Quartale. Dein Jahresziel bleibt gleich.</p>
        <button class="btn primary block" data-act="stageSave" data-arg="${sid}">Speichern</button>${s.own ? `<button class="btn ghost block" data-act="stageReset" data-arg="${sid}">Vorschlag der App nehmen</button>` : ''}<button class="btn ghost block" data-act="closeSheet">Abbrechen</button>`;
    },
    startTraining: () => `<h3>Einheit starten</h3>${startOptions(today())}
      <button class="btn ghost block" data-act="open" data-arg="templates">Vorlagen${S.templates.some(t => !t.archived) ? ' verwalten' : ' anlegen'}</button>
      <button class="btn ghost block" data-act="closeSheet">Abbrechen</button>`,
    picker: ({ sid }) => {
      ui.f.pick.sid = sid;
      const sw = ui.f.pick.swap, s = sw !== undefined ? S.sessions.find(x => x.id === sid) : null, old = s && s.items[sw] ? C.exById(S, s.items[sw].ex) : null;
      const title = old ? `<h3 style="margin-bottom:2px">Tauschen</h3><p class="faint small" style="margin:0 0 12px">Ersatz für ${esc(old.name)}</p>` : '<h3>Übung hinzufügen</h3>';
      return `${title}${filterBar('pick')}<div id="exl-pick">${exListBody('pick')}</div>
        <div style="height:12px"></div>${sid === 'tpl' || old ? '' : `<button class="btn block" data-act="open" data-arg="exEdit::${sid}">Eigene Übung anlegen</button>`}<button class="btn ghost block" data-act="closeSheet">Schließen</button>`;
    }
  };
  Object.assign(SHEETS, TPL_SHEETS);

  // ---------- Gewohnheit speichern (mit festen Regeln) ----------
  function readHabitForm(a) {
    const g = id => document.getElementById(id), t = g('hType'), tIn = g('hTarget'), from = g('hTargetFrom');
    return {
      id: a || null, name: g('hName').value.trim(), emoji: g('hEmoji').value.trim() || '✓', plan: (g('hPlan') || {}).value ? g('hPlan').value.trim() : '',
      start: g('hStart').value || today(), color: ui.draftColor, typeVal: t && !t.disabled ? t.value : null,
      target: tIn ? Math.max(1, Math.min(7, Math.round(C.num(tIn.value) || 3))) : null, targetFrom: from ? from.value : null,
      goalKg: g('hGoalKg') ? C.num(g('hGoalKg').value) : null, goalDate: g('hGoalDate') ? g('hGoalDate').value : null,
      diff: Number((g('hDiff') || {}).value) || 3, vac: g('hVac') ? g('hVac').checked : null
    };
  }
  // Stufe setzen und Bindung führen; Erlaubnis prüft der Aufrufer
  function setDiff(h, d) {
    const old = C.diffOf(h), p = h.prob;
    h.diff = d;
    if (d === 5 && old !== 5) h.prob = { start5: h.start > tomorrow() ? h.start : (S.habits.includes(h) ? tomorrow() : h.start) };
    else if (old === 5 && d < 5 && p && !p.done) { if (today() < p.start5) delete h.prob; else if (d === 4) p.start4 = today(); }
  }
  function commitHabit(f, confirmed) {
    const h0 = f.id ? S.habits.find(x => x.id === f.id) : null;
    if (f.ringOnly) {
      const g = C.diffGate(S, h0, today()); if (!h0 || !g.ok.has(f.diff)) { toast('Diese Stufe ist gerade gesperrt.'); return false; }
      setDiff(h0, f.diff); save(); ui.habitDraft = null; render(); toast('Sehr schwer ab morgen'); return true;
    }
    if (!f.name) { toast('Gib der Gewohnheit einen Namen.'); return false; }
    if (!h0 && C.activeCount(S) >= C.HARD.maxActive) { toast(`Höchstens ${C.HARD.maxActive} aktive Gewohnheiten. Archiviere erst eine.`); return false; }
    const g = C.diffGate(S, h0, today());
    if (!g.ok.has(f.diff)) { toast('Diese Schwierigkeit ist gerade gesperrt.'); return false; }
    if (C.hardBound(g.st) && h0) {
      const curT = C.targetAt(h0, C.weekStart(today()));
      if (h0.type === 'weekly' && f.target && f.target < curT) { toast('Während der Bindung kann das Wochenziel nicht sinken.'); return false; }
    }
    if (h0 && h0.link === 'weightgoal' && (!f.goalKg || f.goalKg < 30 || f.goalKg > 300)) { toast('Prüfe das Zielgewicht.'); return false; }
    if (h0 && h0.link === 'weightgoal' && !f.goalDate) { toast('Gib einen Stichtag an.'); return false; }
    if (h0 && f.diff === 4 && C.diffOf(h0) === 5 && C.hardBound(g.st) && !confirm('Auf „schwer“ herabstufen? Danach folgen 2 Monate Bewährung mit mindestens 98 %.')) return false;
    const newFive = f.diff === 5 && !(h0 && C.diffOf(h0) === 5);
    if (newFive && !h0 && f.start < tomorrow()) f.start = tomorrow();
    if (newFive && !confirmed) { ui.habitDraft = f; openSheet({ name: 'hardConfirm' }); return false; }
    const a = f.id, h = h0 || { id: uid('h'), link: null, archived: false, created: today() };
    h.name = f.name; h.emoji = f.emoji; h.plan = f.plan || undefined;
    h.start = f.start; h.color = f.color || h.color || COLORS[3];
    if (f.vac !== null && f.vac !== undefined) { if (h0) C.setVac(S, h, f.vac, today()); else h.vac = f.vac; }
    const newT = f.target, wasWeekly = h.type === 'weekly';
    if (f.typeVal) { const v = f.typeVal; h.type = v === 'weekly' ? 'weekly' : 'daily'; h.kind = v === 'verzicht' ? 'verzicht' : undefined; }
    if (h.type === 'weekly' && newT) {
      const ws = C.weekStart(today());
      if (!a || !wasWeekly || f.targetFrom === 'all') { h.target = newT; h.targets = []; }
      else if (C.targetAt(h, ws) !== newT) { h.targets = (h.targets || []).filter(x => x.from < ws); h.targets.push({ from: ws, target: newT }); }
    } else if (h.type !== 'weekly') { h.target = 1; h.targets = []; }
    if (h.link === 'weightgoal') { h.goal = { ...(h.goal || {}), kg: f.goalKg, deadline: f.goalDate }; if (!h.autoFrom) h.autoFrom = today(); }
    if (!a) { S.habits.push(h); assignPlants(); }
    if (newFive && !a) { h.diff = 5; h.prob = { start5: h.start }; } else setDiff(h, f.diff);
    for (const n of C.checkGoals(S)) S.notices.push(n);
    ui.habitDraft = null; save(); toast('Gespeichert');
    return true;
  }

  // ---------- Aktionen ----------
  function findSet(arg) { const [sid, idx, si, k] = arg.split(':'); const s = S.sessions.find(x => x.id === sid); return { s, it: s && s.items[Number(idx)], si: Number(si), k }; }
  function toggleCheck(hid, day) {
    const h = S.habits.find(x => x.id === hid); if (!h || h.link === 'sport' || day > today() || day < h.start) return;
    if (C.autoGoal(h) && day >= h.autoFrom) return toast('Wird automatisch aus deinem Gewichtskurs bewertet.');
    S.checks[hid] = S.checks[hid] || {};
    const was = !!S.checks[hid][day];
    if (day !== today() && flag('confirmBackfill') && !confirm(`${dLong(day)}: ${was ? 'Haken entfernen' : 'als erledigt nachtragen'}?`)) return;
    if (was) delete S.checks[hid][day]; else S.checks[hid][day] = 1;
    if (!was && flag('anim')) ui.pop = `${hid}:${day}`;
    save(); render();
  }
  function cloneSets(sets) { return sets.map(x => ({ ...x })); }
  function newSession(mode, date, tplId) {
    const year = date.slice(0, 4);
    // Start erst beim ersten eingetragenen Satz (markStart), damit Nachgetragenes keine falsche Dauer bekommt
    const s = { id: uid('s'), kind: 'training', date, num: C.nextNum(S, year), items: [], note: '', done: false };
    if (mode === 'tpl') {
      const t = C.tplOf(S, tplId); if (!t) return toast('Vorlage nicht gefunden.');
      s.tpl = t.id; s.tplName = tplLabel(t); s.tplItems = JSON.parse(JSON.stringify(t.items));
      t.items.forEach((ti, i) => { if (!C.exById(S, ti.ex)) return; const it = { ex: ti.ex, ti: i, sets: [], note: '', done: false }; if (ti.note) it.tnote = ti.note; prefill(s, it, ti.sets); s.items.push(it); });
    }
    if (mode === 'repeat') {
      const prev = C.trainings(S).filter(x => x.date <= date).pop();
      if (prev) s.items = prev.items.map(i => { const l = C.lastItem(S, i.ex); return { ex: i.ex, sets: l ? cloneSets(l.item.sets) : [], note: '', done: false }; });
    }
    S.sessions.push(s); save(); push('session', { id: s.id });
  }
  function download(name, text) {
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const backupText = () => { S.lastBackup = C.nowLocal(); save(); return JSON.stringify({ ...S, exported: C.nowLocal() }); };
  const backupName = () => `dein-leben-backup-${today()}.json`;

  function unitToast(s) {
    const y = s.date.slice(0, 4); if (s.date < C.UNIT.from) return `Einheit ${s.num} gespeichert`;
    if (!C.isUnit(s)) return 'Kurze Einheit gespeichert. Ein Strauch mehr.';
    const n = C.units(S, `${y}-01-01`, `${y}-12-31`).length, g = trainGoal(y), cb = C.comebacks(S).has(s.id);
    return `${cb ? 'Comeback! ' : ''}Einheit ${n}${g ? ` von ${g.target}` : ''}. ${cb ? 'Ein goldener Baum.' : 'Ein Baum mehr.'}`;
  }
  // Zwischenstand im Abschluss-Sheet ohne Neuaufbau
  function unitPreview() {
    const m = C.num((document.getElementById('uMin') || {}).value), sw = (document.getElementById('uSweat') || {}).checked, el = document.getElementById('uOut'); if (!el) return;
    const ok = m !== null && m >= C.UNIT.min && sw; el.className = `uout ${ok ? 'ok' : ''}`;
    el.innerHTML = ok ? `${TREE}<b>zählt als Einheit</b>` : `${BUSH}<b>kurze Einheit</b><span>${m === null ? 'Dauer fehlt' : m < C.UNIT.min ? `noch ${C.UNIT.min - Math.round(m)} Min.` : 'ohne Schwitzen'}</span>`;
  }
  const ACTIONS = {
    planDay: a => { S.plans = S.plans || {}; if (a < today()) return; if (S.plans[a]) delete S.plans[a]; else S.plans[a] = 1; for (const k of Object.keys(S.plans)) if (k < C.addDays(today(), -60)) delete S.plans[k]; save(); render(); },
    recapDone: () => { S.settings.recapSeen = C.weekStart(today()); save(); render(); },
    mileSeen: a => { S.settings.msSeen = [...(S.settings.msSeen || []), a]; save(); render(); },
    albumYear: a => { const x = top(); if (x && x.name === 'album') { x.year = a; render(); window.scrollTo(0, 0); } },
    unitSave: a => {
      const s = S.sessions.find(x => x.id === a); if (!s) return closeSheet();
      const m = C.num(document.getElementById('uMin').value); if (m === null || m < 1 || m > 600) return toast('Gib die Dauer in Minuten an, z. B. 50.');
      s.mins = Math.round(m); s.sweat = document.getElementById('uSweat').checked; ACTIONS.finish(a);
    },
    // Kurze Einheit oder andere Sportart: ein Formular, sofort gespeichert
    quickSave: a => {
      const m = C.num(document.getElementById('uMin').value), act = document.getElementById('uAct').value.trim(); if (m === null || m < 1 || m > 600) return toast('Gib die Dauer in Minuten an, z. B. 15.');
      const s = { id: uid('m'), kind: 'move', date: document.getElementById('uDate').value || today(), activity: act || 'Kurze Einheit', min: Math.round(m), sweat: document.getElementById('uSweat').checked, note: '', done: true };
      if (s.date > today()) return toast('Das Datum liegt in der Zukunft.');
      if (!/spazier/i.test(s.activity)) s.mini = true;
      S.sessions.push(s); ui.fresh = C.isUnit(s); save(); closeSheet(); toast(s.date < C.UNIT.from ? 'Gespeichert' : unitToast(s));
    },
    quickMin: a => { const el = document.getElementById('uMin'); if (el) { el.value = a; unitPreview(); } },
    stageSave: a => {
      const [y, q] = a.split('-'), g = document.getElementById('sGoal').value, n = Math.round(C.num(document.getElementById('sT').value) || 0); if (n < 1 || n > 366) return toast('Prüfe den Zielwert.');
      S.stages = S.stages || {}; S.stages[y] = { ...(S.stages[y] || {}), [q]: { g, t: n } }; save(); closeSheet(); toast('Etappe gespeichert');
    },
    stageReset: a => { const [y, q] = a.split('-'); if (S.stages && S.stages[y]) delete S.stages[y][q]; save(); closeSheet(); },
    tab: a => {
      const pg = document.getElementById('pager');
      ui.tab = a;
      if (ui.stack.length || !pg) { ui.stack = []; render(); return; }
      ui.jumping = true; clearTimeout(ui.jumpT); ui.jumpT = setTimeout(() => { ui.jumping = false; }, 700);
      syncTabbar();
      pg.scrollTo({ left: tabOrder().indexOf(a) * pg.clientWidth, behavior: 'smooth' });
    },
    goalYear: a => { ui.goalYear = a; render(); },
    saveGoal: a => {
      const [id, y] = a.split(':'); const lock = C.lockState(y, today());
      if (!lock.editable) return toast('Die Ziele sind gerade gesperrt.');
      const title = document.getElementById('gTitle').value.trim(); if (!title) return toast('Gib dem Ziel einen Titel.');
      const type = document.getElementById('gType').value;
      const reasonEl = document.getElementById('gReason'), reason = reasonEl ? reasonEl.value.trim() : '';
      if (lock.needsReason && reason.length < 10) return toast('Bitte begründe die Änderung in einem Satz.');
      let target;
      if (type === 'habit') { target = Math.round(C.num(document.getElementById('gTargetHabit').value) || 0); if (!document.getElementById('gHabit').value) return toast('Lege zuerst eine Gewohnheit an.'); }
      if (type === 'trainings') target = Math.round(C.num(document.getElementById('gTargetTr').value) || 0);
      if (type === 'weight') target = C.num(document.getElementById('gTargetW').value);
      if (!target || target <= 0 || (type === 'habit' && target > ((S.habits.find(h => h.id === document.getElementById('gHabit').value) || {}).type === 'weekly' ? C.weeksInYear(y) : C.daysInYear(y))) || (type === 'weight' && (target < 30 || target > 300))) return toast('Prüfe den Zielwert.');
      if (!id && S.goals.filter(g => String(g.year) === y).length >= 3) return toast('Maximal drei Ziele pro Jahr.');
      const g = id ? S.goals.find(x => x.id === id) : { id: uid('g'), year: y, createdAt: C.nowLocal() };
      g.title = title; g.type = type; g.target = target; g.habitId = type === 'habit' ? document.getElementById('gHabit').value : null;
      if (!id) S.goals.push(g);
      logGoal(y, id ? 'edit' : 'add', title, reason);
      save(); pop(); toast('Ziel gespeichert');
    },
    deleteGoal: a => {
      const g = S.goals.find(x => x.id === a); const lock = C.lockState(g.year, today());
      if (!lock.editable) return toast('Die Ziele sind gerade gesperrt.');
      const reasonEl = document.getElementById('gReason'), reason = reasonEl ? reasonEl.value.trim() : '';
      if (lock.needsReason && reason.length < 10) return toast('Bitte begründe das Löschen im Feld „Begründung“.');
      if (!confirm('Ziel löschen?')) return;
      S.goals = S.goals.filter(x => x.id !== a); logGoal(g.year, 'delete', g.title, reason); save(); pop();
    },
    back: () => pop(),
    open: a => { const [n, ...rest] = a.split(':'); const v = rest.join(':');
      if (n === 'habit' || n === 'session' || n === 'move' || n === 'habitEdit') { ui.draftColor = null; ui.habitDraft = null; push(n, { id: v || null }); }
      else if (n === 'goalEdit') { const [id, y] = v.split(':'); push('goalEdit', { id: id || null, year: y || null }); }
      else if (n === 'exEdit') { const [id, sid] = v.split(':'); push('exEdit', { id: id || null, sessionId: sid || null }); }
      else if (n === 'exStats') push('exStats', { id: v });
      else if (n === 'tplEdit') { ui.tplDraft = null; push('tplEdit', { id: v || null }); }
      else if (n === 'month') push('month', { ym: v || today().slice(0, 7) });
      else if (n === 'catEdit') { ui.draftColor = null; push('catEdit', { idx: v === '' ? null : Number(v) }); }
      else if (n === 'album') push('album', { year: v || null });
      else push(n); },
    dismiss: a => { S.notices.splice(Number(a), 1); save(); render(); },
    startEmpty: () => { S = C.emptyState(); save(); render(); },
    toggle: a => { const [h, d] = a.split(':'); toggleCheck(h, d); },
    sportSheet: a => openSheet({ name: 'sport', date: a.split(':')[1] }),
    sheet3: a => { ui.sheet = { name: 'quick', sid: a }; render(); },
    sheet2: a => { ui.sheet = { name: a }; render(); },
    sheet: a => { const [n, sid] = a.split(':'); if (n === 'picker') ui.f.pick = { q: '', eq: '', mu: '', sid }; openSheet({ name: n, sid }); },
    exFilter: a => { const [ctx, kind, k] = a.split(':'); ui.f[ctx][kind] = ui.f[ctx][kind] === k ? '' : k; render(); },
    exView: a => { const [k, v] = a.split(':'); if (!['exGroup', 'exSort'].includes(k)) return; S.settings[k] = v; save(); render(); },
    fav: a => { const e = C.exById(S, a); if (!e) return; e.fav = !e.fav; save(); render(); },
    adoptEx: a => { const e = C.adopt(S, a); if (!e) return; save(); render(); toast(`${e.name} übernommen`); },
    sRange: a => { ui.sRange = a; render(); },
    mMetric: a => { ui.mMetric = a; render(); },
    month: a => { const t = top(); if (!t || t.name !== 'month' || a > today().slice(0, 7)) return; t.ym = a; render(); window.scrollTo(0, 0); },
    closeSheet: () => closeSheet(),
    cal: a => { const [h, m] = a.split(':'); if (m > today()) return; ui.cal[h] = m; render(); },
    year: a => { const [h, y] = a.split(':'); if (y > today().slice(0, 4)) return; ui.cal[h + 'y'] = y; render(); },
    color: a => { ui.draftColor = a; document.querySelectorAll('.swatch').forEach(b => b.setAttribute('aria-pressed', b.dataset.arg === a)); },
    saveHabit: a => { if (commitHabit(readHabitForm(a), false)) pop(); },
    hardCommit: () => { const f = ui.habitDraft; if (!f) return closeSheet(); ui.sheet = null; if (commitHabit(f, true)) history.go(f.ringOnly ? -1 : -2); else closeSheet(); },
    archiveHabit: a => {
      const h = S.habits.find(x => x.id === a); if (!h) return;
      if (h.archived) { const why = C.activateBlock(S, h, today()); if (why) return toast(why); }
      else { const st = C.hardStatus(S, h, today()); if (C.hardBound(st) && !confirm(`Archivieren? Neue schwere oder sehr schwere Gewohnheiten bleiben bis ${dNum(C.addMonths(st.p.start5, C.HARD.block))} gesperrt.`)) return; }
      h.archived = !h.archived; h.archivedOn = h.archived ? today() : undefined; save(); pop();
    },
    deleteHabit: a => { const hd = S.habits.find(x => x.id === a); if (hd && C.hardBound(C.hardStatus(S, hd, today()))) return toast('Während der Bindung nicht löschbar.'); if (!confirm('Gewohnheit samt Historie löschen?')) return; S.habits = S.habits.filter(x => x.id !== a); delete S.checks[a]; save(); pop(ui.stack.filter(x => x.id === a).length); },
    startTraining: a => { const [mode, date] = a.split(':'); newSession(mode, date || today()); },
    newMove: a => { const m = { id: uid('m'), kind: 'move', date: a || today(), activity: 'Spaziergang', min: 60, note: '', done: true }; S.sessions.push(m); save(); push('move', { id: m.id }); },
    finish: a => {
      const s = S.sessions.find(x => x.id === a); if (!s) return; if (ui.sw) stopSw();
      cleanSession(s);
      // Ab 2027: erst Dauer und Schweiß bestätigen, dann abschließen
      if (!s.done && s.date >= C.UNIT.from && !(ui.sheet && ui.sheet.name === 'unit')) { save(); openSheet({ name: 'unit', sid: s.id }); return; }
      const viaSheet = !!ui.sheet;
      const diffs = !s.done && s.tpl ? C.tplDiff(S, s) : [];
      s.items = s.items.filter(it => !it.skip); s.items.forEach(it => { delete it.skipSets; });
      s.done = true; if (s.startedAt) s.endedAt = s.endedAt || C.nowLocal();
      ui.fresh = C.isUnit(s);
      if (diffs.length) { ui.tplDiffs = { sid: s.id, list: diffs }; save(); if (viaSheet) { ui.sheet = { name: 'tplAdjust', sid: s.id }; render(); } else openSheet({ name: 'tplAdjust', sid: s.id }); return; }
      save(); ui.sheet = null; pop(viaSheet ? 2 : 1); toast(unitToast(s));
    },
    deleteSession: a => { if (!confirm('Wirklich löschen?')) return; S.sessions = S.sessions.filter(x => x.id !== a); save(); pop(); },
    trainMore: () => { ui.trainMore = true; render(); },
    addItem: a => {
      let [sid, ex] = a.split(':'); const s = S.sessions.find(x => x.id === sid);
      if (ex.startsWith('cat~')) { const e = C.adopt(S, ex.slice(4)); if (!e) return; ex = e.id; }
      if (sid === 'tpl') {
        const d = ui.tplDraft; if (!d) return closeSheet();
        const l = C.lastItem(S, ex); d.items.push({ ex, sets: l ? setsOf(l.item) : 3, note: '' }); save(); closeSheet(); return;
      }
      const sw = ui.f.pick.swap;
      if (sw !== undefined && s && s.items[sw]) {
        const it = s.items[sw];
        if (it.ti !== undefined && it.ti !== null) { if (!it.from) it.from = it.ex; if (it.from === ex) delete it.from; }
        const n = Math.max(1, it.sets.length); it.ex = ex; delete it.tnote; prefill(s, it, n);
        delete ui.f.pick.swap; save(); closeSheet(); toast(`${C.exById(S, ex).name} eingesetzt`); return;
      }
      const e = C.exById(S, ex); const l = C.lastItem(S, ex, sid);
      s.items.push({ ex, sets: l ? cloneSets(l.item.sets) : (e.type === 'done' ? [] : [{}]), note: '', done: false });
      save(); closeSheet(); setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 150);
    },
    pain: a => { const { it } = findSet(a + ':0:x'); if (!it) return; if (it.pain) delete it.pain; else it.pain = true; save(); render(); },
    progNo: a => { const { it } = findSet(a + ':0:x'); if (!it) return; it.progNo = true; save(); render(); },
    progOk: a => {
      const { s, it } = findSet(a + ':0:x'); if (!it) return;
      const ex = C.exById(S, it.ex), p = C.progFor(S, it.ex, s, it); if (!ex || !p) return;
      if (p.k === 'goal') { ex.prog = { ...(ex.prog || {}), lo: p.lo, hi: p.hi, src: 'user', raised: s.date }; toast(`Neues Ziel: ${fmtPerf(ex, p.hi)}`); }
      else if (p.w !== undefined) {
        const sign = ex.type === 'assist' ? -1 : 1, same = x => typeof x.w !== 'number' || Math.abs(x.w) === Math.abs(p.from);
        if (!it.sets.length) it.sets.push({});
        for (const x of it.sets) if (same(x)) x.w = sign * p.w;
        toast(`${fmtLoad(ex, p.w)} eingetragen`);
      } else return;
      it.progOk = p.k; save(); render();
    },
    ...TPL_ACTIONS,
    addVac: () => {
      const v = { id: uid('v'), from: document.getElementById('vFrom').value, to: document.getElementById('vTo').value };
      if (document.getElementById('vKind').value) v.kind = 'krank';
      const err = C.vacCheck(S, v, null, today()); if (err) return toast(err);
      S.vacations.push(v); S.vacations.sort((x, y) => x.from.localeCompare(y.from)); save(); render(); toast(v.kind ? 'Eingetragen. Gute Besserung!' : 'Urlaub eingetragen');
    },
    delVac: a => { if (!confirm('Zeitraum löschen? Die Tage zählen dann wieder normal.')) return; S.vacations = S.vacations.filter(v => v.id !== a); save(); render(); },
    addSet: a => { const [sid, idx] = a.split(':'); const it = S.sessions.find(x => x.id === sid).items[Number(idx)]; it.sets.push(it.sets.length ? { ...it.sets[it.sets.length - 1] } : {}); save(); render(); },
    stopwatch: a => {
      if (ui.sw && ui.sw.key === a) {
        const sec = swSec(), { it, si } = findSet(a); stopSw();
        if (it && it.sets[si] && sec > 0) { it.sets[si].s = sec; C.markStart(findSet(a).s); save(); toast(`${clock(sec)} eingetragen`); }
        render(); return;
      }
      startSw(a); render();
    },
    delSet: a => { if (ui.sw && ui.sw.key.startsWith(a + ':')) stopSw(); const { it, si } = findSet(a + ':x'); it.sets.splice(si, 1); save(); render(); },
    delItem: a => { const [sid, idx] = a.split(':'); if (!confirm('Übung aus dieser Einheit entfernen?')) return; if (ui.sw) stopSw(); S.sessions.find(x => x.id === sid).items.splice(Number(idx), 1); save(); render(); },
    moveItem: a => { if (ui.sw) stopSw(); const [sid, idx, dir] = a.split(':'); const it = S.sessions.find(x => x.id === sid).items; const i = Number(idx), j = i + Number(dir); if (j < 0 || j >= it.length) return; [it[i], it[j]] = [it[j], it[i]]; save(); render(); },
    saveEx: a => {
      const [id, sid] = a.split(':'); const name = document.getElementById('eName').value.trim(); if (!name) return toast('Gib der Übung einen Namen.');
      const e = id ? C.exById(S, id) : { id: uid('e') }, oldType = id ? e.type : null, before = JSON.stringify(e);
      e.name = name; e.cat = document.getElementById('eCat').value; e.type = document.getElementById('eType').value; e.uni = document.getElementById('eUni').checked;
      e.muscle = document.getElementById('eMuscle').value || null; e.equip = document.getElementById('eEquip').value; e.fav = document.getElementById('eFav').checked;
      e.m2 = [...document.querySelectorAll('input[name=eM2]:checked')].map(x => x.value).filter(k => k !== e.muscle);
      e.aliases = document.getElementById('eAlias').value.split(',').map(x => x.trim()).filter(Boolean);
      if (['time', 'wtime'].includes(e.type) && document.getElementById('eUnit').value === 'min') e.unit = 'min'; else delete e.unit;
      const perr = readProg(e, oldType);
      if (perr) { if (id) Object.assign(e, JSON.parse(before)); return toast(perr); }
      if (!id) S.exercises.push(e);
      if (sid) { const s = S.sessions.find(x => x.id === sid); s.items.push({ ex: e.id, sets: e.type === 'done' ? [] : [{}], note: '', done: false }); }
      save(); pop(); toast('Gespeichert');
    },
    deleteEx: a => { if (!confirm('Übung löschen?')) return; S.exercises = S.exercises.filter(x => x.id !== a); save(); pop(); },
    endPause: a => { const p = S.pauses.find(x => x.id === a); p.to = C.addDays(today(), -1) < p.from ? today() : C.addDays(today(), -1); save(); render(); toast(`${p.cat}übungen wieder aktiv`); },
    addPause: () => { const cat = document.getElementById('pCat').value; if (C.pauseFor(S, cat)) return toast(`${cat} ist schon pausiert.`); S.pauses.push({ id: uid('p'), cat, from: today(), to: null }); save(); render(); },
    quickWeight: () => addWeight(document.getElementById('quickKg').value, C.nowLocal()),
    addWeight: () => { const w = document.getElementById('wWhen'); addWeight(document.getElementById('wKg').value, w && !w.hidden && w.value ? w.value : C.nowLocal()); },
    toggleWhen: () => { const w = document.getElementById('wWhen'); if (w) w.hidden = !w.hidden; },
    theme: a => { S.settings.theme = a; save(); render(); },
    accent: a => { if (!ACCENTS[a]) return; S.settings.accent = a; save(); render(); },
    moveTab: a => {
      const [i, dir] = a.split(':').map(Number), o = [...tabOrderAll()], j = i + dir;
      if (j < 0 || j >= o.length) return;
      [o[i], o[j]] = [o[j], o[i]]; S.settings.tabOrder = o; save(); render();
    },
    resetLook: () => { LOOK_KEYS.forEach(k => delete S.settings[k]); save(); render(); },
    resetTabs: () => { delete S.settings.tabOrder; delete S.settings.tabHidden; save(); render(); },
    setting: a => {
      const i = a.indexOf(':'), k = a.slice(0, i); let v = a.slice(i + 1);
      if (k === 'backupDays' || k === 'weighStale') v = Number(v);
      if (!SETTABLE[k] || !SETTABLE[k].includes(v)) return;
      S.settings[k] = v; if (k === 'weightRange') ui.range = null; save(); render();
    },
    moveHabit: a => {
      const [i, dir] = a.split(':').map(Number), ids = activeHabits().map(h => h.id), j = i + dir;
      if (j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]]; S.settings.habitOrder = ids; save(); render();
    },
    saveCat: a => {
      const name = document.getElementById('cName').value.trim(); if (!name) return toast('Gib der Kategorie einen Namen.');
      const list = cats(), i = a === '' ? -1 : Number(a);
      if (list.some((c, k) => k !== i && c.name.toLowerCase() === name.toLowerCase())) return toast('Diese Kategorie gibt es schon.');
      const color = ui.draftColor || CAT_COLORS[7];
      if (i < 0) list.push({ name, color });
      else {
        const old = list[i].name; list[i] = { name, color };
        if (old !== name) { S.exercises.forEach(e => { if (e.cat === old) e.cat = name; }); S.pauses.forEach(p => { if (p.cat === old) p.cat = name; }); }
      }
      S.settings.cats = list; save(); pop(); toast('Gespeichert');
    },
    deleteCat: a => {
      const list = cats(), i = Number(a), c = list[i]; if (!c) return;
      if (S.exercises.some(e => e.cat === c.name)) return toast('Zu dieser Kategorie gehören noch Übungen.');
      if (!confirm(`Kategorie „${c.name}“ löschen?`)) return;
      list.splice(i, 1); S.settings.cats = list; save(); pop();
    },
    moveCat: a => {
      const [i, dir] = a.split(':').map(Number), list = cats(), j = i + dir;
      if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]]; S.settings.cats = list; save(); render();
    },
    delWeight: a => { const i = a.lastIndexOf(':'); const t = a.slice(0, i), kg = Number(a.slice(i + 1)); if (!confirm(`Eintrag ${C.fmt(kg)} kg vom ${dNum(t)} löschen?`)) return; const k = S.weights.findIndex(w => w.t === t && w.kg === kg); if (k >= 0) S.weights.splice(k, 1); save(); render(); },
    dupKeep: a => { const k = setting('dupKeep', []).filter(x => x !== a); S.settings.dupKeep = [...k, a]; save(); render(); },
    dupUndo: a => { S.settings.dupKeep = setting('dupKeep', []).filter(x => x !== a); save(); render(); },
    dupDel: a => {
      const x = C.altDuplicates(S.weights).find(y => y.key === a); if (!x) return;
      if (!confirm(`Eintrag ${C.fmt(x.w.kg)} kg vom ${dNum(x.w.t)} ${x.w.t.slice(11, 16)} löschen?`)) return;
      const i = S.weights.indexOf(x.w); if (i >= 0) S.weights.splice(i, 1); save(); render(); toast('Eintrag gelöscht');
    },
    range: a => { ui.range = a; render(); },
    metric: a => { const i = a.indexOf(':'); ui.metric[a.slice(0, i)] = a.slice(i + 1); render(); },
    saveMeasure: () => {
      // Taille reicht; Körperfett nur, wenn auch Hals und Körpergröße da sind
      const neck = C.num(document.getElementById('mNeck').value), waist = C.num(document.getElementById('mWaist').value);
      if (waist === null || waist < 40 || waist > 250) return toast('Gib die Taille in cm an, z. B. 112.');
      const hEl = document.getElementById('mH'), hv = hEl ? C.num(hEl.value) : null;
      if (neck !== null && !S.settings.heightCm && !hv) return toast('Für Körperfett brauche ich deine Körpergröße.');
      if (hv) S.settings.heightCm = hv;
      const fat = neck === null ? null : C.navyFat(S.settings.heightCm, neck, waist); if (neck !== null && fat === null) return toast('Prüfe die Umfänge: Taille muss größer als Hals sein.');
      S.measurements.push({ t: (document.getElementById('mDate').value || today()) + 'T12:00', neck, waist, fat: fat === null ? null : Math.round(fat * 10) / 10 });
      save(); render(); toast(fat === null ? `Taille ${C.fmtW(waist)} cm gespeichert` : `Taille ${C.fmtW(waist)} cm · Körperfett ${C.fmt(fat)} % gespeichert`);
    },
    delMeasure: a => { if (!confirm('Messung löschen?')) return; S.measurements = S.measurements.filter(m => m.t !== a); save(); render(); },
    backup: () => { download(backupName(), backupText()); toast('Backup gespeichert (Ordner Downloads)'); render(); },
    shareBackup: async () => {
      const file = new File([backupText()], backupName(), { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Dein Leben Backup' }); } catch (e) { /* abgebrochen */ } }
      else toast('Teilen wird hier nicht unterstützt. Nutze „Backup speichern“.');
      render();
    }
  };
  function addWeight(v, when) {
    const kg = C.num(v); if (kg === null || kg < 30 || kg > 300) return toast('Gib dein Gewicht in kg an, z. B. 111,2.');
    const before = C.weightStatus(S.weights).phase;
    S.weights.push({ t: when, kg, src: 'app', note: '' });
    const after = C.weightStatus(S.weights).phase;
    for (const n of C.checkGoals(S)) S.notices.push(n);
    if (wGoals() && after !== before) S.notices.push(`Neue Phase: ${C.PHASES[after].label}, ab jetzt ${C.PHASES[after].rhythm}.`);
    save(); render(); toast(`${C.fmt(kg)} kg gespeichert`);
  }

  // Eingaben ohne Neuaufbau (Fokus bleibt)
  const INPUTS = {
    unitPrev: () => unitPreview(),
    hardHint: () => updateHardHint(),
    set: (el, a) => {
      const { s, it, si, k } = findSet(a); if (!it) return;
      const ex = C.exById(S, it.ex);
      let v = k === 'incl' ? (el.value.trim() || null) : k === 's' ? C.parseTime(el.value, ex && ex.unit) : C.num(el.value);
      if (ex && ex.type === 'assist' && k === 'w' && v !== null) v = -Math.abs(v);
      it.sets[si][k] = v; delete it.sets[si].pre; if (v !== null) C.markStart(s); saveSoon();
      el.removeAttribute('placeholder');
      if (k === 'w') { const ci = capInfo(s, it); if (ci) { el.classList.toggle('over', typeof v === 'number' && v > ci.lim + 1e-9); const h = document.getElementById(`cap-${s.id}-${a.split(':')[1]}`); if (h) h.hidden = !ci.over; } }
    },
    tplName: el => { if (ui.tplDraft) ui.tplDraft.name = el.value; },
    tplNote: (el, a) => { const d = ui.tplDraft; if (d && d.items[Number(a)]) d.items[Number(a)].note = el.value; },
    exSearch: (el, a) => { ui.f[a].q = el.value; const box = document.getElementById('exl-' + a); if (box) box.innerHTML = exListBody(a); },
    itemNote: (el, a) => { const [sid, idx] = a.split(':'); S.sessions.find(x => x.id === sid).items[Number(idx)].note = el.value; saveSoon(); },
    sessNote: (el, a) => { S.sessions.find(x => x.id === a).note = el.value; saveSoon(); },
    moveField: (el, a) => { const [id, k] = a.split(':'); const m = S.sessions.find(x => x.id === id); m[k] = k === 'min' ? (C.num(el.value) || 0) : el.value; saveSoon(); },
    navyPreview: () => {
      const h = S.settings.heightCm || C.num((document.getElementById('mH') || {}).value);
      const f = C.navyFat(h, C.num(document.getElementById('mNeck').value), C.num(document.getElementById('mWaist').value));
      document.getElementById('navyOut').textContent = f === null ? '– %' : `${C.fmt(f)} %`;
    }
  };
  const CHANGES = {
    unitPrev: () => unitPreview(),
    stageGoal: (el, a) => { const [y, q] = a.split('-'), keep = S.stages; S.stages = { ...(S.stages || {}), [y]: { ...((S.stages || {})[y] || {}), [q]: { g: el.value } } }; const s = C.stageOf(S, y, Number(q), today()); S.stages = keep; if (s) { document.getElementById('sT').value = s.t; document.getElementById('sUnit').textContent = s.unit; } },
    sessUnit: (el, a) => { const [id, k] = a.split(':'), s = S.sessions.find(x => x.id === id); if (!s) return; if (k === 'sweat') s.sweat = el.checked; else { const m = C.num(el.value); if (m === null || m < 1 || m > 600) { toast('Prüfe die Dauer.'); return render(); } if (s.kind === 'move') s.min = Math.round(m); else s.mins = Math.round(m); } save(); render(); },
    wGoals: el => { S.settings.wGoals = el.checked; save(); render(); },
    vacKind: (el, a) => { const v = S.vacations.find(x => x.id === a); if (v) { v.kind = el.value === 'krank' ? 'krank' : undefined; save(); render(); } },
    goalHabit: el => { const h = S.habits.find(x => x.id === el.value), y = el.dataset.arg; if (!h) return; const w = h.type === 'weekly'; document.getElementById('gHabLbl').textContent = goalHabLbl(h, y); document.getElementById('gTargetHabit').value = w ? Math.min(46, C.weeksInYear(y)) : C.daysInYear(y); },
    vacTo: (el, a) => {
      const v = S.vacations.find(x => x.id === a); if (!v) return;
      const err = C.vacCheck(S, { ...v, to: el.value }, v, today()); if (err) { toast(err); render(); return; }
      v.to = el.value; save(); render();
    },
    restore: el => {
      const f = el.files && el.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = C.validate(JSON.parse(r.result));
          if (S && !confirm('Alle Daten in der App werden durch diese Datei ersetzt. Fortfahren?')) return;
          S = data; upgrade(); S.notices = S.notices || []; for (const n of C.checkGoals(S)) S.notices.push(n);
          save(); ui.tab = tabOrder()[0]; if (ui.stack.length) pop(ui.stack.length); else render(); toast('Daten geladen');
        } catch (e) { toast(e.message || 'Die Datei konnte nicht gelesen werden.'); }
      };
      r.readAsText(f);
    },
    sessDate: (el, a) => {
      const s = S.sessions.find(x => x.id === a); if (!el.value) return; const y = el.value.slice(0, 4); if (y !== s.date.slice(0, 4)) s.num = C.nextNum(S, y); s.date = el.value;
      // Nachgetragen: Uhrzeiten passen nicht mehr zum Datum, also leeren (nur bei dieser Einheit, auf deine Änderung hin)
      if (s.startedAt && s.startedAt.slice(0, 10) !== s.date) { delete s.startedAt; delete s.endedAt; }
      save(); render();
    },
    moveField: (el, a) => INPUTS.moveField(el, a),
    itemDone: (el, a) => { const [sid, idx] = a.split(':'); const s = S.sessions.find(x => x.id === sid); s.items[Number(idx)].done = el.checked; if (el.checked) C.markStart(s); save(); },
    goalType: el => { document.querySelectorAll('[data-gtype]').forEach(x => { x.hidden = x.dataset.gtype !== el.value; }); },
    flag: (el, a) => { if (!(a in FLAGS)) return; S.settings[a] = el.checked; save(); render(); },
    ringToggle: (el, a) => { const ex = setting('ringExclude', []).filter(x => x !== a); if (!el.checked) ex.push(a); S.settings.ringExclude = ex; save(); render(); },
    habitDiff: (el, a) => {
      const h = S.habits.find(x => x.id === a); if (!h) return;
      const d = Math.max(1, Math.min(5, Number(el.value) || 3));
      if (!C.diffGate(S, h, today()).ok.has(d)) { toast('Diese Stufe ist gerade gesperrt.'); return render(); }
      if (d === 4 && C.diffOf(h) === 5 && C.hardBound(C.hardStatus(S, h, today())) && !confirm('Auf „schwer“ herabstufen? Danach folgen 2 Monate Bewährung mit mindestens 98 %.')) { el.value = '5'; return; }
      if (d === 5 && C.diffOf(h) !== 5) { el.value = String(C.diffOf(h)); ui.habitDraft = { ringOnly: true, id: h.id, diff: 5 }; return openSheet({ name: 'hardConfirm' }); }
      setDiff(h, d); save(); render();
    },
    hardHint: () => updateHardHint(),
    equip: (el, a) => { const on = equipOn().filter(k => k !== a); if (el.checked) on.push(a); S.settings.equipOn = Object.keys(C.EQUIP).filter(k => on.includes(k)); save(); render(); },
    tplRot: el => { if (ui.tplDraft) { ui.tplDraft.rot = el.checked; render(); } },
    exTypeShow: el => { const w = document.getElementById('eUnitWrap'); if (w) w.hidden = !['time', 'wtime'].includes(el.value); },
    tabShow: (el, a) => {
      const h = tabHidden().filter(x => x !== a); if (!el.checked) h.push(a);
      S.settings.tabHidden = h; if (h.includes(ui.tab)) ui.tab = tabOrder()[0]; save(); render();
    },
    weightLines: el => {
      const v = el.value.split(/[\s;]+/).map(x => C.num(x.replace(/,+$/, ''))).filter(x => x !== null && x >= 30 && x <= 300);
      S.settings.weightLines = [...new Set(v)].sort((x, y) => y - x).slice(0, 6); save(); render();
      toast(S.settings.weightLines.length ? `Markierungen: ${S.settings.weightLines.map(C.fmtW).join(' · ')} kg` : 'Keine Markierungen');
    },
    altFat: el => { S.settings.showAltFat = el.checked; save(); render(); },
    chartSoll: el => { S.settings.chartSoll = el.checked; save(); render(); },
    height: el => { const v = C.num(el.value); S.settings.heightCm = v; save(); toast(v ? `Körpergröße ${C.fmt(v, 0)} cm` : 'Körpergröße entfernt'); }
  };

  // Automatisches Backup beim ersten Tippen (Downloads brauchen eine Nutzeraktion)
  const backupDue = () => S && (!S.lastBackup || C.diffDays(S.lastBackup.slice(0, 10), today()) >= backupDays());
  document.addEventListener('click', e => { if (backupDue() && !e.target.closest('[data-act=backup],[data-act=shareBackup]')) { download(backupName(), backupText()); toast('Automatisches Backup gespeichert (Downloads)'); } }, true);
  // Wischen erkennen: Nur ein waagerechtes Wischen darf die Seite wechseln. Öffnet sich die Tastatur, schiebt der Browser
  // die Seitenleiste sonst beim Einblenden des Eingabefelds teils seitlich weg (ab 2.13.1 wieder eingerastet).
  let tx = null;
  document.addEventListener('touchstart', e => { ui.touching = true; ui.swipe = false; tx = e.touches[0] ? e.touches[0].clientX : null; }, { passive: true, capture: true });
  document.addEventListener('touchmove', e => { if (tx !== null && e.touches[0] && Math.abs(e.touches[0].clientX - tx) > 8) ui.swipe = true; }, { passive: true, capture: true });
  const touchEnd = () => { ui.touching = false; };
  document.addEventListener('touchend', touchEnd, { passive: true, capture: true });
  document.addEventListener('touchcancel', touchEnd, { passive: true, capture: true });
  const typing = () => { const a = document.activeElement; return !!(a && a.closest && a.closest('#pager') && a.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea,select')); };
  // Seitenleiste exakt auf die aktuelle Seite setzen (nicht während Wischen oder Sprung per Tab)
  function realign() {
    const pg = document.getElementById('pager'); if (!pg || ui.jumping || ui.touching) return;
    const x = tabOrder().indexOf(ui.tab) * pg.clientWidth;
    if (Math.abs(pg.scrollLeft - x) > 1) pg.scrollLeft = x;
  }
  // Aktive Seite aus der Scrollposition ableiten (ohne Neuaufbau)
  document.addEventListener('scroll', e => {
    const pg = e.target; if (!pg || pg.id !== 'pager' || ui.jumping) return;
    if (typing() && !ui.swipe) { realign(); return; }
    const k = tabOrder()[Math.round(pg.scrollLeft / pg.clientWidth)];
    if (k && k !== ui.tab) { ui.tab = k; syncTabbar(); }
  }, true);
  document.addEventListener('scrollend', e => {
    const pg = e.target; if (!pg || pg.id !== 'pager') return;
    ui.jumping = false;
    // Unterbrochenes Einrasten (z. B. Tippen ins Feld während des Wischens): auf die nächste ganze Seite setzen
    if (!ui.touching && Math.abs(pg.scrollLeft / pg.clientWidth - Math.round(pg.scrollLeft / pg.clientWidth)) > 0.002) {
      const k = tabOrder()[Math.round(pg.scrollLeft / pg.clientWidth)]; if (k) { ui.tab = k; syncTabbar(); }
      realign();
    }
  }, true);
  window.addEventListener('resize', () => { const pg = document.getElementById('pager'); if (pg && !ui.jumping) pg.scrollLeft = tabOrder().indexOf(ui.tab) * pg.clientWidth; });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { realign(); setTimeout(realign, 350); });
  // Während der Eingabe die Tab-Leiste ausblenden: mehr Platz über der Tastatur
  document.addEventListener('focusin', () => { const t = typing(); document.body.classList.toggle('kb', t); if (t) { ui.swipe = false; requestAnimationFrame(realign); setTimeout(realign, 400); } });
  document.addEventListener('focusout', () => setTimeout(() => { document.body.classList.toggle('kb', typing()); realign(); }, 0));

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (el.dataset.act === 'closeSheet' && e.target.closest('[data-stop]') && el.classList.contains('scrim')) return;
    if (el.disabled) return;
    const fn = ACTIONS[el.dataset.act]; if (fn) { e.preventDefault(); fn(el.dataset.arg); }
  });
  document.addEventListener('input', e => { const el = e.target.closest('[data-input]'); if (el && INPUTS[el.dataset.input]) INPUTS[el.dataset.input](el, el.dataset.arg); });
  document.addEventListener('change', e => { const el = e.target.closest('[data-change]'); if (el && CHANGES[el.dataset.change]) CHANGES[el.dataset.change](el, el.dataset.arg); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { clearTimeout(saveTimer); if (S) save(); } else if (S && !document.activeElement.matches('input,textarea')) render(); });
  window.addEventListener('popstate', e => {
    const st = e.state || { depth: 0, sheet: false };
    if (!st.sheet) ui.sheet = null;
    ui.stack = ui.stack.slice(0, st.depth);
    render();
  });
  history.replaceState({ depth: 0, sheet: false }, '');

  // Start
  // Speichern auch nach Datenumstellungen beim Laden (z. B. Übungskatalog)
  // Einmalig ab 3.0.0: neue Listenansicht als Standard, Pflanzen zuordnen
  function upgrade() { if (!S.settings.v3) { S.settings.heuteView = 'list'; S.settings.v3 = true; } assignPlants(); }
  if (S) { upgrade(); const n = C.checkGoals(S); if (n.length) S.notices.push(...n); save(); }
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) location.reload(); });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();

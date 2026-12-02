{
"use strict";
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ESC[c]);
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const enc = encodeURIComponent;

const L = (window.L || []).slice().sort((a, b) => a.d - b.d);
const BY = {}; L.forEach(x => { BY[x.d] = x; });
const N = L.length;
const X = window.X || {};
const weekOf = d => Math.min(7, Math.ceil(d / 7));
const WEEKS = [
  ["الهيكل (HTML)", "HTML: structure"],
  ["النماذج وبداية CSS", "Forms and first CSS"],
  ["ترتيب الصفحة", "Page layout"],
  ["لمسات المصمم", "The designer's touch"],
  ["الدماغ (JavaScript)", "JavaScript: the brain"],
  ["برمجة أقوى", "Stronger JavaScript"],
  ["ورشة المحترفين", "The pro workshop"]
];
const weekDays = w => L.filter(x => weekOf(x.d) === w).map(x => x.d);

/* ---------- language ---------- */
let LANG = "ar";
const T = x => {
  if (x == null) return "";
  if (!Array.isArray(x)) return fmt(x);
  if (LANG === "en") return fmt(x[1]);
  if (LANG === "ar") return fmt(x[0]);
  return fmt(x[0]) + '<span class="tr" lang="en" dir="ltr">' + fmt(x[1]) + "</span>";
};
const P = x => Array.isArray(x) ? x[LANG === "en" ? 1 : 0] : String(x == null ? "" : x);
const UI = {
  brand: ["رحلة الويب", "Web Journey"],
  map: ["الخريطة", "Map"], pg: ["الملعب", "Playground"], games: ["الألعاب", "Games"], exams: ["الامتحانات", "Exams"], nb: ["دفتري", "Notebook"], cert: ["الشهادة", "Certificate"],
  xp: ["نقطة", "XP"], streak: ["أيام متتالية", "day streak"], days: ["يوم", "days"],
  syncAcc: ["محفوظ في حسابك", "Saved to your account"], syncLoc: ["محفوظ على هذا الجهاز", "Saved on this device"],
  homeT: ["من الصفر إلى أول موقع لك", "From zero to your first website"],
  homeL: ["50 يومًا، ساعة كل يوم، بالحاسوب والدفتر والقلم. اضغط أي محطة لتفتح درسها.", "50 days, one hour a day, with your laptop, notebook and pen. Tap any station to open its lesson."],
  cont: ["تابع من هنا", "Continue here"], start: ["ابدأ", "Start"], day: ["اليوم", "Day"], week: ["الأسبوع", "Week"], here: ["أنت هنا", "You are here"],
  proj: ["مشروع", "Project"], final: ["النهائي", "Final"],
  progress: ["تقدّمك", "Your progress"], level: ["المستوى", "Level"], next: ["التالي", "Next"],
  routine: ["ساعتك اليومية", "Your daily hour"], badges: ["الأوسمة", "Badges"], weeks: ["كل الدروس", "All lessons"], res: ["قنوات ومواقع مجانية", "Free channels and sites"],
  story: ["الحكاية", "The story"], learn: ["تعلّم", "Learn"], try: ["جرّب الكود", "Try the code"], tryNote: ["عدّل الكود وشاهد النتيجة فورًا.", "Edit the code and see the result right away."],
  laptopOnly: ["هذا الكود يعمل على حاسوبك فقط، انسخه إلى ملف وجرّبه هناك.", "This code only works on your laptop: copy it into a file and run it there."],
  task: ["على حاسوبك", "On your laptop"], hint: ["تلميح", "Hint"], sol: ["الحل", "Solution"], solP: ["الحل الكامل", "Full solution"],
  openPg: ["افتحه في الملعب", "Open in playground"], copy: ["نسخ", "Copy"], copied: ["تم النسخ", "Copied"],
  steps: ["خطوات المشروع", "Project steps"], quiz: ["اختبار اليوم", "Today's quiz"], retake: ["أعد الاختبار", "Retake"],
  right: ["صحيح!", "Correct!"], wrong: ["ليس تمامًا.", "Not quite."],
  nbT: ["في دفترك", "In your notebook"], nbDone: ["كتبتها في دفتري", "I wrote it in my notebook"],
  commT: ["تحدّي التواصل", "People skills challenge"], vidsT: ["شاهد عن الموضوع", "Watch about it"],
  doneB: ["أنهيت هذا اليوم", "I finished this day"], doneY: ["أنهيته، أحسنت!", "Done, well done!"], undo: ["تراجع", "Undo"],
  prev: ["السابق", "Previous"], nextD: ["اليوم التالي", "Next day"], back: ["الخريطة", "Map"],
  examW: ["امتحان الأسبوع", "Week exam"], finalEx: ["الامتحان النهائي", "Final exam"], toCert: ["شهادتي", "My certificate"],
  run: ["▶ تشغيل", "▶ Run"], reset: ["الأصل", "Original"], pc: ["حاسوب", "Laptop"], phone: ["هاتف", "Phone"],
  tabHint: ["Tab يضيف مسافتين. للخروج من المحرر: Esc ثم Tab.", "Tab adds two spaces. To leave the editor: Esc then Tab."],
  conHd: ["الكونسول", "Console"]
};
const ui = k => UI[k] ? UI[k][LANG === "en" ? 1 : 0] : k;

/* ---------- state ---------- */
const KEY = "rihla-web-50";
const blank = () => ({ v: 1, lang: "ar", done: {}, quiz: {}, steps: {}, notes: {}, exams: {}, games: {}, days: [], name: "" });
let S = blank();
function norm(o) {
  const b = blank();
  if (!o || typeof o !== "object") return b;
  for (const k of Object.keys(b)) {
    const v = o[k];
    if (v == null) continue;
    if (Array.isArray(b[k])) { if (Array.isArray(v)) b[k] = v.filter(s => typeof s === "string"); }
    else if (typeof b[k] === "object") { if (typeof v === "object" && !Array.isArray(v)) b[k] = Object.assign({}, v); }
    else if (typeof v === typeof b[k]) b[k] = v;
  }
  if (!["ar", "en", "both"].includes(b.lang)) b.lang = "ar";
  return b;
}
function merge(a, b) {
  const r = blank();
  r.lang = a.lang; r.name = a.name || b.name;
  for (const k of ["done", "steps", "notes"]) r[k] = Object.assign({}, b[k], a[k]);
  r.quiz = Object.assign({}, b.quiz, a.quiz);
  for (const k of ["exams", "games"]) {
    const keys = new Set(Object.keys(a[k]).concat(Object.keys(b[k])));
    keys.forEach(x => { r[k][x] = Math.max(+a[k][x] || 0, +b[k][x] || 0); });
  }
  r.days = Array.from(new Set(a.days.concat(b.days))).sort().slice(-400);
  return r;
}
let dbRef = null, saving = false, again = false, sTimer = 0, synced = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (dbRef) { clearTimeout(sTimer); sTimer = setTimeout(flush, 1500); }
}
async function flush() {
  if (!dbRef) return;
  if (saving) { again = true; return; }
  saving = true;
  try { await dbRef.set(JSON.parse(JSON.stringify(S))); synced = true; }
  catch (e) {
    synced = false;
    if (e && ["invalid_argument", "revoked", "not_granted", "capability_disabled", "capability_removed", "quota_exceeded"].includes(e.code)) dbRef = null;
  }
  saving = false;
  renderStats();
  if (again) { again = false; flush(); }
}
async function connect() {
  try {
    if (!window.claude || typeof window.claude.use !== "function") return;
    const db = await window.claude.use("db");
    const user = await window.claude.use("user");
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    const ref = db.doc("data/users/" + id + "/progress");
    const snap = await Promise.race([ref.get(), new Promise((_, no) => setTimeout(() => no({ code: "timeout" }), 10000))]);
    if (snap && snap.exists) S = merge(S, norm(snap.data()));
    dbRef = ref; synced = true;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    await flush();
    route();
  } catch (e) { /* stays on this device */ }
}
const todayStr = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function touch() { const t = todayStr(); if (!S.days.includes(t)) S.days.push(t); }
function streak() {
  const set = new Set(S.days); const d = new Date(); let n = 0;
  if (!set.has(todayStr(d))) d.setDate(d.getDate() - 1);
  while (set.has(todayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const cnt = o => Object.keys(o).filter(k => o[k]).length;
function quizRight() {
  let c = 0;
  for (const k in S.quiz) {
    const m = /^d(\d+)-(\d+)$/.exec(k); if (!m) continue;
    const q = BY[+m[1]] && BY[+m[1]].q && BY[+m[1]].q[+m[2]];
    if (q && q[2] === S.quiz[k]) c++;
  }
  return c;
}
function xp() {
  const g = S.games;
  let x = cnt(S.done) * 50 + quizRight() * 10 + cnt(S.steps) * 5 + cnt(S.notes) * 10;
  for (const k in S.exams) if (S.exams[k] >= 70) x += 100;
  x += ((g.match_html ? 1 : 0) + (g.match_css ? 1 : 0) + (g.match_js ? 1 : 0)) * 30;
  x += (g.color_easy || 0) * 2 + (g.color_hard || 0) * 4 + (g.bug || 0) * 5 + (g.flex || 0) * 5 + Math.min(60, (g.tf || 0) * 2);
  return x;
}
const LEVELS = [[0, ["مبتدئ صغير", "Little beginner"]], [300, ["مستكشف", "Explorer"]], [800, ["بنّاء", "Builder"]], [1500, ["مصمم صاعد", "Rising designer"]], [2400, ["مبرمج شاب", "Young coder"]], [3400, ["صانع مواقع", "Web maker"]], [4500, ["بطل الويب", "Web hero"]]];
function level(x) {
  let i = 0; while (i + 1 < LEVELS.length && x >= LEVELS[i + 1][0]) i++;
  const nx = LEVELS[i + 1];
  return { i, name: LEVELS[i][1], from: LEVELS[i][0], to: nx ? nx[0] : null, nextName: nx ? nx[1] : null };
}
const weekDone = w => weekDays(w).every(d => S.done[d]);
const BADGES = [
  [["الخطوة الأولى", "First step"], () => !!S.done[1], 1],
  [["مهندس الهياكل", "Structure engineer"], () => weekDone(1), 1],
  [["صانع النماذج", "Form maker"], () => weekDone(2), 2],
  [["سيد الترتيب", "Layout master"], () => weekDone(3), 3],
  [["فنان التصميم", "Design artist"], () => weekDone(4), 4],
  [["صاحب الدماغ", "The brain"], () => weekDone(5), 5],
  [["مبرمج اللعب", "Game coder"], () => weekDone(6), 6],
  [["المحترف", "The pro"], () => weekDone(7), 7],
  [["دفتر مرتب", "Tidy notebook"], () => cnt(S.notes) >= 15, 3],
  [["لاعب", "Player"], () => Object.keys(S.games).length > 0, 2],
  [["ناجح", "Passer"], () => Object.values(S.exams).some(v => v >= 70), 4],
  [["سلسلة 7 أيام", "7-day streak"], () => streak() >= 7, 1],
  [["بطل الويب", "Web hero"], () => (S.exams.final || 0) >= 70, 7]
];
const nextDay = () => { for (const x of L) if (!S.done[x.d]) return x.d; return N; };

/* ---------- toast & confetti ---------- */
let tT = 0;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 2600); }
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cs = ["#e8562a", "#c2255c", "#2a7de1", "#0b8f8f", "#f2c200", "#5b4bd6", "#ffd23f"];
  for (let i = 0; i < 36; i++) {
    const c = document.createElement("i"); c.className = "conf";
    c.style.left = Math.random() * 100 + "vw"; c.style.background = cs[i % cs.length];
    c.style.animationDelay = Math.random() * 0.4 + "s"; c.style.animationDuration = 1.2 + Math.random() * 0.8 + "s";
    document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
  }
}
function copyText(txt, btn) {
  const ok = () => { if (btn) { const o = btn.textContent; btn.textContent = ui("copied"); setTimeout(() => { btn.textContent = o; }, 1400); } };
  try { navigator.clipboard.writeText(txt).then(ok, () => toast(ui("copy") + " ✗")); } catch (e) { toast(ui("copy") + " ✗"); }
}

/* ---------- chrome ---------- */
function applyLang() {
  const h = document.documentElement;
  h.lang = LANG === "en" ? "en" : "ar";
  h.dir = LANG === "en" ? "ltr" : "rtl";
  document.title = ui("brand");
  $("#brandname").textContent = ui("brand");
  $$("#langs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
}
const TABS = [["map", "map"], ["playground", "pg"], ["games", "games"], ["exams", "exams"], ["notebook", "nb"], ["certificate", "cert"]];
function renderTabs(cur) {
  $("#tabs").innerHTML = TABS.map(([h, k]) => `<a href="#${h}"${cur === h ? ' aria-current="page"' : ""}>${esc(ui(k))}</a>`).join("");
}
function renderStats() {
  const x = xp(), lv = level(x), st = streak();
  $("#stats").innerHTML =
    `<span class="chip"><b>${x}</b> ${esc(ui("xp"))}</span>` +
    `<span class="chip">${esc(P(lv.name))}</span>` +
    `<span class="chip"><b>${st}</b> ${esc(ui("streak"))}</span>` +
    `<span class="chip"><b dir="ltr">${cnt(S.done)}/${N}</b> ${esc(ui("days"))}</span>` +
    `<span class="sync">${esc(ui(dbRef && synced ? "syncAcc" : "syncLoc"))}</span>`;
}

/* ---------- playground ---------- */
const PGS = new Set();
const CAP = '<script>(function(){function s(t,a){try{parent.postMessage({__pg:1,t:t,m:a.map(function(x){try{return (x&&typeof x==="object")?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}}["log","warn","error","info"].forEach(function(k){var o=console[k];console[k]=function(){s(k,[].slice.call(arguments));try{o.apply(console,arguments)}catch(e){}}});window.addEventListener("error",function(e){s("error",[e.message+(e.lineno?" (line "+e.lineno+" سطر)":"")])});window.alert=function(m){s("info",["alert: "+m])};window.prompt=function(m){s("info",["prompt: "+m]);return null};document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href")||"")){e.preventDefault();s("info",["link → "+a.getAttribute("href")])}})})();<\/script>';
function buildDoc(code) {
  if (/<html[\s>]/i.test(code)) {
    if (/<head[^>]*>/i.test(code)) return code.replace(/<head[^>]*>/i, m => m + CAP);
    return code.replace(/<html[^>]*>/i, m => m + CAP);
  }
  const rtl = /[؀-ۿ]/.test(code);
  return '<!DOCTYPE html><html lang="' + (rtl ? "ar" : "en") + '" dir="' + (rtl ? "rtl" : "ltr") + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + CAP + '<style>body{font-family:Tahoma,Arial,sans-serif;padding:12px;line-height:1.6;color:#222;background:#fff}</style></head><body>' + code + "</body></html>";
}
window.addEventListener("message", e => {
  const d = e.data; if (!d || d.__pg !== 1) return;
  for (const p of PGS) if (p.fr.contentWindow === e.source) { p.log(d.t, d.m); break; }
});
function makePG(host, code, opts = {}) {
  host.classList.add("pg"); if (opts.wide) host.classList.add("wide");
  host.innerHTML =
    `<div class="pg-bar"><button class="btn sm run" type="button">${esc(ui("run"))}</button>` +
    `<button class="btn sm ghost reset" type="button">${esc(ui("reset"))}</button>` +
    `<button class="btn sm ghost cp" type="button">${esc(ui("copy"))}</button><span class="sp"></span>` +
    `<div class="seg" role="group"><button type="button" data-w="pc" aria-pressed="true">${esc(ui("pc"))}</button><button type="button" data-w="phone" aria-pressed="false">${esc(ui("phone"))}</button></div></div>` +
    `<div class="pg-body"><div><textarea class="pg-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="code"></textarea><div class="hint">${esc(ui("tabHint"))}</div></div>` +
    `<div class="pg-view"><div class="pg-frame"><iframe sandbox="allow-scripts" title="preview"></iframe></div><div class="pg-con" dir="ltr" hidden></div></div></div>`;
  const ta = $("textarea", host), fr = $("iframe", host), con = $(".pg-con", host), box = $(".pg-frame", host);
  const orig = code; ta.value = code;
  const size = () => { ta.rows = Math.min(30, Math.max(8, ta.value.split("\n").length + 1)); };
  const p = {
    fr,
    log(t, m) {
      con.hidden = false;
      const ln = document.createElement("div"); ln.className = "ln " + t; ln.textContent = (t === "error" ? "✗ " : "› ") + m;
      con.appendChild(ln); while (con.children.length > 200) con.removeChild(con.children[1]); con.scrollTop = con.scrollHeight;
    }
  };
  PGS.add(p);
  function run() {
    con.textContent = "";
    const hd = document.createElement("div"); hd.className = "ln hd"; hd.textContent = ui("conHd"); con.appendChild(hd);
    con.hidden = !/<script/i.test(ta.value);
    fr.srcdoc = buildDoc(ta.value);
    if (opts.onChange) opts.onChange(ta.value);
  }
  let deb = 0, escMode = false;
  ta.addEventListener("input", () => { size(); clearTimeout(deb); deb = setTimeout(run, 700); });
  ta.addEventListener("keydown", e => {
    if (e.key === "Escape") { escMode = true; return; }
    if (e.key === "Tab" && !escMode && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input"));
    } else if (e.key !== "Tab") escMode = false;
  });
  ta.addEventListener("blur", () => { escMode = false; });
  $(".run", host).addEventListener("click", run);
  $(".reset", host).addEventListener("click", () => { ta.value = orig; size(); run(); });
  $(".cp", host).addEventListener("click", e => copyText(ta.value, e.currentTarget));
  $$(".seg button", host).forEach(b => b.addEventListener("click", () => {
    $$(".seg button", host).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    box.classList.toggle("phone", b.dataset.w === "phone");
  }));
  size(); run();
  return p;
}

/* ---------- views ---------- */
let GT = 0; // game timer
function show(name) {
  clearInterval(GT); PGS.clear();
  $$(".view").forEach(v => { v.hidden = v.id !== "v-" + name; });
  renderTabs(name === "day" ? "map" : name);
  renderStats();
}
function route() {
  const h = (location.hash || "").slice(1);
  const m = /^day-(\d+)$/.exec(h);
  if (m && BY[+m[1]]) { show("day"); renderDay(+m[1]); }
  else if (h === "playground") { show("playground"); renderPlayground(); }
  else if (h === "games") { show("games"); renderGames(); }
  else if (h === "exams") { show("exams"); renderExams(); }
  else if (h === "notebook") { show("notebook"); renderNotebook(); }
  else if (h === "certificate") { show("certificate"); renderCert(); }
  else { show("map"); renderHome(); }
}

/* ---------- home ---------- */
let mapRO = null;
function starPath(cx, cy, R) {
  let d = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * 0.52 : R; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); }
  return d + "Z";
}
function drawMap() {
  const svg = $("#mapsvg"); if (!svg) return;
  const fig = svg.parentElement; const W = fig.clientWidth; if (!W) return;
  const cols = W >= 700 ? 10 : W >= 480 ? 8 : 7;
  const rows = Math.ceil(N / cols);
  const padX = Math.max(30, Math.round(W * 0.05));
  const stepX = (W - 2 * padX) / (cols - 1);
  const r = Math.max(13, Math.min(22, stepX * 0.33));
  const gap = Math.max(2 * r + 46, Math.min(96, r * 4.2));
  const top = r + 46, H = Math.round(top + (rows - 1) * gap + r * 1.6 + 16);
  if (Math.abs(fig.clientHeight - H) > 1) fig.style.height = H + "px";
  const rtl = LANG !== "en";
  const pts = [];
  for (let i = 0; i < N; i++) {
    const row = Math.floor(i / cols), c = i % cols, cc = row % 2 === 0 ? c : cols - 1 - c;
    pts.push([rtl ? W - padX - cc * stepX : padX + cc * stepX, top + row * gap]);
  }
  let path = "M" + pts[0][0].toFixed(1) + " " + pts[0][1];
  for (let i = 1; i < N; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if (y0 === y1) path += " L" + x1.toFixed(1) + " " + y1;
    else { const o = (x0 < W / 2 ? -1 : 1) * padX * 0.95; path += " C" + (x0 + o).toFixed(1) + " " + y0 + " " + (x1 + o).toFixed(1) + " " + y1 + " " + x1.toFixed(1) + " " + y1; }
  }
  const cur = nextDay();
  let s = `<path class="road" d="${path}" stroke-width="${(r * 1.25).toFixed(1)}"/><path class="roadline" d="${path}"/>`;
  pts.forEach(([x, y], i) => {
    const d = i + 1, o = BY[d], w = weekOf(d), done = !!S.done[d];
    const label = ui("day") + " " + d + ": " + P(o.t);
    let shape;
    if (o.final) shape = `<path class="sh" d="${starPath(x, y, r * 1.45)}"/>`;
    else if (o.proj) shape = `<rect class="sh" x="${(x - r).toFixed(1)}" y="${(y - r).toFixed(1)}" width="${(2 * r).toFixed(1)}" height="${(2 * r).toFixed(1)}" rx="${(r * 0.35).toFixed(1)}"/>`;
    else shape = `<circle class="sh" cx="${x.toFixed(1)}" cy="${y}" r="${r.toFixed(1)}"/>`;
    const ring = d === cur && !done ? `<circle class="ring" cx="${x.toFixed(1)}" cy="${y}" r="${(r + 6).toFixed(1)}"/>` : "";
    s += `<a href="#day-${d}" class="st w${w}${done ? " done" : ""}" aria-label="${esc(label)}"><title>${esc(label)}</title>${ring}${shape}<text class="num" x="${x.toFixed(1)}" y="${y}" font-size="${Math.round(r * (d === 50 ? 0.7 : 0.8))}">${d}</text></a>`;
  });
  if (cur) {
    const [x, y] = pts[cur - 1], lb = ui("here"), tw = Math.max(64, lb.length * 7.6 + 22), dy = y - r * (BY[cur].final ? 1.45 : 1) - 10;
    s += `<g class="pin" transform="translate(${x.toFixed(1)} ${dy.toFixed(1)})" aria-hidden="true"><rect x="${(-tw / 2).toFixed(1)}" y="-28" width="${tw.toFixed(1)}" height="22" rx="11"/><path d="M-6 -7 L0 0 L6 -7Z"/><text y="-17">${esc(lb)}</text></g>`;
  }
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = s;
}
function medal(on, w) {
  const c = `var(--m${w})`;
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 2h6l4 12h-8zM26 2h6l-2 12h-6z" fill="${c}" opacity=".55"/><circle cx="24" cy="29" r="16" fill="${c}"/><circle cx="24" cy="29" r="11.5" fill="none" stroke="var(--bg)" stroke-width="2" opacity=".7"/><path d="${starPath(24, 29.5, 8)}" fill="var(--bg)"/></svg>`;
}
const RES = [
  ["Elzero Web School", ["يوتيوب · بالعربية · من الصفر", "YouTube · Arabic · from zero"], "https://www.youtube.com/@ElzeroWebSchool"],
  ["freeCodeCamp", ["يوتيوب · بالإنجليزية · دورات كاملة", "YouTube · English · full courses"], "https://www.youtube.com/@freecodecamp"],
  ["Grafikart", ["بالفرنسية · دروس فيديو", "French · video tutorials"], "https://grafikart.fr"],
  ["CS50 Harvard", ["أشهر دورة مجانية للتفكير كمبرمج", "The most famous free course to think like a coder"], "https://cs50.harvard.edu/x/"],
  ["MDN Web Docs", ["المرجع الرسمي لـ HTML وCSS وJS", "The official HTML, CSS and JS reference"], "https://developer.mozilla.org"],
  ["Flexbox Froggy", ["لعبة لتعلم Flexbox", "A game to learn Flexbox"], "https://flexboxfroggy.com"],
  ["Grid Garden", ["لعبة لتعلم CSS Grid", "A game to learn CSS Grid"], "https://cssgridgarden.com"],
  ["CSS Diner", ["لعبة لتعلم محددات CSS", "A game to learn CSS selectors"], "https://flukeout.github.io"],
  ["TED · Julian Treasure", ["كيف تتكلم فيرغب الناس في الاستماع", "How to speak so that people want to listen"], "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen"],
  ["TED · Celeste Headlee", ["10 طرق لمحادثة أفضل", "10 ways to have a better conversation"], "https://www.ted.com/talks/celeste_headlee_10_ways_to_have_a_better_conversation"]
];
const ROUTINE = [
  ["10", ["اقرأ الحكاية والدرس بهدوء.", "Read the story and the lesson calmly."]],
  ["10", ["مهمة الدفتر بالقلم: ارسم واكتب بيدك.", "Notebook task with a pen: draw and write by hand."]],
  ["30", ["التمرين على الحاسوب. حاول وحدك قبل التلميح.", "The laptop exercise. Try alone before the hint."]],
  ["5", ["اختبار اليوم.", "Today's quiz."]],
  ["5", ["تحدي التواصل، ولعبة قصيرة إذا أردت.", "The people-skills challenge, and a short game if you like."]]
];
function renderHome() {
  const v = $("#v-map"), cur = nextDay(), co = BY[cur], x = xp(), lv = level(x), dn = cnt(S.done);
  const pct = lv.to ? Math.round((x - lv.from) / (lv.to - lv.from) * 100) : 100;
  const circ = 2 * Math.PI * 48, off = circ * (1 - dn / N);
  v.innerHTML =
  `<div class="band home"><div class="wrap">
    <div class="hello">
      <div><h1>${T(UI.homeT)}</h1><p class="lead">${T(UI.homeL)}</p></div>
      <a class="next w${weekOf(cur)}" href="#day-${cur}"><span class="big">${cur}</span><span class="k">${esc(ui("cont"))} · ${esc(ui("week"))} ${weekOf(cur)}</span><strong>${T(co.t)}</strong><span class="btn go">${esc(ui("start"))}</span></a>
    </div>
    <div class="fig map" id="mapfig"><svg id="mapsvg" role="group" aria-label="${esc(ui("map"))}"></svg></div>
    <div class="legend">${WEEKS.map((w, i) => `<span class="w${i + 1}"><i></i>${esc(ui("week"))} ${i + 1}: ${esc(P(w))}</span>`).join("")}<span class="w6"><i class="sq"></i>${esc(ui("proj"))}</span></div>
  </div></div>
  <div class="band"><div class="wrap cards3">
    <div class="card"><h2>${esc(ui("progress"))}</h2>
      <div class="prog"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ringbg" cx="60" cy="60" r="48"/><circle class="ringfg" cx="60" cy="60" r="48" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/><text class="ringtx" x="60" y="60">${dn}/${N}</text></svg>
      <div><div class="xpbig">${x} <small style="font-size:16px">${esc(ui("xp"))}</small></div><div>${esc(ui("level"))}: <b>${esc(P(lv.name))}</b></div>
      <div class="meter"><i style="width:${pct}%"></i></div><div class="mut" style="font-size:14px">${lv.to ? esc(ui("next")) + ": " + esc(P(lv.nextName)) + " · " + lv.to : "★"}</div>
      <div style="margin-top:6px"><b>${streak()}</b> ${esc(ui("streak"))}</div></div></div>
    </div>
    <div class="card"><h2>${esc(ui("routine"))}</h2><ul class="routine">${ROUTINE.map(r => `<li><b>${r[0]}′</b><span>${T(r[1])}</span></li>`).join("")}</ul>
      <p class="mut" style="font-size:14px;margin-top:8px">${T(["لم تفهم درسًا؟ أعده غدًا. لا بأس أن يأخذ اليوم يومين.", "Didn't get a lesson? Redo it tomorrow. It's fine if a day takes two."])}</p></div>
    <div class="card"><h2>${esc(ui("badges"))}</h2><div class="badges">${BADGES.map(b => { const on = b[1](); return `<div class="badge${on ? "" : " off"}">${medal(on, b[2])}${esc(P(b[0]))}</div>`; }).join("")}</div></div>
  </div></div>
  <div class="band" style="padding-top:0"><div class="wrap"><h2 style="margin-bottom:16px">${esc(ui("weeks"))}</h2><div class="weeks">
    ${WEEKS.map((w, i) => `<div class="wk w${i + 1}"><h3><i></i>${esc(ui("week"))} ${i + 1}: ${esc(P(w))}</h3><ol>${weekDays(i + 1).map(d => `<li><a href="#day-${d}"><span class="n">${d}</span><span>${esc(P(BY[d].t))}</span><span class="ck">${S.done[d] ? "✓" : ""}</span></a></li>`).join("")}</ol></div>`).join("")}
  </div></div></div>
  <div class="band" style="padding-top:0"><div class="wrap"><h2 style="margin-bottom:6px">${esc(ui("res"))}</h2>
    <p class="mut" style="margin-bottom:14px">${T(["الدروس هنا مكتوبة خصيصًا لك. وفي كل درس أزرار تبحث لك عن فيديو الموضوع في هذه القنوات.", "The lessons here are written for you. Each lesson has buttons that search these channels for a video on its topic."])}</p>
    <div class="res">${RES.map(r => `<a href="${r[2]}" target="_blank" rel="noopener"><b>${esc(r[0])}</b><span>${esc(P(r[1]))}</span></a>`).join("")}</div>
  </div></div>
  <footer><div class="wrap">${T(["رحلة الويب · 50 يومًا من HTML وCSS وJavaScript وحسن التعامل مع الناس.", "Web Journey · 50 days of HTML, CSS, JavaScript and treating people well."])}</div></footer>`;
  if (mapRO) mapRO.disconnect();
  mapRO = new ResizeObserver(() => drawMap());
  mapRO.observe($("#mapfig"));
  drawMap();
}

/* ---------- day ---------- */
function renderDay(d) {
  const x = BY[d], w = weekOf(d), v = $("#v-day");
  const arrowB = LANG === "en" ? "← " : "→ ", arrowN = LANG === "en" ? " →" : " ←";
  const run = x.run !== false && !!x.code;
  const vids = x.yt ? [
    ["Elzero Web School", ["بالعربية", "Arabic"], "https://www.youtube.com/results?search_query=" + enc("Elzero Web School " + x.yt)],
    ["freeCodeCamp", ["بالإنجليزية", "English"], "https://www.youtube.com/results?search_query=" + enc("freeCodeCamp " + x.yt)],
    ["MDN", ["مرجع", "Reference"], "https://developer.mozilla.org/en-US/search?q=" + enc(x.yt)]
  ] : [];
  const tag = x.final ? ui("final") : x.proj ? ui("proj") + " " + x.proj : "";
  v.innerHTML =
  `<div class="band dayhead w${w}"><div class="wrap" style="width:100%">
     <div class="crumbs"><a href="#map">${arrowB}${esc(ui("back"))}</a><span>${esc(ui("day"))} ${d} / ${N} · ${esc(ui("week"))} ${w}: ${esc(P(WEEKS[w - 1]))}${tag ? " · " + esc(tag) : ""}</span></div>
     <h1>${T(x.t)}</h1><p class="sub">${T(x.s)}</p>
   </div><div class="dbig" aria-hidden="true">${d}</div></div>
  <div class="band w${w}"><div class="daygrid">
    <div class="dmain">
      <section class="blk story"><h2><i></i>${esc(ui("story"))}</h2><p>${T(x.story)}</p></section>
      ${x.pts ? `<section class="blk"><h2><i></i>${esc(ui("learn"))}</h2><ul class="pts">${x.pts.map(p => `<li>${T(p)}</li>`).join("")}</ul></section>` : ""}
      ${x.code ? `<section class="blk"><h2><i></i>${esc(ui("try"))}</h2>${run ? `<p class="mut" style="margin-bottom:10px">${esc(ui("tryNote"))}</p><div id="lessonpg"></div>` : `<p class="mut">${esc(ui("laptopOnly"))}</p><pre>${esc(x.code)}</pre><div class="row"><button class="btn sm ghost" type="button" data-copy="code">${esc(ui("copy"))}</button></div>`}</section>` : ""}
      ${x.steps ? `<section class="blk"><h2><i></i>${esc(ui("steps"))}</h2><ol class="steps">${x.steps.map((s, i) => `<li><label><input type="checkbox" data-step="d${d}-${i}"${S.steps["d" + d + "-" + i] ? " checked" : ""}><span>${T(s)}</span></label></li>`).join("")}</ol>
        ${x.sol ? `<details><summary>${esc(ui("solP"))}</summary><pre>${esc(x.sol)}</pre><div class="row"><button class="btn sm ghost" type="button" data-copy="sol">${esc(ui("copy"))}</button><button class="btn sm ghost" type="button" data-open="sol">${esc(ui("openPg"))}</button></div></details>` : ""}
        <div class="row"><a class="btn" href="#exams" data-exam="w${w}">${esc(ui("examW"))} ${w}</a></div></section>` : ""}
      ${x.task ? `<section class="blk"><h2><i></i>${esc(ui("task"))}</h2><p>${T(x.task)}</p>
        ${x.hint ? `<details><summary>${esc(ui("hint"))}</summary><p>${T(x.hint)}</p></details>` : ""}
        ${x.sol ? `<details><summary>${esc(ui("sol"))}</summary><pre>${esc(x.sol)}</pre><div class="row"><button class="btn sm ghost" type="button" data-copy="sol">${esc(ui("copy"))}</button><button class="btn sm ghost" type="button" data-open="sol">${esc(ui("openPg"))}</button></div></details>` : ""}</section>` : ""}
      ${x.q ? `<section class="blk"><h2><i></i>${esc(ui("quiz"))}</h2><div id="quiz"></div></section>` : ""}
      ${x.final ? `<section class="blk"><div class="row"><a class="btn" href="#exams" data-exam="final">${esc(ui("finalEx"))}</a><a class="btn ghost" href="#certificate">${esc(ui("toCert"))}</a></div></section>` : ""}
    </div>
    <aside class="dside">
      <div class="nb"><h3>${esc(ui("nbT"))}</h3><p>${T(x.note)}</p><label class="tick"><input type="checkbox" id="nbtick"${S.notes[d] ? " checked" : ""}>${esc(ui("nbDone"))}</label></div>
      <div class="comm"><h3>${esc(ui("commT"))}</h3><p>${T(x.comm)}</p></div>
      ${vids.length ? `<div><h3 style="margin-bottom:8px">${esc(ui("vidsT"))}</h3><div class="vids">${vids.map(a => `<a href="${a[2]}" target="_blank" rel="noopener">${esc(a[0])}<span>${esc(P(a[1]))}</span></a>`).join("")}</div></div>` : ""}
      <div class="donebox" id="donebox"></div>
    </aside>
  </div>
  <nav class="pn">${d > 1 ? `<a class="btn ghost" href="#day-${d - 1}">${arrowB}${esc(ui("prev"))}</a>` : "<span></span>"}${d < N ? `<a class="btn" href="#day-${d + 1}">${esc(ui("nextD"))}${arrowN}</a>` : ""}</nav></div>`;
  if (run) makePG($("#lessonpg"), x.code);
  $$("[data-copy]", v).forEach(b => b.addEventListener("click", () => copyText(b.dataset.copy === "code" ? x.code : x.sol, b)));
  $$("[data-open]", v).forEach(b => b.addEventListener("click", () => {
    const onlyScript = /^\s*<script>/i.test(x.sol) && x.code && /<script>[\s\S]*<\/script>/i.test(x.code);
    PG_DRAFT = onlyScript ? x.code.replace(/<script>[\s\S]*<\/script>/i, () => x.sol.trim()) : x.sol;
    location.hash = "#playground";
  }));
  $$("[data-exam]", v).forEach(a => a.addEventListener("click", () => { PENDING_EXAM = a.dataset.exam; }));
  $$("[data-step]", v).forEach(c => c.addEventListener("change", () => { if (c.checked) { S.steps[c.dataset.step] = true; touch(); } else delete S.steps[c.dataset.step]; save(); renderStats(); }));
  $("#nbtick").addEventListener("change", e => { if (e.target.checked) { S.notes[d] = true; touch(); toast("+10 " + ui("xp")); } else delete S.notes[d]; save(); renderStats(); });
  if (x.q) renderQuiz(d);
  renderDone(d);
  window.scrollTo(0, 0);
}
function renderDone(d) {
  const box = $("#donebox"); if (!box) return;
  if (S.done[d]) box.innerHTML = `<p style="font-weight:700;color:var(--ok);margin-bottom:8px">✓ ${esc(ui("doneY"))}</p><button class="btn sm ghost" type="button" id="undo">${esc(ui("undo"))}</button>`;
  else box.innerHTML = `<button class="btn" type="button" id="markdone">${esc(ui("doneB"))} · +50</button>`;
  const md = $("#markdone"), un = $("#undo");
  if (md) md.addEventListener("click", () => { S.done[d] = true; touch(); save(); renderStats(); renderDone(d); confetti(); toast("+50 " + ui("xp")); });
  if (un) un.addEventListener("click", () => { delete S.done[d]; save(); renderStats(); renderDone(d); });
}
function renderQuiz(d) {
  const x = BY[d], box = $("#quiz"); if (!box) return;
  let answered = 0;
  box.innerHTML = x.q.map((q, i) => {
    const key = "d" + d + "-" + i, a = S.quiz[key], has = a !== undefined; if (has) answered++;
    return `<div class="qq"><p>${i + 1}. ${T(q[0])}</p><div class="opts">${q[1].map((o, j) => {
      let c = "opt"; if (has) { if (j === q[2]) c += " right"; else if (j === a) c += " wrong"; }
      return `<button type="button" class="${c}" data-k="${key}" data-j="${j}"${has ? " disabled" : ""}>${T(o)}</button>`;
    }).join("")}</div>${has ? `<div class="expl${a === q[2] ? "" : " no"}"><b>${esc(ui(a === q[2] ? "right" : "wrong"))}</b> ${T(q[3])}</div>` : ""}</div>`;
  }).join("") + (answered ? `<button type="button" class="btn sm ghost" id="retake">${esc(ui("retake"))}</button>` : "");
  $$(".opt", box).forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.k, j = +b.dataset.j; S.quiz[k] = j; touch(); save(); renderStats();
    const q = x.q[+k.split("-")[1]]; if (q[2] === j) toast("+10 " + ui("xp"));
    renderQuiz(d);
  }));
  const rt = $("#retake"); if (rt) rt.addEventListener("click", () => { x.q.forEach((_, i) => delete S.quiz["d" + d + "-" + i]); save(); renderStats(); renderQuiz(d); });
}

/* ---------- playground view ---------- */
let PG_DRAFT = null;
const PGK = "rihla-web-pg";
const TEMPLATES = [
  [["صفحة فارغة", "Blank page"], `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>صفحتي</title>
  <style>
    body { font-family: Tahoma, sans-serif; }
  </style>
</head>
<body>
  <h1>مرحبًا!</h1>
</body>
</html>`],
  [["بطاقة CSS", "CSS card"], `<style>
  .card {
    max-width: 280px;
    padding: 20px;
    border-radius: 16px;
    background: #fff3c4;
    border: 2px solid #1b1b1f;
    transition: transform 0.3s;
  }
  .card:hover { transform: translateY(-6px) rotate(-1deg); }
</style>
<div class="card">
  <h2>بطاقتي</h2>
  <p>غيّر الألوان والمسافات وشاهد النتيجة.</p>
</div>`],
  [["زر JavaScript", "JavaScript button"], `<button id="b">اضغطني</button>
<p id="t"></p>
<script>
  let n = 0;
  document.querySelector("#b").addEventListener("click", function () {
    n = n + 1;
    document.querySelector("#t").textContent = "ضغطت " + n + " مرة";
    console.log("نقرة رقم " + n);
  });
</script>`],
  [["نرد عشوائي", "Random dice"], `<style>
  #dice { font-size: 80px; text-align: center; }
  button { display: block; margin: auto; font-size: 20px; padding: 8px 20px; }
</style>
<div id="dice">?</div>
<button id="roll">ارمِ النرد</button>
<script>
  document.querySelector("#roll").addEventListener("click", function () {
    const n = Math.floor(Math.random() * 6) + 1;
    document.querySelector("#dice").textContent = n;
  });
</script>`]
];
function renderPlayground() {
  const v = $("#v-playground");
  let code = PG_DRAFT;
  if (code == null) { try { code = localStorage.getItem(PGK); } catch (e) {} }
  if (code == null) code = TEMPLATES[0][1];
  PG_DRAFT = null;
  v.innerHTML = `<div class="band"><div class="wrap">
    <h1 style="font-size:clamp(30px,4vw,44px)">${T(["الملعب: جرّب أي شيء", "Playground: try anything"])}</h1>
    <p class="mut" style="margin:8px 0 14px">${T(["اكتب HTML وCSS وJavaScript هنا. ما تكتبه يُحفظ على هذا الجهاز.", "Write HTML, CSS and JavaScript here. Your code is saved on this device."])}</p>
    <div class="row" style="margin-bottom:14px">${TEMPLATES.map((t, i) => `<button type="button" class="btn sm ghost" data-t="${i}">${esc(P(t[0]))}</button>`).join("")}</div>
    <div id="bigpg"></div></div></div>`;
  const mount = c => makePG($("#bigpg"), c, { wide: true, onChange: val => { try { localStorage.setItem(PGK, val); } catch (e) {} } });
  mount(code);
  $$("[data-t]", v).forEach(b => b.addEventListener("click", () => { PGS.clear(); mount(TEMPLATES[+b.dataset.t][1]); }));
}

/* ---------- games ---------- */
let GAME = "match";
const GAMES = [
  ["match", ["طابِق المصطلح", "Match the term"], ["ذاكرة: الوسم ومعناه", "Memory: term and meaning"]],
  ["color", ["خمّن اللون", "Guess the color"], ["أسماء الألوان وأكواد HEX", "Color names and HEX codes"]],
  ["bug", ["صيّاد الأخطاء", "Bug hunter"], ["اضغط على السطر الخاطئ", "Tap the wrong line"]],
  ["flex", ["رتّب الصناديق", "Arrange the boxes"], ["Flexbox بالأزرار", "Flexbox with buttons"]],
  ["tf", ["سباق صح أو خطأ", "True or false race"], ["60 ثانية، أقصى نتيجة", "60 seconds, top score"]]
];
function bestOf(k) {
  const g = S.games;
  if (k === "match") return (g.match_html ? 1 : 0) + (g.match_css ? 1 : 0) + (g.match_js ? 1 : 0) + "/3";
  if (k === "color") return (g.color_easy || 0) + " · " + (g.color_hard || 0);
  if (k === "bug") return (g.bug || 0) + "/" + X.bugs.length;
  if (k === "flex") return (g.flex || 0) + "/" + X.flex.length;
  return String(g.tf || 0);
}
function setGame(key, val) { S.games[key] = Math.max(+S.games[key] || 0, val); touch(); save(); renderStats(); }
function renderGames() {
  const v = $("#v-games");
  v.innerHTML = `<div class="band"><div class="wrap">
    <h1 style="font-size:clamp(30px,4vw,44px);margin-bottom:16px">${T(["العب وتعلّم", "Play and learn"])}</h1>
    <div class="gpick">${GAMES.map(g => `<button type="button" data-g="${g[0]}" aria-pressed="${g[0] === GAME}"><b>${esc(P(g[1]))}</b><span>${esc(P(g[2]))}</span><span class="best">★ ${esc(bestOf(g[0]))}</span></button>`).join("")}</div>
    <div class="garea" id="garea"></div></div></div>`;
  $$("[data-g]", v).forEach(b => b.addEventListener("click", () => { GAME = b.dataset.g; clearInterval(GT); renderGames(); }));
  const a = $("#garea");
  ({ match: gMatch, color: gColor, bug: gBug, flex: gFlex, tf: gTF })[GAME](a);
}
function gMatch(a, set) {
  set = set || gMatch.set || "html"; gMatch.set = set;
  const pairs = X.match[set];
  const cards = shuffle(pairs.flatMap((p, i) => [{ id: i, code: true, v: p[0] }, { id: i, code: false, v: p[1] }]));
  let open = [], hit = new Set(), moves = 0, lock = false;
  a.innerHTML = `<div class="ghead"><div class="row" style="margin:0">${["html", "css", "js"].map(s => `<button type="button" class="pill" data-set="${s}" aria-pressed="${s === set}">${s.toUpperCase()}</button>`).join("")}</div><div class="score" id="mv">0</div></div>
    <div class="mgrid">${cards.map((c, i) => `<button type="button" class="mcard" data-i="${i}" aria-label="?">?</button>`).join("")}</div>`;
  $$("[data-set]", a).forEach(b => b.addEventListener("click", () => gMatch(a, b.dataset.set)));
  const btns = $$(".mcard", a);
  const face = (b, c) => { b.classList.add("open"); b.classList.toggle("code", c.code); b.innerHTML = c.code ? esc(c.v) : T(c.v); b.setAttribute("aria-label", c.code ? c.v : P(c.v)); };
  const hide = b => { b.className = "mcard"; b.textContent = "?"; b.setAttribute("aria-label", "?"); };
  btns.forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.i, c = cards[i];
    if (lock || hit.has(i) || open.includes(i)) return;
    face(b, c); open.push(i);
    if (open.length === 2) {
      moves++; $("#mv", a).textContent = moves;
      const [p, q] = open;
      if (cards[p].id === cards[q].id && p !== q) {
        hit.add(p); hit.add(q); btns[p].classList.add("hit"); btns[q].classList.add("hit"); open = [];
        if (hit.size === cards.length) { setGame("match_" + set, 1); confetti(); toast(P(["أحسنت! ", "Well done! "]) + moves + P([" محاولة", " moves"])); }
      } else { lock = true; setTimeout(() => { hide(btns[p]); hide(btns[q]); open = []; lock = false; }, 950); }
    }
  }));
}
function gColor(a, lvl) {
  lvl = lvl || gColor.lvl || "easy"; gColor.lvl = lvl;
  let round = 0, score = 0;
  const steps = [0, 51, 102, 153, 204, 255];
  const hex = (r, g, b) => "#" + [r, g, b].map(n => n.toString(16).padStart(2, "0")).join("");
  function next() {
    if (round >= 10) {
      setGame("color_" + lvl, score);
      a.innerHTML = `<div class="ghead"><h2>${T(["النتيجة", "Score"])}</h2></div><p class="big" style="text-align:center">${score}/10</p><div class="row" style="justify-content:center"><button class="btn" type="button" id="again">${T(["العب مرة أخرى", "Play again"])}</button></div>`;
      if (score >= 8) confetti();
      $("#again", a).addEventListener("click", () => gColor(a, lvl)); return;
    }
    round++;
    let color, opts, right, label;
    if (lvl === "easy") {
      const pool = shuffle(X.colors.slice()), c = pool[0];
      color = c[2]; opts = shuffle(pool.slice(0, 4)); right = opts.indexOf(c);
      label = o => LANG === "en" ? o[0] : LANG === "ar" ? o[1] + " · " + o[0] : o[0] + " · " + o[1];
    } else {
      const pick = () => steps[Math.floor(Math.random() * steps.length)];
      const rgb = [pick(), pick(), pick()]; color = hex(...rgb);
      const set = new Set([color]);
      const vars = shuffle([[rgb[1], rgb[0], rgb[2]], [rgb[2], rgb[1], rgb[0]], [rgb[0], rgb[2], rgb[1]], [255 - rgb[0], rgb[1], rgb[2]], [rgb[0], 255 - rgb[1], rgb[2]], [rgb[0], rgb[1], 255 - rgb[2]], [255 - rgb[0], 255 - rgb[1], 255 - rgb[2]]]);
      for (const vv of vars) { if (set.size >= 4) break; set.add(hex(...vv)); }
      while (set.size < 4) set.add(hex(pick(), pick(), pick()));
      opts = shuffle(Array.from(set)); right = opts.indexOf(color); label = o => o;
    }
    a.innerHTML = `<div class="ghead"><div class="row" style="margin:0"><button type="button" class="pill" data-l="easy" aria-pressed="${lvl === "easy"}">${T(["سهل: الأسماء", "Easy: names"])}</button><button type="button" class="pill" data-l="hard" aria-pressed="${lvl === "hard"}">${T(["صعب: HEX", "Hard: HEX"])}</button></div><div class="score">${round}/10 · ★ ${score}</div></div>
      <div class="swatch" style="background:${color}"></div>
      <div class="copts">${opts.map((o, i) => `<button type="button" class="opt" data-i="${i}">${esc(label(o))}</button>`).join("")}</div><div id="cx"></div>`;
    $$("[data-l]", a).forEach(b => b.addEventListener("click", () => gColor(a, b.dataset.l)));
    $$(".copts .opt", a).forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.i; if (i === right) score++;
      $$(".copts .opt", a).forEach((x, j) => { x.disabled = true; if (j === right) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); });
      const ex = lvl === "hard" ? T(["في #RRGGBB: أول رقمين للأحمر، ثم الأخضر، ثم الأزرق. 00 = لا شيء، ff = أقصى قوة. الجواب: ", "In #RRGGBB: the first pair is red, then green, then blue. 00 = none, ff = full. Answer: "]) + `<code dir="ltr">${color}</code>` : "";
      $("#cx", a).innerHTML = `<div class="expl${i === right ? "" : " no"}"><b>${esc(ui(i === right ? "right" : "wrong"))}</b> ${ex}</div><div class="row"><button class="btn" type="button" id="nx">${esc(ui("next"))}</button></div>`;
      $("#nx", a).addEventListener("click", next); $("#nx", a).focus();
    }));
  }
  next();
}
function gBug(a, idx) {
  const solved = S.games.bug || 0;
  if (idx == null) idx = Math.min(solved, X.bugs.length - 1);
  const lv = X.bugs[idx];
  a.innerHTML = `<div class="ghead"><div class="dots">${X.bugs.map((_, i) => `<button type="button" data-lv="${i}" class="${i < solved ? "ok" : ""}" aria-current="${i === idx}"${i > solved ? " disabled" : ""}>${i + 1}</button>`).join("")}</div></div>
    <p style="margin-bottom:10px;font-weight:700">${T(["في هذا الكود سطر واحد خاطئ. اضغط عليه!", "One line in this code is wrong. Tap it!"])}</p>
    <div class="codebox">${lv.lines.map((l, i) => `<button type="button" data-ln="${i}"><span class="ln">${i + 1}</span><span>${esc(l)}</span></button>`).join("")}</div><div id="bx"></div>`;
  $$("[data-lv]", a).forEach(b => b.addEventListener("click", () => gBug(a, +b.dataset.lv)));
  $$("[data-ln]", a).forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.ln;
    if (i === lv.bad) {
      b.classList.add("right"); $$("[data-ln]", a).forEach(x => { x.disabled = true; });
      setGame("bug", idx + 1);
      const last = idx + 1 >= X.bugs.length;
      $("#bx", a).innerHTML = `<div class="expl"><b>${esc(ui("right"))}</b> ${T(lv.e)}</div>${last ? "" : `<div class="row"><button class="btn" type="button" id="nx">${esc(ui("next"))}</button></div>`}`;
      if (last) { confetti(); toast(P(["أصبحت صيّاد أخطاء محترفًا!", "You're a pro bug hunter!"])); }
      else $("#nx", a).addEventListener("click", () => gBug(a, idx + 1));
    } else {
      b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 700);
      $("#bx", a).innerHTML = `<div class="expl no"><b>${esc(ui("wrong"))}</b> ${T(["هذا السطر سليم. انظر بدقة إلى الأقواس والنقاط والأسماء.", "This line is fine. Look closely at brackets, dots and names."])}</div>`;
    }
  }));
}
function gFlex(a, idx) {
  const solved = S.games.flex || 0;
  if (idx == null) idx = Math.min(solved, X.flex.length - 1);
  const tgt = X.flex[idx], cur = { jc: "flex-start", ai: "flex-start", dir: "row" };
  const JC = ["flex-start", "center", "flex-end", "space-between", "space-around"], AI = ["flex-start", "center", "flex-end"], DIR = ["row", "column"];
  const showDir = tgt.dir === "column" || idx >= 6;
  const st = o => `flex-direction:${o.dir};justify-content:${o.jc};align-items:${o.ai}`;
  a.innerHTML = `<div class="ghead"><div class="dots">${X.flex.map((_, i) => `<button type="button" data-lv="${i}" class="${i < solved ? "ok" : ""}" aria-current="${i === idx}"${i > solved ? " disabled" : ""}>${i + 1}</button>`).join("")}</div></div>
    <p style="font-weight:700">${T(["حرّك الصناديق الملوّنة إلى الأماكن المنقطة.", "Move the colored boxes onto the dotted spots."])}</p>
    <p class="mut" style="font-size:14px">${T(["في هذه اللعبة الاتجاه من اليسار إلى اليمين.", "In this game the direction is left to right."])}</p>
    <div class="arena" id="ar"><div class="lay ghost" style="${st(tgt)}"><i></i><i></i><i></i></div><div class="lay real" id="real"><i></i><i></i><i></i></div></div>
    <div class="ctrl">${showDir ? `<div class="rowc"><span>flex-direction:</span>${DIR.map(x => `<button type="button" class="pill" data-p="dir" data-v="${x}">${x}</button>`).join("")}</div>` : ""}
      <div class="rowc"><span>justify-content:</span>${JC.map(x => `<button type="button" class="pill" data-p="jc" data-v="${x}">${x}</button>`).join("")}</div>
      <div class="rowc"><span>align-items:</span>${AI.map(x => `<button type="button" class="pill" data-p="ai" data-v="${x}">${x}</button>`).join("")}</div></div>
    <pre id="fcss"></pre><div id="fx"></div>`;
  function upd() {
    $("#real", a).setAttribute("style", st(cur));
    $$("[data-p]", a).forEach(b => b.setAttribute("aria-pressed", String(cur[b.dataset.p] === b.dataset.v)));
    $("#fcss", a).textContent = ".parent {\n  display: flex;\n" + (showDir ? "  flex-direction: " + cur.dir + ";\n" : "") + "  justify-content: " + cur.jc + ";\n  align-items: " + cur.ai + ";\n}";
    const win = cur.jc === tgt.jc && cur.ai === tgt.ai && cur.dir === tgt.dir;
    $("#ar", a).classList.toggle("win", win);
    if (win) {
      setGame("flex", idx + 1);
      const last = idx + 1 >= X.flex.length;
      $("#fx", a).innerHTML = `<div class="expl"><b>${esc(ui("right"))}</b></div>${last ? "" : `<div class="row"><button class="btn" type="button" id="nx">${esc(ui("next"))}</button></div>`}`;
      if (last) { confetti(); toast(P(["أتقنت Flexbox!", "You mastered Flexbox!"])); } else $("#nx", a).addEventListener("click", () => gFlex(a, idx + 1));
    } else $("#fx", a).innerHTML = "";
  }
  $$("[data-lv]", a).forEach(b => b.addEventListener("click", () => gFlex(a, +b.dataset.lv)));
  $$("[data-p]", a).forEach(b => b.addEventListener("click", () => { cur[b.dataset.p] = b.dataset.v; upd(); }));
  upd();
}
function gTF(a) {
  a.innerHTML = `<div style="text-align:center"><p class="tfq">${T(["قرّر بسرعة: صح أم خطأ؟ لديك 60 ثانية.", "Decide fast: true or false? You have 60 seconds."])}</p><button class="btn" type="button" id="go">${esc(ui("start"))}</button><p class="mut" style="margin-top:10px">★ ${S.games.tf || 0}</p></div>`;
  $("#go", a).addEventListener("click", () => {
    const qs = shuffle(X.tf.slice()); let i = 0, score = 0, left = 60;
    a.innerHTML = `<div class="ghead"><div class="score" id="tl">60</div><div class="score" id="ts">★ 0</div></div><div class="tfq" id="tq"></div><div class="tfb"><button class="btn" type="button" data-a="1">${T(["صح", "True"])}</button><button class="btn ghost" type="button" data-a="0">${T(["خطأ", "False"])}</button></div><p class="flash" id="tfx"></p>`;
    const showQ = () => { $("#tq", a).innerHTML = T(qs[i % qs.length][0]); };
    showQ();
    $$("[data-a]", a).forEach(b => b.addEventListener("click", () => {
      if (left <= 0) return;
      const ok = +b.dataset.a === qs[i % qs.length][1];
      if (ok) score++;
      $("#ts", a).textContent = "★ " + score;
      const f = $("#tfx", a); f.textContent = ok ? ui("right") : ui("wrong"); f.style.color = ok ? "var(--ok)" : "var(--bad)";
      i++; showQ();
    }));
    clearInterval(GT);
    GT = setInterval(() => {
      left--; const tl = $("#tl", a); if (tl) tl.textContent = left;
      if (left <= 0) {
        clearInterval(GT); setGame("tf", score);
        a.innerHTML = `<div style="text-align:center"><h2>${T(["انتهى الوقت!", "Time's up!"])}</h2><p class="big">${score}</p><p class="mut">★ ${S.games.tf || 0}</p><button class="btn" type="button" id="again">${T(["مرة أخرى", "Again"])}</button></div>`;
        if (score >= 15) confetti();
        $("#again", a).addEventListener("click", () => gTF(a));
      }
    }, 1000);
  });
}

/* ---------- exams ---------- */
let PENDING_EXAM = null, EX = null;
function poolFor(key) {
  const days = key === "final" ? L : L.filter(x => "w" + weekOf(x.d) === key);
  const pool = [];
  days.forEach(x => (x.q || []).forEach(q => pool.push(q)));
  return pool;
}
function renderExams() {
  const v = $("#v-exams");
  if (PENDING_EXAM) { const k = PENDING_EXAM; PENDING_EXAM = null; return startExam(k); }
  const cards = WEEKS.map((w, i) => ["w" + (i + 1), ui("examW") + " " + (i + 1), P(w), i + 1, 10]).concat([["final", ui("finalEx"), P(["كل الرحلة", "The whole journey"]), 7, 25]]);
  v.innerHTML = `<div class="band"><div class="wrap">
    <h1 style="font-size:clamp(30px,4vw,44px)">${T(["الامتحانات", "Exams"])}</h1>
    <p class="mut" style="margin:8px 0 18px">${T(["أسئلة عشوائية من دروس كل أسبوع. انجح بـ 70٪ لتربح 100 نقطة. الامتحان النهائي يفتح شهادتك.", "Random questions from each week's lessons. Pass with 70% to earn 100 XP. The final exam unlocks your certificate."])}</p>
    <div class="exams">${cards.map(c => { const best = S.exams[c[0]]; return `<div class="card w${c[3]}"><h3><i></i>${esc(c[1])}</h3><p class="mut">${esc(c[2])} · ${c[4]} ${P(["سؤالًا", "questions"])}</p><p>${best != null ? `★ <b>${best}%</b> ${best >= 70 ? "✓" : ""}` : "—"}</p><button class="btn sm" type="button" data-ex="${c[0]}">${esc(ui("start"))}</button></div>`; }).join("")}</div></div></div>`;
  $$("[data-ex]", v).forEach(b => b.addEventListener("click", () => startExam(b.dataset.ex)));
  window.scrollTo(0, 0);
}
function startExam(key) {
  const pool = shuffle(poolFor(key).slice()), n = key === "final" ? 25 : 10;
  EX = { key, qs: pool.slice(0, n).map(q => ({ q, perm: shuffle(q[1].map((_, i) => i)) })), picks: {}, done: false };
  drawExam(); window.scrollTo(0, 0);
}
function drawExam() {
  const v = $("#v-exams"), e = EX;
  const title = e.key === "final" ? ui("finalEx") : ui("examW") + " " + e.key.slice(1);
  let score = 0;
  if (e.done) e.qs.forEach((x, i) => { if (e.picks[i] === x.q[2]) score++; });
  const pct = Math.round(score / e.qs.length * 100);
  v.innerHTML = `<div class="band"><div class="wrap" style="max-width:820px">
    <div class="row" style="margin:0 0 10px"><button class="btn sm ghost" type="button" id="exback">${LANG === "en" ? "← " : "→ "}${esc(ui("exams"))}</button></div>
    <h1 style="font-size:clamp(30px,4vw,44px);margin-bottom:16px">${esc(title)}</h1>
    ${e.done ? `<div class="card" style="margin-bottom:20px;text-align:center"><p class="big" style="color:${pct >= 70 ? "var(--ok)" : "var(--bad)"}">${pct}%</p><p>${score}/${e.qs.length} · ${pct >= 70 ? T(["ناجح! أحسنت.", "Passed! Well done."]) : T(["لم تنجح هذه المرة. راجع الدروس وحاول مرة أخرى.", "Not this time. Review the lessons and try again."])}</p><div class="row" style="justify-content:center"><button class="btn" type="button" id="exagain">${T(["امتحان جديد", "New exam"])}</button>${e.key === "final" && pct >= 70 ? `<a class="btn ghost" href="#certificate">${esc(ui("toCert"))}</a>` : ""}</div></div>` : ""}
    ${e.qs.map((x, i) => { const q = x.q, pk = e.picks[i];
      return `<div class="qq"><p>${i + 1}. ${T(q[0])}</p><div class="opts">${x.perm.map(j => {
        let c = "opt"; if (e.done) { if (j === q[2]) c += " right"; else if (j === pk) c += " wrong"; } else if (j === pk) c += " sel";
        return `<button type="button" class="${c}" data-q="${i}" data-j="${j}"${e.done ? " disabled" : ""} aria-pressed="${j === pk}">${T(q[1][j])}</button>`; }).join("")}</div>
        ${e.done ? `<div class="expl${pk === q[2] ? "" : " no"}"><b>${esc(ui(pk === q[2] ? "right" : "wrong"))}</b> ${T(q[3])}</div>` : ""}</div>`; }).join("")}
    ${e.done ? "" : `<div class="row"><button class="btn" type="button" id="exsub">${T(["سلّم الإجابات", "Submit answers"])} (${Object.keys(e.picks).length}/${e.qs.length})</button></div>`}
  </div></div>`;
  $("#exback", v).addEventListener("click", () => { EX = null; renderExams(); });
  $$(".opt", v).forEach(b => b.addEventListener("click", () => { e.picks[+b.dataset.q] = +b.dataset.j; const y = window.scrollY; drawExam(); window.scrollTo(0, y); }));
  const sub = $("#exsub", v);
  if (sub) sub.addEventListener("click", () => {
    e.done = true;
    let sc = 0; e.qs.forEach((x, i) => { if (e.picks[i] === x.q[2]) sc++; });
    const p = Math.round(sc / e.qs.length * 100), was = S.exams[e.key] || 0;
    S.exams[e.key] = Math.max(was, p); touch(); save(); renderStats();
    if (p >= 70 && was < 70) { confetti(); toast("+100 " + ui("xp")); }
    drawExam(); window.scrollTo(0, 0);
  });
  const ag = $("#exagain", v); if (ag) ag.addEventListener("click", () => startExam(e.key));
}

/* ---------- notebook ---------- */
const NBSTEPS = [
  ["خصّص دفترًا للبرمجة فقط، واكتب على غلافه اسمك و«رحلة الويب».", "Keep one notebook only for coding, with your name and “Web Journey” on the cover."],
  ["صفحة لكل يوم: التاريخ، رقم اليوم، والعنوان في الأعلى.", "One page per day: the date, the day number and the title at the top."],
  ["ارسم حكاية اليوم (البيت، المطعم، الصندوق...). الرسم يثبت الفكرة.", "Draw the day's story (the house, the restaurant, the box...). Drawing fixes the idea."],
  ["اكتب 3 أشياء تعلمتها بكلماتك أنت، لا بكلمات الدرس.", "Write 3 things you learned in your own words, not the lesson's."],
  ["اكتب الكود المهم بخط يدك مرة واحدة: اليد تتذكر.", "Write the key code by hand once: your hand remembers."],
  ["سؤال واحد لم تفهمه؟ اكتبه وابحث عنه غدًا. وفي آخر الدفتر: قاموس المصطلحات.", "One question you didn't get? Write it and look it up tomorrow. At the back: your glossary."]
];
function renderNotebook() {
  const v = $("#v-notebook");
  v.innerHTML = `<div class="band"><div class="wrap">
    <h1 style="font-size:clamp(30px,4vw,44px);margin-bottom:18px">${T(["دفتري وقلمي", "My notebook and pen"])}</h1>
    <div class="nb nbpage" style="margin-bottom:28px"><h3>${T(["كيف تنظّم دفترك", "How to organize your notebook"])}</h3><ol class="nbsteps">${NBSTEPS.map(s => `<li>${T(s)}</li>`).join("")}</ol></div>
    <h2 style="margin-bottom:12px">${T(["مهام الدفتر: 50 صفحة", "Notebook tasks: 50 pages"])} · ${cnt(S.notes)}/${N}</h2>
    <div class="nblist" style="margin-bottom:34px">${L.map(x => `<label class="w${weekOf(x.d)}"><input type="checkbox" data-nb="${x.d}"${S.notes[x.d] ? " checked" : ""}><b>${x.d}</b><span>${T(x.note)}</span></label>`).join("")}</div>
    <h2 style="margin-bottom:6px">${T(["قاموس المصطلحات: عربي / English", "Glossary: Arabic / English"])}</h2>
    <p class="mut" style="margin-bottom:12px">${T(["انسخه في آخر دفترك. المبرمجون يستعملون الكلمات الإنجليزية كل يوم.", "Copy it to the back of your notebook. Programmers use these English words every day."])}</p>
    <div class="scroll"><table class="gloss"><thead><tr><th>English</th><th>العربية</th><th>Meaning</th></tr></thead><tbody>${(X.gloss || []).map(g => `<tr><td>${esc(g[0])}</td><td>${esc(g[1])}</td><td>${esc(g[2])}</td></tr>`).join("")}</tbody></table></div>
  </div></div>`;
  $$("[data-nb]", v).forEach(c => c.addEventListener("change", () => { const d = +c.dataset.nb; if (c.checked) { S.notes[d] = true; touch(); } else delete S.notes[d]; save(); renderStats(); }));
  window.scrollTo(0, 0);
}

/* ---------- certificate ---------- */
function renderCert() {
  const v = $("#v-certificate"), fin = S.exams.final || 0, ok = fin >= 70;
  const last = S.days.length ? S.days[S.days.length - 1] : todayStr();
  v.innerHTML = `<div class="band"><div class="wrap">
    <h1 style="font-size:clamp(30px,4vw,44px);margin-bottom:16px">${T(["شهادتك", "Your certificate"])}</h1>
    <div class="field"><label for="certname"><b>${T(["اكتب اسمك كما تريده على الشهادة", "Type your name as you want it on the certificate"])}</b></label><input id="certname" type="text" maxlength="40" autocomplete="name"></div>
    <div class="cert" id="cert"><div class="stripe">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i style="background:var(--m${i})"></i>`).join("")}</div>
      <h2>${T(["شهادة إتمام", "Certificate of completion"])}</h2>
      <p style="margin-top:6px">${T(["رحلة الويب في 50 يومًا", "The 50-day Web Journey"])}</p>
      <div class="nm" id="certnm"></div>
      <p>${T(["تعلّم من الصفر HTML وCSS وJavaScript، وبنى ونشر مشاريع حقيقية، وتدرّب على حسن التعامل مع الناس.", "Learned HTML, CSS and JavaScript from zero, built and published real projects, and practiced treating people well."])}</p>
      <div class="facts"><div><b>${cnt(S.done)}/${N}</b>${esc(ui("days"))}</div><div><b>${fin}%</b>${esc(ui("finalEx"))}</div><div><b>${xp()}</b>${esc(ui("xp"))}</div><div><b dir="ltr">${esc(last)}</b>${T(["التاريخ", "Date"])}</div></div>
      <svg class="seal" viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="40" fill="#ffd23f" stroke="#1b1b1f" stroke-width="3"/><circle cx="43" cy="43" r="31" fill="none" stroke="#1b1b1f" stroke-width="1.5" stroke-dasharray="3 4"/><path d="${starPath(43, 44, 18)}" fill="#1b1b1f"/></svg>
      <p class="mut" style="font-size:13px;margin-top:8px;color:#5d5d68">${T(["شهادة تحفيزية شخصية", "A personal motivation certificate"])}</p>
      ${ok ? "" : `<div class="lockcov"><h2>${T(["الشهادة مقفلة", "Certificate locked"])}</h2><p>${T(["انجح في الامتحان النهائي بـ 70٪ أو أكثر لتفتحها.", "Pass the final exam with 70% or more to unlock it."])}</p><div><a class="btn" href="#exams" id="tofinal">${esc(ui("finalEx"))}</a></div></div>`}
    </div>
    ${ok ? `<p class="mut" style="text-align:center;margin-top:14px">${T(["خذ لقطة شاشة واطبعها، وعلّقها بجانب مكتبك.", "Take a screenshot, print it and hang it next to your desk."])}</p>` : ""}
  </div></div>`;
  const inp = $("#certname"), nm = $("#certnm");
  inp.value = S.name || ""; nm.textContent = S.name || "—";
  let t = 0;
  inp.addEventListener("input", () => { nm.textContent = inp.value.trim() || "—"; S.name = inp.value.trim(); clearTimeout(t); t = setTimeout(save, 800); });
  const tf = $("#tofinal"); if (tf) tf.addEventListener("click", () => { PENDING_EXAM = "final"; });
  window.scrollTo(0, 0);
}

/* ---------- boot ---------- */
$$("#langs button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang; S.lang = LANG; save(); applyLang(); route();
}));
window.addEventListener("hashchange", route);
function start(data) {
  let st = data && data.S ? norm(data.S) : null;
  if (!st) { try { const t = localStorage.getItem(KEY); if (t) st = norm(JSON.parse(t)); } catch (e) {} }
  if (st) S = st;
  LANG = S.lang || "ar";
  applyLang(); route(); connect();
}
try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ S: JSON.parse(JSON.stringify(S)) })); } catch (e) {}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start);
else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
}

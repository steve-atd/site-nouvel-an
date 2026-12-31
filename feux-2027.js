/* ============================================================
   NEW YEAR FIREWORKS 2027 — section « feux-2027 »
   Animation autonome et isolée : tout vit dans cette IIFE, aucun
   nom ne fuit dans la portée globale. Le canvas est ciblé par son
   id unique #feux-2027-canvas et la fonction celebrate(t) est
   reprise telle quelle, sans une seule modification.
   ============================================================ */
(() => {
  "use strict";

  const section = document.getElementById("feux-2027");
  const c = document.getElementById("feux-2027-canvas");
  if (!section || !c || typeof c.getContext !== "function") return;
  const x = c.getContext("2d");
  if (!x) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Code d'origine de l'animation (repris tel quel) ---------- */
const R = (a, b) => a + Math.random() * (b - a);
const clamp = v => Math.max(0, Math.min(1, v));
const city = Array.from({length: 60}, (_, i) => [i * 12, R(25, 95), R(9, 20)]);
const cache = {};

function dot(px, py, r, color, a = 1) {
  x.globalAlpha = clamp(a); x.fillStyle = color;
  x.fillRect(px - r / 2, py - r / 2, r, r); x.globalAlpha = 1;
}

function background() {
  const g = x.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, "#050718"); g.addColorStop(.85, "#1b2142"); g.addColorStop(1, "#070a18");
  x.fillStyle = g; x.fillRect(0, 0, 720, 440);
  city.forEach(([bx, h, w], i) => {
    x.fillStyle = "#10152c"; x.fillRect(bx, 372 - h, w, h);
    for (let y = 378 - h; y < 368; y += 8) if ((i + y | 0) % 3 == 0) dot(bx + 4, y, 2, "#c9a35a", .6);
  });
  x.fillStyle = "#6b4a2a"; x.fillRect(72, 285, 40, 87);
  x.beginPath(); x.moveTo(70, 285); x.lineTo(92, 222); x.lineTo(114, 285); x.fill();
  x.fillStyle = "#ffe2a0"; x.beginPath(); x.arc(92, 290, 13, 0, 7); x.fill();
  x.strokeStyle = "#402a10"; x.lineWidth = 2;
  x.beginPath(); x.moveTo(92, 280); x.lineTo(92, 290); x.lineTo(96, 290); x.stroke();
  for (let i = 0; i < 720; i += 7) dot(i, 375, 3, "#ffb070");
  for (let i = 0; i < 60; i++) dot(R(0, 720), R(382, 435), R(2, 14), "#3a4470", .35);
}

function countdown(t) {
  if (t >= 2.1) return;
  x.fillStyle = "#f3dc9a"; x.textAlign = "center";
  x.font = "italic 800 80px 'Playfair Display', serif";
  x.fillText(3 - Math.floor(t / .7), 360, 100);
}

function launch(t) {
  countdown(t);
  if (t >= 2.1) return;
  const y = 380 - 230 * (t / 2.1);
  for (let i = 0; i < 40; i++) dot(360 + R(-4, 4), y + R(0, 45), R(1, 4), "#ffd27a", R(.2, 1));
  dot(360, y, 9, "#fff");
}

function burst(t, start, bx, by, size, color, n = 260) {
  const a = t - start;
  if (a < 0 || a > 2) return;
  const spread = size * (1 - Math.exp(-4 * a));
  for (let i = 0; i < n; i++) {
    const ang = i * 2.39996, d = spread * Math.sqrt((i + .5) / n);
    dot(bx + Math.cos(ang) * d, by + Math.sin(ang) * d + 18 * a * a, R(1, 3), color, (1 - a / 2) * R(.4, 1));
  }
}

function fireworks(t) {
  burst(t, 2.1, 360, 150, 100, "#ffd977", 700);
  const colors = ["#ff6b9d", "#5fe8e0", "#c58bff", "#ffffff", "#ff5c6c", "#7ab8ff"];
  colors.forEach((col, i) => burst(t, 2.8 + i * .05, 360 + Math.cos(i) * 55, 150 + Math.sin(i) * 55, 55, col));
  [[5, 90, 160], [5.6, 660, 130], [6.3, 80, 250], [7, 650, 220], [7.8, 100, 90],
   [8.5, 670, 100], [9.4, 70, 200], [10, 660, 170], [10.6, 90, 120]]
    .forEach(([s, bx, by], i) => burst(t, s, bx, by, 60, colors[i % 6]));
}

function points(text) {
  if (cache[text]) return cache[text];
  const year = /^\d+$/.test(text);
  const o = document.createElement("canvas"); o.width = 720; o.height = 440;
  const k = o.getContext("2d");
  k.textAlign = "center";
  k.font = year ? "italic 800 170px 'Playfair Display', serif" : "78px Lobster, cursive";
  k.fillText(text, 360, year ? 275 : 105);
  const data = k.getImageData(0, 0, 720, 440).data, p = [];
  for (let y = 0; y < 440; y += 3)
    for (let px = 0; px < 720; px += 3)
      if (data[(y * 720 + px) * 4 + 3] > 128) p.push([px, y, R(-1, 1), R(-1, 1)]);
  return cache[text] = p;
}

function glitter(text, t, color) {
  const inK = clamp((t - 3.8) / 1.4), out = clamp((t - 9.6) / 1.4);
  const scatter = Math.pow(1 - inK, 2) * 140 + out * out * 120;
  for (const [px, py, dx, dy] of points(text)) {
    const sx = px + dx * scatter, sy = py + dy * scatter + out * out * 70;
    dot(sx, sy, R(2, 4), Math.random() < .04 ? "#fff" : color, inK * (1 - out) * R(.6, 1));
  }
}

function celebrate(t) {

  const year = "2027";

  const wish = "Happy New Year";

  launch(t);

  fireworks(t);

  if (t > 3.8) {

    glitter(wish, t, "#fff6ef");

    glitter(year, t, "#ffcf68");

  }
}

  /* ---------- Boucle de 12,2 s, arrêtée quand l'animation n'est pas visible ---------- */
  let start;
  let animationId = 0;
  let enMarche = false;
  let visible = false;
  let policesPretes = false;
  let imageFixeDessinee = false;

  function loop(now) {
    if (!enMarche) return;
    start ??= now;
    background();
    celebrate((now - start) / 1000 % 12.2);
    animationId = requestAnimationFrame(loop);
  }

  function arreter() {
    enMarche = false;
    if (animationId) cancelAnimationFrame(animationId);
    animationId = 0;
    start = undefined;
  }

  // Mouvement réduit : une seule image fixe (feux + message déjà formés), sans boucle.
  function dessinerImageFixe() {
    background();
    celebrate(6.4);
  }

  function mettreAJour() {
    const sectionActive = visible && !document.hidden;
    if (!policesPretes || !sectionActive) {
      arreter();
      imageFixeDessinee = false;
      return;
    }
    if (reducedMotion.matches) {
      arreter();
      if (!imageFixeDessinee) { dessinerImageFixe(); imageFixeDessinee = true; }
      return;
    }
    imageFixeDessinee = false;
    if (enMarche) return;
    enMarche = true;
    start = undefined;
    animationId = requestAnimationFrame(loop);
  }

  // --- Détection de visibilité : la boucle ne tourne que lorsque le canvas
  //     (donc la section « feux-2027 ») est à l'écran ; sinon elle est annulée.
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver((entrees) => {
      for (const entree of entrees) visible = entree.isIntersecting;
      mettreAJour();
    }, { threshold: 0.01 });
    observateur.observe(c);
  } else {
    const verifierVisibilite = () => {
      const r = c.getBoundingClientRect();
      const h = window.innerHeight || document.documentElement.clientHeight;
      const w = window.innerWidth || document.documentElement.clientWidth;
      visible = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < h && r.right > 0 && r.left < w;
      mettreAJour();
    };
    window.addEventListener("scroll", verifierVisibilite, { passive: true });
    window.addEventListener("resize", verifierVisibilite);
    verifierVisibilite();
  }

  document.addEventListener("visibilitychange", mettreAJour);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", mettreAJour);
  else if (reducedMotion.addListener) reducedMotion.addListener(mettreAJour);

  // --- Démarrage après chargement des polices (comme l'animation d'origine)
  if (!document.fonts || typeof document.fonts.load !== "function") {
    policesPretes = true;
    mettreAJour();
    return;
  }
  document.fonts.load("78px Lobster")
    .then(() => document.fonts.load("italic 800 170px 'Playfair Display'"))
    .catch(() => {})
    .finally(() => {
      policesPretes = true;
      mettreAJour();
    });
})();

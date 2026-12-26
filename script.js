/* ============================================================
   PERSONNALISATION — modifiez simplement ces deux lignes :
   ============================================================ */
const DESTINATAIRE = "[NOM DU DESTINATAIRE]";
const EXPEDITEUR = "[MON NOM]";

/* ============================================================
   Application — Bonne année, la nuit la plus fun de l'année
   ============================================================ */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const LONGUEUR_MAX = 40;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const TAU = Math.PI * 2;

  function limiterNom(valeur) {
    if (typeof valeur !== "string") return "";
    return Array.from(valeur.replace(/[\u0000-\u001f\u007f]/g, "").trim()).slice(0, LONGUEUR_MAX).join("");
  }
  function estPlaceholder(valeur) { return !valeur || /^\[.*\]$/.test(valeur); }
  function aleatoire(min, max) { return min + Math.random() * (max - min); }
  function entre(min, max) { return aleatoire(min, max); }
  function choisir(liste) { return liste[Math.floor(Math.random() * liste.length)]; }
  function $(id) { return document.getElementById(id); }

  // --- Année dynamique : en janvier on garde l'année en cours, sinon la suivante
  const anneeCourante = (() => {
    const d = new Date();
    return String(d.getMonth() === 0 ? d.getFullYear() : d.getFullYear() + 1);
  })();
  document.querySelectorAll(".js-annee").forEach((el) => { el.textContent = anneeCourante; });

  const MESSAGES = {
    famille: {
      label: "Famille",
      corps: "Que cette nouvelle année illumine votre foyer et réunisse ceux que vous aimez. Je vous souhaite douze mois de bonheur, de santé et de rires partagés, et des souvenirs plein les yeux."
    },
    ami: {
      label: "Ami",
      corps: "Merci d'être là, de rendre les journées plus légères et les soirées plus lumineuses. Je te souhaite une année étincelante, pleine de beaux moments, de grands éclats de rire et de projets qui donnent le sourire."
    },
    amour: {
      label: "Amour",
      corps: "De toutes les promesses de la nouvelle année, celle de rester à tes côtés est ma préférée. Que chaque jour qui vient nous ressemble, doux, complice et lumineux. Bonne année, mon amour."
    }
  };

  // --- Personnalisation (lien ?pour=&de=&msg= ou constantes) --
  const params = new URLSearchParams(window.location.search);
  const nomDuLien = limiterNom(params.get("pour"));
  const deDuLien = limiterNom(params.get("de"));
  const destinataire = nomDuLien || (estPlaceholder(DESTINATAIRE) ? "" : limiterNom(DESTINATAIRE));
  const expediteur = deDuLien || (estPlaceholder(EXPEDITEUR) ? "" : limiterNom(EXPEDITEUR));
  const messageChoisi = Object.prototype.hasOwnProperty.call(MESSAGES, params.get("msg")) ? params.get("msg") : "famille";
  const titreVoeux = destinataire ? `Bonne année ${destinataire} !` : "Bonne année !";

  const introNom = $("intro-nom");
  const titreAnnee = $("titre-annee");
  const signatureNom = $("signature-nom");
  const messageCarte = $("message-carte");
  const carteVolanteTitre = $("carte-volante-titre");

  introNom.textContent = destinataire ? `, ${destinataire} !` : " !";
  titreAnnee.textContent = titreVoeux;
  signatureNom.textContent = expediteur || "Votre ami·e";
  messageCarte.textContent = MESSAGES[messageChoisi].corps;
  carteVolanteTitre.textContent = titreVoeux;
  document.title = titreVoeux;

  /* ============================================================
     LOADER — la fête se prépare
     ============================================================ */
  const loader = $("loader");
  const loaderJauge = $("loader-jauge");
  const loaderMsg = $("loader-msg");
  const loaderPct = $("loader-pourcent");
  const ETAPES_LOADER = [
    [0, "On gonfle les ballons…"],
    [24, "On allume les guirlandes…"],
    [48, "On répète les pas de danse…"],
    [72, "On emballe votre cadeau…"],
    [93, "La fête est prête ! ✨"]
  ];
  let loaderTermine = false;
  function terminerLoader() {
    if (loaderTermine) return;
    loaderTermine = true;
    loaderJauge.style.width = "100%";
    loaderPct.textContent = "100";
    document.body.classList.remove("chargement");
    if (reducedMotion.matches) { loader.hidden = true; return; }
    loader.classList.add("loader--parti");
    window.setTimeout(() => { loader.hidden = true; }, 700);
  }
  if (reducedMotion.matches) {
    terminerLoader();
  } else {
    const debutLoader = performance.now();
    const DUREE_LOADER = 1900;
    (function pasDeLoader() {
      const p = Math.min(1, (performance.now() - debutLoader) / DUREE_LOADER);
      const pct = Math.round(p * 100);
      loaderJauge.style.width = `${pct}%`;
      loaderPct.textContent = String(pct);
      let message = ETAPES_LOADER[0][1];
      for (const [seuil, texte] of ETAPES_LOADER) if (pct >= seuil) message = texte;
      if (loaderMsg.textContent !== message) loaderMsg.textContent = message;
      if (p < 1) requestAnimationFrame(pasDeLoader); else terminerLoader();
    })();
    window.setTimeout(terminerLoader, 4200); // filet de sécurité si l'onglet est en arrière-plan
  }

  /* ============================================================
     GUIRLANDE DU SALON — ampoules générées le long des festons
     ============================================================ */
  (function poserGuirlande() {
    const groupe = $("guirlande-bulbes");
    if (!groupe) return;
    const couleurs = ["#ff6b3d", "#ffd23f", "#2fe0b2", "#ff5fa2", "#7c4dff", "#fff4d2"];
    const segments = [
      [[0, 10], [300, 110], [600, 10]],
      [[600, 10], [900, 110], [1200, 10]]
    ];
    const point = (p0, p1, p2, t) => {
      const u = 1 - t;
      return [
        u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
        u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]
      ];
    };
    let k = 0;
    for (const [p0, p1, p2] of segments) {
      for (let i = 1; i <= 11; i++) {
        const t = i / 12;
        const [x, y] = point(p0, p1, p2, t);
        const couleur = couleurs[k % couleurs.length];
        const halo = document.createElementNS(SVG_NS, "circle");
        halo.setAttribute("cx", x.toFixed(1));
        halo.setAttribute("cy", (y + 7).toFixed(1));
        halo.setAttribute("r", "15");
        halo.setAttribute("fill", couleur);
        halo.setAttribute("opacity", ".16");
        halo.setAttribute("class", "bulbe-halo");
        groupe.appendChild(halo);
        const ampoule = document.createElementNS(SVG_NS, "circle");
        ampoule.setAttribute("cx", x.toFixed(1));
        ampoule.setAttribute("cy", (y + 7).toFixed(1));
        ampoule.setAttribute("r", "5.4");
        ampoule.setAttribute("fill", couleur);
        ampoule.setAttribute("stroke", "#120a2c");
        ampoule.setAttribute("stroke-width", "1.6");
        ampoule.setAttribute("class", "bulbe");
        ampoule.style.animationDelay = `${(-k * 0.23).toFixed(2)}s`;
        groupe.appendChild(ampoule);
        k++;
      }
    }
  })();

  /* ============================================================
     CIEL : étoiles, poussière dorée, feux d'artifice et confettis
     ============================================================ */
  const PALETTE_FEUX = ["#ffd23f", "#ff6b3d", "#ff5fa2", "#2fe0b2", "#9d7bff", "#5aa7ff", "#fff4d2"];
  const PALETTE_CONFETTIS = ["#ff6b3d", "#ffd23f", "#2fe0b2", "#ff5fa2", "#7c4dff", "#fff4d2", "#5aa7ff"];
  const canvasEtoiles = $("etoiles");
  const canvasPoussiere = $("poussiere");
  const canvasMagie = $("magie");
  const ctxEtoiles = canvasEtoiles.getContext("2d");
  const ctxPoussiere = canvasPoussiere.getContext("2d");
  const ctxMagie = canvasMagie.getContext("2d");

  let etoiles = [];
  let poussieres = [];
  let particules = [];
  let fusees = [];
  let feuxActifs = false;
  let prochainFeu = 0;
  let anime = false;
  let dernierTemps = 0;
  const MAX_PARTICULES = 900;

  // -- Sprites pré-rendus (halos lumineux) pour des feux d'artifice brillants sans lag
  const sprites = new Map();
  function spriteLueur(couleur) {
    if (sprites.has(couleur)) return sprites.get(couleur);
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.22, couleur);
    grad.addColorStop(0.55, couleur + "88");
    grad.addColorStop(1, couleur + "00");
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    sprites.set(couleur, c);
    return c;
  }

  function creerEtoile(w, h) {
    return {
      x: Math.random() * w,
      y: Math.random() * h * 0.92,
      r: aleatoire(0.5, 1.7),
      base: aleatoire(0.25, 0.7),
      phase: Math.random() * TAU,
      vitesse: aleatoire(0.5, 1.7)
    };
  }

  function creerPoussiere(w, h, premier = false) {
    const grosse = Math.random() < 0.22;
    return {
      x: Math.random() * w,
      y: premier ? Math.random() * h : h + 10 + Math.random() * 30,
      r: grosse ? aleatoire(1.6, 2.8) : aleatoire(0.7, 1.5),
      vy: grosse ? aleatoire(-26, -12) : aleatoire(-18, -6),
      vx: aleatoire(-8, 8),
      phase: Math.random() * TAU,
      freq: aleatoire(0.5, 1.4),
      amp: aleatoire(6, 22),
      opacite: grosse ? aleatoire(0.55, 0.95) : aleatoire(0.25, 0.65),
      scintille: grosse,
      couleur: Math.random() < 0.72 ? "#ffd23f" : (Math.random() < 0.5 ? "#ff9a5c" : "#fff4d2")
    };
  }

  function redimensionner() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const [canvas, c] of [[canvasEtoiles, ctxEtoiles], [canvasPoussiere, ctxPoussiere], [canvasMagie, ctxMagie]]) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    const surface = w * h;
    etoiles = Array.from({ length: Math.min(120, Math.max(55, Math.round(surface / 9000))) }, () => creerEtoile(w, h));
    poussieres = Array.from({ length: Math.min(60, Math.max(22, Math.round(surface / 22000))) }, () => creerPoussiere(w, h, true));
    dessinerEtoiles(0);
    dessinerPoussiere(0, 0);
  }

  function dessinerEtoiles(temps) {
    const w = window.innerWidth, h = window.innerHeight;
    ctxEtoiles.clearRect(0, 0, w, h);
    for (const e of etoiles) {
      const a = anime
        ? Math.min(1, Math.max(0.08, e.base + 0.3 * Math.sin(temps * e.vitesse + e.phase)))
        : e.base;
      ctxEtoiles.fillStyle = `rgba(255, 244, 214, ${a})`;
      ctxEtoiles.beginPath();
      ctxEtoiles.arc(e.x, e.y, e.r, 0, TAU);
      ctxEtoiles.fill();
      if (e.r > 1.35) {
        ctxEtoiles.strokeStyle = `rgba(255, 244, 214, ${a * 0.55})`;
        ctxEtoiles.lineWidth = 0.7;
        ctxEtoiles.beginPath();
        ctxEtoiles.moveTo(e.x - e.r * 3.2, e.y);
        ctxEtoiles.lineTo(e.x + e.r * 3.2, e.y);
        ctxEtoiles.moveTo(e.x, e.y - e.r * 3.2);
        ctxEtoiles.lineTo(e.x, e.y + e.r * 3.2);
        ctxEtoiles.stroke();
      }
    }
  }

  function dessinerPoussiere(dt, temps) {
    const w = window.innerWidth, h = window.innerHeight;
    ctxPoussiere.clearRect(0, 0, w, h);
    for (const p of poussieres) {
      if (dt > 0) {
        p.phase += p.freq * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.amp) * dt;
        p.y += p.vy * dt;
        if (p.y < -16) { p.y = h + 14; p.x = Math.random() * w; }
        if (p.x < -16) p.x = w + 12;
        if (p.x > w + 16) p.x = -12;
      }
      const scintillement = 0.68 + 0.32 * Math.sin(temps * (1.2 + p.freq) + p.phase);
      const alpha = p.opacite * scintillement;
      if (p.scintille) {
        ctxPoussiere.globalAlpha = alpha;
        ctxPoussiere.drawImage(spriteLueur(p.couleur), p.x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8);
        ctxPoussiere.strokeStyle = "#fff8dc";
        ctxPoussiere.lineWidth = 0.8;
        ctxPoussiere.beginPath();
        ctxPoussiere.moveTo(p.x - p.r * 4.5, p.y);
        ctxPoussiere.lineTo(p.x + p.r * 4.5, p.y);
        ctxPoussiere.moveTo(p.x, p.y - p.r * 4.5);
        ctxPoussiere.lineTo(p.x, p.y + p.r * 4.5);
        ctxPoussiere.stroke();
      } else {
        ctxPoussiere.globalAlpha = alpha;
        ctxPoussiere.fillStyle = p.couleur;
        ctxPoussiere.beginPath();
        ctxPoussiere.arc(p.x, p.y, p.r, 0, TAU);
        ctxPoussiere.fill();
      }
    }
    ctxPoussiere.globalAlpha = 1;
  }

  function dessinerEtoile5(c, rayon) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rayon : rayon * 0.44;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
    c.fill();
  }

  function ajouterParticule(p) {
    if (particules.length < MAX_PARTICULES) particules.push(p);
    return p;
  }

  function etincelle(x, y, vx, vy, couleur, options = {}) {
    return ajouterParticule({
      type: "etincelle", x, y, vx, vy, couleur,
      taille: options.taille ?? aleatoire(1.4, 2.6),
      gravite: options.gravite ?? 95,
      friction: options.friction ?? 1.2,
      duree: options.duree ?? aleatoire(1, 1.8),
      scintille: options.scintille ?? false,
      phase: Math.random() * TAU,
      vie: 0
    });
  }

  function lueurExplosion(x, y, taille, couleur = "#fff8dc") {
    ajouterParticule({ type: "lueur", x, y, r: taille, couleur, duree: 0.42, vie: 0 });
  }

  function declencherConfettis(x, y, nb = 30) {
    for (let i = 0; i < nb; i++) {
      const a = aleatoire(-Math.PI, Math.PI);
      const v = aleatoire(120, 430);
      ajouterParticule({
        type: "confetti", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140,
        w: aleatoire(5, 9), h: aleatoire(8, 14), rot: Math.random() * TAU, vrot: aleatoire(-10, 10),
        couleur: choisir(PALETTE_CONFETTIS), vie: 0, duree: aleatoire(1.8, 3), gravite: 380, friction: 1.15,
        oscillation: aleatoire(1.5, 4), phase: Math.random() * TAU
      });
    }
    const nbEtoiles = Math.round(nb * 0.45);
    for (let i = 0; i < nbEtoiles; i++) {
      const a = aleatoire(-Math.PI, Math.PI);
      const v = aleatoire(90, 330);
      ajouterParticule({
        type: "etoile", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 110,
        r: aleatoire(5, 10), rot: Math.random() * TAU, vrot: aleatoire(-4, 4),
        couleur: i % 3 === 0 ? "#fff6d8" : choisir(PALETTE_FEUX), vie: 0, duree: aleatoire(1.4, 2.3),
        gravite: 250, friction: 1.3
      });
    }
  }

  function declencherEtincelles(x, y, nb = 10, couleur = "#ffd23f") {
    if (reducedMotion.matches) return;
    for (let i = 0; i < nb; i++) {
      const a = aleatoire(0, TAU);
      const v = aleatoire(60, 240);
      etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v - 30, i % 2 ? couleur : "#fff4d2", {
        taille: aleatoire(1.2, 2.3), gravite: 70, friction: 2.2, duree: aleatoire(0.5, 0.95), scintille: i % 2 === 0
      });
    }
  }

  // -- Explosions : plusieurs styles pour un vrai feu d'artifice
  function exploserFusee(f) {
    const x = f.x, y = Math.max(36, f.y);
    const c1 = f.couleur, c2 = f.couleur2 || "#fff4d2";
    const type = f.type || "peony";
    lueurExplosion(x, y, type === "crackle" ? 110 : 95, c1);

    if (type === "ring") {
      const n = 64;
      const rotation = aleatoire(0, TAU), cr = Math.cos(rotation), sr = Math.sin(rotation);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU;
        const dx = Math.cos(a), dy = Math.sin(a) * 0.42;
        const rx = dx * cr - dy * sr, ry = dx * sr + dy * cr;
        const v = aleatoire(210, 250);
        etincelle(x, y, rx * v, ry * v, i % 2 ? c1 : c2, {
          taille: aleatoire(1.6, 2.5), gravite: 75, friction: 1.1, duree: aleatoire(1.15, 1.6)
        });
      }
      for (let i = 0; i < 22; i++) {
        const a = aleatoire(0, TAU), v = aleatoire(40, 120);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, "#fff4d2", {
          taille: aleatoire(1.2, 2), gravite: 60, friction: 1.6, duree: aleatoire(0.6, 1), scintille: true
        });
      }
    } else if (type === "willow") {
      const n = 72;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + aleatoire(-0.1, 0.1);
        const v = aleatoire(190, 310);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v - 20, i % 4 === 0 ? "#fff4d2" : (i % 2 ? c1 : (c2 === "#fff4d2" ? "#ffb23e" : c2)), {
          taille: aleatoire(1.3, 2.1), gravite: 175, friction: 0.85, duree: aleatoire(1.9, 2.7), scintille: true
        });
      }
    } else if (type === "crackle") {
      for (let i = 0; i < 46; i++) {
        const a = aleatoire(0, TAU), v = aleatoire(160, 330);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, i % 3 === 0 ? "#fff4d2" : c1, {
          taille: aleatoire(1.5, 2.6), gravite: 80, friction: 1.6, duree: aleatoire(0.5, 0.85)
        });
      }
      for (let i = 0; i < 56; i++) {
        const a = aleatoire(0, TAU), v = aleatoire(30, 230);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, i % 3 === 0 ? "#fff4d2" : (i % 2 ? c2 : c1), {
          taille: aleatoire(1.2, 2.2), gravite: 110, friction: 1.9, duree: aleatoire(0.7, 1.35), scintille: true
        });
      }
    } else if (type === "double") {
      for (let i = 0; i < 34; i++) {
        const a = (i / 34) * TAU + aleatoire(-0.08, 0.08), v = aleatoire(105, 150);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, c1, {
          taille: aleatoire(1.5, 2.3), gravite: 80, friction: 1.3, duree: aleatoire(0.9, 1.4)
        });
      }
      for (let i = 0; i < 50; i++) {
        const a = (i / 50) * TAU + aleatoire(-0.08, 0.08), v = aleatoire(225, 285);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, c2, {
          taille: aleatoire(1.5, 2.4), gravite: 95, friction: 1.15, duree: aleatoire(1.15, 1.7), scintille: i % 3 === 0
        });
      }
      lueurExplosion(x, y, 124, c2);
    } else { // peony
      const n = 78;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + aleatoire(-0.12, 0.12);
        const v = aleatoire(95, 320) * (i % 3 === 0 ? 1.08 : 1);
        const couleur = i % 5 === 0 ? "#fff4d2" : (i % 2 ? c1 : c2);
        etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, couleur, {
          taille: aleatoire(1.4, 2.6), gravite: 90, friction: 1.35, duree: aleatoire(1, 1.85), scintille: i % 4 === 0
        });
      }
      lueurExplosion(x, y, 120, c2);
    }
    jouerPop(f.volume ?? 0.2);
  }

  // Explosion immédiate (révélation du cadeau, clic sur la carte…)
  function declencherExplosion(x, y) {
    if (reducedMotion.matches) return;
    const c1 = choisir(PALETTE_FEUX);
    const c2 = choisir(PALETTE_FEUX.filter((c) => c !== c1));
    exploserFusee({ x, y, couleur: c1, couleur2: c2, type: choisir(["peony", "double", "crackle", "ring", "willow"]), volume: 0.24 });
    declencherConfettis(x, y, 30);
  }

  // Fusée : depuis le bas de l'écran, ou vers un point précis (clic)
  function lancerFusee(xCible, yCible) {
    if (reducedMotion.matches) return;
    const w = window.innerWidth, h = window.innerHeight;
    const gravite = 430;
    let x, y, cibleY, vx, volume = 0.2;
    if (typeof xCible === "number" && typeof yCible === "number") {
      x = xCible + aleatoire(-14, 14);
      y = Math.min(h - 10, yCible + aleatoire(150, 200));
      cibleY = Math.max(36, Math.min(h * 0.72, yCible));
      vx = (xCible - x) / 0.9;
      volume = 0.24;
    } else {
      x = aleatoire(w * 0.12, w * 0.88);
      y = h + 8;
      cibleY = h * aleatoire(0.13, 0.42);
      vx = aleatoire(-30, 30);
    }
    const vy = -Math.sqrt(2 * gravite * Math.max(50, y - cibleY));
    const c1 = choisir(PALETTE_FEUX);
    const c2 = choisir(PALETTE_FEUX.filter((c) => c !== c1));
    const type = choisir(["peony", "ring", "willow", "crackle", "double", "peony", "ring"]);
    fusees.push({ x, y, vx, vy, gravite, cibleY, couleur: c1, couleur2: c2, type, volume, traînee: [], vie: 0 });
  }

  function dessinerMagie(dt, temps) {
    const w = window.innerWidth, h = window.innerHeight;
    ctxMagie.clearRect(0, 0, w, h);

    if (feuxActifs && !reducedMotion.matches && temps >= prochainFeu) {
      lancerFusee();
      if (Math.random() < 0.38) lancerFusee();
      prochainFeu = temps + aleatoire(1.7, 3.2);
    }

    // -- Fusées et leurs traînées
    const fuseesRestantes = [];
    for (const f of fusees) {
      if (dt > 0) {
        f.traînee.push({ x: f.x, y: f.y });
        if (f.traînee.length > 15) f.traînee.shift();
        f.x += f.vx * dt; f.y += f.vy * dt; f.vy += f.gravite * dt; f.vie += dt;
      }
      if (f.y <= f.cibleY || f.vy >= 0 || f.vie > 3.4) { exploserFusee(f); continue; }
      fuseesRestantes.push(f);
      ctxMagie.globalCompositeOperation = "lighter";
      ctxMagie.lineCap = "round";
      const n = f.traînee.length;
      for (let i = 1; i < n; i++) {
        const p0 = f.traînee[i - 1], p1 = f.traînee[i];
        const k = i / n;
        ctxMagie.globalAlpha = k * 0.62;
        ctxMagie.strokeStyle = i % 3 === 0 ? "#fff4d2" : f.couleur;
        ctxMagie.lineWidth = 0.8 + k * 2.3;
        ctxMagie.beginPath(); ctxMagie.moveTo(p0.x, p0.y); ctxMagie.lineTo(p1.x, p1.y); ctxMagie.stroke();
      }
      ctxMagie.globalAlpha = 1;
      ctxMagie.drawImage(spriteLueur(f.couleur), f.x - 14, f.y - 14, 28, 28);
      ctxMagie.fillStyle = "#fff8dc";
      ctxMagie.beginPath(); ctxMagie.arc(f.x, f.y, 2.6, 0, TAU); ctxMagie.fill();
    }
    fusees = fuseesRestantes;
    ctxMagie.globalCompositeOperation = "source-over";
    ctxMagie.globalAlpha = 1;

    // -- Étincelles, lueurs, étoiles et confettis
    const restantes = [];
    for (const p of particules) {
      if (dt > 0) {
        p.vie += dt;
        if (p.type !== "lueur") {
          const fr = p.friction ? Math.exp(-p.friction * dt) : 1;
          p.vx *= fr;
          p.vy = p.vy * fr + (p.gravite || 0) * dt;
          if (p.type === "confetti" && p.oscillation) p.vx += Math.sin(p.phase + p.vie * p.oscillation) * 52 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.vrot) p.rot += p.vrot * dt;
        }
      }
      if (p.vie >= p.duree) continue;
      if (p.type !== "lueur" && p.type !== "confetti" && p.y > h + 70) continue;
      const t = p.vie / p.duree;

      if (p.type === "lueur") {
        const a = Math.max(0, 1 - t);
        const r = p.r * (0.5 + t * 1.25);
        ctxMagie.globalCompositeOperation = "lighter";
        ctxMagie.globalAlpha = a * 0.95;
        ctxMagie.drawImage(spriteLueur(p.couleur), p.x - r, p.y - r, r * 2, r * 2);
      } else if (p.type === "etincelle") {
        const a = Math.pow(Math.max(0, 1 - t), 1.25);
        const sc = p.scintille ? 0.4 + 0.6 * Math.abs(Math.sin(p.vie * 27 + p.phase)) : 1;
        ctxMagie.globalCompositeOperation = "lighter";
        ctxMagie.globalAlpha = Math.min(1, a * sc * 1.15);
        ctxMagie.strokeStyle = p.couleur;
        ctxMagie.lineCap = "round";
        ctxMagie.lineWidth = Math.max(0.8, p.taille * (0.3 + 0.7 * a));
        ctxMagie.beginPath();
        ctxMagie.moveTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
        ctxMagie.lineTo(p.x, p.y);
        ctxMagie.stroke();
        const s = p.taille * 2.4;
        ctxMagie.drawImage(spriteLueur(p.couleur), p.x - s, p.y - s, s * 2, s * 2);
      } else {
        const a = Math.pow(Math.max(0, 1 - t), 0.9);
        ctxMagie.globalAlpha = a;
        ctxMagie.save();
        ctxMagie.translate(p.x, p.y);
        ctxMagie.rotate(p.rot);
        ctxMagie.fillStyle = p.couleur;
        if (p.type === "confetti") {
          ctxMagie.globalCompositeOperation = "source-over";
          ctxMagie.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctxMagie.globalCompositeOperation = "lighter";
          dessinerEtoile5(ctxMagie, p.r);
        }
        ctxMagie.restore();
      }
      restantes.push(p);
    }
    particules = restantes;
    ctxMagie.globalCompositeOperation = "source-over";
    ctxMagie.globalAlpha = 1;
  }

  function boucle(t) {
    if (!anime) return;
    const dt = dernierTemps ? Math.min((t - dernierTemps) / 1000, 0.05) : 0;
    dernierTemps = t;
    const secondes = t / 1000;
    dessinerEtoiles(secondes);
    dessinerPoussiere(dt, secondes);
    dessinerMagie(dt, secondes);
    requestAnimationFrame(boucle);
  }

  function arreterAnimations() {
    anime = false;
    dernierTemps = 0;
    feuxActifs = false;
    particules = [];
    fusees = [];
    ctxMagie.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  function demarrerAnimations() {
    if (anime) return;
    anime = true;
    dernierTemps = 0;
    requestAnimationFrame(boucle);
  }
  function appliquerMouvement() {
    if (reducedMotion.matches) {
      arreterAnimations();
      ctxPoussiere.clearRect(0, 0, window.innerWidth, window.innerHeight);
      dessinerEtoiles(0);
    } else {
      dessinerEtoiles(0);
      demarrerAnimations();
    }
  }
  window.addEventListener("resize", redimensionner);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", appliquerMouvement);
  else if (reducedMotion.addListener) reducedMotion.addListener(appliquerMouvement);
  redimensionner();
  appliquerMouvement();

  /* ============================================================
     AUDIO — tout est synthétisé (Web Audio), aucun fichier externe
     ============================================================ */
  const boutonSon = $("son");
  const sonIcone = $("son-icone");
  const sonTexte = $("son-texte");
  const entreeSon = $("entree-son");
  const entreeSonIcone = $("entree-son-icone");
  const entreeSonTexte = $("entree-son-texte");
  const boutonMusique = $("musique");
  const musiqueIcone = $("musique-icone");
  const musiqueTexte = $("musique-texte");

  let sonActive = true;
  let audio = null, master = null;
  let enLecture = false, minuteur = null, prochaineBoucle = 0, oscillateurs = [];

  const BPM = 88, BEAT = 60 / BPM, BOUCLE = 16 * BEAT;
  const MELODIE = [
    [0, 659.25, 1], [1, 783.99, 1], [2, 1046.50, 1.5], [3.5, 987.77, 0.5],
    [4, 880.00, 1], [5, 783.99, 1], [6, 659.25, 2],
    [8, 587.33, 1], [9, 698.46, 1], [10, 880.00, 1.5], [11.5, 783.99, 0.5],
    [12, 659.25, 1], [13, 587.33, 1], [14, 523.25, 2]
  ];
  const ACCORDS = [
    [0, [261.63, 329.63, 392.00], 4], [4, [220.00, 261.63, 329.63], 4],
    [8, [174.61, 220.00, 261.63], 4], [12, [196.00, 246.94, 293.66], 2],
    [14, [261.63, 329.63, 392.00], 2]
  ];

  function initialiserAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      audio = new AudioCtx();
    } catch (_) {
      audio = null;
      return false;
    }
    master = audio.createGain();
    master.gain.value = 0.3;
    const delai = audio.createDelay(1);
    delai.delayTime.value = 0.3;
    const retroaction = audio.createGain();
    retroaction.gain.value = 0.16;
    const humide = audio.createGain();
    humide.gain.value = 0.14;
    master.connect(audio.destination);
    master.connect(delai);
    delai.connect(retroaction);
    retroaction.connect(delai);
    delai.connect(humide);
    humide.connect(audio.destination);
    return true;
  }

  function preparerAudio() {
    if (!sonActive) return false;
    if (!audio && !initialiserAudio()) return false;
    if (audio.state === "suspended") audio.resume().catch(() => {});
    return true;
  }

  function bruitBuffer(duree) {
    const n = Math.max(1, Math.floor(audio.sampleRate * duree));
    const buf = audio.createBuffer(1, n, audio.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function jouerCloche(t, freq, duree, volume = 0.26) {
    if (!audio) return;
    const d = duree * BEAT;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.4);
    gain.connect(master);

    const fond = audio.createOscillator();
    fond.type = "sine";
    fond.frequency.value = freq;
    fond.connect(gain);
    const harm = audio.createOscillator();
    harm.type = "sine";
    harm.frequency.value = freq * 2;
    const gHarm = audio.createGain();
    gHarm.gain.value = 0.22;
    harm.connect(gHarm);
    gHarm.connect(gain);

    fond.start(t); harm.start(t);
    fond.stop(t + d + 0.45); harm.stop(t + d + 0.45);
    fond.__fin = harm.__fin = t + d + 0.45;
    oscillateurs.push(fond, harm);
  }

  function jouerAccord(t, freqs, duree, volume = 0.055) {
    if (!audio) return;
    const d = duree * BEAT;
    const filtre = audio.createBiquadFilter();
    filtre.type = "lowpass";
    filtre.frequency.value = 1000;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.12);
    gain.gain.setValueAtTime(volume, t + Math.max(0.13, d - 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.2);
    filtre.connect(gain);
    gain.connect(master);
    for (const freq of freqs) {
      const osc = audio.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = freq;
      osc.connect(filtre);
      osc.start(t);
      osc.stop(t + d + 0.25);
      osc.__fin = t + d + 0.25;
      oscillateurs.push(osc);
    }
  }

  function jouerEffetSonore() {
    if (!preparerAudio()) return;
    const debut = audio.currentTime + 0.04;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      jouerCloche(debut + i * 0.1, freq, 0.35, 0.2);
    });
  }

  function jouerCarillon() {
    if (!preparerAudio()) return;
    const t = audio.currentTime + 0.03;
    [1046.5, 1318.51, 1567.98, 2093].forEach((freq, i) => jouerCloche(t + i * 0.085, freq, 0.3, 0.12));
  }

  function jouerTinyNote(index) {
    if (!preparerAudio()) return;
    const notes = [659.25, 783.99, 880, 1046.5, 1174.66];
    jouerCloche(audio.currentTime + 0.01, notes[index % notes.length], 0.25, 0.13);
  }

  function jouerCoupPorte(t) {
    if (!audio) return;
    const osc = audio.createOscillator();
    const g = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.18);

    const src = audio.createBufferSource();
    src.buffer = bruitBuffer(0.05);
    const filtre = audio.createBiquadFilter();
    filtre.type = "bandpass";
    filtre.frequency.value = 430;
    filtre.Q.value = 1.1;
    const gn = audio.createGain();
    gn.gain.value = 0.24;
    src.connect(filtre);
    filtre.connect(gn);
    gn.connect(master);
    src.start(t);
    src.stop(t + 0.06);
  }

  // Appelé uniquement après le premier toucher (« Toquez à la porte »)
  function jouerCoups() {
    if (!preparerAudio()) return;
    const debut = audio.currentTime + 0.02;
    jouerCoupPorte(debut);
    jouerCoupPorte(debut + 0.42);
  }

  function jouerToucher(n) {
    if (!preparerAudio()) return;
    const t = audio.currentTime + 0.02;
    jouerCoupPorte(t);
    jouerCloche(t, [523.25, 659.25, 783.99][Math.min(n, 3) - 1], 0.3, 0.18);
  }

  // Grand « whoosh » : porte qui s'ouvre, carte qui s'envole
  function jouerWhoosh(duree = 0.65, volume = 0.16, freqDepart = 220, freqArrivee = 1800) {
    if (!preparerAudio()) return;
    const t = audio.currentTime + 0.01;
    const src = audio.createBufferSource();
    src.buffer = bruitBuffer(duree);
    const filtre = audio.createBiquadFilter();
    filtre.type = "bandpass";
    filtre.Q.value = 1.1;
    filtre.frequency.setValueAtTime(freqDepart, t);
    filtre.frequency.exponentialRampToValueAtTime(freqArrivee, t + duree);
    const g = audio.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(volume, t + duree * 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    src.connect(filtre);
    filtre.connect(g);
    g.connect(master);
    src.start(t);
    src.stop(t + duree + 0.03);
  }

  // « Pop » de feu d'artifice : grosse caisse sourde + crépitement
  function jouerPop(volume = 0.2) {
    if (!preparerAudio() || audio.state !== "running") return;
    const t = audio.currentTime + 0.015;
    const osc = audio.createOscillator();
    const g = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(195, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.24);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.34);

    const src = audio.createBufferSource();
    src.buffer = bruitBuffer(0.36);
    const filtre = audio.createBiquadFilter();
    filtre.type = "highpass";
    filtre.frequency.value = 1700;
    const gn = audio.createGain();
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.linearRampToValueAtTime(volume * 0.42, t + 0.015);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    src.connect(filtre);
    filtre.connect(gn);
    gn.connect(master);
    src.start(t);
    src.stop(t + 0.37);
  }

  function ajouterBoucle(debut) {
    for (const [temps, freq, duree] of MELODIE) jouerCloche(debut + temps * BEAT, freq, duree, 0.34);
    for (const [temps, freqs, duree] of ACCORDS) jouerAccord(debut + temps * BEAT, freqs, duree, 0.075);
  }

  function planifier() {
    if (!enLecture || !audio) return;
    const maintenant = audio.currentTime;
    oscillateurs = oscillateurs.filter((osc) => (osc.__fin || 0) > maintenant);
    while (prochaineBoucle < maintenant + 0.65) {
      ajouterBoucle(prochaineBoucle);
      prochaineBoucle += BOUCLE;
    }
  }

  function arreterMusique() {
    enLecture = false;
    if (minuteur) { clearInterval(minuteur); minuteur = null; }
    for (const osc of oscillateurs) { try { osc.stop(); } catch (_) {} }
    oscillateurs = [];
    if (audio && audio.state === "running") audio.suspend().catch(() => {});
    boutonMusique.setAttribute("aria-pressed", "false");
    musiqueIcone.textContent = "♪";
    musiqueTexte.textContent = "Activer la mélodie";
  }

  function mettreAJourSon() {
    for (const bouton of [boutonSon, entreeSon]) {
      bouton.setAttribute("aria-pressed", String(sonActive));
      bouton.setAttribute("aria-label", sonActive ? "Couper le son" : "Activer le son");
    }
    sonIcone.textContent = entreeSonIcone.textContent = sonActive ? "🔊" : "🔇";
    sonTexte.textContent = entreeSonTexte.textContent = sonActive ? "Couper le son" : "Activer le son";
  }

  // La mélodie est entièrement synthétisée (Web Audio), sans fichier externe.
  boutonMusique.addEventListener("click", () => {
    if (enLecture) { arreterMusique(); return; }
    if (!sonActive) { sonActive = true; mettreAJourSon(); }
    if (!audio && !initialiserAudio()) return;
    audio.resume().catch(() => {});
    oscillateurs = [];
    enLecture = true;
    prochaineBoucle = audio.currentTime + 0.12;
    planifier();
    if (minuteur) clearInterval(minuteur);
    minuteur = window.setInterval(planifier, 160);
    boutonMusique.setAttribute("aria-pressed", "true");
    musiqueIcone.textContent = "♫";
    musiqueTexte.textContent = "Couper la mélodie";
  });

  function basculerSon() {
    sonActive = !sonActive;
    mettreAJourSon();
    if (!sonActive) arreterMusique();
  }
  boutonSon.addEventListener("click", basculerSon);
  entreeSon.addEventListener("click", basculerSon);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && enLecture) arreterMusique();
  });

  /* ============================================================
     SCÈNES : porte -> salon -> cadeau -> carte
     ============================================================ */
  const entree = $("entree");
  const toquer = $("toquer");
  const passer = $("passer");
  const flash = $("flash");
  const intro = $("intro");
  const jauge = $("jauge");
  const jaugeLabel = $("jauge-label");
  const jaugeRemplissage = $("jauge-remplissage");
  const boutonOuvrir = $("ouvrir");
  const cadeauBouton = $("cadeau-bouton");
  const cadeau = $("cadeau");
  const carteVolante = $("carte-volante");
  const revele = $("revele");
  const boutonRevoir = $("revoir");

  let modeSalon = false;
  let gateActif = false;
  let touches = 0;
  let ouvertureEnCours = false;
  let minuteurs = [];
  let minuteursEntree = [];
  let minuteurSaisie = null;

  function programmer(liste, fn, ms) { liste.push(window.setTimeout(fn, reducedMotion.matches ? 0 : ms)); }
  function effacerMinuteurs(liste) { liste.forEach(clearTimeout); liste.length = 0; }
  function effacerProgrammation() {
    effacerMinuteurs(minuteurs);
    if (minuteurSaisie) { clearInterval(minuteurSaisie); minuteurSaisie = null; }
    messageCarte.classList.remove("message--ecriture");
  }
  function viderMagie() {
    particules = [];
    fusees = [];
    ctxMagie.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  function declencherFlash() {
    if (!flash || reducedMotion.matches) return;
    flash.classList.remove("flash--actif");
    void flash.offsetWidth;
    flash.classList.add("flash--actif");
    window.setTimeout(() => flash.classList.remove("flash--actif"), 950);
  }
  function centreDe(el, fractionY = 0.5) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * fractionY };
  }

  function demarrerSaisie() {
    const texte = MESSAGES[messageChoisi].corps;
    if (reducedMotion.matches) {
      messageCarte.textContent = texte;
      return;
    }
    messageCarte.textContent = "";
    messageCarte.classList.add("message--ecriture");
    let i = 0;
    minuteurSaisie = setInterval(() => {
      i += 3;
      messageCarte.textContent = texte.slice(0, i);
      if (i >= texte.length) {
        clearInterval(minuteurSaisie);
        minuteurSaisie = null;
        messageCarte.classList.remove("message--ecriture");
      }
    }, 25);
  }

  function terminerOuverture() {
    intro.hidden = true;
    carteVolante.hidden = true;
    document.body.classList.remove("ouverture", "ouverture--rapide");
    document.body.classList.add("revele-active");
    revele.hidden = false;
    demarrerSaisie();
    titreAnnee.setAttribute("tabindex", "-1");
    try { titreAnnee.focus({ preventScroll: true }); } catch (_) {}
    ouvertureEnCours = false;
    if (reducedMotion.matches) boutonRevoir.hidden = false;
  }

  function demarrerOuverture(rapide = false) {
    if (ouvertureEnCours) return;
    ouvertureEnCours = true;
    effacerProgrammation();
    feuxActifs = false;
    viderMagie();
    boutonOuvrir.disabled = true;
    cadeauBouton.disabled = true;
    boutonRevoir.hidden = true;
    carteVolante.hidden = false;
    carteVolanteTitre.textContent = titreVoeux;
    jouerEffetSonore();
    jouerWhoosh(1.1, 0.13, 240, 2600);

    const body = document.body;
    body.classList.remove("ouverture", "ouverture--rapide", "toucher-1", "toucher-2", "toucher-3", "revele-active");
    void body.offsetWidth;
    body.classList.add("ouverture");
    if (rapide) body.classList.add("ouverture--rapide");

    if (reducedMotion.matches) { terminerOuverture(); return; }

    const origine = centreDe(cadeau, 0.42);
    if (rapide) {
      programmer(minuteurs, () => declencherExplosion(origine.x, origine.y), 620);
      programmer(minuteurs, terminerOuverture, 1800);
    } else {
      programmer(minuteurs, () => declencherExplosion(origine.x, origine.y), 1180);
      programmer(minuteurs, terminerOuverture, 3250);
    }
    programmer(minuteurs, () => {
      feuxActifs = true;
      prochainFeu = 0;
      boutonRevoir.hidden = false;
    }, rapide ? 2050 : 3500);
  }
  boutonOuvrir.addEventListener("click", () => demarrerOuverture(false));

  // --- Entrée : porte du réveillon -> salon -> 3 touchers ------
  function reinitialiserToucher() {
    touches = 0;
    jaugeRemplissage.style.width = "0%";
    jaugeLabel.textContent = "Touchez le cadeau — 0 / 3";
    document.body.classList.remove("toucher-1", "toucher-2", "toucher-3");
  }
  function activerPorteCadeau() {
    modeSalon = true;
    gateActif = true;
    reinitialiserToucher();
    jauge.hidden = false;
    boutonOuvrir.hidden = true;
    cadeauBouton.disabled = false;
    cadeauBouton.setAttribute("aria-label", "Toucher le cadeau trois fois pour l'ouvrir");
  }
  function entrerDansLeSalon() {
    entree.hidden = true;
    document.body.classList.remove("entree-active", "entree--frapper", "entree--ouverte", "entree--zoom");
    document.body.classList.add("salon-active", "salon-arrivee");
    intro.removeAttribute("aria-hidden");
    toquer.disabled = false;
    window.scrollTo(0, 0);
  }

  cadeauBouton.addEventListener("click", () => {
    if (!modeSalon || !gateActif) { demarrerOuverture(false); return; }
    if (touches >= 3) return;
    touches++;
    document.body.classList.remove("toucher-1", "toucher-2", "toucher-3");
    void document.body.offsetWidth;
    document.body.classList.add(`toucher-${touches}`);
    jaugeRemplissage.style.width = `${Math.round((touches / 3) * 100)}%`;
    jaugeLabel.textContent = `Touchez le cadeau — ${touches} / 3`;
    jouerToucher(touches);
    const pos = centreDe(cadeau, 0.4);
    declencherEtincelles(pos.x, pos.y, 8 + touches * 4, touches === 3 ? "#ffd23f" : "#ff6b3d");
    if (touches >= 3) {
      gateActif = false;
      programmer(minuteurs, () => demarrerOuverture(true), 280);
    }
  });

  // « Passer » : on entre directement dans le salon, sans les 3 touchers
  passer.addEventListener("click", () => {
    effacerMinuteurs(minuteursEntree);
    entree.hidden = true;
    document.body.classList.remove("entree-active", "entree--frapper", "entree--ouverte", "entree--zoom", "comete-passe");
    document.body.classList.add("salon-active", "salon-arrivee");
    intro.removeAttribute("aria-hidden");
    window.scrollTo(0, 0);
    modeSalon = false;
    gateActif = false;
    jauge.hidden = true;
    boutonOuvrir.hidden = false;
    boutonOuvrir.disabled = false;
    cadeauBouton.disabled = false;
    cadeauBouton.setAttribute("aria-label", "Toucher le cadeau pour découvrir la surprise");
  });

  toquer.addEventListener("click", () => {
    if (toquer.disabled) return;
    toquer.disabled = true;
    jouerCoups(); // le son n'est créé qu'après ce premier toucher

    if (reducedMotion.matches) {
      entree.classList.add("entree--ouverte");
      programmer(minuteursEntree, () => {
        entrerDansLeSalon();
        activerPorteCadeau();
      }, 200);
      return;
    }

    entree.classList.add("entree--frapper");
    programmer(minuteursEntree, () => {
      entree.classList.add("entree--ouverte");
      jouerWhoosh(0.95, 0.16, 180, 1500);
    }, 720);
    programmer(minuteursEntree, () => {
      entree.classList.add("entree--zoom");
      declencherFlash();
      jouerWhoosh(0.6, 0.12, 400, 3200);
    }, 1320);
    programmer(minuteursEntree, entrerDansLeSalon, 1780);
    programmer(minuteursEntree, () => { document.body.classList.add("comete-passe"); }, 1900);
    programmer(minuteursEntree, () => {
      document.body.classList.remove("comete-passe");
      activerPorteCadeau();
    }, 3900);
  });

  boutonRevoir.addEventListener("click", () => {
    const body = document.body;
    body.classList.remove("ouverture", "ouverture--rapide", "toucher-1", "toucher-2", "toucher-3", "revele-active");
    intro.hidden = false;
    revele.hidden = true;
    boutonOuvrir.disabled = false;
    cadeauBouton.disabled = false;
    boutonRevoir.hidden = true;
    ouvertureEnCours = false;
    feuxActifs = false;
    effacerProgrammation();
    viderMagie();
    messageCarte.textContent = MESSAGES[messageChoisi].corps;
    window.scrollTo(0, 0);
    if (modeSalon) activerPorteCadeau();
    else demarrerOuverture(false);
  });

  /* ============================================================
     LE CIEL À ÉTOILER
     ============================================================ */
  const POSITIONS_ETOILES = [
    [97, 52], [139, 43], [182, 58], [66, 96], [111, 88], [156, 85],
    [201, 101], [66, 136], [108, 124], [188, 128], [218, 152], [225, 106]
  ];
  const COULEURS_ETOILES = ["#ffe27a", "#ffffff", "#ff9ecb", "#7ff2d7"];
  const cielEtoiles = $("ciel-etoiles-ajoutees");
  const cielIndice = $("ciel-indice");
  const cielBouton = $("ciel-interactif");
  const cielSvg = cielBouton.querySelector("svg");
  let indexEtoiles = 0;

  cielBouton.addEventListener("click", () => {
    if (indexEtoiles >= POSITIONS_ETOILES.length) {
      cielIndice.textContent = "Votre ciel brille de mille étoiles ! ✨";
      return;
    }
    const [cx, cy] = POSITIONS_ETOILES[indexEtoiles];
    const couleur = COULEURS_ETOILES[indexEtoiles % COULEURS_ETOILES.length];

    const groupe = document.createElementNS(SVG_NS, "g");
    groupe.setAttribute("transform", `translate(${cx} ${cy})`);

    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("r", "17");
    halo.setAttribute("fill", "url(#etoile-lueur)");
    halo.setAttribute("opacity", "0.9");

    const forme = document.createElementNS(SVG_NS, "g");
    forme.setAttribute("class", "etoile-ajoutee");

    const etoile = document.createElementNS(SVG_NS, "path");
    etoile.setAttribute("d", "M0 -11 L2.5 -2.5 L11 0 L2.5 2.5 L0 11 L-2.5 2.5 L-11 0 L-2.5 -2.5 Z");
    etoile.setAttribute("fill", couleur);
    etoile.setAttribute("stroke", "#120a2c");
    etoile.setAttribute("stroke-width", "1.5");
    etoile.setAttribute("stroke-linejoin", "round");

    const coeur = document.createElementNS(SVG_NS, "circle");
    coeur.setAttribute("r", "2");
    coeur.setAttribute("fill", "#fffdf5");

    forme.appendChild(etoile);
    forme.appendChild(coeur);
    groupe.appendChild(halo);
    groupe.appendChild(forme);
    cielEtoiles.appendChild(groupe);

    indexEtoiles++;
    cielIndice.textContent = `Étoiles accrochées : ${indexEtoiles} / ${POSITIONS_ETOILES.length} ✨`;
    jouerTinyNote(indexEtoiles);

    // Quelques étincelles au-dessus du ciel, à l'écran
    const r = cielSvg.getBoundingClientRect();
    declencherEtincelles(r.left + (cx / 300) * r.width, r.top + (cy / 300) * r.height, 9, couleur);
  });

  /* ============================================================
     CLIC SUR LA CARTE : une fusée s'envole vers le point touché
     ============================================================ */
  const carteVoeux = document.querySelector(".carte-voeux");
  if (carteVoeux) {
    carteVoeux.addEventListener("click", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("button, a, input, label, select, textarea, dialog")) return;
      declencherEtincelles(e.clientX, e.clientY, 6, "#ffd23f");
      lancerFusee(e.clientX, e.clientY);
      jouerWhoosh(0.5, 0.07, 700, 2500);
    });
  }

  /* ============================================================
     PARTAGE DE VŒUX (pour, de, msg)
     ============================================================ */
  const dialog = $("partage");
  const ouvrirPartage = $("ouvrir-partage");
  const partageFermer = $("partage-fermer");
  const formPartage = $("form-partage");
  const champPour = $("champ-pour");
  const champDe = $("champ-de");
  const choixMsg = Array.from(document.querySelectorAll('input[name="msg"]'));
  const apercuTitre = $("apercu-titre");
  const apercuMessage = $("apercu-message");
  const apercuSignature = $("apercu-signature");
  const lienGenere = $("lien-genere");
  const statut = $("partage-statut");
  const aide = $("partage-aide");
  const boutonCopier = $("copier");
  const optionCopier = $("part-copier");
  const optionNatif = $("part-natif");
  const options = {
    whatsapp: $("part-whatsapp"),
    sms: $("part-sms"),
    facebook: $("part-facebook"),
    telegram: $("part-telegram"),
    x: $("part-x"),
    email: $("part-email")
  };

  let minuteurStatut = null;
  function afficherStatut(texte) {
    statut.textContent = texte;
    if (minuteurStatut) clearTimeout(minuteurStatut);
    if (texte) minuteurStatut = window.setTimeout(() => { statut.textContent = ""; }, 2800);
  }

  function messageSelectionne() {
    const coche = choixMsg.find((r) => r.checked);
    return coche && MESSAGES[coche.value] ? coche.value : "famille";
  }

  function construireLien(pour, de, msg) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    const query = new URLSearchParams();
    query.set("pour", pour);
    if (de) query.set("de", de);
    query.set("msg", msg);
    url.search = query.toString();
    return url.toString();
  }

  function construireTexte(pour, de, msg) {
    const base = `Bonne année ${pour} !\n\n${MESSAGES[msg].corps}`;
    return de ? `${base}\n\nAvec tous mes vœux,\n${de}` : base;
  }

  function fixerLien(element, href) {
    if (href) {
      element.setAttribute("href", href);
      element.removeAttribute("aria-disabled");
    } else {
      element.removeAttribute("href");
      element.setAttribute("aria-disabled", "true");
    }
  }

  function mettreAJourPartage() {
    const pour = limiterNom(champPour.value);
    const de = limiterNom(champDe.value);
    const msg = messageSelectionne();
    const valide = pour.length > 0;
    const lien = valide ? construireLien(pour, de, msg) : "";
    const texte = valide ? construireTexte(pour, de, msg) : "";

    apercuTitre.textContent = valide ? `Bonne année ${pour} !` : "Bonne année !";
    apercuMessage.textContent = MESSAGES[msg].corps;
    apercuSignature.textContent = de ? `Avec tous mes vœux, ${de}` : "Avec tous mes vœux, …";
    lienGenere.value = lien;
    boutonCopier.disabled = !valide;
    optionCopier.disabled = !valide;
    optionNatif.disabled = !valide;
    aide.hidden = valide;

    fixerLien(options.whatsapp, valide ? `https://wa.me/?text=${encodeURIComponent(`${texte}\n\n${lien}`)}` : "");
    fixerLien(options.sms, valide ? `sms:?body=${encodeURIComponent(`${texte} ${lien}`)}` : "");
    fixerLien(options.facebook, valide ? `https://www.facebook.com/sharer.php?u=${encodeURIComponent(lien)}` : "");
    fixerLien(options.telegram, valide ? `https://t.me/share/url?url=${encodeURIComponent(lien)}&text=${encodeURIComponent(texte)}` : "");
    fixerLien(options.x, valide ? `https://x.com/intent/tweet?text=${encodeURIComponent(texte)}&url=${encodeURIComponent(lien)}` : "");
    fixerLien(options.email, valide ? `mailto:?subject=${encodeURIComponent(`Bonne année ${pour} !`)}&body=${encodeURIComponent(`${texte}\n\n${lien}`)}` : "");
  }

  async function copierLien() {
    const lien = lienGenere.value;
    if (!lien) { champPour.focus(); return; }
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("presse-papiers indisponible");
      await navigator.clipboard.writeText(lien);
    } catch (_) {
      const zone = document.createElement("textarea");
      zone.value = lien;
      zone.setAttribute("readonly", "");
      zone.style.position = "fixed";
      zone.style.opacity = "0";
      document.body.appendChild(zone);
      zone.select();
      try { document.execCommand("copy"); } catch (__) {}
      zone.remove();
    }
    afficherStatut("Lien copié ! ✨");
  }

  for (const champ of [champPour, champDe]) {
    champ.addEventListener("input", () => {
      champ.value = Array.from(champ.value.replace(/[\u0000-\u001f\u007f]/g, "")).slice(0, LONGUEUR_MAX).join("");
      mettreAJourPartage();
    });
  }
  for (const radio of choixMsg) radio.addEventListener("change", mettreAJourPartage);

  formPartage.addEventListener("submit", (e) => e.preventDefault());
  boutonCopier.addEventListener("click", copierLien);
  optionCopier.addEventListener("click", copierLien);

  if (typeof navigator.share === "function") optionNatif.hidden = false;
  optionNatif.addEventListener("click", async () => {
    const pour = limiterNom(champPour.value);
    if (!pour) return;
    try {
      await navigator.share({
        title: `Bonne année ${pour} !`,
        text: construireTexte(pour, limiterNom(champDe.value), messageSelectionne()),
        url: lienGenere.value
      });
    } catch (e) {
      if (e && e.name !== "AbortError") afficherStatut("Partage non disponible sur cet appareil.");
    }
  });

  ouvrirPartage.addEventListener("click", () => {
    champPour.value = destinataire;
    champDe.value = expediteur;
    const coche = choixMsg.find((r) => r.value === messageChoisi);
    if (coche) coche.checked = true;
    afficherStatut("");
    mettreAJourPartage();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    window.setTimeout(() => champPour.focus(), 40);
  });
  partageFermer.addEventListener("click", () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog && typeof dialog.close === "function") dialog.close();
  });
})();

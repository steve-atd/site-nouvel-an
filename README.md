# Bonne année ✦ — Nuit céleste

Site de vœux du Nouvel An en HTML / CSS / JavaScript pur, sans framework, sans bibliothèque ni ressource externe (polices système Georgia et Segoe UI, polices Lobster et Playfair Display auto-hébergées pour « New Year Fireworks 2027 », illustrations SVG, sons synthétisés en Web Audio).

Direction artistique **« Nuit céleste »** : bleu nuit et or, aurores menthe et glace, typographie serif éditoriale, petites capitales espacées, filets dorés, verre dépoli, arches et étoiles. Aucun bandeau défilant, aucun défilement horizontal.

## Personnaliser

Ouvrez `script.js` et modifiez les deux premières constantes :

```js
const DESTINATAIRE = "[NOM DU DESTINATAIRE]";
const EXPEDITEUR = "[MON NOM]";
```

Ou utilisez directement un lien personnalisé : `?pour=Prénom&de=VotreNom&msg=famille|ami|amour`
(noms limités à 40 caractères, affichés avec `textContent`).

Puis rechargez la page, ou redéployez avec `npx vercel --prod --yes` et `git push`.

## Le parcours

- **Chargement** : astre lunaire doré, barre de progression et messages célestes (« On allume les étoiles… »)
- **Entrée du réveillon** (< 5 s, bouton « Passer ») : titre serif « Bonne Année » avec l'année à venir, label « 31 décembre · Réveillon », constellations, portail céleste doré (lune, arche, pilastres, marches) et porte 3D. « Toquez à la porte » : deux coups, ouverture 3D de la porte, flash lumineux, zoom et arrivée dans le salon
- **Le salon du réveillon** : verrière en arche sur un paysage d'hiver sous les aurores (montagnes, sapins, hameau, lacs gelés), rideaux bleu nuit à galon doré, guirlande lumineuse, écrin 3D ivoire à ruban sarcelle et nœud doré
- **Cadeau à toucher trois fois** : jauge de verre, secousses croissantes, éclats d'étincelles, puis ouverture en séquence (rayons dorés, carte volante 3D, message écrit lettre par lettre)
- **La carte de vœux** : en-tête nuit céleste avec sceau « 31 · 12 », ciel à étoiler (lune, aurores, montagnes, village et reflets), message personnalisé, signature
- **Ciel à étoiler** : 12 étoiles scintillantes (or, ivoire, rose, menthe) et note musicale à chaque étoile accrochée
- **Clic sur la carte** : une fusée pyrotechnique s'envole vers le point touché
- **Feux d'artifice** en continu sur la carte (5 types : pivoine, anneau, saule, craquelage, double) avec traînées, poussière dorée et confettis aux couleurs de la nuit céleste — sans bandeau défilant
- **New Year Fireworks 2027** : sous la carte, une section dédiée rejoue le spectacle complet (compte à rebours 3-2-1, ville illuminée, feux d'artifice, message « Happy New Year 2027 » en paillettes) en boucle de 12,2 s. Le canvas s'adapte au téléphone et à l'ordinateur, l'animation s'arrête dès qu'il quitte l'écran et se fige en image fixe avec `prefers-reduced-motion`
- **Aucun compte à rebours**
- **Sons Web Audio** créés uniquement après le premier toucher : coups à la porte, whoosh, carillon, touchers, ouverture, pétards ; mélodie originale entièrement synthétisée activable au clic et bouton pour couper le son
- **Bouton « Envoyer mes vœux »** : nom du destinataire obligatoire, expéditeur, 3 messages au choix conservés dans le lien, aperçu et partage WhatsApp, SMS, Facebook, Telegram, X, e-mail, copie du lien et partage natif (`navigator.share`)
- **Bouton « Revoir la magie »** : retour au salon (ou relance directe de l'ouverture si l'on est arrivé par « Passer »)
- **Accessibilité** : navigation clavier, focus géré, textes alternatifs, `prefers-reduced-motion` (animations désactivées, récit direct, loader et feux d'artifice sautés)
- **Image Open Graph** `og-image.png` (1200 × 630, affiche « Nuit céleste ») et favicon lune intégrés

## Palette

- Nuits : `#040a18`, `#071226`, `#0c1e3c`, `#132c54`, `#1d4272`
- Or : `#e8c57a`, `#f7e3b2`, `#b98c3e`, `#fbf0d6`
- Ivoire : `#f7f2e6`
- Accents : menthe `#86ebc9`, glace `#9ccfff`, rose `#f2a9bd`, violine `#b9a4f5`

## Structure

- `index.html` — structure, illustrations SVG (portail céleste, verrière paysagée, ciel de la carte), dialogues
- `style.css` — thème « Nuit céleste » : dégradés nocturnes, aurores, verre dépoli, filets or, typographie serif, écrin 3D, responsive, `prefers-reduced-motion`
- `script.js` — personnalisation, loader, scènes, audio Web Audio, feux d'artifice, ciel, partage
- `feux-2027.css` — styles isolés de la section « New Year Fireworks 2027 » (sous `.feux-2027` et `#feux-2027-canvas` uniquement) et déclaration des polices auto-hébergées
- `feux-2027.js` — animation « New Year Fireworks 2027 » : IIFE autonome, `celebrate(t)` reprise telle quelle, arrêt hors écran via `IntersectionObserver`
- `polices/` — Lobster 400 et Playfair Display italique 800 (sous-ensembles latins `.woff2`, licence dans `polices/LICENCES.md`)
- `og-image.png` — image de partage 1200 × 630

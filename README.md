# Bonne année ✦ — La nuit la plus fun de l'année

Site de vœux du Nouvel An en HTML / CSS / JavaScript pur, sans framework, sans bibliothèque ni ressource externe (polices système, illustrations SVG, sons synthétisés en Web Audio).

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

- **Chargement** : badge circulaire tournant « La fête se prépare » et barre de progression
- **Entrée du réveillon** (< 5 s, bouton « Passer ») : affiche « Bonne année » avec l'année à venir, façade parisienne illustrée (fenêtres éclairées, guirlande animée, café de la fête, boutique de cadeaux), porte « 31 » 3D. « Toquez à la porte » : deux coups, ouverture 3D de la porte, flash lumineux, zoom et arrivée dans le salon
- **Le salon du réveillon** : fenêtre en arche sur Paris et la tour Eiffel dorée, rideaux, guirlande lumineuse, cadeau 3D posé sur le rebord
- **Cadeau à toucher trois fois** : jauge de magie, secousses croissantes, éclats d'étincelles, puis ouverture en séquence (explosion dorée, carte volante 3D, message écrit lettre par lettre)
- **La carte de vœux** : en-tête violette à rayons et sceau « 31 déc. », ciel de Paris à étoiler (12 étoiles au toucher), message personnalisé, signature
- **Ciel à étoiler** : 12 étoiles scintillantes et note musicale à chaque étoile accrochée
- **Clic sur la carte** : une fusée pyrotechnique s'envole vers le point touché
- **Feux d'artifice** en continu sur la carte (5 types : pivoine, anneau, saule, craquelage, double) avec traînées, poussière dorée, confettis et bandeau défilant corail
- **Aucun compte à rebours**
- **Sons Web Audio** créés uniquement après le premier toucher : coups à la porte, whoosh, carillon, touchers, ouverture, pétards ; mélodie originale entièrement synthétisée activable au clic et bouton pour couper le son
- **Bouton « Envoyer mes vœux »** : nom du destinataire obligatoire, expéditeur, 3 messages au choix conservés dans le lien, aperçu et partage WhatsApp, SMS, Facebook, Telegram, X, e-mail, copie du lien et partage natif (`navigator.share`)
- **Bouton « Revoir la magie »** : retour au salon (ou relance directe de l'ouverture si l'on est arrivé par « Passer »)
- **Accessibilité** : navigation clavier, focus géré, textes alternatifs, `prefers-reduced-motion` (animations désactivées, récit direct, loader et feux d'artifice sautés)
- **Image Open Graph** `og-image.png` (1200 × 630) et favicon intégrés

## Structure

- `index.html` — structure, illustrations SVG (façade, fenêtre parisienne, ciel), dialogues
- `style.css` — thème « affiche illustrée » : nuit violette, encre, crème, corail, soleil, menthe, rose ; boutons pilules à ombre dure, marquees inclinées, grain, animations
- `script.js` — personnalisation, loader, scènes, audio Web Audio, feux d'artifice, ciel, partage
- `og-image.png` — image de partage 1200 × 630

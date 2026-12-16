# Mon CV — Audran

CV en ligne présenté comme un **calendrier de l'Avent** interactif, publié avec GitHub Pages.

- **Site en ligne** : [https://audran3.github.io/Mon-CV-/](https://audran3.github.io/Mon-CV-/)
- **Dépôt** : [https://github.com/Audran3/Mon-CV-](https://github.com/Audran3/Mon-CV-)
- **Contact** : [mon profil GitHub](https://github.com/Audran3) (aucune donnée personnelle sensible sur le site : ni téléphone, ni adresse, ni e-mail)

## Le principe

Le CV est caché derrière les 24 cases d'un calendrier de l'Avent :

- **8 cases dorées** contiennent les sections du CV : Profil (1), Expérience (3), Formation (6), Compétences (9), Langues (12), Centres d'intérêt (15), Contact (18) et la surprise du 24.
- **Les 16 autres cases** cachent une astuce informatique ou un petit message de Noël.
- Les cases s'ouvrent **dans l'ordre**, de 1 à 24 ; « Tout débloquer » permet de les ouvrir librement.
- Le bouton **« CV complet »** affiche tout le CV sur une seule page, avec **Télécharger en PDF** et **Imprimer**.
- Un **mode compétition** chronomètre l'ouverture des 24 cases (+2 s par erreur, meilleur temps enregistré).

## Structure du dépôt

```
Mon-CV-/
├── index.html          # Page du CV (HTML sémantique)
├── css/
│   └── style.css       # Mise en page, responsive, impression
├── js/
│   └── app.js          # Calendrier, CV complet, PDF, mode compétition (chargé avec defer)
├── img/
│   └── favicon.svg     # Icône du site
├── cv.md               # Contenu du CV en Markdown
├── robots.txt
├── sitemap.xml
└── README.md
```

## Choix techniques

- **HTML sémantique** : `header`, `nav`, `main`, deux `section` (calendrier et CV complet), `article`, `footer` ; un seul `<h1>` visible, puis `<h2>` et `<h3>`.
- **Responsive** : grille CSS, mobile d'abord, pas de défilement horizontal (testé de 360 px à 780 px).
- **Accessibilité** : police de 16 px minimum, contour visible au clavier, boutons avec libellés (`aria-label`, `aria-pressed`), zones annoncées (`aria-live`), animations coupées avec `prefers-reduced-motion`.
- **Sans JavaScript** : le calendrier est masqué et le CV complet s'affiche directement.
- **Performance** : script en `defer`, police système, icônes chargées sans bloquer l'affichage, place réservée pour la grille et les icônes (aucun décalage de mise en page), bibliothèque PDF chargée seulement au clic.
- **SEO** : `<title>` et `<meta description>` descriptifs, balise canonique, Open Graph, `robots.txt` et `sitemap.xml`.

## Auto-évaluation

Mesures faites le 16/12/2026 sur le site en ligne.

### Résultats des outils

| Outil | Avant corrections | Après corrections |
|---|---|---|
| W3C (HTML) | 139 erreurs | **0 erreur, 0 avertissement** |
| W3C (CSS) | non séparé du HTML | **0 erreur** |
| PageSpeed mobile — Performances | 99 | **100** |
| PageSpeed mobile — Accessibilité | 100 | **100** |
| PageSpeed mobile — Bonnes pratiques | 100 | **100** |
| PageSpeed mobile — SEO | 100 | **100** |
| Structure des titres | H1 et H2 invisibles, titre affiché non balisé | **H1 unique visible → H2 → H3** |

Détail PageSpeed mobile (après) : First Contentful Paint 0,9 s · Largest Contentful Paint 0,9 s · Total Blocking Time 0 ms · Cumulative Layout Shift 0 · Speed Index 1,0 s.

**Outiref** : la structure H1 → H2 → H3 a été vérifiée dans le code. *À compléter : résultat de l'audit Outiref (l'outil demande un reCAPTCHA, il doit être lancé à la main).*

### Analyse et corrections (V1 → version finale)

- **139 erreurs W3C** → une seule cause : la balise `<style>` était dans le `<body>`. Le style a été déplacé dans `css/style.css` : 0 erreur.
- **Titres** : le `<h1>` et le `<h2>` étaient cachés et le titre affiché n'était pas une balise de titre. Correction : `<h1>` visible « Audran — Technicien informatique en alternance », `<h2>` pour le calendrier et le CV complet, `<h3>` pour les sections du CV.
- **Balises sémantiques** : ajout de `header`, `nav`, `section` et `footer`.
- **Confidentialité** : suppression du numéro de téléphone et de l'e-mail ; le seul contact est le lien vers mon profil GitHub (en-tête du CV, case 18, pied de page, `cv.md`).
- **Lisibilité** : taille de police minimale passée de 11 px à 16 px.
- **Sans JavaScript** : le CV complet était caché et le calendrier vide ; il s'affiche maintenant directement.
- **Structure du dépôt** : tout était dans `index.html` ; séparation en `css/`, `js/`, `img/`, et `mon-cv.md` renommé en `cv.md`.
- **Performance** : script en `defer`, icônes chargées sans bloquer l'affichage (premier affichage de 1,7 s à 0,9 s). Une première version de ces corrections a fait apparaître un décalage de mise en page (CLS 0,134, Performances 95) : la grille et les icônes sont arrivées après le premier affichage. Leur place est maintenant réservée : CLS 0, Performances 100.
- **Contenu** : date de disponibilité dépassée retirée ; lien « Télécharger le CV » réparé (c'était du texte simple).

### Historique des versions

1. **V1** : CV classique en HTML/CSS.
2. **V2** : thème « menu Paramètres de console ».
3. **V3** : thème « calendrier de l'Avent », construit étape par étape (un commit par amélioration : décorations, ordre d'ouverture, CV complet, Père Noël, ouverture 3D, mode compétition, PDF et impression).
4. **Version finale** : corrections de l'audit ci-dessus.

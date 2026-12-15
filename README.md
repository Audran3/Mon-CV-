# Mon CV — Audran

CV en ligne présenté comme un **calendrier de l'Avent** interactif, publié sur GitHub Pages.

## URL en ligne

**[https://audran3.github.io/Mon-CV-/](https://audran3.github.io/Mon-CV-/)**

## Le principe

Le CV est caché derrière les 24 cases d'un calendrier de l'Avent :

- **8 cases dorées** (avec un ruban) contiennent les sections du CV : Profil (1), Expérience (3), Formation (6), Compétences (9), Langues (12), Centres d'intérêt (15), Contact (18) et la surprise du 24.
- **Les 16 autres cases** cachent une astuce informatique ou un petit message de Noël.
- Les cases s'ouvrent **dans l'ordre**, de 1 à 24 : la case suivante brille.

## Fonctionnalités

- **Ouverture réaliste** : chaque case est une porte en carton qui pivote en 3D sur sa charnière, révèle une niche et se referme d'un clic.
- **Tout débloquer** : permet d'ouvrir les cases dans n'importe quel ordre.
- **CV complet** : affiche tout le CV sur une seule page, sobre et lisible (pratique pour les recruteurs).
- **Mode compétition** : compte à rebours, chronomètre, cases à ouvrir de 1 à 24 le plus vite possible, +2 s par erreur, meilleur temps enregistré dans le navigateur.
- **Décorations** : guirlande lumineuse, neige qui tombe, houx, sapins, et un Père Noël avec trois rennes qui passe toutes les 45 secondes en lâchant des cadeaux (uniquement sur le calendrier, pas sur le CV complet).
- **Responsive** : s'adapte aux écrans d'ordinateur et de téléphone.

## Accessibilité

- Toutes les cases et tous les boutons sont de vrais boutons utilisables au clavier, avec un libellé (`aria-label`) qui indique leur état.
- Les animations (neige, Père Noël, ouverture des portes) sont coupées si le visiteur a activé `prefers-reduced-motion`.
- Le CV complet reste lisible sans passer par le jeu.

## SEO

- `<title>` et `<meta description>` pertinents
- Balises Open Graph et Twitter Card
- `robots.txt` et `sitemap.xml`
- Balise canonique

## Stack

- **HTML5**, **CSS3** et **JavaScript** dans un seul fichier `index.html`, sans framework
- Animations CSS 3D (`perspective`, `rotateY`) et Web Animations API
- Icônes : webfont [Tabler Icons](https://tabler.io/icons) chargée depuis jsDelivr
- Dessins (guirlande, Père Noël, rennes, sol enneigé) en SVG inline

## Structure du dépôt

```
Mon-CV-/
├── index.html          # Le calendrier de l'Avent (HTML, CSS et JS)
├── mon-cv.md           # CV en format Markdown
├── robots.txt          # Instructions pour les moteurs de recherche
├── sitemap.xml         # Plan du site
└── assets/
    └── favicon.svg     # Icône du site
```

## Historique

Le thème a été construit étape par étape : chaque amélioration correspond à un commit (« Calendrier : … ») dans l'historique du dépôt. La version précédente du site (thème « menu Paramètres ») reste consultable dans l'historique.

## Contact

Pour me contacter, rendez-vous sur mon [profil GitHub](https://github.com/Audran3).

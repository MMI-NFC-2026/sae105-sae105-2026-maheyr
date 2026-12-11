# NOTES — SAÉ105

**Nom :** Mahey RALAMBO<br>
**Groupe :** A2<br>
**Formation :** première année de BUT MMI<br>
**Client :** Les Grands Prés<br>
**Kit :** 9<br>
**Charte graphique :** Artisanal chaleureux

## La maquette

J’ai réalisé des maquettes mobiles sur Figma en suivant la charte Artisanal chaleureux. Les couleurs crème, terre cuite et vert foncé donnent au site une ambiance naturelle et accueillante.

J’ai utilisé des variables pour les couleurs, les espacements, les tailles de texte et les rayons, ainsi que des styles typographiques. Le CSS contient 29 variables graphiques : 11 couleurs, 9 espacements, 3 rayons et 6 tailles de texte. Deux variables typographiques s’y ajoutent, soit 31 propriétés personnalisées au total.

J’ai réutilisé des composants pour les éléments communs, comme l’en-tête, le pied de page et les cartes d’animaux et de partenaires. J’ai aussi conçu la page 404 et son formulaire de recherche, ainsi que les quatre logos partenaires.

Après les remarques du professeur, j’ai repris la gestion des variables et des composants.

## Le HTML

J’ai intégré les sept pages prévues dans `CONTENU.md` et la page 404 : `index.html`, `animaux.html`, `gaia.html`, `hector.html`, `le-refuge.html`, `contact.html`, `mentions-legales.html` et `404.html`.

J’ai utilisé des balises sémantiques vues en cours, notamment `header`, `main`, `nav`, `section`, `article` et `footer`. Les fiches de Gaïa et Hector partagent la même structure. J’ai suivi la convention BEM pour nommer les classes.

J’ai rencontré un problème de classes BEM manquantes : certains sélecteurs CSS ne correspondaient pas aux classes présentes dans le HTML. J’ai vérifié cette correspondance et ajouté les classes nécessaires.

J’ai intégré les icônes SVG, les logos partenaires, le plan d’accès et un lecteur vidéo HTML natif. J’ai aussi rendu les trois photos de chaque fiche activables pour la visionneuse.

## Le CSS

J’ai choisi de regrouper les styles dans un seul fichier, `src/css/style.css`. Il contient les règles de base, les styles des composants et des utilitaires. J’ai principalement utilisé Flexbox et des unités relatives.

L’historique Git montre plusieurs étapes : variables et bases (`5587063`, `0ce1b69`), en-tête et composants (`f284e79`), accueil et défi graphique (`e776abc`), puis responsive et finitions (`50581bd`). Les commits suivants concernent le ticket client (`b608586`), les polices (`3787a6c`), la vidéo (`0dfe16f`), les crédits (`279fd37`) et les mentions légales (`2473b3d`).

Au début, j’ai utilisé Arial comme police temporaire. J’ai ensuite intégré localement Bricolage Grotesque pour les titres et Atkinson Hyperlegible Next pour les textes. Les polices sont déclarées avec `@font-face` et `font-display: swap`.

J’ai rencontré un problème avec l’en-tête : le menu ne correspondait pas aux états ouvert et fermé de Figma. J’ai comparé le composant avec la maquette et ajouté sa gestion par JavaScript. Sans JavaScript, la navigation reste visible.

## Le défi de ma charte

Le défi graphique était de donner une bichromie chaleureuse aux photographies. Dans le CSS, `filter: grayscale(100%)` retire leurs couleurs et `mix-blend-mode: multiply` mélange l’image avec le fond situé derrière elle.

Ce traitement dépend de la couleur du fond et ne produit pas une bichromie exacte avec deux couleurs contrôlées. La variable `--voile-image` est déclarée, mais n’est pas utilisée. Les sélecteurs du traitement ciblent `.photo__image`, `.carte__image` et `.accroche__image`; ils ne ciblent pas les logos, les icônes ni le plan d’accès. La photo agrandie de la visionneuse utilise `.lightbox__image` et n’a donc pas ce traitement.

## L’accessibilité

Les photos informatives ont un texte alternatif descriptif. Les icônes décoratives accompagnées d’un texte visible utilisent `alt=""` pour éviter les répétitions. Les logos partenaires sont aussi accompagnés de leur nom. Chaque page contient un titre `h1`.

Les champs des formulaires ont des libellés associés. La règle `:focus-visible` rend le focus visible. Les liens et boutons HTML natifs peuvent être parcourus au clavier. Le bouton du menu utilise `aria-controls` et `aria-expanded`; JavaScript met à jour son état et son nom accessible.

Le bouton du menu, les boutons principaux et les commandes de la visionneuse ont une cible de 48 px. Les champs ont une hauteur minimale de 48 px. Une règle `prefers-reduced-motion: reduce` réduit certaines transitions, animations et le défilement doux; elle ne couvre pas nécessairement toutes les animations éventuelles du site.

La visionneuse utilise `<dialog>`. Elle permet de fermer avec son bouton ou Échap, affiche une légende lorsqu’il y en a une, et le script restaure le focus et la position de défilement. Les commandes précédent et suivant sont utilisables au clavier; aucun raccourci avec les touches fléchées n’est prévu.

La vidéo a des commandes natives, mais aucun fichier WebVTT ni élément `<track>` n’est présent. Je dois encore confirmer si des sous-titres sont incrustés dans la vidéo.

## Le poids des pages

J’ai converti les onze photographies JPEG en WebP. Les icônes et les logos utilisent le format SVG. `loading="lazy"` est présent sur certaines cartes, photos de galerie et sur le plan d’accès, mais pas sur toutes les images.

Les polices sont hébergées localement. Le lecteur vidéo utilise `preload="metadata"` et ne se lance pas automatiquement. Je n’indique pas de poids de fichiers ni de score Lighthouse, car ces mesures n’ont pas été relevées.

## Le JavaScript

Le dossier `src/js` contient deux scripts : `menu.js` et `lightbox.js`.

### Menu rétractable

`menu.js` est chargé sur les huit pages. Il ouvre et ferme le menu, met à jour `hidden`, `aria-expanded` et le nom du bouton. Échap ferme le menu et replace le focus sur le bouton. Sans JavaScript, le bouton reste masqué et la navigation est affichée.

### Carrousel de la page d’accueil

La liste des cartes défile horizontalement avec `overflow-x: auto`. Les boutons « Précédent » et « Suivant » sont présents dans le HTML, mais leur conteneur est masqué avec `hidden`. Aucun script de carrousel n’est présent : ces boutons ne permettent donc pas actuellement de déplacer les cartes.

### Filtres et recherche

Le formulaire des filtres envoie les choix par GET vers `animaux.html`, mais aucun script ne filtre les cartes. Le formulaire de recherche de la page 404 envoie la valeur `q` vers `animaux.html`, mais aucun traitement de recherche n’est présent. Ces deux interactions ne sont donc pas des filtres ou une recherche fonctionnels.

### Visionneuse de Gaïa et Hector

`lightbox.js` est chargé uniquement sur `gaia.html` et `hector.html`. Il ouvre un `<dialog>` pour les trois photos de la fiche. Le script mémorise l’indice de la photo, permet de passer à la précédente ou à la suivante en boucle, et affiche la légende de la photo principale quand elle existe. Le bouton Fermer ou Échap ferme la visionneuse. Le script mémorise le lien d’origine et la position de défilement pour les restaurer à la fermeture.

Le commit `b608586`, intitulé « ticket client », touche les deux fiches, le CSS et `lightbox.js`. Il correspond à la demande de pouvoir agrandir les photos de Gaïa et Hector, naviguer entre elles et revenir à la fiche.

Pour cette fonctionnalité, j’ai étudié la balise `dialog`, ainsi que les méthodes `showModal()` et `close()`. J’ai consulté la documentation MDN :

- [MDN — `<dialog>`](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/dialog)
- [MDN — `HTMLDialogElement`](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement)

## L’IA

L’IA m’a aidé à réfléchir aux maquettes et a proposé ou modifié du code HTML, CSS et JavaScript.

### Maquette Figma

**Demande :** obtenir de l’aide pour appliquer la charte aux maquettes mobiles et revoir les variables et composants.<br>
**Aide apportée :** propositions d’organisation et de corrections.<br>
**Ce que j’ai retenu :** réutiliser les composants et centraliser les valeurs graphiques aide à garder une apparence cohérente.<br>
### Intégration HTML et CSS

**Demande :** obtenir des structures HTML et des règles CSS adaptées à mon projet et au cours.<br>
**Aide apportée :** propositions et modifications de code, explications de propriétés CSS, intégration de composants et de styles BEM.<br>
**Ce que j’ai retenu :** le rôle des balises sémantiques, des variables CSS, de Flexbox et de la correspondance entre classes HTML et sélecteurs CSS.<br>
### Organisation du développement

**Demande :** organiser le travail en plusieurs étapes et commits cohérents.<br>
**Aide apportée :** aide à découper les étapes et à proposer des messages de commit. Les commits présents dans l’historique sont les étapes réalisées dans Git; l’assistant n’a pas effectué de commit ni de push pour cette tâche.<br>
**Ce que j’ai retenu :** des commits séparés rendent l’historique plus facile à relire.<br>
### Classes BEM

**Demande :** repérer les classes manquantes dans mes huit pages HTML.<br>
**Aide apportée :** comparaison des classes HTML avec les sélecteurs CSS et propositions de corrections ciblées.<br>
**Ce que j’ai retenu :** une règle CSS ne s’applique pas si sa classe est absente ou mal orthographiée dans le HTML.<br>
### Logos et icônes

**Demande :** retrouver les logos et icônes déjà présents et les associer aux bons éléments.<br>
**Aide apportée :** vérification des fichiers et propositions de balises `<img>` avec les classes et textes alternatifs adaptés.<br>
**Ce que j’ai retenu :** je dois vérifier le chemin réel du fichier et donner une alternative adaptée à son rôle.<br>
### Menu rétractable

**Demande :** comprendre pourquoi le menu était toujours affiché et ne correspondait pas à Figma.<br>
**Aide apportée :** analyse de `hidden`, `aria-expanded` et `aria-controls`, puis aide à la gestion de l’ouverture et de la fermeture par `menu.js`.<br>
**Ce que j’ai retenu :** le CSS définit l’apparence; JavaScript modifie l’état du menu.<br>
### Plan d’accès

**Demande :** intégrer `plan-acces.png`, le rendre cliquable vers Google Maps et ajouter un lien textuel.<br>
**Aide apportée :** propositions de balises et d’attributs pour l’image et les liens.<br>
**Ce que j’ai retenu :** le lien Google Maps ne donne pas la provenance de l’image du plan.<br>
### Polices locales

**Demande :** vérifier les fichiers de polices et leurs licences, puis les intégrer localement.<br>
**Aide apportée :** propositions de `@font-face`, des chemins TTF et des plages de graisses; mise à jour des crédits.<br>
**Ce que j’ai retenu :** une police variable peut couvrir plusieurs graisses et `font-display: swap` utilise une police de secours pendant le chargement.<br>
### Vidéo

**Demande :** remplacer le contenu provisoire par `medias/refuge.mp4` avec un lecteur natif.<br>
**Aide apportée :** ajout de `<video>`, `<source>`, `controls`, `preload="metadata"` et `playsinline`. Aucun `<track>` n’a été ajouté car aucun fichier WebVTT n’a été trouvé.<br>
**Ce que j’ai retenu :** les commandes natives permettent d’éviter une bibliothèque externe; je ne dois pas inventer de sous-titres absents.<br>
### Visionneuse

**Demande :** répondre à la demande du client d’agrandir les photos des fiches de Gaïa et Hector et de naviguer entre elles.<br>
**Aide apportée :** proposition puis intégration d’une visionneuse avec `<dialog>`, CSS BEM et un script commun. Le code gère les photos, les légendes, la fermeture, le focus et le défilement.<br>
**Ce que j’ai retenu :** l’indice identifie la photo affichée; à la fermeture, le focus doit revenir au lien qui a ouvert la visionneuse.<br>
### Documentation

**Demande :** organiser les crédits, les mentions légales et les notes sans inventer de source ou de vérification personnelle.<br>
**Aide apportée :** comparaison des documents et des ressources présentes, puis propositions de rédaction. Les informations inconnues sur la vidéo, le plan et les sous-titres ont été signalées comme restant à confirmer.<br>
**Ce que j’ai retenu :** je dois distinguer une source prévue d’une provenance vérifiée, et les vérifications de l’assistant des miennes.<br>
## Ressources utilisées

- Cours d’intégration web de Xavier Senente et supports de TP de BUT MMI.
- Kit Figma fourni pour la SAÉ105.
- `CONTENU.md` et `CREDITS.md`.
- MDN Web Docs, notamment la documentation sur `<dialog>` et `HTMLDialogElement`.
- Sources des polices et licences indiquées dans `CREDITS.md`; les polices du site sont hébergées localement.
- Google Fonts, pour les références des fichiers de licence OFL 1.1 liées dans `CREDITS.md`.
- Unsplash pour les photographies créditées dans `CREDITS.md`.
- Lucide pour les pictogrammes du kit, sous licence ISC.
- Pexels est indiqué comme source prévue dans `CONTENU.md`, mais la page et l’auteur de la vidéo utilisée restent à confirmer.
- ChatGPT (GPT-6.2) et l’assistant IA de VS Code

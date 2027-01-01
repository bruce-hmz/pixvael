import type { LocalizedRoute } from '@/lib/i18n';
import type { LocalizedPageSpec } from '@/lib/i18n-pages';

export const FR_PRIVACY_NOTE =
  'Toutes les images sont traitées localement dans votre navigateur : aucun envoi serveur, aucune inscription et zéro filigrane.';

export const FR_MC_NOTE =
  'Tout s’exécute localement dans votre navigateur. Pixvael est un outil indépendant non affilié à Mojang ni à Microsoft.';

export const FR_PAGES: Record<LocalizedRoute, LocalizedPageSpec> = {
  '': {
    seoTitle: 'Convertisseur Image en Pixel Art — Gratuit & Sans Inscription',
    seoDescription:
      'Transformez gratuitement vos photos et dessins en pixel art dans le navigateur. Réglez la taille des pixels, les palettes rétro et le tramage Floyd-Steinberg, puis téléchargez en PNG sans filigrane.',
    breadcrumbName: 'Image en Pixel Art',
    heroTitle: 'Convertisseur Image en Pixel Art',
    heroDescription:
      'Choisissez une image, ajustez la taille des blocs et la palette, puis téléchargez un PNG net sans filigrane.',
    facts: ['100 % gratuit', 'Zéro upload serveur', 'PNG sans filigrane'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment transformer une image en pixel art',
      steps: [
        { name: 'Importer ou déposer une image', text: 'Glissez un JPG, PNG ou WebP dans l’outil : le chargement est instantané dans votre navigateur.' },
        { name: 'Régler la taille des pixels et la palette', text: 'Ajustez la grille et comparez couleur complète, rétro PICO-8, Game Boy et tramage Floyd-Steinberg en direct.' },
        { name: 'Télécharger le PNG net', text: 'Exportez en sprite 1 px/bloc, taille source ou 2× sans aucun filigrane.' },
      ],
    },
    proseSections: [
      {
        title: 'Pourquoi un pixelisateur déterministe plutôt qu’un filtre IA ?',
        paragraphs: [
          'Pixvael calcule chaque pixel avec exactitude : bords nets, vraies palettes rétro et traitement 100 % local sans jamais envoyer vos images.',
          'Idéal pour les sprites de jeux, les grilles de perles à repasser, Minecraft et le point de croix.',
        ],
      },
    ],
    infoCards: [
      { label: 'confidentialité', title: 'Aucun envoi d’image', body: 'Tout le rendu se fait sur votre appareil via HTML5 Canvas, parfait pour vos créations privées.' },
      { label: 'précision', title: 'Palettes rétro authentiques', body: 'Passez de la couleur complète à PICO-8 (16 couleurs) ou Game Boy (4 tons) avec tramage optionnel.' },
      { label: 'export', title: 'PNG net sans flou', body: 'Téléchargement instantané en 1 px/bloc, 1× ou 2× sans filigrane.' },
    ],
    faqs: [
      { question: 'Mes photos sont-elles envoyées sur un serveur ?', answer: 'Non. Le traitement reste entièrement local dans votre navigateur.' },
      { question: 'Le convertisseur est-il gratuit et sans filigrane ?', answer: 'Oui, tous les outils Pixvael sont gratuits, sans compte et sans filigrane.' },
      { question: 'Quels formats d’image sont acceptés ?', answer: 'Vous pouvez importer des fichiers JPG, PNG et WebP et exporter en PNG net.' },
      { question: 'Puis-je convertir le résultat pour Minecraft ou les perles Hama ?', answer: 'Oui, utilisez nos outils dédiés dans la barre de navigation pour obtenir des blocs Minecraft ou plaques 29×29.' },
    ],
    faqTitle: 'Questions fréquentes sur le pixel art',
    webAppName: 'Pixvael Convertisseur Image en Pixel Art',
    webAppDescription: 'Convertisseur pixel art gratuit dans le navigateur avec palettes rétro, tramage et export PNG sans filigrane.',
    featureList: ['Traitement local sans upload', 'Palettes PICO-8 & Game Boy + tramage', 'Export PNG net (1px / 1× / 2×)'],
  },
  '/pixel-art-editor': {
    seoTitle: 'Éditeur de Pixel Art en Ligne — Dessiner avec Symétrie & PNG',
    seoDescription:
      'Éditeur de pixel art gratuit dans le navigateur : crayon, gomme, pot de peinture, pipette, ligne, symétrie 4 axes et 18 modèles. Export PNG net à fond transparent ou blanc.',
    breadcrumbName: 'Éditeur Pixel Art',
    heroTitle: 'Éditeur de Pixel Art en Ligne',
    heroDescription:
      'Dessinez vos sprites et icônes de zéro avec symétrie miroir, pot de peinture et export PNG transparent.',
    facts: ['Symétrie X / Y / 4 axes', 'Palettes PICO-8 & 24 couleurs', 'Export PNG transparent'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment dessiner du pixel art en ligne',
      steps: [
        { name: 'Choisir la grille ou un modèle', text: 'Démarrez sur une grille vierge 16×16 ou 32×32, ou chargez l’un des 18 modèles prêts.' },
        { name: 'Dessiner avec crayon, seau et symétrie', text: 'Utilisez Crayon (B), Gomme (E), Pot de peinture (G), Pipette (I) et le mode miroir.' },
        { name: 'Exporter en PNG net', text: 'Choisissez l’échelle (1× à 16×) et un fond transparent ou blanc.' },
      ],
    },
    proseSections: [
      {
        title: 'Un atelier léger sans installation',
        paragraphs: [
          'Votre brouillon est sauvegardé localement dans le navigateur avec raccourcis rapides (clic droit pour effacer, Ctrl/Cmd+Z pour annuler).',
        ],
      },
    ],
    infoCards: [
      { label: 'outils', title: 'Crayon, seau & ligne', body: 'Tous les outils essentiels avec raccourcis clavier et jusqu’à 50 niveaux d’annulation.' },
      { label: 'symétrie', title: 'Miroir en temps réel', body: 'Tracez cœurs, papillons et personnages avec symétrie X, Y ou 4 axes.' },
      { label: 'export', title: 'PNG pixel-perfect', body: 'Exportez vos sprites en taille réelle ou agrandie avec transparence.' },
    ],
    faqs: [
      { question: 'Puis-je exporter un PNG à fond transparent ?', answer: 'Oui, sélectionnez simplement « Transparent » dans les options d’export.' },
      { question: 'Mon dessin est-il conservé si je rafraîchis la page ?', answer: 'Oui, le brouillon est enregistré localement et peut être restauré.' },
      { question: 'Puis-je importer une image pour la retoucher ?', answer: 'Oui, cliquez sur « Importer image » pour charger un PNG, JPG ou WebP sur la grille.' },
      { question: 'Y a-t-il des modèles pour débuter ?', answer: 'Oui, 6 modèles rapides sont intégrés et 18 modèles complets sont disponibles dans la galerie.' },
    ],
    faqTitle: 'Questions fréquentes sur l’éditeur',
    webAppName: 'Pixvael Éditeur de Pixel Art',
    webAppDescription: 'Éditeur de pixel art en ligne gratuit avec symétrie, pot de peinture, modèles et export PNG transparent.',
    featureList: ['Crayon, gomme, seau, pipette et ligne', 'Symétrie X / Y / 4 axes', 'Export PNG transparent sans filigrane'],
  },
  '/pixel-art-templates': {
    seoTitle: '18 Modèles Pixel Art Gratuits (16×16) — Éditer & Télécharger',
    seoDescription:
      'Parcourez 18 modèles de pixel art 16×16 gratuits (animaux, RPG, cuisine et saisons). Ouvrez-les en un clic dans l’éditeur ou téléchargez le PNG.',
    breadcrumbName: 'Modèles Pixel Art',
    heroTitle: '18 Modèles de Pixel Art Gratuits',
    heroDescription:
      'Classés par animaux, jeux, cuisine et saisons — modifiables en un clic dans l’éditeur ou prêts en PNG.',
    facts: ['18 sprites 16×16 soignés', 'Édition en 1 clic', 'Téléchargement PNG gratuit'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment utiliser les modèles pixel art',
      steps: [
        { name: 'Filtrer par catégorie', text: 'Choisissez Animaux & Mignons, Jeux & RPG, Cuisine & Icônes ou Saisons & Fêtes.' },
        { name: 'Modifier dans l’éditeur', text: 'Cliquez sur « Modifier dans l’éditeur » pour changer les couleurs ou ajouter des détails.' },
        { name: 'Ouvrir en perles Hama/Perler', text: 'Chaque grille 16×16 tient aussi directement sur une plaque 29×29.' },
      ],
    },
    proseSections: [
      {
        title: 'Idéal pour débuter, les ateliers enfants et le prototypage',
        paragraphs: [
          'Chaque modèle utilise une palette simple et lisible, prête à être personnalisée.',
        ],
      },
    ],
    infoCards: [
      { label: 'galerie', title: '4 thèmes variés', body: 'Du petit chat et la grenouille à l’épée de cristal, la citrouille et le sapin.' },
      { label: 'rapide', title: 'Ouverture directe', body: 'Pas de téléchargement préalable : éditez immédiatement dans votre navigateur.' },
      { label: 'polyvalent', title: 'Compatible perles 29×29', body: 'Chaque sprite s’ouvre aussi dans le générateur Hama / Perler.' },
    ],
    faqs: [
      { question: 'Les modèles sont-ils gratuits ?', answer: 'Oui, les 18 modèles sont 100 % gratuits et sans filigrane.' },
      { question: 'Puis-je changer les couleurs ?', answer: 'Oui, ouvrez le modèle dans l’éditeur et utilisez le pot de peinture ou le crayon.' },
      { question: 'Quelle est la taille des modèles ?', answer: 'Tous les modèles sont au format classique 16×16 pixels.' },
      { question: 'Conviennent-ils aux perles à repasser ?', answer: 'Oui, ils tiennent facilement sur une seule plaque standard 29×29.' },
    ],
    faqTitle: 'Questions fréquentes sur les modèles',
    webAppName: 'Pixvael Modèles de Pixel Art',
    webAppDescription: '18 modèles gratuits de pixel art 16×16 modifiables dans l’éditeur ou ouvrables en grilles de perles.',
    featureList: ['18 sprites 16×16 en 4 catégories', 'Ouverture en 1 clic dans l’éditeur', 'Export PNG gratuit'],
  },
  '/pixel-art-converter': {
    seoTitle: 'Convertisseur & Pixelisateur Pixel Art — Grille, Tramage & PNG',
    seoDescription:
      'Convertissez toute image en pixel art net dans votre navigateur avec grille visible, réduction de palette et tramage Floyd-Steinberg.',
    breadcrumbName: 'Convertisseur Pixel',
    heroTitle: 'Convertisseur & Pixelisateur Pixel Art',
    heroDescription:
      'Transformez photos, logos ou croquis en pixel art net avec affichage de la grille et contrôle des couleurs.',
    facts: ['Grille pixel visible', 'Tramage Floyd-Steinberg', 'PNG 1px / 1× / 2×'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment pixeliser une image proprement',
      steps: [
        { name: 'Charger votre image', text: 'Glissez une photo ou un dessin localement dans le navigateur.' },
        { name: 'Régler blocs et grille', text: 'Ajustez la taille des pixels et activez la grille pour compter facilement.' },
        { name: 'Comparer et exporter', text: 'Comparez les palettes en direct et téléchargez le PNG net.' },
      ],
    },
    proseSections: [
      {
        title: 'Des pixels nets sans lissage flou',
        paragraphs: [
          'Pixvael utilise un échantillonnage au plus proche voisin pour préserver des carrés parfaitement nets.',
        ],
      },
    ],
    infoCards: [
      { label: 'grille', title: 'Lignes de repère visibles', body: 'Affichez la grille pour compter les cases lors de la reproduction manuelle.' },
      { label: 'tramage', title: 'Dégradés adoucis', body: 'Le tramage Floyd-Steinberg améliore le rendu des photos avec peu de couleurs.' },
      { label: 'vitesse', title: 'Aperçu instantané', body: 'Chaque réglage met à jour le rendu en temps réel dans votre navigateur.' },
    ],
    faqs: [
      { question: 'À quoi sert le tramage Floyd-Steinberg ?', answer: 'Il répartit l’erreur de couleur sur les pixels voisins pour garder du détail avec 4 ou 16 couleurs.' },
      { question: 'La grille est-elle incluse dans le PNG exporté ?', answer: 'La grille sert à l’aperçu ; pour imprimer une grille numérotée, utilisez nos outils perles ou loisirs créatifs.' },
      { question: 'Quelle largeur en blocs recommandez-vous ?', answer: 'Entre 16 et 64 blocs pour des sprites bien lisibles.' },
      { question: 'Faut-il créer un compte ?', answer: 'Non, aucune inscription n’est requise.' },
    ],
    faqTitle: 'Questions fréquentes sur le convertisseur',
    webAppName: 'Pixvael Convertisseur Pixel Art',
    webAppDescription: 'Convertisseur pixel art en ligne avec grille visible, palettes rétro et tramage Floyd-Steinberg.',
    featureList: ['Mise à l’échelle pixel nette', 'Grille et tramage optionnels', 'Téléchargement PNG instantané'],
  },
  '/minecraft-pixel-art-generator': {
    seoTitle: 'Générateur Pixel Art Minecraft — 52 Blocs, .litematic & .schematic',
    seoDescription:
      'Convertissez vos images en 52 vrais blocs Minecraft (laine, béton, terre cuite, pierre), retouchez chaque bloc et exportez en .litematic, .mcstructure, .schematic et CSV.',
    breadcrumbName: 'Générateur Minecraft',
    heroTitle: 'Générateur de Pixel Art Minecraft',
    heroDescription:
      'Associez vos photos à de vrais blocs Minecraft, obtenez la liste exacte des stacks et exportez pour Java & Bedrock.',
    facts: ['52 vrais blocs Minecraft', 'Java .litematic & .schematic', 'Bedrock .mcstructure + CSV'],
    note: FR_MC_NOTE,
    howTo: {
      name: 'Comment créer du pixel art Minecraft depuis une image',
      steps: [
        { name: 'Choisir une image ou un exemple', text: 'Importez un fichier localement ou testez avec un exemple intégré.' },
        { name: 'Régler largeur, édition et blocs', text: 'Définissez la largeur en blocs et filtrez par édition ou blocs faciles en Survie.' },
        { name: 'Retoucher et exporter', text: 'Corrigez des blocs isolés puis téléchargez .litematic, .mcstructure, .schematic ou le CSV des matériaux.' },
      ],
    },
    proseSections: [
      {
        title: 'Prêt pour Litematica, WorldEdit et Bedrock',
        paragraphs: [
          'En plus du plan bloc par bloc, Pixvael calcule automatiquement les stacks (×64) et découpe la construction par zones pour suivre votre avancement en Survie.',
        ],
      },
    ],
    infoCards: [
      { label: 'blocs', title: '52 blocs calibrés', body: 'Laine, terre cuite, béton et pierre avec filtre optionnel pour les blocs faciles en Survie.' },
      { label: 'export', title: '.litematic, .mcstructure & .schematic', body: 'Exportez en mural vertical ou en carte plate au sol selon votre usage.' },
      { label: 'suivi', title: 'Construction par zones & stacks', body: 'Cochez les blocs posés et sauvegardez votre progression localement.' },
    ],
    faqs: [
      { question: 'Quels formats Minecraft sont pris en charge ?', answer: 'Pixvael exporte en .litematic (Litematica), .schematic (WorldEdit) et .mcstructure (Bedrock Edition).' },
      { question: 'Puis-je limiter aux blocs faciles en Survie ?', answer: 'Oui, cochez « Blocs faciles en Survie uniquement » pour n’utiliser que laine, chêne, pierre et grès.' },
      { question: 'Puis-je modifier des blocs avant d’exporter ?', answer: 'Oui, l’éditeur intégré permet de repeindre ou copier n’importe quel bloc.' },
      { question: 'Mes images sont-elles envoyées en ligne ?', answer: 'Non, tout reste local dans votre navigateur.' },
    ],
    faqTitle: 'Questions fréquentes sur Minecraft Pixel Art',
    webAppName: 'Pixvael Générateur Pixel Art Minecraft',
    webAppDescription: 'Générateur image vers blocs Minecraft avec 52 blocs, éditeur intégré et export .litematic / .mcstructure / .schematic.',
    featureList: ['52 blocs Minecraft avec filtre Survie', 'Export .litematic, .mcstructure & .schematic', 'Suivi par zones & liste de stacks'],
  },
  '/minecraft-circle-generator': {
    seoTitle: 'Générateur de Cercles Minecraft Gratuit — Cercles, Ovales, Dômes & Sphères',
    seoDescription:
      'Générez des cercles, ovales, anneaux épais, dômes et sphères 3D Minecraft jusqu’à 64×64 blocs. Centre 1×1 ou 2×2, stacks de 64, segments et export PNG/CSV sans filigrane.',
    breadcrumbName: 'Cercles Minecraft',
    heroTitle: 'Générateur de cercles & sphères Minecraft',
    heroDescription:
      'Créez des cercles pixelisés, ovales, tours épaisses, dômes et sphères 3D jusqu’à 64×64 blocs dans votre navigateur — avec calcul des stacks de 64, segments par quart et export PNG/CSV.',
    facts: ['Cercles 2D & Sphères 3D', 'Compteur de stacks de 64', 'gratuit · sans filigrane'],
    note: FR_MC_NOTE,
    howTo: {
      name: 'Comment construire un cercle ou une sphère dans Minecraft',
      steps: [
        { name: 'Choisir Cercle, Ellipse, Sphère ou Dôme', text: 'Sélectionnez un plan 2D pour vos tours et portails, ou une sphère/dôme 3D couche par couche.' },
        { name: 'Régler le diamètre (3–64) et le contour', text: 'Alternez entre Contour fin, Bord épais (sans espace diagonal), Plein ou Anneau épais.' },
        { name: 'Lire les segments et stacks de 64', text: 'Surlignez un quart du cercle pour compter une seule suite (ex. 5 · 3 · 2 · 1) et la répéter 4×.' },
        { name: 'Exporter le plan PNG ou CSV', text: 'Téléchargez la grille nette avec axes centraux ou le tableau CSV couche par couche.' },
      ],
    },
    proseSections: [
      {
        title: 'Pensé pour le mode Survie : parité centrale, segments & calque fantôme 3D',
        paragraphs: [
          'Compter les blocs d’un grand dôme Minecraft est source d’erreurs. Pixvael met en évidence le quart supérieur droit et affiche la séquence exacte des séries de blocs.',
          'En mode 3D, activez l’aperçu fantôme de la couche précédente pour poser chaque nouvel anneau au bon endroit.',
        ],
      },
    ],
    infoCards: [
      { label: 'plans 2d & 3d', title: 'Cercles, Ovales, Dômes & Sphères', body: 'Passez instantanément des plans 2D aux coupes 3D couche par couche jusqu’à 64 blocs.' },
      { label: 'calcul survie', title: 'Stacks de 64 & Segments', body: 'Total de blocs, nombre de stacks de 64, centre 1×1 vs 2×2 et segments copiables.' },
      { label: 'prêt à exporter', title: 'PNG & CSV sans filigrane', body: 'Plans haute netteté avec grille de 5 blocs et axes rouges centraux.' },
    ],
    faqs: [
      { question: 'Quelle différence entre diamètre impair et pair ?', answer: 'Un diamètre impair (ex. 15 ou 21) possède un bloc central unique 1×1, tandis qu’un diamètre pair (ex. 16 ou 32) a un centre 2×2 idéal pour les doubles portes.' },
      { question: 'Contour fin ou Bord épais pour une tour ?', answer: 'Le contour fin utilise le minimum de blocs en diagonale ; le bord épais supprime les espaces diagonaux pour des murs pleins.' },
      { question: 'Comment construire une sphère 3D couche par couche ?', answer: 'Sélectionnez Sphère (Couches 3D) et utilisez le curseur d’étage avec l’aperçu fantôme de la couche inférieure.' },
      { question: 'Ce générateur de cercles Minecraft est-il gratuit ?', answer: 'Oui, 100 % local dans votre navigateur, sans inscription ni filigrane.' },
    ],
    faqTitle: 'Questions fréquentes sur les cercles Minecraft',
    webAppName: 'Pixvael Générateur de Cercles Minecraft',
    webAppDescription: 'Générateur gratuit en ligne de cercles, ovales, dômes et sphères 3D Minecraft avec stacks de 64 et export PNG/CSV.',
    featureList: ['Cercles 2D, ellipses, dômes & sphères 3D', 'Contour fin, épais, plein & anneau', 'Calculateur de stacks de 64 & export PNG/CSV'],
  },
  '/minecraft-banner-letters': {
    seoTitle: 'Lettres sur Bannières Minecraft — Recettes A–Z & Commandes /give',
    seoDescription:
      'Générez des mots en bannières Minecraft (A–Z et 0–9) avec chaque étape au métier à tisser (≤ 6 motifs), le compte de teintures et les commandes /give Java.',
    breadcrumbName: 'Lettres Bannières Minecraft',
    heroTitle: 'Générateur de Lettres sur Bannières Minecraft',
    heroDescription:
      'Tapez un mot, choisissez deux teintures et suivez les étapes exactes au métier à tisser pour chaque lettre.',
    facts: ['Alphabet complet A–Z & 0–9', 'Max. 6 étapes (Survie)', 'Commandes /give Java incluses'],
    note: FR_MC_NOTE,
    howTo: {
      name: 'Comment fabriquer des lettres sur bannières en Survie',
      steps: [
        { name: 'Saisir un mot et choisir les teintures', text: 'Tapez votre texte et choisissez la couleur des lettres et du fond.' },
        { name: 'Suivre les étapes au métier à tisser', text: 'Cliquez sur une lettre pour voir l’ordre exact des motifs à appliquer.' },
        { name: 'Préparer les matériaux ou copier /give', text: 'Consultez le total de laine et teintures ou copiez les commandes Java /give.' },
      ],
    },
    proseSections: [
      {
        title: '100 % réalisable en Survie (≤ 6 couches)',
        paragraphs: [
          'Chaque lettre et chiffre utilise au maximum 6 motifs au métier à tisser sans nécessiter de patron spécial introuvable.',
        ],
      },
    ],
    infoCards: [
      { label: 'alphabet', title: '26 lettres + chiffres 0–9', body: 'Aperçu complet du mot en direct avec choix libre des 16 teintures.' },
      { label: 'métier', title: 'Recette pas à pas', body: 'Chaque étape indique clairement le motif et la teinture nécessaires.' },
      { label: 'commandes', title: 'Copie /give en 1 clic', body: 'Copiez une lettre ou tout le mot pour Java Edition.' },
    ],
    faqs: [
      { question: 'Les recettes fonctionnent-elles en mode Survie ?', answer: 'Oui, chaque bannière respecte la limite de 6 motifs du métier à tisser.' },
      { question: 'Comment dupliquer une lettre déjà fabriquée ?', answer: 'Placez la bannière terminée avec une bannière vierge de la même couleur de base dans l’établi.' },
      { question: 'Cela marche-t-il aussi sur Bedrock Edition ?', answer: 'Les étapes au métier à tisser sont identiques sur Java et Bedrock ; seule la commande /give est spécifique à Java.' },
      { question: 'Puis-je enregistrer l’aperçu en image ?', answer: 'Oui, cliquez sur « Télécharger le mot en PNG ».' },
    ],
    faqTitle: 'Questions fréquentes sur les bannières Minecraft',
    webAppName: 'Pixvael Lettres sur Bannières Minecraft',
    webAppDescription: 'Générateur de lettres sur bannières Minecraft (A–Z, 0–9) avec recettes au métier à tisser et commandes /give.',
    featureList: ['Alphabet complet A–Z & 0–9', 'Max. 6 étapes au métier à tisser', 'Export PNG & commandes /give Java'],
  },
  '/perler-bead-pattern-maker': {
    seoTitle: 'Générateur de Grilles Perler & Hama — Plaques 29×29 & Liste CSV',
    seoDescription:
      'Créez gratuitement vos grilles de perles à repasser (Hama Midi & Perler) depuis une photo. Plaques 29×29, 32 couleurs, retouche perle par perle et liste CSV sans filigrane.',
    breadcrumbName: 'Grilles Hama / Perler',
    heroTitle: 'Générateur de Grilles Hama & Perler',
    heroDescription:
      'Convertissez vos images en grilles pour plaques 29×29, retouchez chaque perle et téléchargez le PNG imprimable + liste CSV.',
    facts: ['Plaques 29×29 (1×1 à 3×3)', '32 couleurs + codes', 'PNG imprimable & CSV sans filigrane'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer une grille de perles à repasser',
      steps: [
        { name: 'Importer une photo ou un modèle', text: 'Chargez une image depuis votre appareil ou choisissez parmi nos 18 modèles 29×29.' },
        { name: 'Choisir les plaques et couleurs', text: 'Sélectionnez 1×1 jusqu’à 3×3 plaques (29×29 à 87×87) et le nombre max de couleurs.' },
        { name: 'Retoucher et imprimer', text: 'Cliquez sur une case pour ajuster une perle, puis téléchargez le PNG et la liste CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Conçu pour Hama Midi, Perler et Artkal (5 mm)',
        paragraphs: [
          'Les lignes de séparation tous les 29 picots facilitent l’assemblage sur plusieurs plaques.',
        ],
      },
    ],
    infoCards: [
      { label: 'plaques', title: 'Formats 1×1 à 3×3', body: 'Repères 29×29 automatiques avec numéros de lignes et colonnes.' },
      { label: 'décompte', title: 'Liste d’achat exacte', body: 'Comptage automatique de chaque couleur et export CSV en un clic.' },
      { label: 'retouche', title: 'Édition perle par perle', body: 'Corrigez facilement les pixels isolés directement sur la grille.' },
    ],
    faqs: [
      { question: 'Est-ce compatible avec les plaques Hama Midi ?', answer: 'Oui, les plaques carrées standard Hama Midi et Perler mesurent 29×29 picots.' },
      { question: 'Le PNG téléchargé contient-il un filigrane ?', answer: 'Non, aucun filigrane ni inscription requise.' },
      { question: 'Mes photos sont-elles envoyées sur internet ?', answer: 'Non, tout est calculé localement dans votre navigateur.' },
      { question: 'Où trouver des modèles rapides pour enfants ?', answer: 'Consultez nos 18 modèles gratuits de perles 29×29.' },
    ],
    faqTitle: 'Questions fréquentes sur les grilles Hama / Perler',
    webAppName: 'Pixvael Générateur Hama & Perler',
    webAppDescription: 'Générateur gratuit de grilles Hama et Perler avec plaques 29×29, 32 couleurs et liste CSV sans filigrane.',
    featureList: ['Plaques 29×29 (1×1 à 3×3)', 'Retouche manuelle sur la grille', 'PNG imprimable & liste CSV'],
  },
  '/perler-bead-patterns': {
    seoTitle: '18 Modèles Gratuits Hama & Perler (29×29) — Faciles à Perler',
    seoDescription:
      '18 grilles gratuites de perles à repasser pour plaque 1×1 (29×29) : animaux, cœurs, jeux rétro et fêtes. Ouvrez en un clic ou téléchargez en PNG.',
    breadcrumbName: 'Modèles Perler Gratuits',
    heroTitle: 'Modèles Gratuits Hama & Perler (29×29)',
    heroDescription:
      '18 grilles simples pour plaque standard 1×1 — personnalisables en un clic dans le générateur.',
    facts: ['Tient sur plaque 1×1 (29×29)', 'Peu de couleurs', 'Personnalisation en 1 clic'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment utiliser ces modèles de perles',
      steps: [
        { name: 'Choisir un motif', text: 'Filtrez par animaux, jeux vidéo, cuisine ou fêtes.' },
        { name: 'Ouvrir dans le générateur', text: 'Cliquez sur « Ouvrir dans le Générateur Perler » pour voir le nombre exact de perles.' },
        { name: 'Perler et repasser', text: 'Suivez la grille à l’écran ou imprimez le PNG numéroté.' },
      ],
    },
    proseSections: [
      {
        title: 'Des projets rapides pour plaque 29×29',
        paragraphs: [
          'Tous les modèles sont pensés pour être réalisés en 15 à 30 minutes avec des couleurs courantes.',
        ],
      },
    ],
    infoCards: [
      { label: 'format', title: '100 % compatible plaque 1×1', body: 'Chaque motif tient sur une seule plaque carrée 29×29.' },
      { label: 'couleurs', title: 'Décompte immédiat', body: 'Voyez exactement combien de perles préparer pour chaque teinte.' },
      { label: 'liberté', title: 'Modifiables à volonté', body: 'Changez les couleurs avant d’imprimer votre grille.' },
    ],
    faqs: [
      { question: 'Quelle plaque faut-il pour ces modèles ?', answer: 'Une seule plaque carrée standard 29×29 (Hama Midi ou Perler).' },
      { question: 'Conviennent-ils aux débutants et enfants ?', answer: 'Oui, la plupart utilisent entre 4 et 6 couleurs.' },
      { question: 'Puis-je imprimer la grille avec numéros ?', answer: 'Oui, ouvrez le modèle dans le générateur pour exporter le PNG imprimable.' },
      { question: 'Est-ce entièrement gratuit ?', answer: 'Oui, sans compte ni filigrane.' },
    ],
    faqTitle: 'Questions fréquentes sur les modèles de perles',
    webAppName: 'Pixvael Modèles Perler Gratuits',
    webAppDescription: '18 grilles gratuites de perles Hama & Perler pour plaque 29×29 modifiables en un clic.',
    featureList: ['18 grilles pour plaque 29×29', 'Ouverture en 1 clic dans le générateur', 'Export PNG gratuit'],
  },
  '/bead-loom-pattern-maker': {
    seoTitle: 'Générateur Métier à Tisser les Perles (Miyuki Delica 11/0)',
    seoDescription:
      'Créez des bracelets au métier à tisser avec codes Miyuki Delica 11/0 (DB), générateur de prénoms, calcul des fils de chaîne et guide rang par rang.',
    breadcrumbName: 'Métier à Tisser',
    heroTitle: 'Générateur Métier à Tisser (Miyuki Delica)',
    heroDescription:
      'Concevez vos bracelets tissés depuis des motifs, prénoms ou photos avec codes DB 11/0 et suivi rang par rang.',
    facts: ['24 codes Miyuki Delica 11/0', 'Calcul chaîne (N+1) & grammes', 'Calibration 1 pouce à l’impression'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer une grille pour métier à tisser',
      steps: [
        { name: 'Choisir le mode de départ', text: 'Partez d’un motif prêt, d’un prénom/mot ou d’une photo.' },
        { name: 'Régler perles et dimensions', text: 'Sélectionnez Miyuki Delica 11/0 ou Rocailles 11/0, largeur et longueur.' },
        { name: 'Tisser rang par rang', text: 'Suivez le curseur orange à l’écran ou téléchargez PNG, CSV et guide texte.' },
      ],
    },
    proseSections: [
      {
        title: 'Proportions réelles Miyuki Delica et codes DB',
        paragraphs: [
          'Les perles cylindriques (1,6×1,3 mm) n’étant pas carrées, Pixvael respecte leurs vraies proportions et calcule automatiquement les fils de chaîne (N+1) et le poids estimé.',
        ],
      },
    ],
    infoCards: [
      { label: 'palette', title: '24 vrais codes DB', body: 'Chaque couleur inclut sa référence Miyuki Delica officielle (DB0010, DB0724…) pour vos achats.' },
      { label: 'prénoms', title: 'Générateur de texte intégré', body: 'Tissez prénoms, dates ou cœurs ♥ avec bordure personnalisable.' },
      { label: 'tissage', title: 'Suivi interactif des rangs', body: 'Visualisez votre rang actif et lisez l’ordre exact d’enfilage.' },
    ],
    faqs: [
      { question: 'Combien de fils de chaîne faut-il monter ?', answer: 'Toujours 1 fil de plus que le nombre de perles en largeur (N colonnes = N + 1 fils). Pixvael le calcule pour vous.' },
      { question: 'Les proportions Miyuki Delica 11/0 sont-elles respectées ?', answer: 'Oui, l’aperçu et le PNG utilisent le ratio réel 1,6×1,3 mm.' },
      { question: 'Puis-je convertir une photo en bracelet tissé ?', answer: 'Oui, l’onglet Photo réduit automatiquement l’image aux 24 teintes DB.' },
      { question: 'Le PNG imprimé est-il à l’échelle ?', answer: 'Oui, avec une barre de calibration de 1 pouce (25,4 mm).' },
    ],
    faqTitle: 'Questions fréquentes sur le métier à tisser',
    webAppName: 'Pixvael Métier à Tisser Miyuki Delica',
    webAppDescription: 'Générateur gratuit de grilles pour métier à tisser avec codes Miyuki Delica 11/0 DB, texte et suivi rang par rang.',
    featureList: ['Codes Miyuki Delica 11/0 & estimation en grammes', 'Mode prénom / mot avec bordure', 'Suivi rang par rang & PNG calibré'],
  },
  '/diamond-painting-pattern-maker': {
    seoTitle: 'Générateur Diamond Painting — Photo en DMC & Sachets de 200',
    seoDescription:
      'Transformez vos photos en grilles de Diamond Painting avec 48 couleurs DMC, diamants carrés (2,5 mm) ou ronds (2,8 mm), +15 % de secours et calcul de sachets.',
    breadcrumbName: 'Diamond Painting',
    heroTitle: 'Générateur de Grilles Diamond Painting',
    heroDescription:
      'Convertissez vos photos en diagrammes DMC haute lisibilité avec calcul de sachets de 200 diamants (+15 %).',
    facts: ['48 couleurs DMC + symboles', 'Carrés 2,5 mm / Ronds 2,8 mm', '+15 % secours & sachets de 200'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer votre grille de Diamond Painting',
      steps: [
        { name: 'Importer une photo ou choisir un modèle', text: 'Chargez une photo locale ou testez l’un des 4 modèles inclus.' },
        { name: 'Choisir forme et taille de toile', text: 'Sélectionnez diamants carrés (2,5 mm) ou ronds (2,8 mm) et le format (ex. 20×30 cm).' },
        { name: 'Exporter la grille DMC', text: 'Téléchargez le PNG imprimable avec symboles et l’inventaire DMC en CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Symboles contrastés et calcul réaliste des sachets',
        paragraphs: [
          'Pixvael attribue un symbole distinct à chaque code DMC et ajoute automatiquement 15 % de diamants de secours pour éviter toute rupture.',
        ],
      },
    ],
    infoCards: [
      { label: 'palette dmc', title: '48 teintes DMC calibrées', body: 'Chaque couleur affiche son numéro DMC, son code hex et un symbole net.' },
      { label: 'repérage', title: 'Surlignage d’un seul DMC', body: 'Isolez visuellement une couleur à la fois pour poser vos diamants plus vite.' },
      { label: 'inventaire', title: 'Sachets de 200 (+15 %)', body: 'Export CSV prêt pour commander exactement les sachets nécessaires.' },
    ],
    faqs: [
      { question: 'Diamants carrés 2,5 mm ou ronds 2,8 mm ?', answer: 'Les carrés 2,5 mm couvrent toute la toile sans espace ; les ronds 2,8 mm brillent davantage et se posent plus vite.' },
      { question: 'Pourquoi ajouter +15 % de diamants ?', answer: 'Pour compenser les perles égarées ou imparfaites sans devoir recommander.' },
      { question: 'Puis-je corriger des cases à la main ?', answer: 'Oui, sélectionnez un code DMC et cliquez directement sur la toile.' },
      { question: 'Mes photos restent-elles privées ?', answer: 'Oui, tout est traité localement dans votre navigateur.' },
    ],
    faqTitle: 'Questions fréquentes sur le Diamond Painting',
    webAppName: 'Pixvael Générateur Diamond Painting',
    webAppDescription: 'Générateur gratuit de grilles Diamond Painting avec 48 couleurs DMC, diamants 2,5/2,8 mm et sachets de 200.',
    featureList: ['48 couleurs DMC & symboles nets', 'Diamants carrés (2,5 mm) & ronds (2,8 mm)', '+15 % secours & inventaire CSV'],
  },
  '/knitting-graph-paper': {
    seoTitle: 'Papier Quadrillé Tricot — Grille Rectangulaire selon Échantillon (SVG/PNG)',
    seoDescription:
      'Générez du papier quadrillé pour tricot aux proportions exactes de votre échantillon (ex. 22 m × 30 r / 10 cm). Export SVG taille réelle 100 % et PNG 300 DPI.',
    breadcrumbName: 'Papier Quadrillé Tricot',
    heroTitle: 'Générateur de Papier Quadrillé pour Tricot',
    heroDescription:
      'Les mailles de tricot sont rectangulaires : créez une grille sur mesure d’après votre échantillon en SVG ou PNG 300 DPI.',
    facts: ['Échantillon 10 cm ou 4"', 'SVG vectoriel taille réelle', 'PNG 300 DPI & esquisse'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment générer votre grille de tricot sur mesure',
      steps: [
        { name: 'Entrer votre échantillon', text: 'Choisissez une épaisseur de fil (Lace à Super Bulky) ou saisissez vos mailles et rangs pour 10 cm ou 4 pouces.' },
        { name: 'Configurer papier et numérotation', text: 'Sélectionnez A4, Letter ou A3 et la numérotation à plat ou en rond.' },
        { name: 'Télécharger SVG ou PNG 300 DPI', text: 'Esquissez un motif pour vérifier les proportions puis imprimez à 100 %.' },
      ],
    },
    proseSections: [
      {
        title: 'Pourquoi les grilles carrées déforment vos motifs tricotés',
        paragraphs: [
          'Un échantillon DK classique (22 mailles × 30 rangs pour 10 cm) donne des mailles plus larges que hautes (ratio ≈ 4:3). Pixvael ajuste chaque case au millimètre pour éviter les cœurs ou torsades écrasés.',
        ],
      },
    ],
    infoCards: [
      { label: 'proportions', title: 'Géométrie réelle des mailles', body: 'Affiche la taille exacte de chaque case en mm et le ratio mailles/rangs.' },
      { label: 'impression', title: 'SVG 100 % & PNG 300 DPI', body: 'Inclut repères 1 pouce / 5 cm et lignes fortes tous les 5 ou 10 rangs.' },
      { label: 'esquisse', title: 'Test de motifs en direct', body: 'Dessinez des idées de jacquard ou torsades à l’échelle réelle.' },
    ],
    faqs: [
      { question: 'Le SVG s’imprime-t-il vraiment à l’échelle réelle ?', answer: 'Oui, sélectionnez « Taille réelle / 100 % » dans votre boîte d’impression.' },
      { question: 'Puis-je saisir mon échantillon en 10 cm ou en 4 pouces ?', answer: 'Oui, les deux unités sont disponibles en un clic.' },
      { question: 'Que signifie la numérotation À plat (End/Env) ?', answer: 'Les rangs impairs (endroit) sont numérotés à droite, les rangs pairs (envers) à gauche.' },
      { question: 'Est-ce gratuit et sans filigrane ?', answer: 'Oui, entièrement gratuit et sans filigrane.' },
    ],
    faqTitle: 'Questions fréquentes sur le papier quadrillé tricot',
    webAppName: 'Pixvael Papier Quadrillé Tricot',
    webAppDescription: 'Générateur de papier quadrillé rectangulaire pour tricot d’après échantillon avec export SVG 100 % et PNG 300 DPI.',
    featureList: ['Calculateur échantillon 10 cm & 4"', 'Formats A4, US Letter, A3 & Tabloid', 'Export SVG taille réelle & PNG 300 DPI'],
  },
  '/c2c-crochet-pattern-maker': {
    seoTitle: 'Générateur de Crochet C2C (Corner-to-Corner) — Gratuit',
    seoDescription:
      'Convertissez photos ou motifs en diagrammes diagonaux C2C. Inclut C2C standard (bride) & Mini C2C (demi-bride), rangs écrits US/UK, suivi et calcul de pelotes.',
    breadcrumbName: 'Crochet C2C',
    heroTitle: 'Générateur de Grilles Crochet C2C',
    heroDescription:
      'Créez des diagrammes diagonaux coin-à-coin depuis vos images avec suivi des rangs et estimation de laine.',
    facts: ['Rangs diagonaux R1 à la fin', 'C2C standard & Mini C2C', 'Recette US/UK & calcul de laine'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer un modèle de crochet C2C',
      steps: [
        { name: 'Importer une image ou un motif', text: 'Chargez une photo locale ou testez avec Cœur, Montagne ou Chat.' },
        { name: 'Régler la grille et le point C2C', text: 'Choisissez de 12×12 à 40×40 blocs et optez pour C2C standard ou Mini C2C.' },
        { name: 'Suivre les diagonales ou exporter', text: 'Utilisez le suivi ↗ / ↙ en direct ou téléchargez PNG, TXT et CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Instructions diagonales exactes sans erreur de comptage',
        paragraphs: [
          'Pixvael parcourt automatiquement la grille du coin inférieur droit (Rang 1) au coin supérieur gauche en indiquant les phases d’augmentation (AUG), virage (VIR) et diminution (DIM).',
        ],
      },
    ],
    infoCards: [
      { label: 'diagonales', title: 'Logique ↗ / ↙ claire', body: 'Chaque rang diagonal affiche sa direction, son sens (Endroit/Envers) et ses blocs.' },
      { label: 'matériel', title: 'Pelotes & changements de couleur', body: 'Calcule la taille finale en cm, le nombre de pelotes (170 yd) et les changements de fil.' },
      { label: 'export', title: 'PNG, TXT & CSV', body: 'Grille diagonale imprimable et recette écrite complète en termes US ou UK.' },
    ],
    faqs: [
      { question: 'Par où commence-t-on un modèle C2C ?', answer: 'Toujours par le coin inférieur droit (Rang 1) en progressant en diagonale vers le haut gauche.' },
      { question: 'Quelle différence entre C2C standard et Mini C2C ?', answer: 'Le standard utilise des brides (≈ 1,8 cm/bloc), le Mini C2C des demi-brides (≈ 1,3 cm/bloc) pour plus de finesse.' },
      { question: 'Puis-je basculer entre termes US et UK ?', answer: 'Oui, un sélecteur dédié met à jour toute la recette écrite instantanément.' },
      { question: 'Mes images sont-elles envoyées sur un serveur ?', answer: 'Non, tout reste 100 % local dans votre navigateur.' },
    ],
    faqTitle: 'Questions fréquentes sur le crochet C2C',
    webAppName: 'Pixvael Générateur Crochet C2C',
    webAppDescription: 'Générateur gratuit de grilles de crochet Corner-to-Corner (C2C) avec rangs diagonaux écrits et calcul de laine.',
    featureList: ['Logique diagonale C2C (AUG / VIR / DIM)', 'C2C standard & Mini C2C', 'Recette US/UK & export PNG/TXT/CSV'],
  },
  '/mosaic-crochet-pattern-maker': {
    seoTitle: 'Générateur de Crochet Mosaïque (Overlay) — Symboles X & Rangs',
    seoDescription:
      'Créez des grilles de crochet mosaïque overlay en 2 couleurs avec symboles X (flo dc), conversion photo sans conflit, recette écrite US/UK et métrage de laine.',
    breadcrumbName: 'Crochet Mosaïque',
    heroTitle: 'Générateur de Crochet Mosaïque Overlay',
    heroDescription:
      'Concevez des motifs mosaïque bicolores avec vrais symboles X dès le Rang 3, suivi des rangs et calcul de pelotes.',
    facts: ['Logique X réelle dès le Rang 3', 'Convertisseur photo 2 couleurs', 'Recette US/UK & métrage laine'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer une grille de crochet mosaïque',
      steps: [
        { name: 'Choisir un motif ou une photo', text: 'Testez Losange, Chevron, Cœur ou importez une image convertie en 2 couleurs.' },
        { name: 'Régler Couleur A / B et épaisseur', text: 'Personnalisez les couleurs des rangs impairs (A) et pairs (B) et choisissez DK, Worsted ou Bulky.' },
        { name: 'Éditer les X et crocheter', text: 'Placez ou retirez des X dès le Rang 3, suivez les rangs à l’écran ou exportez en PNG/TXT/CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Une seule couleur par rang, zéro fil à transporter',
        paragraphs: [
          'En crochet mosaïque overlay, chaque rang se crochète de droite à gauche avec un seul fil. Chaque X indique une bride prise dans le brin avant (flo dc) deux rangs plus bas.',
        ],
      },
    ],
    infoCards: [
      { label: 'mosaïque', title: 'Rendu X réel dès le Rang 3', body: 'Affiche la couleur de chaque rang (A/B) et le motif bicolore final avec symboles X.' },
      { label: 'photo', title: 'Conversion sans collision verticale', body: 'Évite automatiquement les conflits de X impossibles à crocheter lors de l’import photo.' },
      { label: 'laine', title: 'Recette US/UK & mailles lisières', body: 'Inclut les mailles lisières (BS) dans le calcul des pelotes et l’export PNG/TXT/CSV.' },
    ],
    faqs: [
      { question: 'Que signifie le symbole X en crochet mosaïque ?', answer: 'Une bride piquée dans le brin avant (US flo dc / UK flo tr) deux rangs en dessous, recouvrant la maille du rang précédent.' },
      { question: 'Pourquoi les X commencent-ils au Rang 3 ?', answer: 'Les rangs 1 (Couleur A) et 2 (Couleur B) forment la base ; il faut être au Rang 3 pour descendre de deux rangs.' },
      { question: 'Que signifie BS dans le tableau de laine ?', answer: 'Border Stitch : les mailles lisières au début et à la fin de chaque rang.' },
      { question: 'Est-ce gratuit et sans filigrane ?', answer: 'Oui, entièrement gratuit et local dans votre navigateur.' },
    ],
    faqTitle: 'Questions fréquentes sur le crochet mosaïque',
    webAppName: 'Pixvael Générateur Crochet Mosaïque',
    webAppDescription: 'Générateur gratuit de grilles de crochet mosaïque overlay 2 couleurs avec symboles X, recette US/UK et métrage.',
    featureList: ['Logique overlay mosaïque dès le Rang 3', 'Convertisseur photo 2 couleurs sans conflit', 'Recette US/UK & export PNG/TXT/CSV'],
  },
  '/pony-bead-pattern-generator': {
    seoTitle: 'Générateur de Modèles Pony Beads Gratuit — Perles 9×6 mm BeadTin',
    seoDescription:
      'Créez gratuitement des grilles de pony beads (9×6 mm) pour porte-clés, bracelets Kandi et tapisseries. Convertissez vos photos, calculez les sachets BeadTin et exportez en PNG/CSV sans filigrane.',
    breadcrumbName: 'Grilles Pony Beads',
    heroTitle: 'Générateur de modèles pony beads (9×6 mm)',
    heroDescription:
      'Concevez des porte-clés, bracelets et panneaux en pony beads 9×6 mm directement dans votre navigateur. Convertissez vos photos aux couleurs BeadTin, générez des prénoms et exportez vos grilles PNG sans filigrane.',
    facts: ['24 couleurs BeadTin 9×6mm', 'Grille droite & Brick', 'gratuit · sans filigrane'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer un modèle de pony beads 9×6 mm',
      steps: [
        { name: 'Choisissez Motifs, Prénom ou Photo', text: 'Partez de 4 motifs prêts à l’emploi, saisissez un mot personnalisé ou importez une photo JPG/PNG/WebP.' },
        { name: 'Réglez Grille droite ou Décalé Brick', text: 'Utilisez la grille droite pour porte-clés et panneaux, ou Brick pour bracelets plats aux proportions réelles 9×6 mm.' },
        { name: 'Peignez avec 24 couleurs BeadTin', text: 'Cliquez sur chaque perle pour modifier, activez le miroir G/D et suivez le guide rang par rang.' },
        { name: 'Exportez PNG imprimable & liste CSV', text: 'Téléchargez votre grille avec règle d’échelle 1 pouce, estimation en sachets de 500 perles et guide d’enfilage.' },
      ],
    },
    proseSections: [
      {
        title: 'Des proportions réelles 9×6 mm plutôt que des pixels carrés',
        paragraphs: [
          'Les perles pony standard mesurent 9 mm de diamètre pour 6 mm de largeur dans l’axe du fil. Dessiner sur une grille carrée 1:1 étire les cœurs et les lettres une fois enfilés.',
          'Pixvael restitue le ratio exact 6×9 mm (2:3), gère les grilles droites et décalées Brick, et calcule la longueur de fil élastique ainsi que le nombre de sachets de 500 perles.',
        ],
      },
    ],
    infoCards: [
      { label: 'palette beadtin', title: '24 nuances Opaque, Neon & Pastel', body: 'Convertissez vos photos en limitant le nombre de couleurs pour correspondre à votre boîte de perles.' },
      { label: 'guide d’enfilage', title: 'Suivi du rang actif', body: 'Surligne le rang en cours sur la grille et affiche la séquence exacte de gauche à droite.' },
      { label: 'prêt à imprimer', title: 'PNG avec échelle 1″ & CSV', body: 'Traitement 100 % local sans inscription et sans aucun filigrane.' },
    ],
    faqs: [
      { question: 'Quand utiliser la grille droite ou le décalé Brick ?', answer: 'La grille droite convient aux porte-clés et panneaux alignés ; le mode Brick est idéal pour les bracelets plats à rangs décalés.' },
      { question: 'Est-ce gratuit et sans filigrane ?', answer: 'Oui, tout s’exécute localement dans votre navigateur sans envoi de fichier ni filigrane sur les exports PNG et CSV.' },
      { question: 'Puis-je convertir une photo en grille de pony beads ?', answer: 'Oui. En mode Photo, importez un JPG/PNG/WebP et limitez le nombre de couleurs BeadTin au format réel 9×6 mm.' },
      { question: 'Comment sont calculés les sachets de 500 perles et le fil ?', answer: 'Pixvael compte chaque nuance BeadTin pour estimer les sachets de 500 perles et calcule la longueur de fil élastique 0,8–1,0 mm avec marge pour les nœuds.' },
    ],
    faqTitle: 'Questions fréquentes sur les pony beads',
    webAppName: 'Générateur de Modèles Pony Beads Pixvael',
    webAppDescription: 'Outil gratuit dans le navigateur pour créer des grilles de pony beads 9×6 mm avec palette BeadTin et export PNG/CSV.',
    featureList: ['Proportions réelles 9×6 mm', 'Modes Grille droite & Brick', 'Convertisseur photo, prénoms et calcul sachets BeadTin'],
  },
  '/kandi-pattern-maker': {
    seoTitle: 'Générateur de Grilles Kandi (Peyote & Multi-Stitch) — Perles 9×6 mm',
    seoDescription:
      'Créez des bracelets et cuffs Kandi en Peyote ou Multi-Stitch pour perles Pony Beads 9×6 mm. Calculateur de poignet, grille décalée et export PNG/CSV.',
    breadcrumbName: 'Grilles Kandi',
    heroTitle: 'Générateur de Grilles Kandi',
    heroDescription:
      'Concevez des cuffs Peyote pairs/impairs et Multi-Stitch pour perles 9×6 mm avec décompte exact par couleur.',
    facts: ['Grille Peyote & Multi-Stitch', 'Dimensions Pony Beads 9×6 mm', 'Calcul de poignet & CSV'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer un modèle Kandi',
      steps: [
        { name: 'Choisir le point et la taille', text: 'Sélectionnez Peyote ou Multi-Stitch et ajustez le nombre de perles au poignet.' },
        { name: 'Dessiner ou importer une image', text: 'Peignez directement les perles décalées ou convertissez une icône en couleurs vives.' },
        { name: 'Télécharger grille et liste', text: 'Exportez le PNG imprimable et le décompte exact par couleur.' },
      ],
    },
    proseSections: [
      {
        title: 'Grille décalée calibrée pour perles 9×6 mm',
        paragraphs: [
          'Les Pony Beads 9×6 mm s’emboîtent en quinconce en Peyote. Pixvael estime automatiquement la circonférence du bracelet et la quantité de perles.',
        ],
      },
    ],
    infoCards: [
      { label: 'points', title: 'Peyote & Multi-Stitch', body: 'Prend en charge les rangs décalés en Peyote et les cuffs Multi-Stitch.' },
      { label: 'taille', title: 'Mesure du poignet', body: 'Estimation instantanée de la longueur en cm et pouces.' },
      { label: 'export', title: 'PNG & liste de perles', body: 'Grille claire sans filigrane et décompte par couleur.' },
    ],
    faqs: [
      { question: 'Quelle taille de perles est utilisée ?', answer: 'Des Pony Beads standard de 9 mm de diamètre sur 6 mm de haut.' },
      { question: 'Puis-je créer des cuffs Multi-Stitch ?', answer: 'Oui, basculez entre Peyote et Multi-Stitch dans le panneau.' },
      { question: 'Faut-il créer un compte ?', answer: 'Non, tout fonctionne gratuitement dans le navigateur.' },
      { question: 'Puis-je imprimer la grille ?', answer: 'Oui, exportez un PNG net sans filigrane.' },
    ],
    faqTitle: 'Questions fréquentes sur les grilles Kandi',
    webAppName: 'Pixvael Générateur de Grilles Kandi',
    webAppDescription: 'Générateur gratuit de grilles Kandi (Peyote & Multi-Stitch) pour perles Pony Beads 9×6 mm.',
    featureList: ['Grille décalée Peyote & Multi-Stitch', 'Calculateur de poignet 9×6 mm', 'Export PNG & décompte des perles'],
  },
  '/filet-crochet-pattern-maker': {
    seoTitle: 'Générateur de Crochet Filet — Prénoms, Photos & Chaînette de Base',
    seoDescription:
      'Convertissez prénoms, mots ou photos en grilles de crochet filet (3-br ou 4-br). Calcul automatique de la chaînette de base, suivi rang par rang et export PNG/TXT.',
    breadcrumbName: 'Crochet Filet',
    heroTitle: 'Générateur de Crochet Filet',
    heroDescription:
      'Transformez un prénom, un cœur ou une silhouette en diagramme filet 3-brides ou 4-brides avec instructions écrites.',
    facts: ['Prénom/Texte, Photo & Modèles', 'Résille 3-br & 4-br', 'Suivi de rangs & PNG/TXT'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer une grille de crochet filet',
      steps: [
        { name: 'Saisir un mot, importer une photo ou choisir un modèle', text: 'Tapez un prénom (A–Z, 0–9, <3) ou convertissez une silhouette avec seuillage automatique.' },
        { name: 'Choisir résille 3-br ou 4-br', text: 'Utilisez 3-br (2×L + 1 ml) pour des lettres compactes ou 4-br (3×L + 1 ml) pour une dentelle ajourée.' },
        { name: 'Crocheter rang par rang', text: 'Suivez les rangs impairs (←) et pairs (→) à l’écran ou téléchargez le PNG et le TXT.' },
      ],
    },
    proseSections: [
      {
        title: 'Calcul exact de la chaînette de base et du métrage',
        paragraphs: [
          'Pixvael calcule instantanément le nombre exact de mailles en l’air de départ, le total de brides et le métrage estimé en fil coton n°10.',
        ],
      },
    ],
    infoCards: [
      { label: 'alphabet', title: 'Alphabet filet intégré', body: 'Parfait pour prénoms encadrés, marque-pages et napperons personnalisés.' },
      { label: 'résille', title: '3-brides ou 4-brides', body: 'Comparez immédiatement la chaînette de base et la taille finale en cm.' },
      { label: 'suivi', title: 'Instructions rang par rang', body: 'Cliquez sur n’importe quel rang écrit pour le surligner sur la grille.' },
    ],
    faqs: [
      { question: 'Quelle différence entre résille 3-br et 4-br ?', answer: 'En 3-br chaque carré ajoute 2 mailles (chaînette = 2×L + 1) ; en 4-br chaque carré ajoute 3 mailles (chaînette = 3×L + 1) pour un rendu plus aéré.' },
      { question: 'Puis-je convertir un logo ou une photo ?', answer: 'Oui, l’onglet Photo propose un seuil automatique (Otsu) pour obtenir un contraste net.' },
      { question: 'Comment exporter le modèle ?', answer: 'Téléchargez le PNG imprimable, le fichier .TXT rang par rang ou copiez le texte en un clic.' },
      { question: 'Mes images sont-elles envoyées en ligne ?', answer: 'Non, tout est traité localement dans votre navigateur.' },
    ],
    faqTitle: 'Questions fréquentes sur le crochet filet',
    webAppName: 'Pixvael Générateur de Crochet Filet',
    webAppDescription: 'Générateur gratuit de grilles de crochet filet pour prénoms, photos et silhouettes avec chaînette de base et export PNG/TXT.',
    featureList: ['Prénom/Texte, Photo & 4 modèles', 'Calcul chaînette 3-br & 4-br', 'Suivi de rangs & export PNG/TXT'],
  },
  '/cross-stitch-font-generator': {
    seoTitle: 'Générateur de Lettres Point de Croix — 4 Polices, DMC & Toile Aïda',
    seoDescription:
      'Créez des abécédaires et prénoms au point de croix avec 4 polices (Serif, Cursive, Bloc, Mini), 24 fils DMC, bordures, calcul toile Aïda (11ct–22ct) et export PNG/CSV.',
    breadcrumbName: 'Lettres Point de Croix',
    heroTitle: 'Générateur de Lettres Point de Croix',
    heroDescription:
      'Composez des prénoms et citations multi-lignes avec vrais codes DMC et calcul automatique de coupe sur toile Aïda.',
    facts: ['4 polices point de croix', '24 fils DMC + symboles', 'Calcul toile Aïda 11ct–22ct'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer un texte au point de croix',
      steps: [
        { name: 'Saisir votre texte et choisir la police', text: 'Tapez votre phrase sur une ou plusieurs lignes et testez Serif, Cursive, Bloc ou Mini.' },
        { name: 'Régler bordure, couleurs DMC et toile Aïda', text: 'Ajoutez un cadre décoratif, choisissez vos fils DMC et sélectionnez 11ct à 22ct.' },
        { name: 'Télécharger PNG & liste DMC', text: 'Exportez la grille 10×10 imprimable en PNG et la liste d’échevettes DMC en CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Coupe de toile (+7,6 cm) et calcul d’échevettes de 8 m',
        paragraphs: [
          'En plus des dimensions brodées, Pixvael ajoute la marge recommandée de 3 pouces (7,6 cm) tout autour pour l’encadrement et estime le nombre d’échevettes DMC nécessaires.',
        ],
      },
    ],
    infoCards: [
      { label: 'polices', title: '4 alphabets pixelisés nets', body: 'Serif (7 pts), Cursive (9 pts), Bloc (7 pts) et Mini (5 pts) pour petits marque-pages.' },
      { label: 'dmc', title: '24 nuances DMC réelles', body: 'Avec symboles, nombre de points, métrage estimé et échevettes de 8 m.' },
      { label: 'retouche', title: 'Édition point par point', body: 'Cliquez directement sur la grille 10×10 pour ajouter ou gommer des croix.' },
    ],
    faqs: [
      { question: 'Quelles trames de toile Aïda sont supportées ?', answer: '11ct, 14ct, 16ct, 18ct et 22ct.' },
      { question: 'Quelle marge est incluse dans la coupe de toile ?', answer: 'Une marge standard de +7,6 cm (3 pouces) sur chaque côté.' },
      { question: 'Puis-je écrire sur plusieurs lignes avec un cœur ?', answer: 'Oui, les retours à la ligne et le symbole ♥ sont pris en charge.' },
      { question: 'L’export PNG est-il sans filigrane ?', answer: 'Oui, gratuit et sans filigrane.' },
    ],
    faqTitle: 'Questions fréquentes sur les lettres au point de croix',
    webAppName: 'Pixvael Lettres Point de Croix',
    webAppDescription: 'Générateur gratuit d’alphabets au point de croix avec 4 polices, 24 fils DMC, calcul Aïda et export PNG/CSV.',
    featureList: ['4 polices & 4 bordures décoratives', '24 fils DMC & calcul d’échevettes 8 m', 'Toile Aïda 11ct–22ct & export PNG/CSV'],
  },
  '/spreadsheet-pixel-art': {
    seoTitle: 'Pixel Art Excel & Google Sheets (.xlsx) — Coloriage par Numéros',
    seoDescription:
      'Générez des classeurs pixel art (.xlsx) pour Excel et Google Sheets avec vraie mise en forme conditionnelle (coloriage magique par numéros), grille élève et légende.',
    breadcrumbName: 'Pixel Art Tableur',
    heroTitle: 'Générateur Pixel Art Excel & Google Sheets',
    heroDescription:
      'Transformez vos images en classeurs .xlsx prêts pour la classe avec cellules carrées et règles de coloriage par numéros.',
    facts: ['Vraie mise en forme conditionnelle .xlsx', 'Classeur 3 onglets pour la classe', 'PNG & CSV numérique inclus'],
    note: FR_PRIVACY_NOTE,
    howTo: {
      name: 'Comment créer du pixel art sur Excel ou Google Sheets',
      steps: [
        { name: 'Importer une image ou choisir un exemple', text: 'Chargez une photo ou utilisez Pomme, Fusée ou Smiley.' },
        { name: 'Régler colonnes et nombre de couleurs', text: 'Choisissez de 14 à 64 colonnes et de 3 à 16 couleurs.' },
        { name: 'Télécharger le classeur .xlsx', text: 'Optez pour le mode Coloriage par Numéros (3 onglets) ou Pixel Art coloré direct.' },
      ],
    },
    proseSections: [
      {
        title: 'Conçu pour la classe et les activités de révélation mystère',
        paragraphs: [
          'En mode Coloriage par Numéros, le fichier .xlsx inclut de vraies règles de mise en forme conditionnelle : lorsque l’élève saisit le bon chiffre, la cellule se colore automatiquement.',
        ],
      },
    ],
    infoCards: [
      { label: 'classe', title: 'Révélation mystère automatique', body: 'Inclut grille élève vierge, corrigé et légende des couleurs dans un seul fichier .xlsx.' },
      { label: 'universel', title: 'Excel & Google Sheets', body: 'Fichier .xlsx standard sans macros, compatible Windows, Mac, Chromebook et iPad.' },
      { label: 'retouche', title: 'Ajustement avant export', body: 'Cliquez sur les cellules dans l’aperçu pour nettoyer les contours.' },
    ],
    faqs: [
      { question: 'Les couleurs fonctionnent-elles dans Google Sheets et Excel ?', answer: 'Oui, le fichier .xlsx utilise des règles standard sans macros VBA et fonctionne dans les deux.' },
      { question: 'À quoi sert « Masquer les numéros une fois colorié » ?', answer: 'Quand le bon numéro est tapé, la couleur du texte devient identique au fond pour révéler le dessin proprement.' },
      { question: 'Puis-je copier la grille de nombres en CSV ?', answer: 'Oui, cliquez sur « Copier CSV numérique » pour coller directement dans votre tableur.' },
      { question: 'Est-ce gratuit et sans filigrane ?', answer: 'Oui, 100 % gratuit et sans inscription.' },
    ],
    faqTitle: 'Questions fréquentes sur le pixel art tableur',
    webAppName: 'Pixvael Pixel Art Tableur (.xlsx)',
    webAppDescription: 'Générateur gratuit de pixel art pour Excel et Google Sheets (.xlsx) avec coloriage par numéros et mise en forme conditionnelle.',
    featureList: ['Règles conditionnelles .xlsx natives', 'Classeur 3 onglets prêt pour la classe', 'Édition des cellules & CSV numérique'],
  },
};

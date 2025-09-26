/**
 * Représente un article de blog complet.  En plus du slug, du titre et du
 * résumé utilisés sur la page d’aperçu, chaque billet contient un corps de
 * contenu formaté en texte brut ou HTML.  Nous avons volontairement ajouté
 * cette propriété afin de pouvoir générer des pages détaillées dynamiquement.
 */
export type BlogPost = {
  /**
   * Identifiant unique du billet utilisé pour générer l’URL.  Les slugs
   * sont en anglais pour la compatibilité avec Next.js, mais les titres
   * et résumés restent en français.
   */
  slug: string;
  /** Titre du billet tel qu’il apparaîtra dans la liste et la page détaillée. */
  title: string;
  /** Résumé court utilisé sur la page d’aperçu. */
  summary: string;
  /** Date de publication au format ISO (YYYY‑MM‑DD). */
  date: string;
  /**
   * Contenu complet du billet.  Ce champ peut contenir du texte simple
   * avec des sauts de lignes ou du HTML minimal.  Pour un vrai blog,
   * l’utilisation de Markdown ou d’un CMS serait préférable, mais pour
   * l’exemple nous optons pour des chaînes statiques.
   */
  content: string;
};

/**
 * Liste d’articles de blog.  Pour un vrai site, ces données seraient
 * récupérées depuis un CMS ou un Markdown.  Ici, nous les définissons
 * statiquement pour illustrer la fonctionnalité.
 */
export const posts: BlogPost[] = [
  {
    slug: "optimiser-seo",
    title: "Comment optimiser le SEO de votre site en 2025",
    summary:
      "Techniques modernes d’optimisation pour améliorer la visibilité de votre site et attirer plus de clients.",
    date: "2025-09-01",
    content: `
Nous vivons à une époque où les moteurs de recherche font évoluer leurs algorithmes
à un rythme effréné.  Pour assurer la visibilité de votre entreprise en 2025,
il est essentiel d’adopter une stratégie de référencement naturel qui combine
qualité de contenu, performance technique et expérience utilisateur.

**1. Structurez votre contenu** : utilisez des balises sémantiques, hiérarchisez
vos titres et organisez vos pages autour de mots‑clés longue traîne.

**2. Optimisez la vitesse** : un temps de chargement inférieur à trois
secondes est désormais indispensable.  Compressez vos images, activez le
lazy‑loading et tirez parti de l’edge caching proposé par votre hébergeur.

**3. Pensez mobile** : Google privilégie l’indexation mobile first.  Vérifiez
que votre site s’affiche parfaitement sur smartphone et tablette.

**4. Soignez vos données structurées** : les extraits enrichis (FAQ, avis,
produits) augmentent le taux de clic et améliorent la compréhension de vos
pages par les moteurs.

En appliquant ces conseils, vous mettrez toutes les chances de votre côté pour
augmenter votre trafic et attirer davantage de prospects qualifiés en 2025.
    `,
  },
  {
    slug: "tendances-design",
    title: "Tendances design web à suivre pour un branding efficace",
    summary:
      "Tour d’horizon des tendances visuelles et UX qui marqueront l’année à venir.",
    date: "2025-08-20",
    content: `
Le design web évolue constamment.  Pour rester à la pointe et véhiculer une
image premium, voici quelques tendances à surveiller en 2025 :

**Couleurs audacieuses** : les palettes vives et contrastées s’imposent pour
attirer l’attention et créer une identité forte.

**Micro‑interactions** : des animations subtiles au survol ou au clic
améliorent l’expérience utilisateur et renforcent la mémorisation de votre
marque.

**Typographies expressives** : des polices serif élégantes, comme votre
nouveau choix “ITC Garamond Std book italic”, apportent sophistication et
personnalité.

**Illustrations 3D** : la profondeur et les textures donnent vie aux
interfaces et permettent de se démarquer dans un océan de sites minimalistes.

Adopter ces tendances de manière réfléchie vous permettra de moderniser votre
branding tout en conservant une cohérence visuelle.
    `,
  },
  {
    slug: "automatisation-marketing",
    title: "Automatisation marketing : de la théorie à la pratique",
    summary:
      "Découvrez comment mettre en place des workflows intelligents pour faire grandir votre entreprise sans effort.",
    date: "2025-07-10",
    content: `
L’automatisation marketing n’est plus réservée aux grandes entreprises.
Grâce à des outils accessibles, vous pouvez mettre en place des séquences qui
travaillent pour vous 24 h/24.

**Définissez vos objectifs** : acquisition de leads, nurturing ou réactivation.

**Choisissez vos outils** : CRM, plateforme d’emailing et connecteurs API
permettent de créer des scénarios personnalisés.  Veillez à respecter le RGPD
et à obtenir le consentement de vos utilisateurs.

**Testez et itérez** : commencez simple (ex. email de bienvenue) puis
complexifiez vos workflows en fonction des retours et des performances.

En maîtrisant l’automatisation, vous gagnerez en efficacité tout en offrant
une expérience sur mesure à vos prospects et clients.
    `,
  },
];
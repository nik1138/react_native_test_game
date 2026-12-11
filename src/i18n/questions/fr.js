// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel rôle joue le composant View dans une application React Native ?",
    "options": [
      "Il affiche du texte brut directement à l'écran",
      "C'est un conteneur qui dispose les composants enfants avec Flexbox et peut gérer les touches et les styles",
      "Il récupère des données distantes et met en cache les réponses",
      "Il navigue entre les écrans de manière autonome"
    ],
    "correctIndex": 1,
    "explanation": "View est l'élément de base de la mise en page : les enfants sont positionnés avec Flexbox, et il prend en charge style, la gestion des touches et les props d'accessibilité.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Pourquoi les chaînes brutes doivent-elles être enveloppées dans un composant Text en React Native ?",
    "options": [
      "Text convertit automatiquement les chaînes en majuscules",
      "Les chaînes brutes sont autorisées mais s'affichent en italique par défaut",
      "React Native n'affiche le texte que via Text, et les chaînes brutes hors de Text provoquent une erreur à l'exécution",
      "Text n'est requis qu'à l'intérieur des listes"
    ],
    "correctIndex": 2,
    "explanation": "Les surfaces natives attendent un nœud de texte ; une chaîne directement à l'intérieur d'un View lève une erreur d'invariant, donc tout le texte doit être placé dans <Text>.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Qu'est-ce que la prop resizeMode sur Image contrôle ?",
    "options": [
      "La qualité de compression d'une image réseau",
      "Si l'image est mise en cache sur le disque",
      "La vitesse de lecture des GIF animés",
      "La façon dont l'image est redimensionnée pour s'adapter à son conteneur, comme cover, contain ou stretch"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode détermine comment le contenu de l'image s'adapte à ses limites : cover rogne pour remplir, contain s'adapte entièrement, et stretch déforme pour remplir.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quelle est la valeur par défaut de flexDirection en React Native ?",
    "options": [
      "column, qui empile les enfants de haut en bas",
      "row, qui empile les enfants de gauche à droite",
      "row-reverse",
      "column-reverse"
    ],
    "correctIndex": 0,
    "explanation": "React Native utilise par défaut flexDirection: 'column', contrairement au CSS sur le web où row est la valeur par défaut, donc les enfants s'empilent verticalement sauf changement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Pourquoi utiliser StyleSheet.create plutôt que uniquement des objets de style en ligne ?",
    "options": [
      "Il compile les styles en classes CSS dans un fichier de feuille de style",
      "Il enregistre les styles à l'avance, détecte les fautes de frappe et évite de recréer des objets à chaque rendu",
      "Il rend automatiquement les styles réactifs à la taille de l'écran",
      "Il supprime le besoin de la mise en page Flexbox"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create valide les noms de propriétés et crée des objets de style stables, ce qui est moins coûteux et plus sûr que de construire de nouveaux objets en ligne à chaque rendu.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que fait FlatList qu'un simple ScrollView avec map ne fait pas ?",
    "options": [
      "Il trie automatiquement les données par ordre alphabétique",
      "Il rend les éléments sur un serveur distant",
      "Il virtualise le rendu, en ne montant que les éléments proches de la fenêtre visible",
      "Il convertit automatiquement la liste en une vue tableau native"
    ],
    "correctIndex": 2,
    "explanation": "FlatList recycle et fenêtrise les lignes, en rendant uniquement un sous-ensemble à la fois, ce qui garde les longues listes défilantes sans monter toutes les lignes d'un coup.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "À quoi un navigateur par pile (stack navigator) est-il le mieux adapté ?",
    "options": [
      "Afficher plusieurs destinations côte à côte dans des onglets",
      "Rendre des listes dans un tiroir",
      "Changer de thème entre les écrans",
      "Avancer et revenir dans une séquence d'écrans, comme empiler et dépiler des pages"
    ],
    "correctIndex": 3,
    "explanation": "Un navigateur par pile gère un historique d'écrans : la navigation empile un nouvel écran et le retour le dépile, ce qui correspond aux parcours courants de forage (drill-in).",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Comment les données circulent-elles normalement dans un arbre de composants React Native ?",
    "options": [
      "Vers le bas, du parent à l'enfant via les props, tandis que l'état est détenu localement",
      "Uniquement vers le haut, de l'état de l'enfant aux parents via des variables globales",
      "Latéralement, via le système de fichiers",
      "Dans les deux sens, par mutation directe"
    ],
    "correctIndex": 0,
    "explanation": "Le flux de données React est unidirectionnel : les parents transmettent des props vers le bas, et les enfants demandent des changements en appelant les callbacks fournis par le parent.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'on appelle un setter useState en React Native ?",
    "options": [
      "L'application redémarre le runtime JavaScript",
      "Le composant se réaffiche avec la nouvelle valeur d'état",
      "La valeur est écrite automatiquement dans le stockage",
      "Seul l'écran suivant voit le changement"
    ],
    "correctIndex": 1,
    "explanation": "Appeler un setter d'état planifie un nouveau rendu du composant (et des enfants concernés) avec la valeur mise à jour.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Qu'est-ce qui rend un TextInput contrôlé ?",
    "options": [
      "Il est placé à l'intérieur d'un élément de formulaire",
      "Il utilise une ref pour lire sa valeur lors de l'envoi",
      "Sa valeur provient de l'état et onChangeText met à jour cet état à chaque frappe",
      "Il définit keyboardType sur default"
    ],
    "correctIndex": 2,
    "explanation": "Un champ contrôlé associe value={state} à onChangeText afin que l'état React soit la source unique de vérité pour le texte.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "En quoi Pressable diffère-t-il des anciens composants Touchable ?",
    "options": [
      "Il ne fonctionne que sur Android",
      "Il nécessite une bibliothèque de gestes pour les tapotements de base",
      "Il ne peut pas accepter de styles personnalisés",
      "Il expose l'état pressé et fonctionne avec le système responder moderne, et c'est l'API recommandée"
    ],
    "correctIndex": 3,
    "explanation": "Pressable est le composant tactile actuellement recommandé : il fournit une fonction de style recevant les informations d'état pressé, de survol et de focus.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Qu'est-ce que l'API Animated fournit en React Native ?",
    "options": [
      "Une bibliothèque pour décrire des animations temporelles pilotées par des valeurs comme Animated.Value",
      "Des transitions d'écran automatiques entre navigateurs",
      "Une prise en charge des keyframes CSS identique au web",
      "Un remplacement pour la gestion d'état"
    ],
    "correctIndex": 0,
    "explanation": "Animated permet d'interpoler des valeurs dans le temps avec une temporisation ou une physique de ressort, et de les lier à des styles comme opacity ou transform.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que renvoie fetch dans le code réseau React Native ?",
    "options": [
      "Le corps JSON analysé directement",
      "Une promesse qui se résout en une Response, que vous convertissez ensuite avec des méthodes comme .json()",
      "Un tableau de requêtes envoyées au serveur",
      "Une vue native affichant la réponse"
    ],
    "correctIndex": 1,
    "explanation": "Comme sur le web, fetch se résout en un objet Response ; le corps doit être lu de manière asynchrone, par exemple avec response.json().",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Quel type de stockage est AsyncStorage ?",
    "options": [
      "Une base de données relationnelle synchrone",
      "Un coffre chiffré pour mots de passe et jetons",
      "Un magasin clé-valeur asynchrone, non chiffré et persistant pour les chaînes",
      "Un cache effacé à chaque démarrage à froid"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage persiste de manière asynchrone des paires clé-valeur de chaînes sur l'appareil ; c'est pratique mais non chiffré et inadapté aux secrets.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Comment brancher le code d'interface selon le système d'exploitation à l'exécution ?",
    "options": [
      "En vérifiant window.location.platform",
      "En lisant process.platform dans le bundle de l'application",
      "Uniquement par le nom du modèle d'appareil",
      "En vérifiant Platform.OS, qui vaut 'ios' ou 'android'"
    ],
    "correctIndex": 3,
    "explanation": "Platform.OS permet à un seul fichier de rendre des valeurs adaptées à la plateforme, et des fichiers plus spécifiques peuvent être séparés à l'aide d'extensions de plateforme.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Que faisait l'ancien bridge entre JavaScript et le code natif ?",
    "options": [
      "Il sérialisait les appels et les résultats de façon asynchrone via un pont entre le runtime JS et les modules natifs",
      "Il exécutait JavaScript directement dans les vues natives",
      "Il compilait JavaScript en code machine natif",
      "Il stockait tout l'état côté natif"
    ],
    "correctIndex": 0,
    "explanation": "Dans l'ancienne architecture, JS et le natif communiquaient via un bridge asynchrone, avec des appels et des callbacks sérialisés à travers celui-ci.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Pourquoi des rendus inutiles peuvent-ils nuire à un écran React Native ?",
    "options": [
      "Les rendus rechargent toujours les images depuis le réseau",
      "Les enfants réexécutent la logique de rendu et le travail de réconciliation même lorsque leurs props n'ont pas changé",
      "Les rendus effacent l'état du composant",
      "Les rendus redémarrent l'horloge des animations"
    ],
    "correctIndex": 1,
    "explanation": "Chaque rendu réexécute les fonctions de rendu et le diffing, donc éviter ces rendus pour les sous-arbres inchangés garde le défilement et l'interaction fluides.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Qu'est-ce qui affiche les erreurs et avertissements JavaScript à l'écran pendant le développement en React Native ?",
    "options": [
      "La console de l'App Store",
      "Les superpositions Flashlight",
      "LogBox",
      "La page d'erreur de production"
    ],
    "correctIndex": 2,
    "explanation": "LogBox affiche les erreurs fatales, les erreurs de console et les avertissements dans l'application pendant le développement, avec des détails au toucher.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que décrit le workflow managé d'Expo au niveau conceptuel ?",
    "options": [
      "Vous devez modifier les fichiers Xcode et Gradle à la main pour chaque changement",
      "Vous ne pouvez utiliser aucun module natif",
      "L'application ne fonctionne que dans un navigateur web",
      "Vous écrivez JavaScript/TypeScript et la configuration de l'app pendant qu'Expo gère et génère les projets natifs"
    ],
    "correctIndex": 3,
    "explanation": "Les projets Expo managés définissent la configuration native dans la configuration de l'app et le prebuild, de sorte que les équipes modifient rarement directement les dossiers ios/ et android/.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Que fait accessibilityLabel sur un élément tactile ?",
    "options": [
      "Il fournit le libellé oral lu par les lecteurs d'écran pour les éléments sans texte visible",
      "Il définit le texte affiché à l'intérieur d'un Button",
      "Il agrandit automatiquement les zones tactiles",
      "Il renomme le composant pour le débogage"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityLabel donne aux technologies d'assistance un nom significatif pour un élément, ce qui est essentiel lorsqu'une icône ou une image n'a pas de texte.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "À quoi sert SafeAreaView ?",
    "options": [
      "Rendre les vues défilantes",
      "Ajouter un remplissage au contenu pour qu'il ne soit pas masqué par les encoches, les barres d'état ou les indicateurs d'accueil",
      "Centrer le contenu à l'écran",
      "Stocker des identifiants utilisateur en toute sécurité"
    ],
    "correctIndex": 1,
    "explanation": "SafeAreaView applique des encarts (insets) afin que le contenu interactif reste à l'écart des zones d'interface système comme l'encoche et la barre d'état.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel comportement de Text est propre au style de texte imbriqué ?",
    "options": [
      "Le Text imbriqué lève une erreur en React Native",
      "Un seul Text peut apparaître par écran",
      "Les composants Text internes héritent de nombreux styles d'un Text externe et peuvent styliser des segments en ligne",
      "Le Text imbriqué devient automatiquement tactile"
    ],
    "correctIndex": 2,
    "explanation": "Un Text à l'intérieur d'un Text agit comme un segment stylisé : les styles de police se propagent en cascade depuis l'élément de texte parent.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quand une image locale doit-elle utiliser require plutôt qu'une source uri ?",
    "options": [
      "Uniquement pour les images chargées depuis un CDN",
      "Require ne fonctionne que pour les vidéos distantes",
      "Les sources uri ne peuvent pas être utilisées sur iOS",
      "Pour les ressources intégrées livrées dans l'application, référencées avec require('./image.png')"
    ],
    "correctIndex": 3,
    "explanation": "Les ressources intégrées sont importées avec require afin que le bundler les inclue ; les sources uri sont destinées aux chemins distants ou de fichiers à l'exécution.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Que signifie flex: 1 sur un enfant dans un conteneur en colonne ?",
    "options": [
      "L'enfant grandit pour remplir tout l'espace disponible le long de l'axe principal",
      "L'enfant se rend avec une opacité de 0.1",
      "L'enfant devient haut d'un pixel",
      "L'enfant est retiré de la mise en page"
    ],
    "correctIndex": 0,
    "explanation": "Une valeur flex de 1 rend l'élément flexible : il grandit ou rétrécit pour partager l'espace libre, et remplit le conteneur lorsqu'il est le seul enfant flexible.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Comment les styles en tableau se résolvent-ils lorsque la même propriété apparaît deux fois ?",
    "options": [
      "La première entrée gagne toujours",
      "Les entrées ultérieures du tableau écrasent les antérieures pour cette propriété",
      "Les propriétés en conflit sont fusionnées en additionnant les nombres",
      "Une erreur est levée à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux de styles sont aplatis de gauche à droite, donc {opacity: 0.5} suivi de {opacity: 1} donne une opacité de 1.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quand ScrollView est-il acceptable plutôt que FlatList ?",
    "options": [
      "Pour des fils à défilement infini avec des milliers d'éléments",
      "Pour toute liste de plus de trois éléments",
      "Pour un contenu court, essentiellement statique, avec un petit nombre connu d'enfants",
      "ScrollView est toujours préférable pour les listes"
    ],
    "correctIndex": 2,
    "explanation": "ScrollView rend tous les enfants d'un coup, ce qui convient pour de courtes pages statiques mais est gaspillé et lent pour les longues listes dynamiques.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que sont les paramètres de route (route params) dans un navigateur par pile ?",
    "options": [
      "Des paramètres stockés automatiquement dans AsyncStorage",
      "Les noms de tous les navigateurs enregistrés",
      "Des variables CSS pour les couleurs d'écran",
      "Des valeurs transmises d'un écran à l'autre et lues depuis l'objet route"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres voyagent avec l'état de navigation, par exemple navigate('Profile', { userId: 42 }), et la destination les lit depuis sa route.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que signifie « remonter l'état » (lifting state up) ?",
    "options": [
      "Déplacer l'état vers l'ancêtre commun le plus proche afin que les composants frères puissent le partager via les props",
      "Soulever physiquement l'interface à l'écran",
      "Supprimer l'état des composants feuilles",
      "Copier l'état dans chaque enfant"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque deux composants ont besoin des mêmes données, l'état remonte à leur parent partagé, qui transmet les valeurs vers le bas et les callbacks vers le haut.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quelle est la règle concernant l'appel conditionnel des hooks ?",
    "options": [
      "Les hooks peuvent être ignorés lorsqu'un drapeau est faux",
      "Les hooks doivent être appelés sans condition au niveau supérieur, dans le même ordre à chaque rendu",
      "Les hooks sont autorisés dans les boucles si le nombre est stable",
      "Les hooks doivent être appelés dans les méthodes render de classes"
    ],
    "correctIndex": 1,
    "explanation": "React repose sur un ordre de hooks cohérent par composant, donc les hooks appartiennent au niveau supérieur, jamais dans des conditions ou des boucles.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que contrôle keyboardType sur TextInput ?",
    "options": [
      "Le clavier physique connecté à l'appareil",
      "Si le champ accepte les tapotements",
      "Quelle variante de clavier est affichée, comme number-pad, email-address ou decimal-pad",
      "La couleur du clavier matériel"
    ],
    "correctIndex": 2,
    "explanation": "keyboardType indique à la plateforme d'afficher un clavier adapté à l'usage et peut aussi influencer le comportement de filtrage de la saisie.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "À quoi sert hitSlop sur un élément tactile ?",
    "options": [
      "Retarder le callback onPress",
      "Rendre l'élément semi-transparent lorsqu'il est pressé",
      "Augmenter la taille de police du texte",
      "Étendre la zone tactile au-delà des limites de l'élément, rendant les petites cibles plus faciles à toucher"
    ],
    "correctIndex": 3,
    "explanation": "hitSlop étend la région qui répond aux touches, ce qui aide pour les petites icônes qui ont malgré tout besoin d'une zone de tapotement confortable.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "En quoi une animation à ressort diffère-t-elle d'une animation à temporisation dans l'API Animated ?",
    "options": [
      "Un ressort simule la physique avec tension et friction, produisant un mouvement naturel avec dépassement",
      "Un ressort doit être piloté uniquement par des gestes de l'utilisateur",
      "Une animation à temporisation ne peut pas modifier l'opacité",
      "Les ressorts ne fonctionnent que sur Android"
    ],
    "correctIndex": 0,
    "explanation": "Les animations à temporisation interpolent sur une durée définie avec un easing, tandis que les ressorts s'animent avec des paramètres physiques et peuvent dépasser puis se stabiliser.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Pourquoi vérifie-t-on response.ok après un fetch en React Native ?",
    "options": [
      "Parce que fetch rejette sur toute réponse non 200",
      "Parce que fetch se résout même pour les statuts d'erreur HTTP comme 404 ou 500",
      "Parce que l'analyse JSON échoue pour les réponses d'erreur",
      "Parce que les serveurs l'exigent dans la requête"
    ],
    "correctIndex": 1,
    "explanation": "fetch ne rejette qu'en cas d'échec réseau ; les statuts d'erreur HTTP se résolvent tout de même, donc ok doit être vérifié avant de faire confiance au corps.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Pourquoi les mots de passe ne doivent-ils pas être stockés dans AsyncStorage ?",
    "options": [
      "Les mots de passe sont trop longs pour les valeurs de stockage",
      "AsyncStorage supprime les valeurs toutes les heures",
      "AsyncStorage n'est pas chiffré, donc toute personne ayant accès à l'appareil ou aux sauvegardes peut lire les valeurs",
      "iOS interdit d'y stocker des chaînes"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage persiste des chaînes en clair sans chiffrement ; les identifiants appartiennent à un magasin sécurisé comme le trousseau ou le keystore de la plateforme.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Comment un fichier nommé Widget.ios.js est-il utilisé par le bundler ?",
    "options": [
      "Le développeur doit l'importer manuellement par chemin complet sur iOS",
      "Ce n'est qu'une convention de nommage sans effet sur le build",
      "Il est compilé comme un écran séparé",
      "Metro résout les extensions spécifiques à la plateforme et choisit Widget.ios.js sur iOS"
    ],
    "correctIndex": 3,
    "explanation": "Metro résout automatiquement les variantes .ios.js et .android.js, donc importer './Widget' charge la bonne implémentation selon la plateforme.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un TurboModule dans la nouvelle architecture ?",
    "options": [
      "Un module natif typé défini par une spécification JavaScript, avec codegen générant les interfaces natives",
      "Un helper d'animation en JavaScript uniquement",
      "Un remplacement pour FlatList",
      "Un outil pour regrouper les ressources"
    ],
    "correctIndex": 0,
    "explanation": "Les TurboModules décrivent l'interface JS-natif en TypeScript ou Flow afin que codegen puisse produire du code natif sûr au niveau des types et un chargement paresseux.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Que fait React.memo pour un composant fonctionnel ?",
    "options": [
      "Il met en cache la sortie du composant sur le disque",
      "Il saute le rendu lorsque ses props sont superficiellement égales au rendu précédent",
      "Il virtualise automatiquement les listes",
      "Il convertit le composant en classe"
    ],
    "correctIndex": 1,
    "explanation": "memo mémoïse le rendu : si les props n'ont pas changé depuis le dernier rendu, React réutilise la sortie précédente au lieu de réexécuter la fonction.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que peut afficher React DevTools pour une application React Native en cours d'exécution ?",
    "options": [
      "Uniquement des dumps du tas natif",
      "Le statut de validation sur l'App Store",
      "L'arbre de composants avec les props, l'état et les valeurs de hooks des composants inspectés",
      "Les journaux de build Gradle"
    ],
    "correctIndex": 2,
    "explanation": "React DevTools se connecte à l'application pour inspecter l'arbre de composants et examiner les props et l'état pendant le débogage.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quelle est une limitation courante de l'exécution d'une application dans Expo Go ?",
    "options": [
      "Expo Go ne peut pas fonctionner sur les appareils Android",
      "Les rechargements JavaScript sont désactivés dans Expo Go",
      "Les fichiers TypeScript ne sont pas pris en charge dans Expo Go",
      "Les modules natifs personnalisés absents d'Expo Go ne peuvent pas y fonctionner ; un build de développement est nécessaire"
    ],
    "correctIndex": 3,
    "explanation": "Expo Go contient un ensemble fixe de modules natifs, donc les applications ayant besoin de code natif personnalisé doivent utiliser un build de développement avec prebuild.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que transmet accessibilityRole sur un élément tactile ?",
    "options": [
      "Le rôle sémantique, comme button, link ou header, annoncé par les technologies d'assistance",
      "Le thème de couleur de l'élément",
      "Le nom de l'écran qu'il ouvre",
      "Si l'élément est un élément de liste"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityRole indique aux lecteurs d'écran comment présenter et interagir avec un élément, en améliorant l'utilisabilité pour les utilisateurs de commutateurs (switch) et de contrôle vocal.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Outre servir de conteneur, que peut faire d'autre un View ?",
    "options": [
      "Il peut naviguer vers d'autres écrans",
      "Il peut répondre directement aux touches via les props du système responder et être marqué important pour l'accessibilité",
      "Il peut récupérer du JSON et l'analyser",
      "Il remplace le besoin de composants Text"
    ],
    "correctIndex": 1,
    "explanation": "View prend en charge le système responder et les props d'accessibilité, donc des régions de mise en page simples peuvent aussi gérer les touches lorsque c'est nécessaire.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que fait numberOfLines={1} sur un composant Text ?",
    "options": [
      "Limite le composant à un seul caractère",
      "N'affiche que le premier mot",
      "Tronque le texte à une ligne, en ajoutant souvent une ellipse",
      "Force le texte sur une seule ligne d'écran uniquement s'il y tient"
    ],
    "correctIndex": 2,
    "explanation": "numberOfLines plafonne le nombre de lignes et met en ellipse le dépassement, associé à ellipsizeMode pour contrôler l'emplacement de l'ellipse.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Que fait defaultSource sur une Image en React Native ?",
    "options": [
      "Définit le repli pour les fichiers locaux manquants au moment du bundle",
      "Choisit le thème d'écran par défaut",
      "Définit l'image utilisée pour toutes les images",
      "Affiche une image de substitution pendant le chargement ou l'échec d'une source distante"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource affiche une image de substitution intégrée derrière une image distante afin que les utilisateurs ne restent pas face à une zone vide pendant son chargement.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "En quoi justifyContent et alignItems diffèrent-ils ?",
    "options": [
      "justifyContent répartit les éléments le long de l'axe principal, alignItems le long de l'axe secondaire",
      "Les deux contrôlent les marges autour des éléments",
      "justifyContent ne fonctionne que dans les mises en page en ligne",
      "alignItems contrôle l'axe principal dans les mises en colonne"
    ],
    "correctIndex": 0,
    "explanation": "Sur l'axe principal, justifyContent positionne les éléments ; sur l'axe secondaire perpendiculaire, alignItems les aligne.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Pourquoi les styles sous forme d'objets en ligne peuvent-ils nuire légèrement aux performances ?",
    "options": [
      "Les styles en ligne ne sont pas pris en charge sur iOS",
      "Une nouvelle identité d'objet est créée à chaque rendu, ce qui annule les comparaisons superficielles dans les enfants mémoïsés",
      "Ils nécessitent un appel réseau pour se résoudre",
      "Les objets ne peuvent pas être utilisés comme valeurs de style"
    ],
    "correctIndex": 1,
    "explanation": "De nouveaux littéraux d'objet à chaque rendu peuvent déclencher des rendus supplémentaires dans les enfants enveloppés par memo, alors que StyleSheet.create renvoie des références stables.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Pourquoi keyExtractor est-il important même si les éléments semblent corrects au départ ?",
    "options": [
      "Les clés déterminent la couleur de texte de chaque ligne",
      "FlatList trie automatiquement les lignes par clé",
      "Des clés stables permettent à FlatList de recycler correctement les lignes lorsque des éléments sont insérés, supprimés ou réordonnés",
      "Les clés remplacent la prop data"
    ],
    "correctIndex": 2,
    "explanation": "Des clés stables préservent l'identité des lignes entre les mises à jour, évitant un contenu erroné, la perte d'état de défilement et le scintillement lorsque les données changent.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que devient un écran d'onglet lorsque vous passez à un autre onglet puis revenez, par défaut ?",
    "options": [
      "Il est toujours démonté et réinitialisé",
      "Il est stocké dans AsyncStorage",
      "Il se recharge automatiquement depuis le réseau",
      "Son état de composant est généralement préservé car les écrans d'onglet restent montés"
    ],
    "correctIndex": 3,
    "explanation": "Les navigateurs par onglets maintiennent les écrans visités montés par défaut, donc l'état local comme la position de défilement survit aux changements d'onglet.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Que doit renvoyer un useEffect pour effectuer son propre nettoyage ?",
    "options": [
      "Une fonction de nettoyage qui s'exécute avant la réexécution de l'effet ou le démontage du composant",
      "La nouvelle valeur d'état",
      "Une promesse se résolvant en le résultat de l'effet",
      "Rien ne doit être renvoyé"
    ],
    "correctIndex": 0,
    "explanation": "Les effets peuvent renvoyer une fonction de nettoyage qui désabonne les écouteurs, annule les minuteurs ou avorte les requêtes lorsque les dépendances changent ou au démontage.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que vous indique l'état pressed dans une fonction de style Pressable ?",
    "options": [
      "Si le gestionnaire onPress s'est terminé",
      "Si le doigt appuie actuellement sur l'élément, afin que les styles puissent réagir pendant l'appui",
      "Si la batterie de l'appareil est faible",
      "Que l'élément a le focus clavier"
    ],
    "correctIndex": 1,
    "explanation": "Le callback de style reçoit {pressed, hovered, focused}, ce qui permet de modifier précisément l'opacité ou l'arrière-plan pendant l'appui.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Qu'est-ce que Fabric dans la nouvelle architecture ?",
    "options": [
      "Un plugin du bundler JavaScript",
      "Un remplacement pour StyleSheet",
      "Le nouveau moteur de rendu qui gère les vues natives et les met à jour de façon synchrone et efficace",
      "Un conteneur de navigation"
    ],
    "correctIndex": 2,
    "explanation": "Fabric est le moteur de rendu React Native pour les composants natifs dans la nouvelle architecture, offrant des mises à jour synchrones à grain plus fin par rapport à l'ancien moteur.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que rend ce code ?\n\n```\n<Text>{'Hello'}</Text>\n<View><Text>World</Text></View>\n```",
    "options": [
      "Hello à l'intérieur du View et World comme frère",
      "Une erreur à l'exécution à cause des accolades d'expression",
      "Uniquement World, car Text ne peut pas contenir d'expressions",
      "Le mot Hello, puis World sur la ligne suivante à l'intérieur du View"
    ],
    "correctIndex": 3,
    "explanation": "Text accepte indifféremment des expressions et des chaînes, et le View dispose son enfant sous le premier texte dans le flux en colonne normal.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Quel est le résultat du rendu de ceci ?\n\n```\n<View>\n  <Text>Count: {42}</Text>\n</View>\n```",
    "options": [
      "La ligne 'Count: 42' apparaît",
      "Un nombre seul se rend hors de Text avec un avertissement",
      "Le nombre 42 est ignoré à l'intérieur de Text",
      "Une erreur car les nombres ne peuvent pas être des enfants"
    ],
    "correctIndex": 0,
    "explanation": "Les nombres et les chaînes sont des enfants valides de Text et sont concaténés au sein de l'élément Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Dans cet extrait, qu'est-ce qui remplit le cadre ?\n\n```\n<Image source={{uri: 'https://x/a.png'}} style={{width: 100, height: 100}} resizeMode=\"contain\" />\n```",
    "options": [
      "L'image rognée pour remplir, débordant du cadre",
      "Toute l'image mise à l'échelle pour tenir dans 100x100, possiblement avec de l'espace vide",
      "L'image étirée exactement à 100x100 quel que soit le ratio",
      "Un pixel 1x1 car les images uri ont besoin de resizeMode cover"
    ],
    "correctIndex": 1,
    "explanation": "contain met l'image à l'échelle uniformément jusqu'à ce qu'elle tienne entièrement dans les limites, laissant un espace en bandes si les ratios diffèrent.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Un conteneur en colonne n'a pas de hauteur explicite, et un enfant a flex: 1. Que se passe-t-il ?",
    "options": [
      "L'enfant devient toujours aussi haut que tout l'écran",
      "L'enfant s'effondre à une hauteur nulle",
      "L'enfant prend l'espace que le conteneur reçoit de son parent ; sans hauteur bornée, il se dimensionne au contenu",
      "flex est ignoré hors des conteneurs en ligne"
    ],
    "correctIndex": 2,
    "explanation": "flex distribue l'espace libre le long de l'axe principal ; si la hauteur du conteneur dépend du contenu, il n'y a pas d'espace supplémentaire à distribuer.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Quelle couleur l'emporte dans ce style en tableau ?\n\n```\nstyle={[{backgroundColor: 'red'}, {backgroundColor: 'blue'}]}\n```",
    "options": [
      "red, car la première entrée l'emporte",
      "Un mélange violet de red et blue",
      "Une erreur pour propriétés en double",
      "blue, car l'entrée ultérieure écrase l'antérieure"
    ],
    "correctIndex": 3,
    "explanation": "Les tableaux de styles sont aplatis de gauche à droite, donc la dernière valeur d'une propriété donnée prend effet.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que se passe-t-il avec cette configuration FlatList ?\n\n```\n<FlatList data={items} renderItem={({item}) => <Row title={item.title} />} />\n```",
    "options": [
      "Chaque élément rend un Row avec son titre lorsqu'il défile dans la vue",
      "Toutes les lignes se rendent immédiatement comme avec ScrollView",
      "Les éléments sont triés par titre avant le rendu",
      "Seul le premier élément se rend jusqu'à un toucher"
    ],
    "correctIndex": 0,
    "explanation": "renderItem est appelé pour chaque élément lorsque les lignes entrent dans la fenêtre ; le tableau data pilote le contenu de la liste.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Après navigation.navigate('Details', {id: 7}), comment l'écran Details lit-il l'id ?",
    "options": [
      "Depuis la clé 'id' d'AsyncStorage",
      "Depuis route.params.id dans les props de l'écran",
      "Depuis un window.id global",
      "Uniquement depuis l'état de la prop navigation"
    ],
    "correctIndex": 1,
    "explanation": "Les paramètres passés à navigate font partie de la route et sont lisibles comme route.params dans l'écran de destination.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche après un appui sur le bouton ?\n\n```\nconst [n, setN] = useState(0);\n<Pressable onPress={() => setN(n + 1)}><Text>{n}</Text></Pressable>\n```",
    "options": [
      "Le texte reste à 0 jusqu'au remontage du composant",
      "Une erreur car setN a toujours besoin d'une fonction de mise à jour",
      "Le texte passe de 0 à 1 lorsqu'on appuie",
      "Toute l'application se recharge avec n = 1"
    ],
    "correctIndex": 2,
    "explanation": "Appeler le setter avec une nouvelle valeur planifie un rendu affichant l'état mis à jour.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Que se passe-t-il à chaque rendu de ce composant ?\n\n```\nuseEffect(() => { console.log('ran'); });\n```",
    "options": [
      "Il s'exécute une seule fois au montage",
      "Il ne s'exécute jamais dans les composants fonctionnels",
      "Il s'exécute avant le rendu comme useMemo",
      "L'effet s'exécute après chaque rendu car il n'a pas de tableau de dépendances"
    ],
    "correctIndex": 3,
    "explanation": "Sans tableau de dépendances, useEffect se déclenche après chaque rendu validé.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Un utilisateur tape 'a' dans ce champ. Qu'est-ce qui est vrai ?\n\n```\n<TextInput value={text} onChangeText={setText} placeholder=\"Name\" />\n```",
    "options": [
      "L'état text devient 'a' et le champ se réaffiche en l'affichant",
      "Le placeholder devient la valeur",
      "La valeur ne se met à jour qu'à l'envoi",
      "Rien ne change sauf si defaultValue est défini"
    ],
    "correctIndex": 0,
    "explanation": "Le motif contrôlé relie value et onChangeText, donc chaque frappe met à jour l'état et réaffiche le champ.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Que fait style={({pressed}) => ({opacity: pressed ? 0.5 : 1})} sur un Pressable ?",
    "options": [
      "Définit l'opacité à 0.5 de façon permanente",
      "Assombrit l'élément à 50 % d'opacité uniquement pendant l'appui",
      "Rend l'élément invisible lorsqu'on le touche une fois",
      "Anime automatiquement l'opacité sur une seconde"
    ],
    "correctIndex": 1,
    "explanation": "La fonction de style reçoit l'état d'interaction courant, donc le style pressé ne s'applique que pendant l'appui.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Dans Animated.timing(value, {toValue: 1, duration: 300}).start(), que vaut 1 ?",
    "options": [
      "Le nombre de répétitions de l'animation",
      "Un ID d'animation commençant à 1",
      "La valeur cible vers laquelle la valeur animée se déplace sur 300 ms",
      "L'index de la vue à animer"
    ],
    "correctIndex": 2,
    "explanation": "toValue est la valeur finale de l'Animated.Value ; duration est la durée de l'interpolation temporelle pour y parvenir.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "fetch se résout, mais ceci journalise 'error 404'. Pourquoi ?\n\n```\nconst res = await fetch(url);\nif (!res.ok) console.log('error', res.status);\n```",
    "options": [
      "L'URL était mal formée",
      "fetch ne fonctionne qu'avec les requêtes POST",
      "res.ok est toujours faux en React Native",
      "fetch ne rejette pas sur les erreurs HTTP ; res.ok est faux pour 404, donc la branche s'exécute"
    ],
    "correctIndex": 3,
    "explanation": "fetch ne rejette qu'en cas d'échec réseau ; les statuts HTTP se résolvent normalement, c'est pourquoi ok et status sont vérifiés explicitement.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Après await AsyncStorage.setItem('k', 'v'), que renvoie await AsyncStorage.getItem('k') ?",
    "options": [
      "La chaîne 'v'",
      "Le nombre v analysé automatiquement",
      "null, car setItem est en arrière-plan sans attente",
      "Un objet {k: 'v'}"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage stocke des chaînes par clé et getItem se résout avec la chaîne stockée, ou null si absente.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Sur Android, Platform.select({ios: 'a', android: 'b', default: 'c'}) renvoie quoi ?",
    "options": [
      "'a', car ios est listé en premier",
      "'b', la valeur android",
      "'c', car default est listé pour toutes les plateformes",
      "undefined, car select a besoin des deux clés"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select choisit l'entrée correspondant au système actuel, en revenant à default lorsqu'aucune correspondance n'existe.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Une méthode de module natif hérité prend (a, b, callback). En JS vous l'appelez avec un seul argument fonction. Quel callback s'exécute en cas de succès ?",
    "options": [
      "Aucun callback ne s'exécute",
      "Le callback d'échec",
      "Le callback de succès, le dernier argument fonction",
      "Les deux callbacks s'exécutent dans l'ordre"
    ],
    "correctIndex": 2,
    "explanation": "La convention de l'ancien bridge traite le dernier argument fonction comme successCallback et l'avant-dernier comme failureCallback lorsqu'il est présent.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Un Row mémoïsé se réaffiche à chaque fois malgré React.memo. Le parent passe onPress={() => select(id)} en ligne. Pourquoi ?",
    "options": [
      "React.memo ne fonctionne que pour les composants de classe",
      "Memo est désactivé dans FlatList",
      "La prop id a changé de type",
      "La nouvelle identité de fonction à chaque rendu rend les props superficiellement inégales, ce qui annule memo"
    ],
    "correctIndex": 3,
    "explanation": "Les fonctions fléchées en ligne sont recréées à chaque rendu, donc memo voit des props modifiées ; useCallback stabilise le gestionnaire.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Un écran LogBox rouge apparaît après une erreur de syntaxe. Que se passe-t-il lorsque vous corrigez le fichier ?",
    "options": [
      "Fast Refresh recharge le bundle et la boîte d'erreur fatale disparaît automatiquement",
      "Vous devez réinstaller l'application depuis le store",
      "LogBox reste jusqu'au redémarrage de l'appareil",
      "L'erreur est envoyée au rapport de plantage de production"
    ],
    "correctIndex": 0,
    "explanation": "Les erreurs fatales bloquent l'exécution uniquement jusqu'à la correction du code ; Fast Refresh ferme alors automatiquement le LogBox non fermable.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Vous lancez npx expo prebuild dans un projet managé. Qu'est-ce qui est créé ?",
    "options": [
      "Un binaire de production téléversé vers les stores",
      "Les dossiers de projet natif ios/ et android/, générés depuis la configuration de l'app et les plugins",
      "Uniquement un bundle JavaScript, sans dossiers natifs",
      "Des copies de sauvegarde de node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Prebuild génère les dossiers natifs depuis la configuration afin qu'ils puissent être inspectés ou versionnés (committés) pour un workflow de type bare.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Un Pressable ne contenant qu'une icône a accessibilityLabel=\"Close\" et accessibilityRole=\"button\". Qu'annonce un lecteur d'écran ?",
    "options": [
      "Le nom de fichier de l'icône",
      "Rien, car les icônes n'ont pas de texte",
      "Une action de fermeture étiquetée Close, présentée comme un bouton",
      "Le libellé du View parent"
    ],
    "correctIndex": 2,
    "explanation": "Le libellé et le rôle se combinent en une annonce significative, indiquant à l'utilisateur à la fois l'objectif et qu'il agit comme un bouton.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Un View a style={{flexDirection: 'row'}} avec deux enfants. Où apparaissent-ils ?",
    "options": [
      "Empilés verticalement comme d'habitude",
      "Le deuxième enfant sur le premier",
      "Seul le premier enfant est visible",
      "Côte à côte, le premier enfant à gauche, le second à droite"
    ],
    "correctIndex": 3,
    "explanation": "La direction en ligne place les enfants horizontalement le long de l'axe principal.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Quels styles s'appliquent au mot 'big' ici ?\n\n```\n<Text style={{fontSize: 20}}>a <Text style={{fontSize: 30}}>big</Text> word</Text>\n```",
    "options": [
      "'big' se rend en 30pt tandis que le texte environnant est en 20pt",
      "Tout le texte devient 30pt",
      "Une erreur car le Text imbriqué a besoin de sa propre couleur",
      "Le Text imbriqué est ignoré et n'est pas rendu"
    ],
    "correctIndex": 0,
    "explanation": "Le Text imbriqué hérite des styles externes mais ses propres props les écrasent pour ce segment.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "source={require('./logo.png')} est utilisé pour un logo intégré. Le fichier est absent au moment du build. Que se passe-t-il ?",
    "options": [
      "L'Image se rend silencieusement vide",
      "Le bundler échoue avec une erreur module introuvable pour la ressource",
      "Une requête réseau est effectuée à la place",
      "L'image précédemment mise en cache est affichée"
    ],
    "correctIndex": 1,
    "explanation": "Un require d'une ressource manquante est une erreur de bundling, contrairement à une uri distante qui échoue à l'exécution.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Dans un conteneur en ligne avec justifyContent: 'space-between' et deux enfants de largeur fixe, où se placent-ils ?",
    "options": [
      "Tous deux centrés ensemble au milieu",
      "L'un au-dessus de l'autre aux bords",
      "L'un collé à gauche et l'autre collé à droite, avec l'espace libre entre eux",
      "Regroupés à gauche avec de l'espace après le second"
    ],
    "correctIndex": 2,
    "explanation": "space-between distribue l'espace libre de l'axe principal entre les éléments, en plaçant le premier et le dernier aux extrémités.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "style={[styles.box, isActive && styles.active]} lorsque isActive est faux. Quel est le style effectif ?",
    "options": [
      "Une erreur, car false n'est pas un objet de style",
      "styles.box fusionné avec une opacité de 0",
      "Aucun style, la vue devient invisible",
      "Uniquement styles.box, car les entrées false dans les tableaux de styles sont ignorées"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées falsy dans les tableaux de styles sont ignorées, ce qui permet le motif courant de style conditionnel.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Sans keyExtractor, FlatList retombe sur quoi pour l'identité des lignes ?",
    "options": [
      "La propriété key de l'élément si elle est présente, sinon son index sous forme de chaîne",
      "Des clés aléatoires générées à chaque rendu",
      "L'identité de l'objet élément",
      "Aucune clé, donc les lignes ne peuvent pas se mettre à jour"
    ],
    "correctIndex": 0,
    "explanation": "FlatList utilise par défaut item.key ?? String(index), c'est pourquoi des clés stables doivent être fournies pour les données dynamiques.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "goBack() est appelé sur le premier écran d'une pile. Que se passe-t-il ?",
    "options": [
      "L'application se ferme",
      "Rien ne se passe, car il n'y a pas d'écran précédent à dépiler",
      "Il navigue vers les paramètres de route initiaux",
      "Une erreur est levée et LogBox s'ouvre"
    ],
    "correctIndex": 1,
    "explanation": "Dépiler l'écran racine est un no-op en navigation par pile ; la pile conserve toujours au moins son écran initial.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Un enfant appelle props.onSave('x') et le parent définit un état. Qui se réaffiche ?",
    "options": [
      "Uniquement l'enfant, car c'est lui qui a initié l'appel",
      "Toute l'application redémarre",
      "Le parent avec le nouvel état, et les enfants recevant des props modifiées se réaffichent",
      "Personne, jusqu'à la navigation"
    ],
    "correctIndex": 2,
    "explanation": "L'état réside dans le parent, donc sa mise à jour réaffiche le sous-arbre parent qui dépend de la nouvelle valeur.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "useEffect(() => { subscribe(); return unsubscribe; }, [userId]) s'exécute. userId change. Que se passe-t-il ?",
    "options": [
      "Les deux abonnements restent actifs indéfiniment",
      "Le composant se démonte automatiquement",
      "L'effet est ignoré car les dépendances ont changé",
      "Le nettoyage précédent s'exécute d'abord, puis l'effet s'exécute à nouveau avec le nouveau userId"
    ],
    "correctIndex": 3,
    "explanation": "Lors d'un changement de dépendance, React exécute le nettoyage précédent, puis le nouvel effet, gardant les abonnements synchronisés.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "TextInput a keyboardType=\"numeric\" et l'utilisateur appuie sur une touche alphabétique du clavier logiciel. Que se passe-t-il ?",
    "options": [
      "Les touches alphabétiques ne sont pas proposées sur le pavé numérique",
      "La lettre est insérée mais stylisée différemment",
      "Le champ efface sa valeur",
      "Une erreur est journalisée"
    ],
    "correctIndex": 0,
    "explanation": "keyboardType sélectionne un pavé adapté à l'usage ; les pavés numériques ne présentent simplement pas de lettres à taper.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "onPressIn et onPressOut sont placés sur un Pressable. Quand onPressOut se déclenche-t-il par rapport à onPress ?",
    "options": [
      "Avant onPressIn",
      "Après la relève du doigt, à la suite de onPressIn et généralement juste après onPress",
      "Uniquement lorsque l'appui est annulé",
      "Jamais, car Pressable consolide les événements"
    ],
    "correctIndex": 1,
    "explanation": "Les événements du cycle d'appui se produisent dans l'ordre : pressIn à la descente du doigt, onPress à la relève dans les limites, puis pressOut.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Animated.Value vaut 0 et vous interpolez outputRange [0, 1] vers [0, 100]. À la valeur 0.5, la valeur dérivée vaut quoi ?",
    "options": [
      "0.5, inchangée par l'interpolation",
      "100, la fin de la plage",
      "50, le point médian de la plage de sortie",
      "Une erreur, car les plages doivent être de même longueur uniquement"
    ],
    "correctIndex": 2,
    "explanation": "interpolate mappe les proportions d'entrée linéairement sur la plage de sortie, donc une entrée à mi-chemin donne une sortie à mi-chemin.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "await (await fetch(url)).json() lève 'JSON Parse error'. Le serveur a renvoyé une page HTML 500. Pourquoi ?",
    "options": [
      "fetch ne peut pas renvoyer du JSON en React Native",
      "L'URL doit se terminer par .json",
      "res.ok n'a pas été vérifié, ce qui a causé l'analyse",
      "Le corps est du HTML, pas du JSON, donc l'analyse a échoué bien que fetch se soit résolu"
    ],
    "correctIndex": 3,
    "explanation": "fetch s'est résolu avec un corps HTML d'erreur ; appeler aveuglément .json() lève une erreur lorsque le corps n'est pas du JSON.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "JSON.stringify({a: 1}) est stocké, puis JSON.parse est appliqué à la lecture. Que reçoit l'appelant ?",
    "options": [
      "Un objet {a: 1} reconstruit depuis la chaîne stockée",
      "La référence d'origine de l'objet",
      "Une chaîne avec des guillemets supplémentaires",
      "Une erreur, car les objets ne peuvent pas être stockés"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage ne contient que des chaînes ; sérialiser avec JSON.stringify et analyser à la lecture permet un aller-retour pour les objets simples.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Vous importez {Platform} et Platform.OS === 'web' dans les tests. Platform.select({ios: 1, android: 2, default: 3}) renvoie quoi ?",
    "options": [
      "1, la première valeur listée",
      "3, la valeur par défaut, puisque ni ios ni android ne correspondent",
      "undefined, car web n'est pas pris en charge",
      "2, car android est le repli"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select retombe sur default pour tout système d'exploitation non listé.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Une spécification TurboModule déclare getNumber(): number. Que fait codegen avec cette déclaration ?",
    "options": [
      "Compile la spécification uniquement dans le bundle JS",
      "Crée une table de base de données pour la valeur",
      "Génère des interfaces natives typées pour Android et iOS depuis la spécification JavaScript",
      "Remplace le besoin de toute implémentation native"
    ],
    "correctIndex": 2,
    "explanation": "Codegen lit la spécification Flow ou TypeScript et génère des interfaces de plateforme auxquelles l'implémentation native se conforme.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "useCallback(() => doThing(id), [id]) est passé à un enfant mémoïsé. id reste à 2 sur trois rendus. Que se passe-t-il ?",
    "options": [
      "L'enfant se réaffiche car les hooks invalident toujours",
      "Le callback est recréé à chaque rendu de toute façon",
      "Memo ignore complètement les props fonctions",
      "L'identité du callback reste stable, donc l'enfant mémoïsé peut sauter les rendus à props égales"
    ],
    "correctIndex": 3,
    "explanation": "useCallback mémoïse la fonction jusqu'au changement de ses dépendances, préservant l'égalité des props pour les enfants mémoïsés.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Dans le Dev Menu, vous appuyez sur 'Reload'. Qu'est-ce qui se recharge ?",
    "options": [
      "Le bundle JavaScript est récupéré à nouveau et le JS de l'app se réexécute depuis le composant racine",
      "Le binaire natif est recompilé",
      "Seules les images sont actualisées",
      "L'appareil redémarre"
    ],
    "correctIndex": 0,
    "explanation": "Reload réexécute le bundle JS sans reconstruire le code natif, ce qui constitue la boucle d'itération rapide pendant le développement.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Une application Expo Go importe une bibliothèque avec du code natif personnalisé absent d'Expo Go. Quelle est la solution standard ?",
    "options": [
      "Changer l'import de la bibliothèque vers un fichier .web.js",
      "Créer un build de développement (expo-dev-client / prebuild + run) contenant ce module natif",
      "Redémarrer Metro avec --reset-cache pour injecter du code natif",
      "Ajouter le module uniquement aux plugins de app.json"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go possède un ensemble fixe de modules natifs ; un client de développement personnalisé construit avec vos dépendances inclut le code natif supplémentaire.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "accessibilityState={{disabled: true}} est défini sur un bouton. Qu'est-ce qui change pour les utilisateurs de technologies d'assistance ?",
    "options": [
      "L'élément est masqué de l'écran",
      "Le libellé est visuellement remplacé par le texte 'disabled'",
      "L'élément est annoncé comme estompé/désactivé et l'activation peut être bloquée par le composant",
      "L'ordre de focus le déplace à la fin de l'écran"
    ],
    "correctIndex": 2,
    "explanation": "accessibilityState communique la sémantique désactivée ; de bons composants bloquent aussi l'action pendant l'état désactivé.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "style={{flexDirection: 'row', gap: 8}} avec trois enfants. Quel espacement en résulte ?",
    "options": [
      "8 unités de remplissage à l'intérieur de chaque enfant",
      "Les enfants se chevauchent de 8 unités",
      "gap est ignoré dans la mise en page React Native",
      "8 unités d'espace entre les enfants consécutifs le long de la ligne"
    ],
    "correctIndex": 3,
    "explanation": "gap insère un espace fixe entre les éléments flex, remplaçant les marges manuelles entre frères.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "<Text numberOfLines={2} ellipsizeMode=\"middle\">LongTitleHere</Text> dépasse deux lignes. Qu'est-ce qui apparaît ?",
    "options": [
      "Un texte tronqué avec une ellipse au milieu du contenu restant",
      "Un texte qui s'enroule sur un nombre illimité de lignes",
      "Uniquement la première ligne, sans ellipse",
      "Les caractères du milieu sont entièrement supprimés"
    ],
    "correctIndex": 0,
    "explanation": "ellipsizeMode middle place l'ellipse au centre lors de la troncature, préservant le début et la fin de la chaîne.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "L'uri distante d'une Image renvoie 404. Sans defaultSource, que voit l'utilisateur ?",
    "options": [
      "Une icône d'image cassée comme les navigateurs web",
      "Un cadre vide de la taille stylisée, et une erreur réseau éventuellement journalisée",
      "L'application plante avec une erreur fatale",
      "Une substitution automatique depuis le bundle"
    ],
    "correctIndex": 1,
    "explanation": "Les images distantes en échec se rendent vides dans leur cadre ; defaultSource sert à afficher une substitution intégrée.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "alignItems: 'center' dans un conteneur en colonne centre les enfants le long de quel axe ?",
    "options": [
      "L'axe principal vertical",
      "En diagonale sur l'écran",
      "L'axe secondaire horizontal, donc les enfants sont centrés de gauche à droite",
      "Les deux axes à la fois"
    ],
    "correctIndex": 2,
    "explanation": "En mise en colonne, l'axe secondaire est horizontal, donc alignItems center centre les enfants horizontalement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "const s = StyleSheet.create({a: {opacity: 0.5}}); plus tard s.a.opacity = 1. Que devient s.a ?",
    "options": [
      "Tous les composants utilisant s.a passent à une opacité de 1",
      "Le style est désenregistré de la feuille de style",
      "Une nouvelle feuille de style est créée automatiquement",
      "L'affectation est rejetée en développement car les styles créés sont des objets gelés/enregistrés traités comme immuables"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create renvoie des objets de style enregistrés et gelés ; mutez plutôt des copies, par exemple par étalement dans un nouvel objet.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Les données FlatList passent de [a, b] à [b, a] avec des clés stables. Que fait FlatList ?",
    "options": [
      "Il réordonne les composants de lignes existants pour correspondre au nouvel ordre sans les recréer",
      "Il remonte chaque ligne depuis le début",
      "Il ajoute le nouvel ordre à la fin",
      "Il trie en revenant à l'ordre initial"
    ],
    "correctIndex": 0,
    "explanation": "Des clés stables permettent à React de réutiliser et déplacer les instances de lignes, préservant l'état par ligne lors du réordonnancement.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Un écran de pile définit options={{title: 'Home'}}. Où ce titre est-il utilisé ?",
    "options": [
      "Comme nom d'affichage du bundle de l'application",
      "Dans la barre d'en-tête de pile pour cet écran, si un en-tête est affiché",
      "Dans AsyncStorage sous la clé title",
      "Comme clé de la route"
    ],
    "correctIndex": 1,
    "explanation": "Les options d'écran configurent l'apparence de l'en-tête comme le titre, la visibilité et les couleurs par écran.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "const [a, setA] = useState(0); setA(a + 1); setA(a + 1); dans un seul gestionnaire. a final vaut quoi ?",
    "options": [
      "2, car les mises à jour s'accumulent toujours",
      "Une erreur pour avoir appelé un setter deux fois",
      "1, car les deux appels lisent le même a obsolète du rendu courant",
      "0, car le second appel annule le premier"
    ],
    "correctIndex": 2,
    "explanation": "Les deux mises à jour calculent depuis la valeur rendue a, donc elles définissent le même résultat ; les mises à jour fonctionnelles setA(prev => prev + 1) donneraient 2.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Un composant appelle useState dans un bloc if (ready). ready bascule entre les rendus. Que se passe-t-il ?",
    "options": [
      "Cela fonctionne tant que ready est un booléen",
      "Seul le hook manquant est ignoré en toute sécurité",
      "Le bloc if devient le corps du composant",
      "React lève une erreur d'ordre des hooks car le nombre de hooks a changé entre les rendus"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks conditionnels corrompent la séquence de hooks dont React dépend, provoquant une erreur d'invariant.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "hitSlop={{top: 20, bottom: 20, left: 20, right: 20}} sur un bouton icône de 24px. La hauteur tactile effective est d'environ quoi ?",
    "options": [
      "64px, l'icône de 24px plus une extension de 20px en haut et en bas",
      "24px, hitSlop n'affecte que le style",
      "20px de hauteur totale",
      "44px exactement imposés par le système"
    ],
    "correctIndex": 0,
    "explanation": "hitSlop étend la région tactile au-delà des limites visuelles dans chaque direction, ajoutant ici 40px verticalement.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel énoncé sur View et div est le plus exact ?",
    "options": [
      "View se rend comme une div HTML dans une webview",
      "View est le conteneur de mise en page natif, mais il n'a pas d'équivalent natif visible et ne rend aucun habillage visible par lui-même",
      "View sert uniquement à la gestion des touches, pas à la mise en page",
      "div et View sont interchangeables dans les imports React Native"
    ],
    "correctIndex": 1,
    "explanation": "View est un conteneur neutre vis-à-vis de la plateforme, mappé à des vues de mise en page natives ; contrairement à une div web, il ne dessine rien sauf s'il est stylisé.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Pourquoi Text prend-il en charge le Text imbriqué alors que View n'accepte pas d'enfants de texte brut ?",
    "options": [
      "View interdit les chaînes uniquement pour des raisons de performance",
      "Le Text imbriqué est aplati dans le parent au moment du build",
      "Text définit une mise en page de texte native capable de composer des segments stylisés, tandis que les enfants de View doivent être des composants ou des éléments",
      "Les enfants de Text doivent être des chaînes, les enfants de View des composants, uniquement par règle d'analyseur"
    ],
    "correctIndex": 2,
    "explanation": "Le système de texte natif gère le style des segments et les lignes de base ; la mise en page View attend des enfants éléments, d'où l'invariant pour les chaînes brutes.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que contrôle la prop fadeDuration sur Image ?",
    "options": [
      "La durée pendant laquelle l'icône de l'application s'estompe au lancement",
      "La durée d'une boucle d'animation GIF",
      "La durée de lecture automatique d'une vidéo distante",
      "Le temps pendant lequel l'image apparaît en fondu enchaîné après le chargement, en millisecondes"
    ],
    "correctIndex": 3,
    "explanation": "fadeDuration anime l'opacité de transparente à visible lorsqu'une image finit de se charger, adoucissant l'apparition brutale.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Que fait alignSelf sur un seul enfant flex ?",
    "options": [
      "Écrase l'alignItems du parent pour cet enfant uniquement sur l'axe secondaire",
      "Aligne l'enfant sur les bords de l'écran en ignorant le parent",
      "Change la direction flex de l'enfant",
      "Fait remplir l'axe principal par l'enfant"
    ],
    "correctIndex": 0,
    "explanation": "alignSelf permet à un élément de déroger à l'alignement du conteneur, par exemple en s'étirant ou se centrant indépendamment.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que fait StyleSheet.flatten ?",
    "options": [
      "Supprime tous les styles d'un composant",
      "Fusionne un tableau de styles en un seul objet de style calculé",
      "Convertit les styles en texte CSS",
      "Trie les styles par ordre alphabétique"
    ],
    "correctIndex": 1,
    "explanation": "flatten résout les tableaux de styles et les styles enregistrés en un seul objet simple, utile pour inspecter les valeurs effectives.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Que rend ListHeaderComponent sur FlatList ?",
    "options": [
      "Un en-tête fixe provenant de la barre de navigation native",
      "Le premier élément supposé être un en-tête",
      "Un contenu fixé au-dessus des éléments qui défile avec la liste",
      "Un contenu de pied de page après le dernier élément"
    ],
    "correctIndex": 2,
    "explanation": "ListHeaderComponent se rend en haut du contenu défilant, couramment pour des titres ou des champs de recherche au-dessus des lignes.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Dans React Navigation, qu'est-ce que l'état d'un navigateur ?",
    "options": [
      "L'instantané du tas JavaScript de l'application",
      "Uniquement les intentions de la pile d'activités natives",
      "Le contenu d'AsyncStorage",
      "Une description sérialisable des routes et des paramètres, pouvant être persistée ou pilotée par programme"
    ],
    "correctIndex": 3,
    "explanation": "L'état de navigation modélise l'arbre de routes courant comme des données, permettant le deep linking, la persistance et les tests, contrairement aux variables globales d'écran improvisées.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Pourquoi les props doivent-elles être traitées comme en lecture seule dans un enfant ?",
    "options": [
      "Les muter rompt le flux unidirectionnel et la source unique de vérité du parent",
      "Les objets de props sont toujours gelés par le runtime",
      "Les enfants reçoivent des copies, donc les mutations sont de toute façon perdues dans tous les cas",
      "React l'interdit avec une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "Les props sont des entrées appartenant au parent ; les changements appartiennent au parent via les callbacks et les mises à jour d'état.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quelle valeur useRef renvoie-t-il entre les rendus ?",
    "options": [
      "Un nouvel objet à chaque rendu",
      "Le même objet mutable {current} pendant toute la durée de vie du montage du composant",
      "Le nœud DOM rendu directement",
      "Une paire setter plus valeur"
    ],
    "correctIndex": 1,
    "explanation": "useRef crée une boîte stable dont vous pouvez muter current sans déclencher de rendus, contrairement à l'état.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Qu'est-ce que returnKeyType affecte sur TextInput ?",
    "options": [
      "Si Entrée envoie automatiquement un formulaire",
      "Uniquement le mappage de la touche Entrée matérielle",
      "Le libellé de la touche retour du clavier, comme done, go ou search",
      "Le basculement de la visibilité du mot de passe"
    ],
    "correctIndex": 2,
    "explanation": "returnKeyType choisit la légende de la touche retour et peut indiquer le comportement attendu, comme rechercher ou envoyer.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Qu'est-ce que le système responder dans la gestion des touches React Native ?",
    "options": [
      "Un serveur distant décidant des gagnants de tapotements",
      "Le cycle de vie des activités Android",
      "Une implémentation CSS de pointer-events",
      "Une négociation où l'élément tactile le plus profond revendique le geste et où les vues parentes peuvent le capturer ou le relâcher"
    ],
    "correctIndex": 3,
    "explanation": "Les éléments tactiles négocient le statut de responder via onStartShouldSetResponder et les callbacks de capture/bulle pour décider qui gère un geste.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Que fait useNativeDriver: true dans un appel Animated.timing ?",
    "options": [
      "Exécute l'animation sur le fil d'interface natif pour des images plus fluides, limité à transform et opacity",
      "Active les débogueurs JavaScript pendant l'animation",
      "Compile l'animation en code machine natif",
      "Désactive l'animation sur Android"
    ],
    "correctIndex": 0,
    "explanation": "Les animations pilotées par le natif évitent le bridge JS à chaque image, mais seules les propriétés hors mise en page comme transform et opacity y sont éligibles.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "À quoi AbortController aide-t-il dans les appels fetch ?",
    "options": [
      "Réessayer automatiquement les requêtes en échec",
      "Annuler une requête en cours, par exemple lorsqu'un composant se démonte ou qu'une nouvelle recherche commence",
      "Mettre en cache les réponses sur le disque",
      "Analyser les réponses XML"
    ],
    "correctIndex": 1,
    "explanation": "Passer un signal à fetch permet d'avorter les requêtes en attente, évitant les résultats obsolètes et le travail après démontage.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quand AsyncStorage est-il effacé par multiRemove ou clear en pratique ?",
    "options": [
      "multiRemove supprime une clé, clear supprime le binaire de l'application",
      "Ils n'affectent que le cache en mémoire",
      "Les deux suppriment les clés stockées de la persistance sur l'appareil ; clear supprime toutes les clés de l'application",
      "Ils exigent une permission root sur Android"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage offre des helpers en lot : multiRemove supprime les clés données et clear vide tout le magasin.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que renvoie Platform.Version ?",
    "options": [
      "Toujours la version de React Native",
      "Le pourcentage de batterie de l'appareil",
      "Dans tous les cas le build du système comme une chaîne",
      "Sur iOS une chaîne de version comme 17.2, sur Android un numéro de niveau API"
    ],
    "correctIndex": 3,
    "explanation": "Platform.Version diffère selon le système : iOS expose la chaîne de version du système, Android l'entier API du SDK.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Que génère Codegen pour une spécification TurboModule ?",
    "options": [
      "Du code d'interface native et son enregistrement afin que les appels JS soient vérifiés au niveau des types contre les implémentations natives",
      "Uniquement un script de build Gradle",
      "Du CSS pour les vues natives",
      "Le fichier d'entrée du bundle JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Codegen transforme la spécification typée en code de liaison spécifique à la plateforme pour iOS et Android.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Pourquoi éviter les fonctions en ligne dans les lignes de liste est-il une optimisation courante ?",
    "options": [
      "Les fonctions en ligne ne peuvent pas accéder aux données de l'élément",
      "De nouvelles fermetures à chaque rendu changent les props des lignes mémoïsées et provoquent des rendus de lignes supplémentaires pendant le défilement",
      "Elles ne sont pas prises en charge dans renderItem de FlatList",
      "Elles forcent une mise en page synchrone"
    ],
    "correctIndex": 1,
    "explanation": "Des callbacks stables via useCallback maintiennent les props des lignes égales afin que la mémoïsation saute réellement du travail.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Qu'est-ce que secouer l'appareil ou appuyer sur le raccourci du Dev Menu ouvre en développement ?",
    "options": [
      "L'écran des paramètres de l'application",
      "Le menu d'accessibilité du système",
      "Le menu de développement dans l'application avec des options comme Reload, DevTools et Perf Monitor",
      "Une feuille de débogage de paiement"
    ],
    "correctIndex": 2,
    "explanation": "Le Dev Menu est le centre du rechargement, de l'inspecteur et des outils de performance pendant le développement.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Qu'est-ce que EAS dans l'écosystème Expo ?",
    "options": [
      "Un remplacement du bundler JavaScript",
      "Un émulateur pour Android uniquement",
      "Uniquement le lanceur de tests de la ferme d'appareils Expo",
      "Expo Application Services : builds cloud, mises à jour et outils de soumission pour les binaires natifs"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build et les services associés compilent et distribuent des applications natives sans configurations locales Xcode ou Gradle.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quelle prop masque un élément décoratif aux lecteurs d'écran ?",
    "options": [
      "importantForAccessibility=\"no-hide-descendants\" ou accessible={false} sur l'élément",
      "visibility=\"hidden\" le retire de la mise en page",
      "opacity={0} le masque aux technologies d'assistance",
      "Les props de contrôle des touches ne fonctionnent que dans les listes"
    ],
    "correctIndex": 0,
    "explanation": "Les props d'accessibilité contrôlent le focus et l'annonce indépendamment de l'opacité visuelle ; importantForAccessibility no-hide-descendants exclut un sous-arbre.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Comment un View sait-il qu'il doit devenir défilant ?",
    "options": [
      "View défile automatiquement lorsque les enfants débordent",
      "Il ne le fait pas ; le défilement nécessite un ScrollView, un FlatList ou un conteneur défilant similaire enveloppant le contenu",
      "Définir overflow: 'scroll' active le défilement",
      "Les vues défilent si les enfants flex dépassent les limites"
    ],
    "correctIndex": 1,
    "explanation": "Un View simple dispose un contenu fixe ; le débordement est rogné, donc les conteneurs défilants doivent être des composants explicites.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Quel héritage de style s'applique au Text imbriqué concernant fontFamily ?",
    "options": [
      "Le Text imbriqué réinitialise tous les styles aux valeurs par défaut de la plateforme",
      "Les styles du Text externe ne se propagent jamais aux enfants",
      "Le Text imbriqué hérite des propriétés de police du Text externe sauf écrasement",
      "Seule la couleur hérite, pas les polices"
    ],
    "correctIndex": 2,
    "explanation": "Le style de texte se propage en cascade : famille de police, taille par défaut, couleur et graisse coulent dans les segments imbriqués sauf remplacement.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que devient le ratio d'aspect lorsqu'un style Image définit width 100, height 50 et resizeMode stretch ?",
    "options": [
      "L'image conserve son ratio avec des bandes",
      "Seule la largeur est respectée, la hauteur s'ajuste automatiquement",
      "L'image est rognée depuis le centre",
      "L'image est déformée pour remplir exactement 100x50"
    ],
    "correctIndex": 3,
    "explanation": "stretch ignore le ratio d'aspect et remplit le cadre, contrairement à contain ou cover.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Que fait flexWrap: 'wrap' sur un conteneur en ligne lorsque les éléments débordent ?",
    "options": [
      "Les éléments supplémentaires passent sur une nouvelle ligne en dessous au lieu de déborder",
      "Les éléments rétrécissent proportionnellement pour tenir sur une ligne",
      "Les éléments sont rognés et inaccessibles",
      "Le conteneur défile horizontalement"
    ],
    "correctIndex": 0,
    "explanation": "wrap brise les lignes flex, en empilant les éléments en débordement sur les lignes suivantes, régi par alignContent pour l'espacement entre les lignes.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Pourquoi les clés d'objets StyleSheet sont-elles validées à la création en développement ?",
    "options": [
      "La validation génère plus vite les nœuds shadow natifs",
      "Les propriétés mal orthographiées sont signalées tôt au lieu d'être silencieusement ignorées à l'exécution",
      "Elle impose l'ordre alphabétique",
      "CSS n'autorise pas les propriétés inconnues"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create vérifie les noms de propriétés par rapport aux styles React Native connus, détectant tôt les fautes comme colour au lieu de color.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Que contrôle initialNumToRender sur FlatList ?",
    "options": [
      "Le nombre total d'éléments autorisés dans la liste",
      "Les éléments par ligne dans une grille",
      "Combien d'éléments se rendent dans la première fenêtre avant que le rendu incrémental n'en ajoute par lots",
      "Combien de listes peuvent exister par écran"
    ],
    "correctIndex": 2,
    "explanation": "initialNumToRender équilibre la complétude du premier affichage et le coût de démarrage pour les longues listes.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Le deep linking dans React Navigation dépend de quel mappage ?",
    "options": [
      "Les entrées AsyncStorage par utilisateur",
      "Les filtres d'intentions natifs sur Android uniquement, jamais iOS",
      "L'analyse manuelle dans chaque composant d'écran",
      "Une configuration de liens (linking) qui mappe les préfixes et chemins d'URL vers les écrans et paramètres"
    ],
    "correctIndex": 3,
    "explanation": "La configuration de liens traduit les URL entrantes en état de navigation et vice versa.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Où les données dérivées comme filteredItems doivent-elles généralement résider ?",
    "options": [
      "Calculées pendant le rendu depuis les props et l'état, sans être dupliquées dans un état séparé",
      "Copiées dans useState et gardées synchronisées par des effets",
      "Stockées dans une ref et mutées de façon impérative",
      "Persistées dans le stockage à chaque frappe"
    ],
    "correctIndex": 0,
    "explanation": "Dériver pendant le rendu évite un état dupliqué obsolète ; l'état doit contenir les entrées sources, pas leurs transformations.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quand useMemo recalcule-t-il sa valeur ?",
    "options": [
      "À chaque rendu, quelles que soient les dépendances",
      "Lorsqu'une de ses dépendances change, sinon il renvoie la valeur mise en cache",
      "Uniquement au montage",
      "Lorsque le composant reçoit de nouvelles props"
    ],
    "correctIndex": 1,
    "explanation": "useMemo met en cache par comparaison des dépendances, en recalculant uniquement lorsque les dépendances diffèrent du rendu précédent.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Que fait secureTextEntry sur TextInput ?",
    "options": [
      "Chiffre la valeur avant de la stocker dans l'état",
      "Empêche l'apparition du clavier",
      "Masque les caractères tapés par des puces ou des points",
      "Désactive le copier-coller globalement"
    ],
    "correctIndex": 2,
    "explanation": "secureTextEntry ne modifie que le masquage visuel ; la chaîne sous-jacente dans l'état reste du texte en clair.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "À quoi PanResponder sert-il couramment dans React Native de base ?",
    "options": [
      "Remplacer tous les gestionnaires onPress des boutons",
      "Gérer la saisie au clavier",
      "Animer la physique de défilement des listes",
      "Construire des gestes personnalisés de glissement et de panoramique en revendiquant le statut de responder et en suivant le mouvement tactile"
    ],
    "correctIndex": 3,
    "explanation": "PanResponder implémente les callbacks du responder pour suivre les touches, permettant le glissement, le balayage et une logique de gestes personnalisée.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Que fait Animated.spring différemment d'Animated.timing avec easing ?",
    "options": [
      "Il intègre la physique de la vitesse, donc il peut dépasser et se stabiliser naturellement à la cible",
      "Il nécessite une boucle répétée pour bouger du tout",
      "Il se termine toujours exactement en 300 ms",
      "Il ne peut pas animer l'opacité"
    ],
    "correctIndex": 0,
    "explanation": "Les animations à ressort modélisent tension, friction et vitesse, produisant un mouvement organique plutôt qu'une interpolation de durée fixe.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Pourquoi de nombreuses applications enveloppent-elles fetch dans un hook personnalisé avec nettoyage useEffect ?",
    "options": [
      "Pour rendre fetch synchrone",
      "Pour avorter ou ignorer les réponses obsolètes lorsque les dépendances changent ou que le composant se démonte",
      "Pour contourner CORS en natif",
      "Pour mettre automatiquement les réponses en cache dans AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Le nettoyage protège contre la définition d'état après démontage et contre le fait que des requêtes antérieures lentes écrasent des résultats plus récents.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Que renvoie AsyncStorage.multiGet(keys) ?",
    "options": [
      "Uniquement les valeurs des clés existantes concaténées",
      "Un objet simple mappant les clés aux valeurs",
      "Un tableau de paires [key, value] où les valeurs null ne sont pas filtrées pour vous",
      "Une erreur si une clé est manquante"
    ],
    "correctIndex": 2,
    "explanation": "multiGet se résout avec des tuples clé-valeur incluant des valeurs null pour les clés manquantes, à l'image des lectures par lot.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quel import résout le même nom de module différemment selon la plateforme ?",
    "options": [
      "Les champs main de package.json Node dans l'application",
      "Les media queries CSS",
      "Les entrées AndroidManifest",
      "Les extensions de plateforme Metro comme Button.ios.js versus Button.android.js"
    ],
    "correctIndex": 3,
    "explanation": "Le résolveur de Metro préfère les fichiers suffixés par plateforme, permettant des implémentations de module par plateforme derrière un seul import.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Qu'est-ce que JSI dans la nouvelle architecture ?",
    "options": [
      "JavaScript Interface : des liaisons C++ directes permettant à JS d'appeler du code natif de façon synchrone sans le bridge sérialisé",
      "Un format de sérialisation JSON",
      "Un gestionnaire de paquets JavaScript",
      "Un composant de rendu de vues natives"
    ],
    "correctIndex": 0,
    "explanation": "JSI donne au runtime JS un accès typé et direct aux objets natifs, permettant aux TurboModules et à Fabric d'éviter la surcharge du bridge.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Pourquoi un tassement de mise en page (layout thrash) peut-il survenir lorsqu'on mesure puis définit un état dans un gestionnaire de défilement ?",
    "options": [
      "Les gestionnaires de défilement s'exécutent toujours sur le fil natif",
      "Alterner mesure et mutation force des cycles synchrones de mise en page et de rendu, faisant perdre des images",
      "Les mises à jour d'état pendant le défilement sont désactivées",
      "Mesurer déclenche une requête réseau"
    ],
    "correctIndex": 1,
    "explanation": "Des lectures et écritures répétées de mise en page dans des boucles serrées sont une source classique de saccades ; regroupez plutôt ou utilisez des valeurs pilotées par le natif.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Qu'est-ce que Fast Refresh dans le développement React Native ?",
    "options": [
      "Il compile le code natif plus vite",
      "Il actualise uniquement les images",
      "Il préserve l'état des composants tout en mettant à jour les fichiers modifiés, en revenant au rechargement complet lorsque l'état serait rompu",
      "Il synchronise le code vers les serveurs de production"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh permute à chaud les modules édités et tente de conserver l'état, rendant l'itération bien plus rapide que les rechargements complets.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Que configure principalement app.json dans un projet Expo ?",
    "options": [
      "Le tree-shaking du bundle JavaScript",
      "Directement les versions des dépendances Gradle",
      "Les fichiers de spécification des modules natifs",
      "Les métadonnées de l'application et les paramètres de build comme le nom, l'icône, l'écran de démarrage et la configuration des plugins"
    ],
    "correctIndex": 3,
    "explanation": "app.json est la configuration déclarative que prebuild et EAS consomment pour générer et construire les projets natifs.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Que fait accessible={false} sur un parent à ses enfants pour les lecteurs d'écran ?",
    "options": [
      "Regroupe les enfants en un seul élément accessible ou supprime le focus séparé dans certaines configurations",
      "Rend les enfants invisibles à l'écran",
      "Supprime les enfants de l'arbre",
      "Force les enfants à être des boutons"
    ],
    "correctIndex": 0,
    "explanation": "accessible contrôle le regroupement du focus : un View avec accessible à true devient une unité focalisable unique combinant les libellés descendants.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel composant doit envelopper le contenu d'écran pour un comportement d'évitement du clavier sur les champs ?",
    "options": [
      "Un View simple n'a jamais besoin d'ajustement",
      "KeyboardAvoidingView, ou des conteneurs défilants de plateforme tenant compte du clavier",
      "Seul Modal gère les claviers",
      "TextInput seul ferme le clavier"
    ],
    "correctIndex": 1,
    "explanation": "KeyboardAvoidingView décale ou remplit le contenu afin que les champs ne soient pas masqués derrière le clavier logiciel.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": " selectable={true} sur Text permet quoi ?",
    "options": [
      "La gestion des touches pour les boutons imbriqués",
      "La traduction automatique du texte",
      "La sélection par appui long et la copie du texte par l'utilisateur",
      "La correction orthographique par défaut"
    ],
    "correctIndex": 2,
    "explanation": "selectable permet aux utilisateurs de sélectionner et copier le texte, utile pour les codes et les messages, au prix de capturer aussi certaines touches.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": " objectFit sur le web versus resizeMode sur Image native : à quoi resizeMode est-il analogue ?",
    "options": [
      "Uniquement à CSS background-size",
      "À l'ajustement de lecture vidéo",
      "À SVG preserveAspectRatio pour les chemins vectoriels avec des valeurs par défaut différentes",
      "À CSS object-fit pour les images"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode couvre cover, contain, stretch, repeat et center comme object-fit, et constitue l'équivalent natif pour Image.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "alignContent n'a d'importance que lorsque flexWrap vaut wrap parce qu'il contrôle quoi ?",
    "options": [
      "La façon dont l'espace supplémentaire est distribué entre les lignes enroulées sur l'axe secondaire",
      "L'ordre des éléments dans chaque ligne",
      "L'alignement du texte à l'intérieur des éléments",
      "Si l'enroulement est activé"
    ],
    "correctIndex": 0,
    "explanation": "alignContent distribue l'espace secondaire restant parmi les lignes flex lorsque l'enroulement crée plusieurs lignes.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Passer un style enregistré plus un écrasement en ligne : style={[styles.card, {marginTop: 8}]}. Quelle marge l'emporte ?",
    "options": [
      "La valeur StyleSheet, car les styles enregistrés priment sur les styles en ligne",
      "8, issu de l'objet en ligne, car les entrées ultérieures écrasent les antérieures",
      "Les deux marges sont additionnées",
      "Une erreur pour mélange de sources de style"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre d'aplatissement décide : les entrées en ligne après les entrées enregistrées ont la priorité par propriété.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Que fait removeClippedSubviews sur les listes Android ?",
    "options": [
      "Rogne les en-têtes de liste à l'écran",
      "Supprime les éléments dont les données sont null",
      "Démonte les vues de lignes hors écran pour économiser la mémoire, au risque d'un bref scintillement vide",
      "Désactive le défilement hors des limites de la liste"
    ],
    "correctIndex": 2,
    "explanation": "Sur Android, détacher les sous-vues rognées réduit la mémoire pour les longues listes mais peut afficher de brefs vides lors de défilements rapides.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pourquoi NavigationContainer de React Navigation est-il requis, que fait-il ?",
    "options": [
      "Il rend la barre d'état",
      "Il stocke automatiquement les routes dans AsyncStorage",
      "Il fournit le point d'entrée du bundle JavaScript",
      "Il héberge l'état de navigation, le thème et les liens afin que les navigateurs puissent rendre et répondre aux actions"
    ],
    "correctIndex": 3,
    "explanation": "NavigationContainer est la racine qui détient le contexte et l'état de navigation pour tout ce qu'elle contient.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Un problème de prop drilling devient profond. Quel est le remède React idiomatique sans bibliothèque ?",
    "options": [
      "Context pour fournir des valeurs partagées dans l'arbre",
      "Muter une variable globale depuis les composants feuilles",
      "Tout stocker dans AsyncStorage",
      "Transmettre les props uniquement via les paramètres de navigation"
    ],
    "correctIndex": 0,
    "explanation": "Context permet aux ancêtres de fournir des valeurs que des descendants éloignés consomment sans transmission intermédiaire de props.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "useReducer convient à quel type de logique d'état mieux que plusieurs appels useState ?",
    "options": [
      "Uniquement les bascules booléennes simples",
      "Des transitions complexes où le prochain état dépend d'un type d'action et d'une charge utile",
      "Stocker des refs DOM",
      "Remplacer entièrement les props"
    ],
    "correctIndex": 1,
    "explanation": "Un reducer centralise les transitions par dispatch, rendant prévisibles en un seul endroit les mises à jour multi-champs.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "autoCapitalize=\"none\" sur un TextInput d'e-mail empêche quoi ?",
    "options": [
      "Tout le comportement de correction automatique",
      "L'ouverture du clavier",
      "La capitalisation automatique de la première lettre et après les points",
      "Le remplissage du champ par les gestionnaires de mots de passe"
    ],
    "correctIndex": 2,
    "explanation": "autoCapitalize contrôle les indications de capitalisation de type phrase, importantes pour les e-mails, les codes et les noms d'utilisateur.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche pour ce code ?\n\n```\n<View style={{backgroundColor: 'yellow', width: 50, height: 50}} />\n```",
    "options": [
      "Rien, car View n'a pas d'enfants",
      "Un rectangle blanc, car les arrière-plans ont besoin d'un Text",
      "Un cercle jaune par défaut",
      "Un carré jaune de 50x50, car View peint son arrière-plan"
    ],
    "correctIndex": 3,
    "explanation": "View dessine sa boîte de style, y compris backgroundColor, même sans enfants.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "style={{fontWeight: 'bold'}} est défini sur le Text extérieur, le span intérieur n'a aucun poids. Que s'affiche-t-il ?",
    "options": [
      "Le span intérieur hérite du gras du Text extérieur",
      "Le span intérieur s'affiche fin par défaut",
      "Seules les parties externes simples sont en gras",
      "Une erreur, car le poids ne peut pas se propager"
    ],
    "correctIndex": 0,
    "explanation": "Le poids de police fait partie des styles de texte hérités dans un Text imbriqué.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "resizeMode=\"cover\" sur une photo large dans un cadre carré. Que devient la photo ?",
    "options": [
      "Des barres letterbox apparaissent en haut et en bas",
      "Elle remplit le carré et rogne les bords gauche et droit",
      "La photo se déforme en carré",
      "La photo rétrécit à sa taille native, centrée"
    ],
    "correctIndex": 1,
    "explanation": "cover met à l'échelle jusqu'à couvrir les deux dimensions, en rognant le dépassement.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Conteneur en ligne, largeurs des enfants 50 et 50, justifyContent 'center'. Largeur du conteneur 200. Où se trouve le premier enfant ?",
    "options": [
      "En x=0, collé à gauche",
      "En x=150, collé à droite",
      "À partir de x=50, car la largeur totale de 100 est centrée avec 50 libres de chaque côté",
      "Sur une deuxième ligne en dessous"
    ],
    "correctIndex": 2,
    "explanation": "Le centrage répartit l'espace libre sur l'axe principal de façon égale aux deux extrémités.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "styles = {box: {padding: 10}} ; style={[styles.box, {padding: 4}]}. Padding effectif ?",
    "options": [
      "10, les styles enregistrés gagnent toujours",
      "14, les valeurs s'additionnent",
      "Une erreur pour clés padding en double",
      "4, la valeur en ligne ultérieure écrase la valeur de la feuille de styles"
    ],
    "correctIndex": 3,
    "explanation": "L'aplatissement du tableau suit la règle du dernier gagne, par propriété.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "FlatList a 10 000 éléments et un windowSize petit. Pendant un défilement rapide, les lignes peuvent brièvement sembler vides. Pourquoi ?",
    "options": [
      "Les lignes hors fenêtre sont démontées et réaffichées à leur approche ; un mouvement rapide dépasse la vitesse de rendu",
      "Les données ont été supprimées de la mémoire",
      "Les images bloquent définitivement le thread JS",
      "FlatList affiche intentionnellement des blancs tous les dix éléments"
    ],
    "correctIndex": 0,
    "explanation": "La virtualisation échange la disponibilité immédiate des lignes éloignées contre des économies de mémoire ; régler windowSize et initialNumToRender réduit les blancs.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "navigation.push('Details') est appelé alors que l'on est déjà sur Details. Que se passe-t-il ?",
    "options": [
      "Rien, car la route existe déjà",
      "Un second écran Details est empilé avec de nouveaux paramètres/états",
      "Il revient au premier Details",
      "Il bascule vers un onglet nommé Details"
    ],
    "correctIndex": 1,
    "explanation": "push ajoute toujours une nouvelle instance, contrairement à navigate qui revient en arrière si l'écran existe dans la pile.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "L'état count=5 du parent est passé via value={count} à Child. Child affiche props.value sans jamais le modifier. Le parent définit count=6. Que montre Child ?",
    "options": [
      "5 pour toujours, car les props sont des instantanés pris au montage",
      "Une erreur, car les props ont changé",
      "6 au prochain rendu, car les props se mettent à jour avec l'état du parent",
      "Ce que Child a stocké dans sa propre copie d'état, en ignorant les props"
    ],
    "correctIndex": 2,
    "explanation": "Les props descendent à chaque rendu ; sauf si l'enfant les copie dans son état, il reflète la nouvelle prop.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "useEffect(() => { const id = setTimeout(tick, 1000); return () => clearTimeout(id); }, []). Au démontage après 500 ms, qu'advient-il de tick ?",
    "options": [
      "Il se déclenche immédiatement au démontage",
      "Il se déclenche encore une fois après le démontage",
      "Les timers ne peuvent pas être nettoyés dans les effets",
      "Il ne se déclenche jamais, car le nettoyage annule le timeout en attente"
    ],
    "correctIndex": 3,
    "explanation": "Le nettoyage s'exécute au démontage et annule le timer en attente avant qu'il puisse se déclencher.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "L'utilisateur tape puis efface tout le texte dans <TextInput value={name} onChangeText={setName} />. Quand le placeholder 'Name' réapparaît-il ?",
    "options": [
      "Dès que name vaut la chaîne vide, car la valeur contrôlée est ''",
      "Uniquement après l'envoi",
      "Jamais, les placeholders ne s'affichent qu'au premier montage",
      "Quand le champ perd le focus, quelle que soit la valeur"
    ],
    "correctIndex": 0,
    "explanation": "Le placeholder s'affiche quand la valeur contrôlée est vide, ce que la frappe et l'effacement contrôlent via l'état.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Un Pressable dans un ScrollView : le toucher fait défiler la liste au lieu d'appuyer. Cause probable ?",
    "options": [
      "Pressable ne peut pas fonctionner dans un ScrollView",
      "Le geste de défilement a remporté la négociation du responder ; le pressable a besoin d'une gestion tactile correcte ou d'un réglage de delayPressIn",
      "ScrollView désactive tous les éléments tactiles enfants",
      "Il manquait flex: 1 au style"
    ],
    "correctIndex": 1,
    "explanation": "Les gestes de défilement vertical peuvent capter les touches ; Pressable reçoit toujours les taps quand le geste se résout en tap, mais les longs glissements deviennent des défilements.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Animated.timing(v, {toValue: 10, duration: 1000, useNativeDriver: true}) anime la hauteur de layout. Quel problème survient ?",
    "options": [
      "L'animation va deux fois plus vite",
      "Il faut un spring à la place",
      "Le native driver ne prend pas en charge les propriétés de layout, il avertit/échoue ; utilisez plutôt transform ou opacity",
      "La durée est ignorée sur le native driver"
    ],
    "correctIndex": 2,
    "explanation": "Seuls transform et opacity peuvent être pilotés nativement ; les propriétés de layout exigent des mises à jour pilotées par JS ou une autre approche.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "const r = await fetch(url, {headers: {'Accept': 'application/json'}}) ; le serveur renvoie 401. Comportement de fetch ?",
    "options": [
      "Rejet avec une exception automatique",
      "Nouvel essai avec les identifiants",
      "Renvoie undefined",
      "Se résout avec r.ok false et r.status 401 ; le corps doit encore être lu"
    ],
    "correctIndex": 3,
    "explanation": "Les statuts d'erreur HTTP se résolvent normalement ; traiter un 401 est une logique applicative qui vérifie ok/status.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "await AsyncStorage.setItem('user', JSON.stringify({id: 3})) ; puis getItem renvoie quel type ?",
    "options": [
      "Une chaîne comme '{\"id\":3}' à passer dans JSON.parse",
      "Un objet {id: 3} automatiquement",
      "Un nombre 3",
      "null jusqu'au redémarrage de l'application"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage ne stocke que des chaînes ; les valeurs structurées font l'aller-retour via stringify et parse.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Platform.OS vaut 'android' et le style contient marginTop: Platform.OS === 'ios' ? 20 : 8. marginTop effectif ?",
    "options": [
      "20, car iOS est vérifié en premier",
      "8, la branche Android du ternaire",
      "0, les styles de plateforme sont ignorés",
      "Une erreur, car Platform doit être importé différemment"
    ],
    "correctIndex": 1,
    "explanation": "Le ternaire évalue la valeur actuelle du système et choisit 8 sur Android.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "TurboModuleRegistry.get('Storage') renvoie undefined au démarrage dans la New Architecture. Explication probable ?",
    "options": [
      "Les TurboModules ne se chargent jamais paresseusement",
      "get renvoie toujours le fichier de spec",
      "Le module est chargé paresseusement à la première demande et n'est pas enregistré, ou le nom de la spec/la liaison du package manque",
      "Undefined signifie que le bundle JS n'a pas pu être analysé"
    ],
    "correctIndex": 2,
    "explanation": "Les TurboModules sont chargés paresseusement par nom via le registre ; un nom non enregistré ou non lié produit null/undefined et un avertissement de liaison.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Un composant ligne de liste reçoit un objet item recréé en {...item} à chaque rendu. La ligne mémoïsée se réaffiche quand même. Pourquoi ?",
    "options": [
      "Memo compare l'égalité profonde et ignore l'identité",
      "FlatList clone les éléments automatiquement",
      "Les lignes ne peuvent pas être mémoïsées",
      "La nouvelle identité d'objet à chaque rendu échoue à la comparaison superficielle des props"
    ],
    "correctIndex": 3,
    "explanation": "React.memo utilise une comparaison superficielle ; étaler dans un nouvel objet à chaque rendu le neutralise, sauf si le parent mémoïse les références d'éléments.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "console.warn('x') apparaît dans LogBox sous forme de bannière jaune. Que fait le fait de la toucher ?",
    "options": [
      "Ouvre la pile complète des détails de l'avertissement dans LogBox",
      "Plante l'application intentionnellement",
      "Ferme définitivement tous les avertissements futurs",
      "Ouvre les paramètres du système"
    ],
    "correctIndex": 0,
    "explanation": "LogBox regroupe les avertissements avec des compteurs et déplie les détails pour inspection pendant le développement.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "expo start sert le serveur de développement. Le téléphone Expo Go affiche une URL de QR code. Le scan se connecte à quoi ?",
    "options": [
      "Un téléchargement de binaire natif compilé",
      "Le bundler Metro qui sert votre bundle JS à Expo Go via le réseau",
      "La fiche App Store",
      "Une session de bureau à distance"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go charge le JS depuis Metro ; le code natif est le binaire Expo Go fixe, raison pour laquelle les modules natifs personnalisés exigent un build de développement.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Un Touchable sans étiquette accessible enveloppe uniquement une Image avec accessibilityLabel='Settings gear'. Qu'annonce le lecteur d'écran ?",
    "options": [
      "Rien, car les éléments tactiles exigent leur propre étiquette",
      "Le chemin du fichier de l'image",
      "L'étiquette de l'image 'Settings gear', héritée via l'arbre du tactile",
      "'button, unlabeled' toujours"
    ],
    "correctIndex": 2,
    "explanation": "Les étiquettes accessibles peuvent venir des descendants, y compris les images, bien que des étiquettes explicites sur l'élément tactile soient plus claires.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "View style={{position: 'absolute', right: 0, top: 0}} dans un parent relatif. Où se place-t-elle ?",
    "options": [
      "Centrée dans le parent",
      "Sous le contenu du parent",
      "Fixée à l'écran de l'appareil, indépendamment du parent",
      "Épinglée au coin supérieur droit du parent, retirée du flux normal"
    ],
    "correctIndex": 3,
    "explanation": "Le positionnement absolu retire l'élément du flux et l'ancre à la boîte de padding de l'ancêtre positionné le plus proche.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "<Text>{\"Line1\"} {\"Line2\"}</Text> s'affiche comment ?",
    "options": [
      "'Line1 Line2' dans une seule disposition de texte fluide",
      "Deux vues distinctes empilées verticalement",
      "Une erreur pour expressions multiples",
      "Uniquement Line2, car la dernière expression gagne"
    ],
    "correctIndex": 0,
    "explanation": "Tous les enfants se concatènent dans la seule disposition du Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "La source d'une Image est une chaîne data URI. Comparés à require, les data URIs sont surtout utiles pour ?",
    "options": [
      "De grandes photographies, pour la performance",
      "De petites images en ligne/générées sans fichiers d'assets à bundler",
      "Des images qui doivent réutiliser le cache d'images du système par chemin de fichier",
      "Éviter tout coût réseau ou de décodage"
    ],
    "correctIndex": 1,
    "explanation": "Les data URIs intègrent les octets dans le JS, pratique pour de minuscules assets ou générés mais coûteux pour de grandes photos.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Conteneur colonne de hauteur 300, enfants de hauteurs 50, 50 et flex: 1. Hauteur du troisième enfant ?",
    "options": [
      "50, flex n'affecte que la largeur en colonne",
      "300, il remplit tout le conteneur",
      "200, il absorbe l'espace restant sur l'axe principal",
      "Dépend uniquement d'alignItems"
    ],
    "correctIndex": 2,
    "explanation": "L'espace libre vaut 300-100=200, attribué au seul enfant flexible.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "style={[cond && styles.on, styles.base]} avec cond vrai. Styles effectifs ?",
    "options": [
      "Uniquement base, car les tableaux ne gardent qu'une entrée",
      "Une erreur en mélangeant des styles conditionnels",
      "Les styles fusionnent en additionnant les valeurs numériques",
      "base appliqué après on, donc base gagne les conflits, les deux props non conflictuelles présentes"
    ],
    "correctIndex": 3,
    "explanation": "L'aplatissement inclut les deux entrées dans l'ordre quand cond est vrai.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "keyExtractor renvoie index.toString() et un nouvel élément est préposé. L'état local des lignes existantes se rattache désormais à quoi ?",
    "options": [
      "L'état reste collé aux positions, donc l'état des lignes apparaît sur les mauvais éléments après le prepend",
      "L'état suit correctement chaque élément automatiquement",
      "Tout l'état des lignes se réinitialise proprement",
      "FlatList régénère les clés par id en interne"
    ],
    "correctIndex": 0,
    "explanation": "Les clés d'index lient l'identité à la position ; le prepend décale les éléments dans les mauvaises instances de lignes et leur état.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "navigate('Home') depuis un écran Details empilé. Que devient Details ?",
    "options": [
      "Un deuxième Home est empilé sur Details",
      "La navigation revient au Home existant, en jetant Details au-dessus",
      "Details reste visible sous un Home transparent",
      "Une erreur, car Home existe déjà"
    ],
    "correctIndex": 1,
    "explanation": "navigate réutilise une route existante dans la pile en y revenant, contrairement à push.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Child copie props.value dans useState(props.value) une seule fois. Le parent change ensuite la valeur. Que montre Child ?",
    "options": [
      "La nouvelle prop immédiatement",
      "Une erreur pour copie de props dans l'état",
      "La valeur initiale périmée, car la valeur initiale de useState ne s'exécute qu'au montage",
      "Les deux valeurs en alternance à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "useState ne capture que la prop initiale ; synchroniser plus tard exige un effet ou des réinitialisations par clé, le plus souvent en dérivant à la place.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Un useEffect avec [count] journalise count. setCount est appelé deux fois dans le même lot vers 1 puis 2. Lignes journalisées par l'effet ?",
    "options": [
      "Deux exécutions, une par appel du setter",
      "Aucune, car les mises à jour ont été fusionnées",
      "Exécution pendant le rendu avant le commit",
      "Une exécution d'effet après le rendu fusionné avec count 2"
    ],
    "correctIndex": 3,
    "explanation": "React fusionne les mises à jour d'un événement et committe une fois, donc les effets observent la valeur finale commitée.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Quand onSubmitEditing se déclenche-t-il sur un TextInput ?",
    "options": [
      "Quand la touche retour du clavier est pressée alors que le champ a le focus",
      "À chaque frappe",
      "Quand le champ perd le focus",
      "Uniquement si returnKeyType vaut done"
    ],
    "correctIndex": 0,
    "explanation": "L'envoi par édition est lié à l'action de la touche retour, utile pour avancer le focus ou soumettre une recherche.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Un Pressable avec disabled={true} a quand même un onPress défini. Que fait le fait de le toucher ?",
    "options": [
      "onPress se déclenche mais sans changement de style",
      "Rien ; disabled supprime la réponse et l'interaction, souvent avec un style atténué",
      "Le parent reçoit toujours le toucher à la place",
      "Il affiche un spinner de chargement"
    ],
    "correctIndex": 1,
    "explanation": "disabled empêche le gestionnaire de pression et signale l'état non interactif à l'accessibilité.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Animated.loop(Animated.timing(v, {toValue: 1, duration: 500})).start() avec v commençant à 0. Une fois terminée, que fait v ?",
    "options": [
      "Reste à 1 définitivement",
      "Saute à la valeur de durée",
      "Revient à 0 et se répète indéfiniment jusqu'à arrêt",
      "Échoue, car loop exige un spring"
    ],
    "correctIndex": 2,
    "explanation": "loop redémarre l'animation enveloppée indéfiniment, en réinitialisant les valeurs animées à chaque itération sauf configuration contraire.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "fetch(url, {method: 'POST', body: JSON.stringify({a: 1})}) sans Content-Type dans React Native. Que définit le fetch moderne pour un corps en chaîne ?",
    "options": [
      "application/json automatiquement pour tout corps en chaîne",
      "Aucun en-tête n'est envoyé, les serveurs déduisent le JSON",
      "multipart/form-data",
      "text/plain;charset=UTF-8 par défaut, ce que certaines API rejettent, donc définissez explicitement application/json"
    ],
    "correctIndex": 3,
    "explanation": "Le fetch de React Native définit par défaut les corps en chaîne sur text/plain ; les API JSON exigent généralement un en-tête Content-Type explicite.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "setItem('k','v1') puis setItem('k','v2') avant tout getItem. Que renvoie getItem('k') ?",
    "options": [
      "'v2', la dernière écriture pour la clé gagne",
      "'v1', la première écriture gagne",
      "Une concaténation 'v1v2'",
      "null, car des écritures concurrentes entrent en conflit"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage est une map clé-valeur ; la dernière écriture terminée pour une clé détermine les lectures.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "import Widget from './Widget' avec Widget.ios.js et Widget.android.js présents. Sur Android, Metro charge lequel ?",
    "options": [
      "Widget.ios.js, car iOS est le défaut",
      "Widget.android.js, la résolution spécifique à Android",
      "Les deux fichiers fusionnés à l'exécution",
      "Une erreur d'ambiguïté exigeant des chemins explicites"
    ],
    "correctIndex": 1,
    "explanation": "Les extensions de plateforme se résolvent de façon déterministe par plateforme cible, sans erreur.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Un composant Fabric reçoit une mise à jour de prop depuis JS. L'avantage de Fabric sur l'ancien renderer ici est quoi ?",
    "options": [
      "Les props sont stockées dans AsyncStorage",
      "Il élimine le besoin de code de vue natif",
      "Il peut appliquer les mises à jour de façon synchrone côté natif sans l'aller-retour du bridge asynchrone par mise à jour",
      "Les mises à jour contournent entièrement l'état React"
    ],
    "correctIndex": 2,
    "explanation": "Fabric s'intègre à la couche C++ via JSI, permettant des mises à jour natives synchrones plus fines.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "getItemLayout est fourni à FlatList. Qu'améliore-t-il ?",
    "options": [
      "La vitesse de chargement des images",
      "La génération des clés",
      "Le cache réseau",
      "Les calculs de scroll-to-index pour des lignes de hauteur fixe sans les mesurer"
    ],
    "correctIndex": 3,
    "explanation": "getItemLayout permet à FlatList de calculer les décalages instantanément pour des lignes uniformes au lieu de mesurer chacune.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Appuyer sur j dans le terminal exécutant Metro ouvre quoi dans le React Native moderne ?",
    "options": [
      "React Native DevTools, l'interface de débogage intégrée",
      "Le profileur d'Android Studio",
      "Les instruments Xcode",
      "Le gestionnaire de fichiers du système"
    ],
    "correctIndex": 0,
    "explanation": "Le raccourci j lance DevTools connecté au runtime de l'application.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "eas build --platform ios produit quoi ?",
    "options": [
      "Un bundle JS uniquement",
      "Un binaire iOS natif compilé sur l'infrastructure cloud d'Expo",
      "Un APK Android pour la plateforme iOS",
      "Un déploiement web"
    ],
    "correctIndex": 1,
    "explanation": "EAS Build compile des binaires natifs dans le cloud avec votre configuration d'application et vos identifiants.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "accessibilityHint='Opens settings' avec le label 'Gear'. Que transmet le lecteur d'écran ?",
    "options": [
      "Un tooltip affiché visuellement au survol",
      "Le testID de l'élément",
      "Le but du contrôle plus le comportement de son activation",
      "Du texte de sous-titres pour les vidéos"
    ],
    "correctIndex": 2,
    "explanation": "Les hints ajoutent des indications sur le résultat de l'action après le label et le rôle.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Une View ne contient qu'un enfant en position absolue sans taille. La hauteur du parent est quoi ?",
    "options": [
      "Égale automatiquement à la hauteur de l'enfant",
      "La hauteur plein écran",
      "Déterminée par l'étirement alignItems",
      "Zéro, cet enfant n'y contribue pas, car les enfants absolus ne participent pas au dimensionnement du parent"
    ],
    "correctIndex": 3,
    "explanation": "Les enfants hors flux n'affectent pas la taille intrinsèque du parent.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "allowFontScaling={false} sur un Text fait quoi aux changements de taille de police système ?",
    "options": [
      "Empêche le texte de suivre le réglage de taille de police d'accessibilité de l'utilisateur",
      "Désactive le zoom pincement sur le texte",
      "Verrouille la rotation du texte",
      "Force une taille de police minimale"
    ],
    "correctIndex": 0,
    "explanation": "allowFontScaling refuse la mise à l'échelle dynamique du type pour ce texte, un compromis délibéré pour des layouts fixes.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Le style d'une Image définit width/height mais la source n'est pas encore chargée. Comportement de layout ?",
    "options": [
      "Le cadre s'effondre jusqu'à la fin du chargement",
      "Le cadre stylé occupe immédiatement l'espace, évitant un saut de layout à son arrivée",
      "Le parent grandit indéfiniment",
      "Un spinner remplace automatiquement le layout"
    ],
    "correctIndex": 1,
    "explanation": "Des dimensions explicites réservent l'espace, empêchant le saut de contenu quand les images distantes se résolvent.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "flexDirection 'row-reverse' avec les enfants A puis B. Ordre visuel de gauche à droite ?",
    "options": [
      "A puis B inchangés",
      "A sur B",
      "B puis A, inversés le long de l'axe principal",
      "Les enfants s'empilent verticalement inversés"
    ],
    "correctIndex": 2,
    "explanation": "Les directions inversées disposent les éléments depuis le bord final, inversant l'ordre visuel tout en gardant l'ordre du DOM.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "{...styles.base, opacity: 0.5} étalé dans un style en ligne. Pourquoi l'utiliser ?",
    "options": [
      "Pour enregistrer une nouvelle feuille de styles à l'exécution",
      "Il convertit le style en CSS",
      "L'étalement est requis pour StyleSheet.create",
      "Pour écraser une propriété d'un style enregistré en gardant les autres"
    ],
    "correctIndex": 3,
    "explanation": "Étaler copie les valeurs enregistrées dans un nouvel objet pour ajuster une seule propriété, bien que la syntaxe tableau soit généralement plus simple.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "ListFooterComponent s'affiche après le dernier élément. Le défilement jusqu'à la toute fin le montre quand ?",
    "options": [
      "En bas du contenu défilant, après la dernière ligne",
      "Épinglé en bas de l'écran toujours",
      "Uniquement quand la liste est vide",
      "Avant l'en-tête, uniquement pendant un overscroll"
    ],
    "correctIndex": 0,
    "explanation": "Les composants footer font partie du flux de contenu en fin de liste, ce ne sont pas des éléments fixes.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "setOptions({headerShown: false}) sur un écran fait quoi ?",
    "options": [
      "Désenregistre l'écran du navigateur",
      "Masque la barre d'en-tête de navigation de cet écran",
      "Masque la barre de statut globalement",
      "Retire l'écran de l'historique"
    ],
    "correctIndex": 1,
    "explanation": "Les options par écran contrôlent la visibilité de l'en-tête pour cette route uniquement.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "const [list, setList] = useState([]) ; setList([...list, x]) deux fois rapidement dans le même gestionnaire. Résultat ?",
    "options": [
      "Deux entrées x garanties",
      "Un tableau original muté",
      "Un seul x ajouté en réalité, car les deux étalements lisent la même liste périmée",
      "Une erreur pour étalement de l'état"
    ],
    "correctIndex": 2,
    "explanation": "Valeurs de fermeture périmées encore : les deux calculent depuis la liste au moment du rendu ; la mise à jour fonctionnelle setList(prev => [...prev, x]) ajoute les deux.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "useRef(0).current += 1 pendant le rendu, puis lecture dans le même rendu. Est-ce idiomatique ?",
    "options": [
      "C'est le motif de compteur recommandé",
      "Les refs mettent à jour l'état automatiquement",
      "React interdit de lire current pendant le rendu",
      "Il mute pendant le rendu et peut doublement s'appliquer avec le double rendu StrictMode ; mettez à jour les refs dans les gestionnaires/effets à la place"
    ],
    "correctIndex": 3,
    "explanation": "La mutation d'une ref pendant le rendu est déconseillée car les rendus peuvent être écartés ou répétés ; mutez dans les événements ou les effets.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Plusieurs TextInputs doivent enchaîner le focus au retour. Le mécanisme habituel est ?",
    "options": [
      "Des appels ref focus() depuis onSubmitEditing vers le champ suivant",
      "Des attributs tabIndex comme les formulaires web",
      "Des paramètres de navigation par frappe",
      "Des clés de focus AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Le focus impératif par ref déplace le focus entre champs au retour, le motif natif sans ordre de tabulation web.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Qu'est-ce qui rend FlatList préférable au mapping dans ScrollView pour les carrousels d'images ?",
    "options": [
      "Il télécharge les images en parallèle automatiquement",
      "Il met les diapositives hors écran en fenêtre au lieu de monter toutes les images à la fois",
      "ScrollView ne peut pas être horizontal",
      "Il stocke les images dans AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "La virtualisation compte surtout avec des lignes lourdes comme les images, où tout monter est coûteux.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Pourquoi React Native avertit-il sur les espaces de texte parasites dans un View en JSX ?",
    "options": [
      "Les espaces sont affichés littéralement dans tous les cas",
      "Les espaces JSX deviennent automatiquement un Text invisible",
      "Les nœuds de texte ne contenant que des espaces peuvent rester des chaînes hors Text et déclencher des invariants dans certains layouts",
      "Cela n'affecte que les builds web"
    ],
    "correctIndex": 2,
    "explanation": "Les chaînes brutes, même des espaces de formatage dans certaines configurations, sont plus sûres à l'intérieur d'un Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Que fait blurRadius sur une Image React Native ?",
    "options": [
      "Règle le focus pour la capture photo",
      "Réduit la taille du fichier image",
      "Floute l'autre interface derrière l'image",
      "Floute l'image affichée du rayon donné"
    ],
    "correctIndex": 3,
    "explanation": "blurRadius applique un filtre de flou à l'image elle-même pendant le rendu.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quelles unités utilisent la plupart des styles de layout dans React Native ?",
    "options": [
      "Des points indépendants de la densité ou des unités type dp, et non des pixels physiques",
      "Des pixels CSS liés 1:1 au DPI de l'écran",
      "Des pouces",
      "Uniquement des pourcentages de l'écran"
    ],
    "correctIndex": 0,
    "explanation": "Les nombres de layout sont dans des unités indépendantes de la densité mises à l'échelle par la plateforme, donc 44 signifie une zone tactile confortable de 44pt.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Pourquoi préférer StyleSheet.create pour des lignes de liste affichées fréquemment ?",
    "options": [
      "Il écrit les styles dans un fichier CSS",
      "Des références de styles enregistrés stables évitent de nouvelles identités d'objet et permettent la réutilisation côté natif",
      "Il désactive Flexbox",
      "Il mémoïse automatiquement les composants"
    ],
    "correctIndex": 1,
    "explanation": "Les styles enregistrés sont créés une fois, gardant les props de ligne superficiellement égales et permettant une réutilisation efficace.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Que fait inverted sur FlatList ?",
    "options": [
      "Trie les données en ordre alphabétique décroissant",
      "Inverse les couleurs des éléments",
      "Affiche les éléments dans l'ordre visuel inverse à partir du bas, courant pour le chat",
      "Retourne la liste horizontalement"
    ],
    "correctIndex": 2,
    "explanation": "inverted inverse la présentation et la position de défilement initiale, idéal pour les fils de messages ancrés en bas.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Pourquoi séparer un navigateur racine en navigateurs stack et tab dans les grandes applications ?",
    "options": [
      "Cela supprime le besoin de NavigationContainer",
      "Les onglets remplacent la gestion d'état",
      "Les stacks ne peuvent pas contenir de listes",
      "Les onglets gèrent les sections de premier niveau tandis que les stacks gèrent les parcours d'approfondissement à l'intérieur de chaque onglet"
    ],
    "correctIndex": 3,
    "explanation": "Composer les navigateurs épouse l'architecture de l'information : onglets persistants plus stacks par section.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quand Context est-il un mauvais choix comparé à relever l'état ?",
    "options": [
      "Quand la valeur change à haute fréquence et que de nombreux consommateurs se réafficheraient ensemble",
      "Pour des jetons de thème largement consommés",
      "Pour les données de session utilisateur courante",
      "Pour les réglages de locale"
    ],
    "correctIndex": 0,
    "explanation": "Context réaffiche tous les consommateurs au changement de valeur ; les données à haute fréquence appartiennent souvent plus près de leur usage ou dans des stores externes.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "À quoi sert le tableau de dépendances dans useCallback ?",
    "options": [
      "Il liste les composants pouvant appeler le callback",
      "Il déclare les valeurs qui, lorsqu'elles changent, exigent de recréer le callback",
      "Il empêche le callback de jamais changer",
      "C'est une documentation optionnelle pour les lecteurs"
    ],
    "correctIndex": 1,
    "explanation": "Les dépendances pilotent la stabilité d'identité : mêmes deps signifie même référence de fonction entre rendus.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Que fait appliquer maxLength sur TextInput ?",
    "options": [
      "Applique des règles minimales de force de mot de passe",
      "Définit le mot le plus long autorisé",
      "Impose un nombre maximal de caractères acceptés par le champ",
      "Définit le quota de stockage de la valeur"
    ],
    "correctIndex": 2,
    "explanation": "maxLength plafonne la longueur de saisie au niveau du champ, une première ligne de défense avant validation.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Pourquoi utiliser une bibliothèque de gestes plutôt que les éléments tactiles de base pour le pincement ou les gestes simultanés ?",
    "options": [
      "Les éléments tactiles de base ne peuvent pas détecter les taps",
      "Les bibliothèques remplacent tous les composants de layout",
      "Le pincement est impossible avec tout événement tactile",
      "La gestion de responder de base devient complexe pour la reconnaissance multi-touch, l'arbitrage et le suivi piloté nativement"
    ],
    "correctIndex": 3,
    "explanation": "Les reconnaisseurs de gestes simultanés avancés et de plateforme sont mieux pris en charge par des systèmes de gestes dédiés.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "LayoutAnimation anime quel type de changements ?",
    "options": [
      "Des transitions automatiques quand des vues sont ajoutées, retirées ou que des props de layout changent dans un préréglage configuré",
      "Uniquement les changements de couleur",
      "Le chargement des images réseau",
      "La persistance de l'état de navigation"
    ],
    "correctIndex": 0,
    "explanation": "LayoutAnimation anime les changements de position et de taille résultant des rendus, sans interpoler manuellement les valeurs.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "De quoi le corps JSON d'un POST a-t-il besoin dans le fetch React Native ?",
    "options": [
      "L'objet JavaScript brut directement",
      "JSON.stringify de l'objet plus un en-tête Content-Type: application/json",
      "Uniquement FormData",
      "Uniquement des paramètres de requête URL"
    ],
    "correctIndex": 1,
    "explanation": "Les corps fetch sont des chaînes ou du FormData ; les objets doivent être sérialisés manuellement avec l'en-tête défini.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue AsyncStorage de l'état en mémoire (conserver les données après la mort de l'application) ?",
    "options": [
      "Il est plus rapide que l'état",
      "Il se synchronise automatiquement avec un serveur",
      "La persistance sur le stockage de l'appareil survit à la mort du processus et au relancement",
      "Il est partagé entre applications installées par défaut"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage écrit dans un stockage durable de l'appareil, contrairement à useState qui se réinitialise à la mort du processus.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Platform.select est surtout utile pour quelles valeurs ?",
    "options": [
      "Remplacer entièrement la navigation",
      "Stocker les identifiants de plateforme",
      "Compiler du code natif",
      "De petites différences par plateforme comme ombres, padding ou étiquettes sans dupliquer les fichiers"
    ],
    "correctIndex": 3,
    "explanation": "Select gère élégamment les divergences mineures tandis que des fichiers de plateforme complets conviennent aux implémentations structurellement différentes.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Pourquoi préférer les TurboModules aux modules hérités pour les nouvelles bibliothèques ?",
    "options": [
      "Des specs typées, un chargement paresseux et des appels synchrones via JSI améliorent le démarrage et la sécurité de type",
      "Ils suppriment le besoin de code natif",
      "Ils exécutent le JavaScript dans les vues natives",
      "Ils stockent les données automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Les modules de la New Architecture évitent la sérialisation du bridge, se chargent à la demande et sont vérifiés contre des interfaces générées.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quelle est la cause de saccades du thread JS quand une analyse JSON lourde s'exécute sur un tap ?",
    "options": [
      "L'analyse JSON plante toujours le renderer",
      "L'analyse synchrone bloque les frames, rend les interactions non réactives et fait décrocher les animations",
      "L'analyse déclenche une réinitialisation de navigation",
      "Elle remplit AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Un long travail synchrone JS affame la production des frames ; morcelez, différez ou sortez le travail lourd du chemin d'interaction.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Que permet de vérifier l'inspecteur Elements ou Components dans DevTools ?",
    "options": [
      "Le code shader GPU",
      "Le contenu des paquets réseau",
      "L'arbre affiché, les props et l'origine d'un Text parasite ou d'un bug de layout",
      "Les métadonnées App Store"
    ],
    "correctIndex": 2,
    "explanation": "Inspecter l'arbre vivant ancre le débogage dans les props et la hiérarchie réels au lieu de deviner.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Que fournit expo-dev-client ?",
    "options": [
      "Uniquement la publication en production",
      "Un remplacement d'Expo Go dans tous les cas",
      "Un mode d'aperçu web uniquement",
      "Un shell de build de développement personnalisé contenant vos modules natifs avec rechargement Metro en direct"
    ],
    "correctIndex": 3,
    "explanation": "Les clients de développement combinent un binaire natif construit avec vos dépendances et des rechargements JS rapides depuis Metro.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Quelle exigence iOS/Android rend les petites zones tactiles problématiques ?",
    "options": [
      "Les recommandations de plateforme préconisent environ 44pt ; de minuscules zones échouent à l'utilisabilité et à l'accessibilité motrice",
      "Le système agrandit tout le texte sous 44pt",
      "Les lecteurs d'écran ne peuvent pas cibler de petits éléments",
      "Pressable impose automatiquement 44"
    ],
    "correctIndex": 0,
    "explanation": "Des zones confortables améliorent la précision pour tous et répondent aux recommandations d'accessibilité ; hitSlop peut étendre la zone effective.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Qu'empêche collapsable={false} sur un View sous Android ?",
    "options": [
      "Le défilement dans la vue",
      "Le renderer d'aplatir ou de retirer la vue de la hiérarchie native pour optimisation",
      "Les événements tactiles d'atteindre les enfants",
      "La peinture de la couleur d'arrière-plan"
    ],
    "correctIndex": 1,
    "explanation": "collapsable false refuse l'aplatissement de vue Android, nécessaire quand le clipping, les ombres ou la sémantique tactile reposent sur la vue native.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Comment Text gère-t-il un libellé Pressable imbriqué dans une phrase ?",
    "options": [
      "Pressable dans Text est le motif standard de lien en ligne dans le cœur RN",
      "Il devient automatiquement un hyperlien",
      "Les éléments tactiles imbriqués dans Text sont exceptionnels ; préférez des Pressable distincts stylés comme boutons",
      "Un Pressable imbriqué hérite entièrement des styles de texte"
    ],
    "correctIndex": 2,
    "explanation": "Les spans tactiles en ligne exigent des précautions ; les motifs du cœur RN placent généralement Pressable hors Text ou utilisent la gestion de liens de bibliothèques.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "tintColor sur Image affecte quel type de sources ?",
    "options": [
      "Recolore les photographies précisément",
      "Définit l'arrière-plan derrière les images transparentes",
      "Change les profils de couleur de compression",
      "Il teinte les images monochromes et les assets modèles vers la couleur"
    ],
    "correctIndex": 3,
    "explanation": "tintColor multiplie les images de style masque alpha, parfaites pour les icônes, tandis que des photos teintées sembleraient fausses.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Que font minWidth et maxHeight sur un enfant flex ?",
    "options": [
      "Bornent la taille calculée de l'enfant malgré la distribution flex",
      "Définissent des limites absolues de taille d'écran",
      "S'appliquent uniquement aux enfants Text",
      "Écrasent entièrement width et height en ignorant flex"
    ],
    "correctIndex": 0,
    "explanation": "Les contraintes min et max laissent les layouts flexibles s'adapter dans des limites raisonnables.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Styles dynamiques calculés : style={[styles.text, {color}]} où color est une prop. Pourquoi la forme tableau ?",
    "options": [
      "color doit être enregistrée pour être valide",
      "Elle compose proprement la base statique enregistrée avec une valeur d'exécution",
      "Les objets en ligne sont illégaux en RN",
      "Les tableaux trient les styles par spécificité"
    ],
    "correctIndex": 1,
    "explanation": "La composition par tableau est la façon idiomatique de mélanger des règles StyleSheet statiques et des valeurs dynamiques.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Que signifie onEndReachedThreshold={0.5} sur FlatList ?",
    "options": [
      "Charge les pages uniquement à exactement 50 pour cent des éléments",
      "Seuil de rognage de la hauteur des éléments",
      "Déclenche onEndReached quand on est à moins d'une demi-longueur visible de la fin du contenu",
      "Envoie l'événement directement au serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les unités de seuil sont des multiples de la longueur visible de la liste, déclenchant les récupérations de défilement infini légèrement avant la fin.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "CardStyleInterpolator personnalise quoi dans les transitions stack ?",
    "options": [
      "Les couleurs des éléments de liste",
      "Les icônes de la barre d'onglets",
      "Les chemins de deep link",
      "Comment les cartes s'animent pendant les transitions push/pop"
    ],
    "correctIndex": 3,
    "explanation": "Des interpolateurs personnalisés contrôlent les animations de transition entre les écrans de la stack.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "La colocalisation de l'état signifie garder l'état où ?",
    "options": [
      "Dans le composant le plus proche de son usage, relevé uniquement quand des frères doivent le partager",
      "Toujours dans un singleton global",
      "Dans AsyncStorage pour chaque champ",
      "Définitivement dans les paramètres de navigation"
    ],
    "correctIndex": 0,
    "explanation": "La colocalisation minimise le forage de props et la portée de réaffichage tout en partageant seulement aussi haut que nécessaire.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "useTransition aide surtout à quoi dans les applications React migrées vers RN ?",
    "options": [
      "Convertir les composants classes",
      "Marquer les mises à jour comme non urgentes pour que React garde l'interface courante interactive pendant les rendus lourds",
      "Récupérer les données automatiquement",
      "Persister l'état sur disque"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions priorisent les mises à jour urgentes de saisie sur le travail de rendu coûteux, réduisant les saccades lors des grosses mises à jour.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "autoCorrect={false} sur un champ de code empêche quoi ?",
    "options": [
      "L'édition manuelle entièrement",
      "L'apparition du clavier",
      "La correction automatique de plateforme de déformer codes, e-mails ou noms d'utilisateur",
      "La traduction orthographique dans les libellés"
    ],
    "correctIndex": 2,
    "explanation": "La correction automatique doit être désactivée pour les identifiants où les substitutions du dictionnaire corrompent les valeurs.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "delayPressIn sur Pressable sert à gérer quel conflit ?",
    "options": [
      "La latence réseau au tap",
      "La vitesse de fermeture du clavier",
      "L'adéquation de la durée d'animation",
      "L'arbitrage défilement contre tap, donnant à la navigation ou aux gestes parents le temps de revendiquer le toucher"
    ],
    "correctIndex": 3,
    "explanation": "Un court délai laisse les gestes de défilement gagner dès qu'un mouvement commence, évitant les pressions accidentelles de boutons.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Les fonctions d'easing dans les animations timing affectent quoi ?",
    "options": [
      "La courbe d'accélération de la progression sur la durée plutôt qu'une vitesse linéaire constante",
      "Uniquement la valeur cible finale",
      "Le nombre de répétitions",
      "La prise en charge par le native driver"
    ],
    "correctIndex": 0,
    "explanation": "Les easings façonnent la progression des valeurs interpolées dans le temps, de ease-in-out à des courbes personnalisées.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "XMLHttpRequest existe dans React Native surtout parce que ?",
    "options": [
      "fetch est indisponible sur Android",
      "Certaines bibliothèques et API héritées sont construites dessus, bien que fetch soit le défaut moderne",
      "Il est plus rapide pour le JSON dans tous les cas",
      "Les applications natives exigent XHR pour HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "XHR est fourni pour la compatibilité avec les bibliothèques attendant l'API web ; le nouveau code utilise généralement fetch.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Pourquoi AsyncStorage est-il inadapté aux gros fichiers multimédias ?",
    "options": [
      "Les médias ne peuvent pas être encodés en base64",
      "iOS plafonne les chaînes à 1 Ko",
      "Il stocke des chaînes dans une base clé-valeur non conçue pour de gros blobs binaires, causant des problèmes de mémoire et de performance",
      "Il synchronise automatiquement les médias vers iCloud"
    ],
    "correctIndex": 2,
    "explanation": "Les gros binaires appartiennent aux API de stockage système de fichiers, AsyncStorage gardant de petites métadonnées ou références.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Importer un fichier .native.js vise quel ensemble de cibles ?",
    "options": [
      "iOS uniquement",
      "Android uniquement",
      "Le rendu serveur uniquement",
      "iOS et Android à la fois, mais pas le web"
    ],
    "correctIndex": 3,
    "explanation": ".native.js est la variante mobile partagée quand le web a besoin d'un code différent.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Que définit une spec de composant natif Fabric ?",
    "options": [
      "Les props et événements d'une vue native, générés en interfaces typées de composants natifs par codegen",
      "Les routes de navigation",
      "Les règles Flexbox",
      "Les clés AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Les specs Fabric déclarent les contrats des composants pour que le code généré expose des props et événements typés à JS.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Pourquoi profiler un build release plutôt que juger les saccades uniquement en développement ?",
    "options": [
      "Les builds release désactivent la navigation",
      "Les builds de développement incluent avertissements, JS non minifié et surcharge DevTools qui faussent les temps de frame",
      "Les builds dev ne peuvent pas défiler",
      "Les profileurs ne fonctionnent que sur émulateurs en dev"
    ],
    "correctIndex": 1,
    "explanation": "Des conclusions de performance exactes exigent des builds proches de la production sans instrumentation de débogage.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Que fait LogBox.ignoreLogs avec un avertissement bruyant d'un tiers ?",
    "options": [
      "Corrige l'avertissement sous-jacent",
      "Le journalise dans l'analytique de production",
      "Supprime les avertissements correspondants de l'affichage LogBox par motif",
      "Lance une exception au lieu d'avertir"
    ],
    "correctIndex": 2,
    "explanation": "Une suppression ciblée désencombre le développement tandis que le vrai correctif doit toujours être poursuivi en amont quand c'est possible.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que résolvent les plugins de configuration Expo ?",
    "options": [
      "Remplacer le bundling Metro",
      "Écrire des modules natifs en JS",
      "Gérer l'état de navigation",
      "Modifier déclarativement les projets natifs générés pendant le prebuild sans éditer à la main ios/android"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins personnalisent manifests, plists et réglages Gradle ou Xcode de façon reproductible depuis la configuration d'application.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "aria-label dans React Native Web contre accessibilityLabel en natif : quelle relation ?",
    "options": [
      "Le RN moderne aligne les props d'accessibilité sur le nommage ARIA, accessibilityLabel reste la prop d'étiquette native",
      "Ce sont des systèmes sans rapport",
      "Le web ignore toutes les props d'accessibilité",
      "Le natif exige des étiquettes HTML"
    ],
    "correctIndex": 0,
    "explanation": "Les versions RN récentes adoptent des props aria-* mappées sur l'accessibilité de plateforme, accessibilityLabel étant l'équivalent classique.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "overflow: 'hidden' sur View sert à quel effet courant ?",
    "options": [
      "Rendre la vue défilante",
      "Rogner les enfants aux limites de la vue, par ex. les coins arrondis d'images",
      "Masquer la vue aux lecteurs d'écran",
      "Activer les ombres sur iOS"
    ],
    "correctIndex": 1,
    "explanation": "Un overflow hidden rogne les descendants à la boîte de bordure, permettant des coins masqués et des enfants absolus contenus.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Que fait ellipsizeMode='tail' par défaut quand numberOfLines tronque ?",
    "options": [
      "Centre l'ellipsis",
      "Retire les mots uniquement depuis le début",
      "Place l'ellipsis à la fin de la dernière ligne visible",
      "Aucun ellipsis n'est affiché"
    ],
    "correctIndex": 2,
    "explanation": "Tail est le mode de troncature par défaut, ajoutant … à la fin du texte visible.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Que montre loadingIndicatorSource pendant le chargement d'une Image distante ?",
    "options": [
      "Un composant spinner automatiquement",
      "La miniature basse résolution de l'image depuis le serveur",
      "Un texte alternatif",
      "Une image placeholder bundlée derrière la source distante pendant le chargement"
    ],
    "correctIndex": 3,
    "explanation": "Il reflète la sémantique de defaultSource pour les placeholders de chargement progressif.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "position: 'relative' est le défaut et compte car elle établit quoi ?",
    "options": [
      "Le bloc contenant pour les descendants en position absolue",
      "Toujours un contexte d'empilement sur Android",
      "Un positionnement fixe à l'écran",
      "Un flux de texte statique"
    ],
    "correctIndex": 0,
    "explanation": "Les parents relatifs ancrent les enfants absolus ; sans ancêtre positionné explicite, les absolus s'ancrent à la boîte positionnée la plus proche ou à l'écran.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Pourquoi des styles définis dans le corps d'un composant peuvent-ils nuire à la performance des listes ?",
    "options": [
      "Les styles deviennent automatiquement globaux",
      "StyleSheet.create se réexécute à chaque rendu, enregistrant de nouveaux objets et brisant les comparaisons memo des enfants",
      "La création en ligne plante FlatList",
      "Les définitions dans les composants sont illégales"
    ],
    "correctIndex": 1,
    "explanation": "Créer des styles à chaque rendu gaspille du travail pour chaque ligne ; un StyleSheet.create au niveau module réutilise des références stables.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "SectionList diffère de FlatList en organisant les données en quoi ?",
    "options": [
      "Des pages de taille fixe",
      "Uniquement des groupes serveur alphabétiques",
      "Des sections ordonnées chacune avec un titre et son propre tableau de données",
      "Des colonnes de grille"
    ],
    "correctIndex": 2,
    "explanation": "SectionList affiche des en-têtes de section parmi les éléments groupés, comme des contacts par lettre initiale.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "La navigation drawer convient à quel motif d'application ?",
    "options": [
      "Remplacer toutes les transitions stack",
      "Héberger la virtualisation de listes",
      "Stocker l'état d'authentification",
      "Des destinations secondaires accessibles depuis un panneau coulissant, en gardant les onglets principaux visibles"
    ],
    "correctIndex": 3,
    "explanation": "Les drawers conviennent aux sections peu fréquentes ou secondaires sans consommer l'espace permanent de la barre d'onglets.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Passer un objet item stable contre le recréer dans map : effet de performance sur les lignes mémoïsées ?",
    "options": [
      "Des références stables laissent memo sauter les lignes inchangées ; des objets recréés forcent les réaffichages",
      "Les objets recréés sont toujours plus rapides",
      "Memo ignore les identités d'objets",
      "FlatList clone les données entre rendus"
    ],
    "correctIndex": 0,
    "explanation": "La stabilité des références est la monnaie des optimisations par comparaison superficielle.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Les hooks personnalisés doivent renvoyer quoi pour être réutilisables entre écrans ?",
    "options": [
      "Uniquement des éléments JSX",
      "Des valeurs d'état et des gestionnaires encapsulant une logique partagée, appelés comme des hooks ordinaires",
      "Uniquement des poignées de modules natifs",
      "Uniquement des actions de navigation"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks personnalisés empaquettent une logique à état — abonnements, formulaires, récupération — en unités appelables réutilisables.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "textContentType sur TextInput iOS aide à quoi ?",
    "options": [
      "Les thèmes de couleur du clavier",
      "Le choix de police par champ",
      "La sémantique de remplissage automatique comme les codes à usage unique, e-mails et mots de passe depuis les stores d'identifiants système",
      "Le chiffrement enclave sécurisée"
    ],
    "correctIndex": 2,
    "explanation": "textContentType indique à iOS le type de données du champ pour que QuickType et le remplissage automatique aident correctement.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "SafeAreaView enveloppe le contenu sur un téléphone à encoche. L'inset haut vaut 47. Le haut de l'enfant commence à quel y ?",
    "options": [
      "0, SafeAreaView n'a aucun effet sur iOS",
      "47px en pixels physiques quelle que soit la densité",
      "Uniquement sous l'indicateur Home en bas",
      "47pt depuis le haut de l'écran, en évitant la zone d'encoche"
    ],
    "correctIndex": 3,
    "explanation": "SafeAreaView ajoute un padding selon les insets de l'appareil pour que le contenu évite le boîtier de capteurs et les barres système.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "<Text style={{fontSize: 10}}>small <Text style={{fontWeight: 'bold'}}>bold</Text></Text> — quels mots sont en gras ?",
    "options": [
      "Uniquement 'bold', le span imbriqué, tandis que 'small' reste normal",
      "Tout le texte, car le poids se propage dans un sens",
      "Aucun, le poids imbriqué est ignoré",
      "Une erreur, car les styles imbriqués entrent en conflit"
    ],
    "correctIndex": 0,
    "explanation": "Les styles imbriqués écrasent localement les valeurs héritées pour ce span.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Image de largeur 200 hauteur 200, aspect source 2:1, resizeMode 'cover'. Portion visible ?",
    "options": [
      "Toute l'image en letterbox avec barres haut/bas",
      "Le centre rogné horizontalement vers une portion carrée de l'image",
      "Toute l'image écrasée dans le carré",
      "Image agrandie au-delà du cadre sans rognage"
    ],
    "correctIndex": 1,
    "explanation": "cover remplit les deux dimensions et rogne le dépassement symétrique.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Parent ligne de largeur 300, alignItems 'flex-end', enfant de hauteur 40 dans un parent de 100 de haut. Position verticale de l'enfant ?",
    "options": [
      "Aligné en haut par défaut",
      "Centré verticalement",
      "Aligné en bas dans la hauteur de 100",
      "Étiré à la pleine hauteur de 100"
    ],
    "correctIndex": 2,
    "explanation": "flex-end sur l'axe transversal pousse l'élément vers le bord final.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "const st = StyleSheet.create({x:{color:'red'}}) ; utiliser st.x deux fois dans deux styles frères. Qu'est-ce qui est partagé ?",
    "options": [
      "Des copies distinctes analysées à chaque rendu",
      "Une chaîne de nom de classe CSS",
      "Un état mutable entre composants",
      "La même référence d'objet de style enregistré, créée une fois au niveau module"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create enregistre une fois ; référencer st.x le réutilise.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "FlatList onEndReached charge la page suivante ; l'utilisateur continue de défiler pendant la récupération. Contre quoi votre gestionnaire doit-il se protéger ?",
    "options": [
      "Des appels concurrents en double ajoutant deux fois la même page, donc des drapeaux de chargement doivent protéger",
      "Un appel onEndReached trop tardif pour importer",
      "La disparition du footer",
      "Des erreurs de tri dans les données"
    ],
    "correctIndex": 0,
    "explanation": "Les gestionnaires de défilement infini ont besoin de protections en cours et has-more pour éviter les pages en double et les requêtes incontrôlées.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "initialRouteName='Login' mais l'utilisateur est authentifié via un jeton stocké vérifié au démarrage. Motif typique ?",
    "options": [
      "Stocker Home dans AsyncStorage comme route",
      "Afficher une stack racine différente selon l'état d'auth, ou naviguer/réinitialiser vers Home après vérification",
      "Empiler Home sur Login en laissant l'accès retour à Login",
      "Renommer Login en Home dans le code uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les flux d'auth affichent généralement des stacks conditionnelles ou réinitialisent la navigation pour que le retour ne puisse pas revenir à Login après connexion.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Le parent passe un callback stable avec useCallback à un enfant mémoïsé ; le parent se réaffiche avec un état non lié changé. L'enfant ?",
    "options": [
      "Se réaffiche toujours car le parent a rendu",
      "Se remonte et perd son état local",
      "Saute le réaffichage si toutes ses props restent superficiellement égales, grâce au callback stable et aux valeurs inchangées",
      "Reçoit automatiquement le nouvel état du parent"
    ],
    "correctIndex": 2,
    "explanation": "La mémoïsation isole les sous-arbres dont les entrées n'ont pas changé, même quand les ancêtres se réaffichent.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "useEffect(() => { documentLikeFocus(); }, [field]) motif dans l'équivalent RN : l'effet dépend du focus d'écran via navigation. Que s'exécute-t-il quand l'écran regagne le focus avec des événements de focus ?",
    "options": [
      "useEffect sans deps s'exécute automatiquement au focus",
      "Le rendu s'exécute uniquement au focus",
      "L'état de navigation doit être dans AsyncStorage",
      "Un callback d'abonnement au focus, le nettoyage se désabonne au blur/démontage"
    ],
    "correctIndex": 3,
    "explanation": "Les effets/écouteurs de focus sont fournis par la navigation car les montages peuvent persister dans les onglets et stacks.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Champ mot de passe : secureTextEntry avec valeur en état, soumis à l'API via HTTPS. Sur l'écran de l'appareil, un observateur voit quoi ?",
    "options": [
      "Des points masqués, bien que la valeur chaîne JS elle-même soit en clair en mémoire",
      "Du texte chiffré dans la valeur du TextInput",
      "Le mot de passe brut car secureTextEntry n'affecte qu'iOS",
      "Rien, le champ est entièrement masqué"
    ],
    "correctIndex": 0,
    "explanation": "Le masquage est visuel ; la sécurité de transport et la gestion mémoire sont des préoccupations distinctes.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Un glissement doit continuer à suivre même si un ScrollView parent défile. L'approche PanResponder utilise quelle négociation ?",
    "options": [
      "Désactiver définitivement ScrollView",
      "Revendiquer le responder au début du déplacement et refuser la terminaison pour que le geste reste avec la vue de glissement",
      "L'appui long comme seul déclencheur de glissement",
      "Des événements clavier"
    ],
    "correctIndex": 1,
    "explanation": "La négociation du responder laisse les glissements personnalisés gagner sur le défilement des ancêtres quand le mouvement correspond à la direction du glissement.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Animated.ValueXY setValue({x: 10, y: 20}) pendant un pan. Animated.event mappe gestureState.dx vers x. Les styles en cours de glissement utilisent quoi ?",
    "options": [
      "Des mises à jour d'état par événement de déplacement réaffichant",
      "LayoutAnimation à chaque déplacement",
      "Le ValueXY directement dans transform translateX/translateY pour des visuels suivant le doigt",
      "Une interpolation setTimeout"
    ],
    "correctIndex": 2,
    "explanation": "Les styles pilotés par valeur se mettent à jour sans rendus React, gardant le suivi du pan fluide.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "La recherche à la frappe déclenche fetch par frappe ; les réponses reviennent dans le désordre. Stratégie correcte de contenu d'écran ?",
    "options": [
      "Toujours afficher la dernière réponse arrivée quelle que soit la requête",
      "Le debounce est interdit en RN",
      "Mettre les réponses en cache dans AsyncStorage uniquement",
      "Avorter ou ignorer les réponses périmées via des ids de requête/AbortController et un nettoyage"
    ],
    "correctIndex": 3,
    "explanation": "Les conditions de course exigent une séquence : seul le résultat de la dernière requête doit mettre à jour l'interface.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "L'application doit persister un drapeau booléen d'onboarding. La valeur AsyncStorage relue est de quel type ?",
    "options": [
      "La chaîne 'true' ou 'false' sauf sérialisation, car seules les chaînes sont stockées",
      "Le booléen true automatiquement",
      "Le nombre 1",
      "Null après relancement"
    ],
    "correctIndex": 0,
    "explanation": "Les booléens doivent être stringifiés ou analysés après lecture pour retrouver leurs types.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Le style utilise Platform.select({ios:{shadowColor:'#000'}, android:{elevation: 6}}). Sur Android, le style effectif inclut quoi ?",
    "options": [
      "shadowColor et elevation fusionnés",
      "elevation: 6, et aucun shadowColor de la branche ios",
      "shadowColor uniquement, elevation est réservé au web",
      "Une erreur, car les valeurs de select doivent être des chaînes"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select renvoie l'objet de plateforme correspondante en entier.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "La spec d'une méthode TurboModule renvoie une Promise<number>. Que fait l'appelant JS ?",
    "options": [
      "Reçoit le nombre de façon synchrone",
      "A besoin d'un callback en dernier argument",
      "Attend la promesse ; le rejet fait remonter les erreurs natives en erreurs JS",
      "Doit utiliser des constantes du bridge hérité"
    ],
    "correctIndex": 2,
    "explanation": "Les méthodes TurboModule asynchrones se raccordent aux promesses JS via des objets hôtes JSI.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Un défilement à 60 fps saccade quand des images se décodent dans des lignes FlatList. Première atténuation ?",
    "options": [
      "Augmenter initialNumToRender à tous les éléments",
      "Désactiver la virtualisation",
      "Stocker les images dans AsyncStorage",
      "Redimensionner/miniaturiser les images correctement, régler removeClippedSubviews/la fenêtre, et éviter de rendre des sources surdimensionnées"
    ],
    "correctIndex": 3,
    "explanation": "Un travail de décodage surdimensionné sur le chemin d'interface est une source classique de saccades ; le bon dimensionnement et le fenêtrage aident le plus.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Une erreur fatale Redbox affiche 'Element type is invalid'. Corriger l'import vers le composant correct et enregistrer fait quoi en dev ?",
    "options": [
      "Fast Refresh remonte avec le code corrigé et la boîte fatale disparaît",
      "L'application doit être désinstallée",
      "LogBox met l'erreur en cache pour la production",
      "Metro arrête le bundler"
    ],
    "correctIndex": 0,
    "explanation": "Les erreurs fatales persistent uniquement jusqu'à ce que le code s'exécute à nouveau avec succès sous Fast Refresh ou rechargement.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Après l'ajout d'un plugin de configuration et l'exécution du prebuild, les fichiers natifs se régénèrent. Que doivent devenir les modifications manuelles existantes dans ios/ ?",
    "options": [
      "Commitées comme source de vérité dans les projets CNG",
      "Portées dans le plugin/la configuration, car les dossiers générés sont écrasés au prochain prebuild",
      "Les éditer directement est le flux CNG recommandé",
      "Copiées dans AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "La génération native continue signifie que la source de vérité est la configuration plus les plugins, et non les dossiers générés.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "VoiceOver annonce 'button' mais aucune action pour une View tactile avec uniquement onPress. Pièce manquante ?",
    "options": [
      "Une police plus grande",
      "Un testID pour l'automatisation",
      "accessible/accessibilityRole plus un libellé pour exposer le focus et la sémantique d'activation",
      "Un libellé AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Pressable fournit la sémantique bouton ; les éléments tactiles View bruts avec onPress exigent un rôle et un libellé explicites.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "View avec collapsable={false}, style overflow hidden contenant un rayon de coin d'image. Rendu Android ?",
    "options": [
      "La vue est aplatie et les coins deviennent carrés",
      "Le toucher cesse de fonctionner par conception",
      "L'image devient automatiquement circulaire",
      "La vue native est conservée pour que le rognage et les coins arrondis soient respectés"
    ],
    "correctIndex": 3,
    "explanation": "Conserver la vue native préserve la sémantique de rognage que l'aplatissement Android abandonnerait sinon.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "<Text numberOfLines={1}>A very long headline indeed</Text> avec ellipsis en fin s'affiche comment ?",
    "options": [
      "Première ligne uniquement, terminée par … là où c'est tronqué",
      "Deux lignes qui se replient pour tenir",
      "Texte intégral réduit pour tenir sur une ligne",
      "Seuls les caractères du milieu affichés"
    ],
    "correctIndex": 0,
    "explanation": "La troncature sur une ligne avec ellipsis en fin est le motif de titre de liste.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "tintColor '#000' appliqué à une photographie en couleur. Résultat ?",
    "options": [
      "Aucun effet sur les photos",
      "Une silhouette presque noire, car la teinte multiplie via l'alpha",
      "Une conversion fidèle en niveaux de gris",
      "Seul le canal rouge retiré"
    ],
    "correctIndex": 1,
    "explanation": "Teinter des photos détruit l'information de couleur ; réservez-le aux glyphes d'icônes.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "flexShrink 1 contre le défaut 0 sur des enfants en ligne en débordement. Que change-t-il ?",
    "options": [
      "Les enfants grandissent pour remplir l'espace libre",
      "Les enfants deviennent en position absolue",
      "Les enfants peuvent rétrécir sous leur largeur intrinsèque pour tenir au lieu de déborder",
      "Le texte se replie automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Shrink permet la compression le long de l'axe principal quand le contenu dépasse l'espace du conteneur.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Un objet de styles au niveau module créé une fois : les lignes l'utilisent pour 1 000 rendus. Le recréer dans le rendu chaque fois causerait quoi pour les lignes mémoïsées ?",
    "options": [
      "Les styles cessent silencieusement de s'appliquer",
      "FlatList démonte toutes les lignes",
      "La navigation se réinitialise",
      "De nouvelles identités d'objets de style dans les props brisent l'égalité superficielle et réaffichent les lignes"
    ],
    "correctIndex": 3,
    "explanation": "La stabilité d'identité est exactement ce sur quoi repose la mémoïsation.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Données SectionList [{title:'A', data:[1,2]}] affichant l'en-tête de section A puis les éléments 1 et 2. Comportement de onEndReached ?",
    "options": [
      "C'est un FlatList sous le capot, donc les callbacks de fin de contenu s'appliquent toujours",
      "Les sections désactivent le défilement infini",
      "Les en-têtes comptent comme des éléments de données pour les indices",
      "Il charge les sections depuis le réseau automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "SectionList étend le comportement de liste virtualisée avec des en-têtes groupés.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Après connexion, reset({index: 0, routes: [{name: 'Home'}]}) remplace la stack. Le bouton retour sur Home fait quoi ?",
    "options": [
      "Revient à Login",
      "Rien, Login ne figure plus dans l'historique à dépiler",
      "Ouvre le drawer",
      "Recharge l'application"
    ],
    "correctIndex": 1,
    "explanation": "Reset réécrit l'historique, le motif standard après authentification.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Une liste triée dérivée change quand la prop d'ordre source change mais la copie d'état local ne se met pas à jour. Motif de correction correct ?",
    "options": [
      "Ajouter un timer synchronisant l'état chaque seconde",
      "Muter le tableau de prop sur place",
      "Calculer la liste triée pendant le rendu depuis la prop au lieu de la copier dans l'état",
      "Stocker la liste triée dans AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs dérivées appartiennent au calcul de rendu, et non à un état dupliqué.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "useMemo(() => expensiveFilter(items, q), [items, q]) avec q inchangé entre rendus. Comportement du filtre ?",
    "options": [
      "Se recalcule à chaque rendu quand même",
      "S'exécute uniquement après le montage",
      "Mémoïse entre différentes requêtes par la valeur de items uniquement",
      "Renvoie le tableau filtré en cache sans recalculer"
    ],
    "correctIndex": 3,
    "explanation": "La comparaison des dépendances renvoie le résultat précédent quand items et q sont inchangés.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Le clavier affiche la touche retour 'search' et onSubmitEditing exécute la requête. L'utilisateur touche Done ailleurs sans matériel. Comportement du champ ?",
    "options": [
      "Le comportement retour dépend de returnKeyType et de la plateforme ; onSubmitEditing est propre à l'action clavier",
      "Il soumet toujours l'élément formulaire comme sur le web",
      "Le focus passe automatiquement au champ suivant",
      "La valeur s'efface à l'envoi"
    ],
    "correctIndex": 0,
    "explanation": "Les formulaires natifs sont manuels : la logique d'envoi vit dans les gestionnaires que vous câblez, et non dans une soumission implicite de formulaire.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "delayLongPress={500} et l'utilisateur relâche à 300 ms. Événement d'appui long ?",
    "options": [
      "Se déclenche au relâchement quand même",
      "Ne se déclenche pas ; le maintien n'a pas atteint le seuil",
      "Se déclenche immédiatement au toucher",
      "Se convertit en double tap"
    ],
    "correctIndex": 1,
    "explanation": "L'appui long est conditionné par la durée et s'annule lors d'un relâchement anticipé.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Animation timing de 0 à 1, durée 1000 avec easing easeInOut. La valeur à 500 ms est proche de quoi ?",
    "options": [
      "Exactement 0 à cause du délai d'easing",
      "1, l'easing se termine tôt",
      "Environ 0,5, avec une progression plus lente aux deux extrémités qu'en linéaire",
      "Indéfinie, l'easing est réservé au CSS"
    ],
    "correctIndex": 2,
    "explanation": "Les courbes ease-in-out sont symétriques autour du temps médian.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Un corps de réponse JSON de 10 Mo analysé sur le thread JS pendant la navigation. Effet probable pour l'utilisateur ?",
    "options": [
      "L'analyseur s'exécute toujours nativement hors thread",
      "Les données entrent dans l'état de façon incrémentale automatiquement",
      "L'analyse JSON est instantanée quelle que soit la taille",
      "L'animation de navigation saccade ou se fige jusqu'à la fin de l'analyse"
    ],
    "correctIndex": 3,
    "explanation": "Une grosse analyse synchrone bloque le thread JS et la production des frames.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Multi-définition de préférences utilisateur puis application tuée en pleine écriture. Que garantit AsyncStorage ?",
    "options": [
      "Les opérations setItem individuelles sont l'unité ; l'atomicité multi-clés complexe n'est pas une garantie transactionnelle",
      "Toutes les écritures multiSet sont atomiques tout-ou-rien",
      "Les écritures se défont automatiquement",
      "L'application doit être réinstallée pour récupérer"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage n'est pas une base transactionnelle ; concevez pour des écritures partielles là où cela compte.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Widget.native.js plus Widget.web.js existent. Le bundling pour iOS choisit lequel ?",
    "options": [
      "Widget.web.js, car le fallback web inclut le natif",
      "Widget.native.js, iOS est une cible native",
      "Aucun, un import explicite est requis",
      "Widget.ios.js uniquement s'il existe aussi, sinon la résolution native s'applique par famille de plateforme"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre de résolution Metro inclut plateforme spécifique, puis natif, puis base.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "La prop d'événement onChange d'un composant Fabric reçoit nativeEvent.text. Source de cet objet ?",
    "options": [
      "Un abonnement AsyncStorage",
      "Un écouteur de navigation",
      "Un événement côté natif émis via l'interface de composant générée dans le callback JS",
      "Un observateur StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "Les événements Fabric traversent via des interfaces de composants hôtes générées portant des charges typées.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Une ligne mémoïsée se réaffiche encore quand l'état de la liste parente change mais que son propre élément est un nouvel objet issu d'un clone map. Correctif efficace ?",
    "options": [
      "Désactiver la virtualisation FlatList",
      "Envelopper toute la liste dans memo",
      "Appeler forceUpdate sur les lignes",
      "Mémoïser les références d'éléments dans le parent (données stables) ou passer des props primitives qui restent égales"
    ],
    "correctIndex": 3,
    "explanation": "L'identité naît à la création des données ; stabiliser les références ou les primitives restaure l'égalité superficielle.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Un avertissement se répète à chaque rendu depuis une bibliothèque. Le compteur LogBox augmente. Inspection utile est quoi ?",
    "options": [
      "Inspecter la pile de composants dans l'avertissement pour trouver le site de rendu fautif",
      "Redémarrer le téléphone",
      "Ignorer les builds release",
      "Augmenter la luminosité de l'appareil"
    ],
    "correctIndex": 0,
    "explanation": "Les piles d'avertissement identifient le composant et la source de mise à jour pendant le développement.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Le prebuild génère android/ pour un projet CNG, puis un coéquipier édite à la main android/build.gradle. Résultat du prochain prebuild pour cette modification ?",
    "options": [
      "Les modifications manuelles gagnent toujours sur la génération",
      "Écrasée/régénérée depuis la configuration et les plugins, donc la modification est perdue sauf encodage en plugin",
      "La génération fusionne les fichiers Gradle sémantiquement",
      "Un conflit Git le résout automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les projets générés sont des sorties reproductibles, et non des sources maintenues à la main, en CNG.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Un utilisateur Switch Control atterrit sur un bouton icône sans étiquette. Avec accessibilityLabel, il devient quoi ?",
    "options": [
      "Agrandi automatiquement",
      "Retiré de l'ordre de balayage",
      "Pouvant recevoir le focus et annoncé selon son rôle, sélectionnable via le balayage par commutateur",
      "Converti visuellement en texte"
    ],
    "correctIndex": 2,
    "explanation": "Les étiquettes rendent les contrôles uniquement icônes découvrables et actionnables par des entrées alternatives.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "collapsable={false} sert surtout à empêcher quelle optimisation Android ?",
    "options": [
      "Le recyclage ScrollView",
      "Le sous-échantillonnage d'images",
      "Le cache de layout de texte",
      "L'aplatissement de vues qui retire les vues natives intermédiaires visuellement transparentes"
    ],
    "correctIndex": 3,
    "explanation": "L'aplatissement peut faire tomber la sémantique de clip/ombre/toucher sur les vues intermédiaires, d'où le refus.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Span Text imbriqué avec fontSize 24 dans un parent de 14pt : alignement de baseline résultant ?",
    "options": [
      "De plus grands glyphes élèvent la hauteur de ligne pour cette ligne tout en partageant le bloc texte",
      "Le span passe automatiquement sur sa propre ligne",
      "La taille du parent écrase l'imbriqué",
      "Le span s'affiche hors du layout texte"
    ],
    "correctIndex": 0,
    "explanation": "Les spans en ligne coulent ensemble ; des tailles mixtes affectent la hauteur de la boîte de ligne.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Comment fadeDuration={0} sur une Image modifie-t-il l'apparence au chargement ?",
    "options": [
      "Désactive entièrement le chargement",
      "L'image apparaît instantanément sans fondu enchaîné une fois chargée",
      "Retire uniquement le comportement placeholder",
      "Définit la durée des frames GIF à zéro"
    ],
    "correctIndex": 1,
    "explanation": "Un fondu nul fait apparaître l'image chargée immédiatement, sans transition.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Conteneur ligne wrap de largeur 100, trois éléments de 40 de large et 10 de haut. Position y du troisième élément ?",
    "options": [
      "0, en chevauchement du premier élément",
      "100, sous le conteneur",
      "10, sur la deuxième ligne flex sous les deux premiers",
      "Masqué jusqu'au défilement"
    ],
    "correctIndex": 2,
    "explanation": "Le wrap place les éléments en débordement sur la ligne suivante, décalés de la hauteur de ligne.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "styles.card défini une fois, puis style={[styles.card, props.selected && styles.selected]}. Non sélectionné s'affiche comment ?",
    "options": [
      "Invisible, un style falsy masque la vue",
      "Le style sélectionné appliqué par défaut",
      "Erreur pour booléen dans un tableau de styles",
      "Style de carte de base uniquement, car false est ignoré dans le tableau"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées conditionnelles de tableau sont le motif standard de basculement.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "onEndReachedThreshold 0 se déclenche quand le défilement atteint quel point ?",
    "options": [
      "La toute fin du contenu, potentiellement trop tard pour un chargement fluide",
      "La moitié de la liste",
      "Le début de la liste",
      "Après un délai de timer de 0 ms"
    ],
    "correctIndex": 0,
    "explanation": "Un seuil nul attend que la fin soit visible, risquant une pause vide avant l'arrivée de la page suivante.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Une stack imbriquée dans un onglet : naviguer par nom depuis un autre onglet fait quoi avec la charge d'action ?",
    "options": [
      "Exige un routage global window",
      "La navigation descend au navigateur enfant ciblé qui possède la route",
      "Les routes n'existent qu'à la racine",
      "Les paramètres sont stockés dans AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Les actions de navigation se résolvent via la hiérarchie de navigateurs jusqu'au propriétaire de l'écran cible.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Deux compteurs frères possèdent chacun un useState. L'exigence devient d'afficher leur somme dans l'en-tête parent. Motif ?",
    "options": [
      "Lire les refs d'état des enfants depuis l'en-tête parent",
      "Synchroniser avec des timers",
      "Relever l'état au parent commun et passer valeur plus setters/callbacks vers le bas",
      "Des compteurs globaux mutables"
    ],
    "correctIndex": 2,
    "explanation": "Une interface dérivée partagée pousse l'état vers l'ancêtre commun, la règle de relever l'état.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Un hook personnalisé useOnlineStatus s'abonne dans un effet et renvoie un booléen. Le monter dans trois composants fait quoi ?",
    "options": [
      "Les trois partagent automatiquement un abonnement",
      "Il devient un singleton",
      "Les effets ne s'exécutent que dans le premier appelant",
      "Chacun monte son propre abonnement et état sauf partage via contexte/store"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks sont des instances par composant ; le partage exige de relever ou un store externe au-delà du hook lui-même.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Validation verbeuse d'un champ e-mail : onChangeText définit le texte d'erreur. Quand l'erreur s'efface-t-elle correctement ?",
    "options": [
      "Quand une saisie ultérieure rend la valeur à nouveau valide dans la même logique de gestionnaire/effet",
      "Uniquement à l'envoi, pour toujours",
      "Au blur, quelle que soit la validité",
      "Jamais pendant la frappe"
    ],
    "correctIndex": 0,
    "explanation": "Le message de validation doit suivre la valeur courante au fur et à mesure que l'utilisateur corrige.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que change la prop horizontal sur ScrollView à son axe de défilement ?",
    "options": [
      "Le défilement suit l'axe des lignes et dispose les enfants côte à côte le long de l'axe principal",
      "Elle masque uniquement l'indicateur de défilement",
      "Elle active le pull-to-refresh en haut",
      "Elle convertit le ScrollView en FlatList"
    ],
    "correctIndex": 0,
    "explanation": "Avec horizontal, le contenu défile de gauche à droite et les enfants sont disposés le long de cet axe au lieu d'être empilés verticalement.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que fait pagingEnabled sur un ScrollView horizontal ?",
    "options": [
      "Il pagine automatiquement les réponses réseau",
      "Il aligne le défilement sur des arrêts de la taille d'une page, égale à la largeur du ScrollView",
      "Il désactive le rebond aux extrémités",
      "Il précharge la page d'enfants suivante"
    ],
    "correctIndex": 1,
    "explanation": "pagingEnabled fait s'arrêter un ScrollView horizontal sur des pages distinctes, généralement une largeur d'écran à la fois, comme un pager.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Pourquoi TextInput se re-rend-il à chaque frappe dans un composant contrôlé ?",
    "options": [
      "Le clavier force un rechargement complet de l'application",
      "TextInput contourne l'état React",
      "Chaque frappe met à jour l'état, et la nouvelle valeur de la prop value est renvoyée pour l'affichage",
      "Les frappes sont stockées uniquement dans AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Dans un champ contrôlé, onChangeText met à jour l'état et la prop value le reflète, le composant se re-rend donc avec le nouveau texte.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "À quoi sert contentContainerStyle sur ScrollView ?",
    "options": [
      "Il stylise uniquement la fenêtre visible",
      "Il définit des en-têtes HTTPS pour le contenu distant",
      "Il s'applique au contenu défilant lui-même, contrairement à style sur le conteneur",
      "Il rend FlatList inutile"
    ],
    "correctIndex": 2,
    "explanation": "contentContainerStyle stylise le conteneur de contenu interne, tandis que style stylise la fenêtre défilante elle-même.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Comment maxFontSizeMultiplier sur Text limite-t-il la mise à l'échelle d'accessibilité ?",
    "options": [
      "Il plafonne la taille maximale du texte sous l'effet de la mise à l'échelle système de la police",
      "Il empêche le texte de rétrécir",
      "Il définit une taille de police minimale",
      "Il double la taille de police"
    ],
    "correctIndex": 0,
    "explanation": "maxFontSizeMultiplier plafonne la croissance du texte pilotée par le système, de sorte que les grands réglages d'accessibilité affectent moins ce texte.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Qu'apporte ImageBackground par rapport à un simple Image en positionnement absolu ?",
    "options": [
      "La mise en cache réseau automatique",
      "C'est uniquement un conteneur pour les boutons",
      "Il supprime la nécessité de dimensionner l'image",
      "Il affiche une image en arrière-plan derrière les composants enfants"
    ],
    "correctIndex": 3,
    "explanation": "ImageBackground affiche une image derrière ses enfants, de sorte que les superpositions et les libellés se placent au-dessus sans positionnement absolu manuel.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quand onScroll se déclenche-t-il par défaut sur ScrollView par rapport au défilement avec inertie ?",
    "options": [
      "Uniquement une fois, quand le défilement s'arrête",
      "En continu pendant le défilement du contenu, sous réserve de scrollEventThrottle",
      "Uniquement sur Android",
      "Uniquement à l'ouverture du clavier"
    ],
    "correctIndex": 1,
    "explanation": "onScroll signale la position de défilement pendant le défilement ; scrollEventThrottle contrôle la fréquence de remise de ces événements.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Que contrôle scrollEventThrottle={16} sur ScrollView ?",
    "options": [
      "La vitesse de défilement maximale",
      "Le nombre d'éléments affichés",
      "La fréquence d'envoi des événements onScroll, environ toutes les 16 ms",
      "La fréquence des requêtes réseau"
    ],
    "correctIndex": 2,
    "explanation": "scrollEventThrottle limite la fréquence de onScroll ; des valeurs plus faibles donnent des mises à jour plus fréquentes à un coût plus élevé.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Pourquoi utilise-t-on elevation sur Android plutôt que les seules props d'ombre ?",
    "options": [
      "Elle dessine l'ombre Material sur Android, où les props d'ombre iOS ne s'appliquent pas",
      "Elle remplace AsyncStorage",
      "Elle active l'accélération matérielle pour le texte",
      "Elle définit l'ordre z des navigateurs"
    ],
    "correctIndex": 0,
    "explanation": "Android utilise elevation pour les ombres portées, tandis que les props d'ombre iOS y sont ignorées.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que configurent shadowColor, shadowOffset, shadowOpacity et shadowRadius sur iOS ?",
    "options": [
      "Les niveaux d'elevation Android",
      "Le flou et le décalage d'une ombre portée iOS",
      "L'ombre de texte dans TextInput",
      "Le rayon de bordure des images"
    ],
    "correctIndex": 1,
    "explanation": "Ces props décrivent une ombre iOS ; Android s'appuie plutôt sur elevation.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que fait la propriété de style gap dans un conteneur flex ?",
    "options": [
      "Elle ajoute un espacement entre les éléments le long des axes principal et transversal selon les props gap/rowGap/columnGap",
      "Elle crée uniquement des marges autour du conteneur",
      "Elle désactive le retour à la ligne flex",
      "Elle définit le padding de défilement"
    ],
    "correctIndex": 0,
    "explanation": "gap, rowGap et columnGap insèrent un espacement cohérent entre les éléments flex sans marges par élément.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que garantit aspectRatio dans un style pour un View ou une Image ?",
    "options": [
      "La largeur divisée par la hauteur reste au rapport donné quand une dimension est définie",
      "Le rapport d'aspect de la réponse fetch",
      "La rotation de l'écran est verrouillée",
      "Le texte s'adapte par mise à l'échelle"
    ],
    "correctIndex": 0,
    "explanation": "aspectRatio relie largeur et hauteur, permettant de déduire l'une de l'autre dimension tout en préservant les proportions.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "images"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Comment transform: [{translateX: 10}, {scale: 2}] affecte-t-il un composant ?",
    "options": [
      "Il modifie la taille de mise en page dans les calculs flex",
      "Il applique les transformations dans l'ordre sans changer les bornes de mise en page",
      "Il fait défiler le ScrollView parent",
      "Il fixe le composant à l'écran"
    ],
    "correctIndex": 1,
    "explanation": "Les transformations sont visuelles, appliquées dans l'ordre du tableau, et ne modifient pas l'encombrement de mise en page de l'élément.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "À quoi sert pointerEvents=\"box-none\" sur un conteneur ?",
    "options": [
      "Il désactive toutes les touches dans le sous-arbre",
      "Le conteneur lui-même ne reçoit pas les touches, mais ses enfants le peuvent encore",
      "Il bloque uniquement le défilement",
      "Il convertit les touches en événements de souris"
    ],
    "correctIndex": 1,
    "explanation": "box-none laisse les touches traverser la surface du conteneur lui-même tandis que les enfants restent tactiles.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Pourquoi renderItem d'un FlatList ne devrait-il pas être une fonction anonyme en ligne recréée à chaque rendu sur de très grandes listes ?",
    "options": [
      "Elle casse keyExtractor",
      "Elle force un rechargement de l'application",
      "Une nouvelle identité de fonction réduit la mémoïsation à néant et peut faire se re-rendre toutes les lignes",
      "Elle désactive totalement la virtualisation"
    ],
    "correctIndex": 2,
    "explanation": "Des props renderItem recréées changent d'identité à chaque rendu, ce qui sape React.memo sur les lignes et ajoute du travail.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Que déclenche extraData sur FlatList lorsqu'il change ?",
    "options": [
      "Un re-rendu des lignes visibles même si data n'a pas changé",
      "Un nouveau chargement réseau",
      "Un remontage du navigateur",
      "La purge d'AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "extraData est une dépendance manuelle : la modifier force FlatList à re-rendre les lignes, par exemple quand la sélection vit hors de data.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que signale onViewableItemsChanged sur FlatList ?",
    "options": [
      "Les éléments qui entrent dans la fenêtre visible ou en sortent",
      "Les échecs de chargement d'images",
      "Les changements de hauteur du clavier",
      "Les changements d'état du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Elle signale quels éléments deviennent visibles ou cessent de l'être, utile pour la lecture automatique, l'analytique ou la surbrillance de la ligne active.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quand maintainVisibleContentPosition est-il utile sur FlatList ?",
    "options": [
      "Quand de nouveaux éléments sont préfixés et que la position de défilement actuelle doit rester ancrée",
      "Pour le redimensionnement d'images",
      "Pour désactiver le pull-to-refresh",
      "Pour mettre les réponses en cache"
    ],
    "correctIndex": 0,
    "explanation": "Elle garde stable le contenu précédemment visible quand les données changent au-dessus, comme lors du préfixage de nouveaux messages.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Qu'apporte un navigateur à pile natif par rapport au navigateur à pile JS ?",
    "options": [
      "Il utilise les transitions et gestes natifs de la plateforme via du code natif",
      "Il supprime le besoin de NavigationContainer",
      "Il stocke les routes dans AsyncStorage",
      "Il fonctionne uniquement sur le web"
    ],
    "correctIndex": 0,
    "explanation": "La pile native délègue transitions et gestes aux primitives de la plateforme, pour un comportement plus proche du natif.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Que fait navigation.replace(name) différemment de navigate ?",
    "options": [
      "Il empile un autre écran",
      "Il revient en haut de la pile",
      "Il remplace l'écran courant par le nouvel écran sans l'ajouter à la pile de retour de la même manière",
      "Il efface tout l'état stocké"
    ],
    "correctIndex": 2,
    "explanation": "replace remplace la route courante au lieu d'empiler, de sorte que retour ne ramène pas à l'écran remplacé.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que fait useFocusEffect dans React Navigation ?",
    "options": [
      "Exécute un effet quand l'écran est focalisé et nettoie au blur ou au démontage",
      "Focalise automatiquement un TextInput",
      "Mémoïse une valeur au focus",
      "Ouvre le clavier"
    ],
    "correctIndex": 0,
    "explanation": "useFocusEffect exécute son callback tant que l'écran est focalisé, contrairement à useEffect qui est lié au montage.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Pourquoi les paramètres de route peuvent-ils être périmés dans un écran s'ils ne sont lus que dans l'initialiseur de useState ?",
    "options": [
      "Les paramètres ne sont pas un état réactif que l'écran relit lors des changements de navigation sauf s'il s'abonne aux mises à jour de la route",
      "Les paramètres sont stockés dans AsyncStorage",
      "La navigation bloque les re-rendus",
      "useState force un rechargement"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres de route changent au cours de la vie de l'écran, donc les lire une seule fois dans l'état fait manquer les mises à jour ultérieures.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un composant qui affiche des enfants reçus via les props doit éviter de supposer ?",
    "options": [
      "Que les enfants sont toujours des chaînes",
      "Que l'identité des enfants est stable entre les rendus sans soin de mémoïsation",
      "Que les props sont stockées sur disque",
      "Que les enfants peuvent être mutés librement"
    ],
    "correctIndex": 1,
    "explanation": "Les éléments enfants sont recréés par les parents sauf mémoïsation, donc l'optimisation basée sur l'identité doit en tenir compte.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une fermeture périmée (stale closure) dans un callback useEffect ?",
    "options": [
      "Un effet qui lit une variable d'un rendu antérieur parce qu'elle n'était pas dans le tableau des dépendances",
      "Un cache d'images périmées",
      "Une route de navigation expirée",
      "Un style qui a été aplati"
    ],
    "correctIndex": 0,
    "explanation": "Si une dépendance est omise, la fermeture de l'effet conserve la valeur du rendu de sa création.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Que permet useImperativeHandle de faire à un parent avec une ref d'enfant ?",
    "options": [
      "Exposer uniquement des méthodes ou valeurs impératives choisies au parent",
      "Muter directement l'état de l'enfant",
      "Remplacer useState",
      "Persister l'état de l'enfant"
    ],
    "correctIndex": 0,
    "explanation": "useImperativeHandle personnalise ce à quoi pointe une ref, en exposant une API étroite plutôt que l'instance entière.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "core-components"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que permet forwardRef dans d'anciens patrons de composants React Native ?",
    "options": [
      "Le stockage persistant des refs",
      "La virtualisation automatique de FlatList",
      "Il n'était que pour les composants de classe",
      "Passer une ref du parent à un composant fonction enfant"
    ],
    "correctIndex": 3,
    "explanation": "forwardRef transmet une ref à travers un composant fonction, couramment pour focaliser un TextInput sous-jacent.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Pourquoi les hooks ne doivent-ils pas être appelés dans des boucles ou des fonctions imbriquées ?",
    "options": [
      "Ils s'exécuteraient dans un autre thread",
      "Ils ne tournent que sur iOS",
      "Cela casse l'ordre d'appel cohérent sur lequel les hooks s'appuient entre les rendus",
      "Cela désactive Hermes"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks doivent s'exécuter dans le même ordre à chaque rendu ; des appels conditionnels ou en boucle changent cet ordre et corrompent l'état.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Qu'apporte Context que le prop drilling n'apporte pas ?",
    "options": [
      "La persistance automatique",
      "Les consommateurs lisent la valeur du provider le plus proche sans props intermédiaires",
      "Le rendu GPU",
      "L'accès aux modules natifs"
    ],
    "correctIndex": 1,
    "explanation": "Context permet aux descendants de consommer directement la valeur d'un provider au lieu de la faire passer par chaque couche.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Pourquoi l'objet valeur d'un Provider de Context devrait-il être mémoïsé dans un parent qui se rend fréquemment ?",
    "options": [
      "Pour empêcher un plantage sur Android",
      "Pour le stocker dans AsyncStorage",
      "Parce qu'une nouvelle identité d'objet fait se re-rendre tous les consommateurs même si les champs sont inchangés",
      "Parce que les providers ne peuvent pas contenir d'objets"
    ],
    "correctIndex": 2,
    "explanation": "Context compare par identité, donc recréer l'objet valeur à chaque rendu re-rend chaque consommateur.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que change blurOnSubmit={false} sur un TextInput multiligne ?",
    "options": [
      "Il garde le focus et insère un saut de ligne au lieu d'envoyer",
      "Il perd le focus immédiatement",
      "Il désactive le clavier",
      "Il efface le texte"
    ],
    "correctIndex": 0,
    "explanation": "Pour les champs multilignes, blurOnSubmit à false garde le focus afin que Retour insère un saut de ligne plutôt que de terminer l'édition.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Que montre clearButtonMode sur TextInput ?",
    "options": [
      "Un bouton d'effacement (x) dans le champ sur iOS pendant l'édition",
      "Un bouton pour effacer AsyncStorage",
      "Un bouton d'envoi",
      "Un interrupteur d'affichage du mot de passe"
    ],
    "correctIndex": 0,
    "explanation": "clearButtonMode affiche un bouton d'effacement dans le champ sur iOS quand il y a du texte et que les conditions d'édition le permettent.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Que fait enablesReturnKeyAutomatically sur TextInput ?",
    "options": [
      "Il envoie automatiquement les formulaires",
      "Il ramène le focus au premier champ",
      "Il met automatiquement Retour en majuscule",
      "Il désactive la touche retour tant qu'il n'y a pas de texte à envoyer"
    ],
    "correctIndex": 3,
    "explanation": "La touche retour reste désactivée tant qu'il n'y a pas de texte, ce qui empêche les envois vides depuis le clavier.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "À quoi textContentType=\"emailAddress\" aide-t-il iOS pour un TextInput ?",
    "options": [
      "À chiffrer la valeur",
      "À proposer le remplissage automatique et le clavier/indices de contenu adaptés aux e-mails",
      "À valider le domaine",
      "À le stocker en sécurité"
    ],
    "correctIndex": 1,
    "explanation": "textContentType indique à iOS le type sémantique, ce qui active les suggestions de remplissage automatique et un comportement de clavier adapté.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "À quoi sert android_ripple sur Pressable ?",
    "options": [
      "L'animation d'ondulation derrière les listes défilantes",
      "L'effet d'arrière-plan d'état pressé en ripple Android",
      "Une superposition d'image en ripple",
      "Il vibre à l'appui"
    ],
    "correctIndex": 1,
    "explanation": "android_ripple dessine l'effet ripple Material en premier plan/arrière-plan lors des appuis Android.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Après quoi onLongPress sur Pressable se déclenche-t-il ?",
    "options": [
      "Immédiatement à l'appui",
      "Uniquement au relâchement",
      "Après la durée delayLongPress tout en restant appuyé",
      "Après l'arrêt du défilement"
    ],
    "correctIndex": 2,
    "explanation": "L'appui long se déclenche une fois l'appui maintenu pendant delayLongPress ms sans relâchement.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Pourquoi delayPressIn est-il utile quand un Pressable est dans un ScrollView ?",
    "options": [
      "Il attend brièvement pour qu'un geste de défilement puisse l'emporter avant que press-in se déclenche",
      "Il regroupe les appels réseau",
      "Il retarde le rendu",
      "Il empêche les libellés d'accessibilité"
    ],
    "correctIndex": 0,
    "explanation": "Retarder press-in laisse la négociation du défilement annuler les taps qui sont en réalité des défilements.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Que fait Animated.sequence avec plusieurs animations ?",
    "options": [
      "Il les exécute en parallèle",
      "Il annule toutes sauf la dernière",
      "Il démarre chacune seulement après la fin de la précédente",
      "Il les répète indéfiniment"
    ],
    "correctIndex": 2,
    "explanation": "sequence enchaîne les animations de sorte que chacune démarre à la fin de la précédente.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "En quoi Animated.parallel diffère-t-il de sequence ?",
    "options": [
      "Il exécute toutes les animations données en même temps",
      "Il inverse le sens",
      "Il n'anime que l'opacité",
      "Il exige le pilote natif"
    ],
    "correctIndex": 0,
    "explanation": "parallel démarre les animations ensemble plutôt qu'une après l'autre.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Que fait extrapolation: 'clamp' dans une interpolation ?",
    "options": [
      "Elle étend les valeurs au-delà de la plage de sortie",
      "Elle arrête l'animation",
      "Elle borne la sortie aux extrémités d'outputRange quand l'entrée dépasse inputRange",
      "Elle fait un bouclage"
    ],
    "correctIndex": 2,
    "explanation": "Clamp fige la sortie aux extrémités au lieu d'extrapoler linéairement au-delà ; c'est le comportement par défaut.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que modélise Animated.decay ?",
    "options": [
      "La disparition progressive d'une image dans le temps",
      "Une valeur qui décélère selon une vélocité, comme un lancer",
      "Le dépassement élastique d'un ressort",
      "L'animation de mise en page au montage"
    ],
    "correctIndex": 1,
    "explanation": "decay anime une valeur avec une vélocité qui ralentit naturellement, imitant la quantité de mouvement.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Pourquoi useNativeDriver ne peut-il pas animer width, height, margin ou padding ?",
    "options": [
      "Ces propriétés exigent des passes de mise en page coordonnées entre les threads JS/UI ; le pilote natif prend en charge les transformations et l'opacité",
      "Le pilote natif fonctionne uniquement sur iOS",
      "Width n'est pas une valeur numérique",
      "Il exige Hermes"
    ],
    "correctIndex": 0,
    "explanation": "Le pilote natif s'exécute hors du thread JS et ne prend en charge que des propriétés comme transform et opacity, pas celles qui affectent la mise en page.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait LayoutAnimation.configureNext avant un changement de mise en page ?",
    "options": [
      "Il programme l'animation du prochain changement de mise en page avec la configuration donnée",
      "Il fige l'interface",
      "Il navigue vers l'écran suivant",
      "Il précharge les images"
    ],
    "correctIndex": 0,
    "explanation": "configureNext déclare comment le changement de mise en page à venir doit être animé ; le changement suit sous forme de mise à jour d'état.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que permet FormData à fetch d'envoyer dans React Native ?",
    "options": [
      "Uniquement des corps JSON",
      "Des données de formulaire multipart, y compris des fichiers, pour les envois",
      "Des abonnements GraphQL",
      "Des requêtes sans corps avec en-têtes uniquement"
    ],
    "correctIndex": 1,
    "explanation": "FormData construit des corps multipart afin que fetch puisse envoyer des fichiers avec des champs.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Pourquoi définir explicitement l'en-tête Content-Type quand on envoie du JSON avec fetch ?",
    "options": [
      "Fetch utiliserait sinon par défaut un type de contenu de formulaire que les serveurs peuvent mal interpréter",
      "React Native le supprime",
      "Il est requis pour les GET",
      "Il active la mise en cache"
    ],
    "correctIndex": 0,
    "explanation": "Envoyer un JSON.stringify sans application/json peut faire rejeter ou mal analyser le corps par les serveurs.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Que fait AsyncStorage.multiSet ?",
    "options": [
      "Il connecte plusieurs backends de stockage",
      "Il écrit plusieurs paires clé-valeur en un seul appel",
      "Il renvoie toutes les clés",
      "Il fusionne uniquement les clés en double"
    ],
    "correctIndex": 1,
    "explanation": "multiSet stocke plusieurs clés à la fois, ce qui réduit les allers-retours par rapport à des appels setItem individuels.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que renvoie AsyncStorage.getAllKeys() ?",
    "options": [
      "Toutes les clés actuellement stockées, sous forme de tableau de chaînes",
      "Chaque valeur du stockage",
      "Uniquement les clés utilisateur",
      "Une promesse d'effacer le stockage"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys se résout en la liste des clés stockées, utile pour l'énumération et le nettoyage.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Pourquoi les valeurs AsyncStorage sont-elles toujours des chaînes ?",
    "options": [
      "Le pont stocke du texte ; les objets doivent être JSON.stringify-és par l'application",
      "AsyncStorage est chiffré",
      "C'est une base de données JSON",
      "Les clés sont des nombres"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage stocke des valeurs chaînes, donc les données structurées exigent une sérialisation avant l'enregistrement et une analyse à la lecture.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que recalcule useWindowDimensions quand l'appareil pivote ?",
    "options": [
      "Uniquement l'état de navigation",
      "Il se re-rend avec une largeur/hauteur mises à jour afin que les mises en page puissent s'adapter",
      "Il recharge le bundle JS",
      "Il efface les styles"
    ],
    "correctIndex": 1,
    "explanation": "Il s'abonne aux changements de dimensions et se re-rend à la rotation ou au redimensionnement, contrairement à un appel ponctuel à Dimensions.get.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que signale PixelRatio.getFontScale() ?",
    "options": [
      "La luminosité de l'écran",
      "La densité de pixels de l'appareil pour les images",
      "Le réglage d'échelle de police de l'utilisateur sous forme de multiplicateur",
      "Le modèle de GPU"
    ],
    "correctIndex": 2,
    "explanation": "getFontScale renvoie le facteur de mise à l'échelle système de la police, pertinent quand on dimensionne le texte manuellement.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Que capture un Error Boundary dans React Native pendant le rendu ?",
    "options": [
      "Les délais réseau",
      "Les erreurs AsyncStorage",
      "Les bugs du code natif",
      "Les erreurs de rendu dans son sous-arbre, permettant une interface de secours au lieu d'un écran blanc"
    ],
    "correctIndex": 3,
    "explanation": "Un Error Boundary de classe capture les erreurs de phase de rendu en dessous de lui et peut afficher une interface de secours pendant que l'application reste active.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "<ScrollView horizontal pagingEnabled> contient trois pages de 360 de large. L'utilisateur balaye un peu. Que se passe-t-il au relâchement ?",
    "options": [
      "Il s'arrête définitivement au milieu d'une page",
      "Il revient à la première page",
      "Il boucle vers la dernière page",
      "Il s'aligne sur la limite de page complète la plus proche"
    ],
    "correctIndex": 3,
    "explanation": "pagingEnabled aligne la position de repos sur une limite de page dérivée de la largeur du ScrollView.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "onScroll journalise e.nativeEvent.contentOffset.x sur un ScrollView vertical. Après un défilement de 200pt vers le bas, la valeur est ?",
    "options": [
      "x vaut 200",
      "x reste inchangé près de 0 ; y vaut environ 200",
      "Elle lève une exception",
      "x égale la hauteur de page"
    ],
    "correctIndex": 1,
    "explanation": "Le défilement vertical modifie contentOffset.y ; x ne change que pour le défilement horizontal.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "<TextInput value={v} onChangeText={setV} /> démarre avec v='ab'. L'utilisateur tape 'c'. Qu'est-ce qui s'affiche dans le champ ?",
    "options": [
      "'abc', parce que setV('abc') alimente la prop value",
      "'c' uniquement",
      "Rien avant l'envoi",
      "'ab' parce que les modifications directes sont ignorées"
    ],
    "correctIndex": 0,
    "explanation": "La boucle contrôlée stocke 'abc' et le renvoie comme value, le champ affiche donc la chaîne complète.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "contentContainerStyle={{padding: 16}} est défini sur un ScrollView avec style={{flex: 1}}. Qu'est-ce qui est paddé ?",
    "options": [
      "Uniquement la fenêtre externe",
      "Le cadre de l'écran du téléphone",
      "Rien, c'est ignoré",
      "Les bords internes du contenu défilant"
    ],
    "correctIndex": 3,
    "explanation": "contentContainerStyle ajoute du padding à l'intérieur du contenu défilant, de sorte que les premiers/derniers éléments ont un retrait pendant le défilement.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "<Text maxFontSizeMultiplier={1.2}>Hi</Text> a une fontSize de 10 et l'utilisateur règle l'échelle de police système à 2. La taille effective est d'environ ?",
    "options": [
      "20, sans plafond",
      "10x2x2 = 40",
      "Elle devient illisible et se masque",
      "12, plafonnée à 1,2 fois la taille du style"
    ],
    "correctIndex": 3,
    "explanation": "Le multiplicateur plafonne la croissance à 1,2x la taille de base, l'emportant sur la plus grande échelle système.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "<ImageBackground source={img} style={{flex:1}}><Text>Label</Text></ImageBackground> affiche quoi ?",
    "options": [
      "Label par-dessus l'image de fond",
      "L'image uniquement, enfants ignorés",
      "Le texte derrière l'image, masqué",
      "Un plantage parce que les enfants ne sont pas pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "ImageBackground dessine l'image derrière ses enfants, le libellé apparaît donc au-dessus.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "scrollEventThrottle={1} sur un ScrollView occupé avec un setState dans onScroll. Résultat probable ?",
    "options": [
      "Moins d'événements, défilement plus fluide",
      "Cela désactive onScroll",
      "Un événement par frame, donc des setState fréquents peuvent saccader le défilement",
      "Il applique automatiquement un debounce"
    ],
    "correctIndex": 2,
    "explanation": "Un throttle à 1 remet un événement par frame ; les gestionnaires lourds s'exécutent alors constamment pendant le défilement.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Le style a shadowOpacity 0.5 et elevation 0 sur Android. Quelle ombre s'affiche sur Android ?",
    "options": [
      "L'ombre complète à la iOS",
      "Aucune ombre d'elevation visible, car Android ignore les props d'ombre iOS et elevation vaut 0",
      "Une ombre rouge",
      "Cela fait planter le rendu"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu Android utilise elevation ; les props d'ombre iOS n'y ont aucun effet.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Un conteneur ligne de largeur 320 avec gap: 10 et trois enfants de 100 de large. La largeur totale occupée est de ?",
    "options": [
      "300",
      "310",
      "330",
      "320 exactement sans marge"
    ],
    "correctIndex": 3,
    "explanation": "Trois enfants de 100 de large plus deux gaps de 10 égalent 320 ; gap ajoute de l'espace uniquement entre les éléments.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Une boîte a une largeur de 80 et aspectRatio 2. Quelle hauteur la mise en page utilise-t-elle ?",
    "options": [
      "160",
      "80",
      "40, car hauteur = largeur / ratio",
      "Non définie, donc elle s'effondre"
    ],
    "correctIndex": 2,
    "explanation": "aspectRatio vaut largeur/hauteur, donc la hauteur se déduit : 80/2 = 40.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "transform: [{scale: 2}] sur une boîte de 50x50 dans une ligne. Que change-t-il pour la mise en page des frères ?",
    "options": [
      "Les frères s'écartent de 50pt",
      "La boîte double visuellement mais son encombrement reste 50x50",
      "La hauteur de la ligne double",
      "La boîte est rognée à 100x100 dans la mise en page"
    ],
    "correctIndex": 1,
    "explanation": "Les transformations sont uniquement visuelles ; la mise en page flex conserve les bornes d'origine 50x50.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Un View plein écran a pointerEvents=\"none\" enveloppant un Button. Taper là où se trouve le bouton fait quoi ?",
    "options": [
      "Appuie sur le bouton",
      "Montre uniquement une ondulation",
      "Rien sur le bouton ; la touche traverse tout le sous-arbre vers les éléments en dessous",
      "Plante sur Android"
    ],
    "correctIndex": 2,
    "explanation": "pointerEvents none rend tout le sous-arbre transparent aux touches.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Les données du FlatList ajoutent un élément à la fin ; les lignes inchangées sont mémoïsées. Quelles lignes se re-rendent ?",
    "options": [
      "Toutes les lignes à chaque fois",
      "Uniquement la nouvelle ligne (plus celles dont les props ont changé)",
      "Aucune ligne, FlatList ne se met jamais à jour",
      "Uniquement la première ligne"
    ],
    "correctIndex": 1,
    "explanation": "Avec des clés stables et des lignes mémoïsées, les changements incrémentaux de données ne re-rendent que les lignes affectées.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Le parent bascule un selectedId hors des données du FlatList et définit extraData={selectedId}. Taper une ligne ensuite ?",
    "options": [
      "Les lignes visibles se re-rendent pour que le style de sélection puisse se mettre à jour",
      "La liste se remonte et perd le défilement",
      "Les données sont réécrites sur disque",
      "keyExtractor est ignoré"
    ],
    "correctIndex": 0,
    "explanation": "extraData signale à FlatList qu'un état externe a changé, forçant les lignes à se re-rendre avec la nouvelle sélection.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "onViewableItemsChanged se déclenche avec viewableItems [index 2]. Votre gestionnaire stocke l'index actif. Résultat ?",
    "options": [
      "L'index actif devient 2 pour une logique comme la lecture automatique",
      "Il défile automatiquement vers l'index 2",
      "Il supprime les autres éléments",
      "Il ne se déclenche qu'au montage"
    ],
    "correctIndex": 0,
    "explanation": "Le callback signale les indices nouvellement visibles ; agir dessus relève de votre gestionnaire.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "De nouveaux messages de chat sont préfixés à un FlatList avec maintainVisibleContentPosition. Expérience utilisateur attendue ?",
    "options": [
      "Le défilement saute tout en haut",
      "Les messages visibles restent en place au lieu de sauter",
      "Les messages se chargent depuis le réseau",
      "Les hauteurs de lignes deviennent nulles"
    ],
    "correctIndex": 1,
    "explanation": "La liste préserve l'ancre visible quand du contenu est ajouté au-dessus d'elle.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "createNativeStackNavigator est importé mais NavigationContainer est omis. Qu'est-ce qui se casse ?",
    "options": [
      "Rien ; le conteneur est optionnel",
      "L'application compile mais l'état de navigation n'a pas de propriétaire, donc les écrans ne s'affichent/naviguent pas correctement",
      "Uniquement les liens profonds se cassent",
      "Les images cessent de se charger"
    ],
    "correctIndex": 1,
    "explanation": "NavigationContainer possède l'état de navigation et le contexte ; un navigateur sans lui ne peut pas fonctionner.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Depuis l'écran A, navigation.replace('B') s'exécute. Appuyer ensuite sur retour va où ?",
    "options": [
      "Retour à A",
      "Cela recharge l'application",
      "À la route précédente avant A, car B a remplacé A dans la pile",
      "Cela rouvre B"
    ],
    "correctIndex": 2,
    "explanation": "replace remplace la route du sommet, donc A disparaît de l'historique.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "useFocusEffect(() => { fetchData(); return () => cancel(); }, []) sur un écran d'onglet. Changer d'onglet fait quoi ?",
    "options": [
      "Le nettoyage s'exécute quand l'écran perd le focus",
      "Le chargement se relance à chaque rendu",
      "L'écran se démonte immédiatement",
      "Cela navigue vers un autre onglet"
    ],
    "correctIndex": 0,
    "explanation": "Les effets de focus se nettoient au blur, ce qui les rend idéaux pour des abonnements ou chargements liés au focus.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "L'écran Details stocke route.params.id dans useState une fois. L'application navigue Details(id=1) puis Details(id=2). L'écran affiche ?",
    "options": [
      "L'id 2 automatiquement",
      "Il plante",
      "Rien ; les params sont des getters",
      "L'id 1 tant que vous ne relisez pas route.params aux rendus suivants ou ne dérivez pas correctement l'état"
    ],
    "correctIndex": 3,
    "explanation": "L'état initial a capturé l'id 1 ; les changements ultérieurs de paramètres doivent être lus de façon réactive, pas copiés une fois.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Un parent se re-rend et passe à chaque fois le même objet d'éléments enfants à un enfant mémoïsé. L'enfant ?",
    "options": [
      "Se re-rend toujours parce que les enfants sont nouveaux",
      "C'est un comportement indéfini",
      "Évite le re-rendu si toutes les props, y compris children, gardent leur identité",
      "Se monte deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Memo compare les props par identité ; un élément children identique préserve le court-circuit.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "useEffect(() => { setInterval(() => setTick(t => t+1), 1000); }, []) sans nettoyage, le composant se démonte. Que se passe-t-il ?",
    "options": [
      "L'intervalle continue de se déclencher et de mettre à jour un composant démonté, ce qui fuit du travail",
      "React l'efface automatiquement",
      "Le timer est stocké dans AsyncStorage",
      "L'écran reste monté"
    ],
    "correctIndex": 0,
    "explanation": "Sans nettoyage renvoyé, l'abonnement survit au composant et continue de se déclencher.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "ref={inputRef} est transmis avec useImperativeHandle pour exposer focus(). Le parent appelle ref.current.focus(). Qu'est-ce qui s'exécute ?",
    "options": [
      "Le setter d'état de l'enfant",
      "La méthode focus exposée sur le champ sous-jacent",
      "Une action de navigation",
      "AsyncStorage getItem"
    ],
    "correctIndex": 1,
    "explanation": "La poignée expose uniquement focus(), que le parent invoque via la ref.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Un hook appelle useState dans if (ready) et ready est false d'abord, true ensuite. Résultat au rendu du basculement ?",
    "options": [
      "Cela fonctionne en silence",
      "Seul l'état se réinitialise",
      "React lève une erreur car l'ordre des hooks a changé entre les rendus",
      "Il déplace automatiquement le hook en haut"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks conditionnels changent l'ordre d'appel, ce que React détecte et rejette par une erreur.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ThemeContext.Provider value={{dark}} est recréé à chaque rendu du parent. Les consommateurs subissent ?",
    "options": [
      "Aucun re-rendu jamais",
      "Un re-rendu à chaque rendu du provider car l'identité de value a changé",
      "Ils lisent un AsyncStorage périmé",
      "Ils se démontent"
    ],
    "correctIndex": 1,
    "explanation": "Les consommateurs se re-rendent quand l'identité de l'objet valeur change, même si dark est inchangé.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "TextInput multiligne avec blurOnSubmit={false} : appuyer sur Retour fait quoi ?",
    "options": [
      "Envoie et perd le focus",
      "Efface le texte",
      "Ouvre l'écran suivant",
      "Insère un saut de ligne et garde le focus"
    ],
    "correctIndex": 3,
    "explanation": "Avec blurOnSubmit à false, Retour insère un saut de ligne dans les champs multilignes au lieu de terminer l'édition.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "TextInput clearButtonMode=\"while-editing\" avec du texte présent sur iOS. Qu'est-ce qui apparaît ?",
    "options": [
      "Un bouton d'effacement dans le champ pendant l'édition",
      "Une flèche d'envoi",
      "Un spinner",
      "Rien, c'est réservé à Android"
    ],
    "correctIndex": 0,
    "explanation": "while-editing affiche le bouton d'effacement (x) sur iOS quand le champ contient du contenu.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "enablesReturnKeyAutomatically sur un champ e-mail avec un texte vide. La touche retour est ?",
    "options": [
      "Toujours activée",
      "Activée uniquement après la saisie de texte",
      "Supprimée du clavier",
      "Elle envoie quand même"
    ],
    "correctIndex": 1,
    "explanation": "La touche retour est désactivée tant que le champ est vide, puis s'active dès qu'il y a du texte.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "textContentType=\"oneTimeCode\" sur un champ de code SMS. iOS propose quoi ?",
    "options": [
      "Un coffre de mots de passe",
      "Un scanner caméra",
      "Le remplissage automatique du code reçu",
      "Il chiffre le code"
    ],
    "correctIndex": 2,
    "explanation": "Le type one-time-code permet à iOS de suggérer le remplissage automatique du code SMS dans le champ.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Pressable android_ripple={{color:'#ccc'}} est appuyé sur Android. Qu'est-ce qui se voit ?",
    "options": [
      "Un flash bleu uniquement",
      "Une ondulation native se répand depuis le point de touche",
      "L'écran vibre",
      "Cela ouvre le menu Dev"
    ],
    "correctIndex": 1,
    "explanation": "L'effet ripple en premier plan/arrière-plan s'anime depuis le point d'appui sur Android.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "delayLongPress={600} ; l'utilisateur maintient 700ms puis relâche. Quels événements se déclenchent ?",
    "options": [
      "onLongPress à 600ms, puis les événements press-out/release",
      "onPress immédiatement",
      "Uniquement onPress",
      "Rien, l'appui s'annule"
    ],
    "correctIndex": 0,
    "explanation": "Maintenir au-delà de 600ms déclenche l'appui long avant que le relâchement ne déclenche la séquence normale press-out.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Une ligne Pressable dans un ScrollView vole les taps destinés au défilement. Ajouter delayPressIn={100} aide surtout en ?",
    "options": [
      "Bloquant le défilement",
      "Mettant la ligne en cache",
      "Laissant le geste de défilement l'emporter avant que press-in ne se valide",
      "Augmentant hitSlop"
    ],
    "correctIndex": 2,
    "explanation": "Retarder press-in donne au reconnaisseur de défilement le temps de revendiquer le geste.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Animated.sequence([timing(a,500), timing(b,500)]).start() démarre b quand ?",
    "options": [
      "Immédiatement avec a",
      "Après la fin de a, vers 500ms",
      "Jamais",
      "Uniquement au démontage"
    ],
    "correctIndex": 1,
    "explanation": "Sequence exécute chaque animation seulement après la fin de la précédente.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Animated.parallel([timing(a), timing(b)]) avec des durées de 300ms et 600ms. Quand le groupe se termine-t-il ?",
    "options": [
      "À 300ms",
      "À 900ms",
      "Au démontage de l'écran",
      "Quand la plus longue se termine, vers 600ms"
    ],
    "correctIndex": 3,
    "explanation": "Les animations parallèles s'exécutent ensemble, la fin attend donc la plus lente.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "interpolate inputRange [0,1] vers [0,100] avec extrapolate 'clamp' ; l'entrée vaut 2. La sortie est ?",
    "options": [
      "200",
      "Erreur",
      "100, bornée à l'extrémité d'outputRange",
      "50"
    ],
    "correctIndex": 2,
    "explanation": "Clamp fige la sortie à l'extrémité de la plage pour des entrées au-delà d'inputRange.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Animated.decay(v, {velocity: 0.8, deceleration: 0.99}).start() modélise une valeur qui ?",
    "options": [
      "Ressort au-delà de sa cible",
      "Saute instantanément",
      "Boucle indéfiniment",
      "Glisse et ralentit progressivement jusqu'à l'arrêt"
    ],
    "correctIndex": 3,
    "explanation": "Decay applique une vélocité avec décélération, comme un lancer qui s'arrête.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "useNativeDriver:true anime height de 0 à 100. Que se passe-t-il ?",
    "options": [
      "Il avertit et se rabat ; l'animation de height exige une mise en page pilotée par JS",
      "Il anime en douceur sur le pilote natif",
      "Il fait planter l'application",
      "Il convertit height en opacity"
    ],
    "correctIndex": 0,
    "explanation": "Le pilote natif ne peut pas animer des propriétés de mise en page comme height, il avertit donc / se rabat.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut) puis setState modifie la hauteur d'une ligne. Résultat ?",
    "options": [
      "Une navigation se produit",
      "Le changement de hauteur est ignoré",
      "AsyncStorage est effacé",
      "Le changement de mise en page s'anime avec le preset"
    ],
    "correctIndex": 3,
    "explanation": "Le preset configure le prochain changement de mise en page, et la mise à jour d'état qui suit s'anime en conséquence.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "fetch(url, {method:'POST', body: formData}) où formData contient une partie fichier. Qu'est-ce qui transite sur le réseau ?",
    "options": [
      "Une chaîne JSON",
      "Un formulaire multipart/form-data avec les champs et le fichier",
      "Une chaîne de requête GET",
      "Uniquement des en-têtes"
    ],
    "correctIndex": 1,
    "explanation": "FormData se sérialise en multipart/form-data, transportant champs texte et parties fichier.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "POST JSON.stringify({a:1}) sans Content-Type ; le serveur attend application/json et renvoie 415. Le correctif est ?",
    "options": [
      "Ajouter l'en-tête 'Content-Type': 'application/json'",
      "Passer à AsyncStorage",
      "Désactiver fetch",
      "L'envoyer en GET"
    ],
    "correctIndex": 0,
    "explanation": "Déclarer le type de contenu JSON permet au serveur d'analyser correctement le corps.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "await AsyncStorage.multiSet([['a','1'],['b','2']]) ; puis getItem('a') renvoie ?",
    "options": [
      "['a','1']",
      "2",
      "undefined",
      "'1'"
    ],
    "correctIndex": 3,
    "explanation": "multiSet écrit les deux paires ; getItem pour 'a' se résout en la chaîne stockée '1'.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Après setItem('temp','x'), getAllKeys() inclut quoi ?",
    "options": [
      "'temp' parmi les clés stockées",
      "Uniquement les valeurs",
      "Des doublons de temp",
      "Rien jamais"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys liste les clés stockées, y compris le 'temp' qui vient d'être écrit.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "setItem('obj', {a:1} as any) sans sérialisation. Le relire donne ?",
    "options": [
      "Le même objet",
      "Un plantage natif sur toutes les plateformes",
      "Un objet via conversion implicite",
      "La chaîne '[object Object]', car les valeurs doivent être des chaînes"
    ],
    "correctIndex": 3,
    "explanation": "AsyncStorage stocke des chaînes ; passer un objet le convertit inutilement, sérialisez donc d'abord.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "useWindowDimensions sur un téléphone en paysage (800x360). width/height valent ?",
    "options": [
      "width 800, height 360, mis à jour à la rotation",
      "width toujours 360",
      "Height égale width",
      "Zéro tous les deux en release"
    ],
    "correctIndex": 0,
    "explanation": "Le hook signale les dimensions courantes de la fenêtre et se re-rend quand la rotation les modifie.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "PixelRatio.getFontScale() renvoie 1.3 avec un texte système plus grand. Signification ?",
    "options": [
      "L'écran est 1,3x plus lumineux",
      "Un texte en fontSize 10 passe par défaut à environ 13pt",
      "La densité vaut 1,3",
      "L'échelle de navigation vaut 1,3"
    ],
    "correctIndex": 1,
    "explanation": "L'échelle de police multiplie les tailles de base, donc 10 devient environ 13 avec un réglage à 1,3.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Une erreur de rendu dans un écran enfant est capturée par un Error Boundary au-dessus du navigateur. L'utilisateur voit ?",
    "options": [
      "Une fermeture forcée de l'application",
      "L'interface de secours du boundary au lieu d'un écran blanc/rouge",
      "Le contenu d'AsyncStorage",
      "La capture précédente"
    ],
    "correctIndex": 1,
    "explanation": "Le boundary substitue une interface de secours pour le sous-arbre en échec pendant que le reste de l'application peut continuer.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "<Switch value={on} onValueChange={setOn} /> l'utilisateur le bascule. Qu'est-ce qui est vrai ?",
    "options": [
      "Le switch bascule tout seul sans état",
      "setOn reçoit le nouveau booléen et value le reflète",
      "Switch écrit sur disque",
      "Il navigue"
    ],
    "correctIndex": 1,
    "explanation": "onValueChange signale le nouveau booléen ; la value contrôlée doit être mise à jour pour l'afficher.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "<Modal visible={false} transparent><Text>Hi</Text></Modal> affiche quoi à l'écran ?",
    "options": [
      "Hi en plein écran",
      "Rien de visible ; le contenu de la modale est masqué",
      "Hi derrière l'application",
      "Un plantage parce que transparent exige animationType"
    ],
    "correctIndex": 1,
    "explanation": "visible à false masque le sous-arbre de la modale quels que soient les enfants.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "<ActivityIndicator animating={false} /> montre ?",
    "options": [
      "Un indicateur tournant",
      "Un libellé de taille statique",
      "Il tourne encore car animating est ignorée",
      "Rien ; ne pas animer le masque"
    ],
    "correctIndex": 3,
    "explanation": "animating à false arrête et masque l'indicateur.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "networking"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "RefreshControl refreshing={loading} onRefresh={load} pendant un pull-to-refresh. Quand load se termine et que setLoading(false) s'exécute, le spinner ?",
    "options": [
      "Reste pour toujours",
      "Se ferme car refreshing est devenu false",
      "Plante",
      "Déclenche un autre rafraîchissement"
    ],
    "correctIndex": 1,
    "explanation": "Le spinner est contrôlé par refreshing ; effacer loading après le chargement le ferme.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une spécification TurboModule écrite en TypeScript ou Flow génère ?",
    "options": [
      "Un StyleSheet",
      "Un état de navigation",
      "Du code d'interface natif et des liaisons de types utilisés à la compilation",
      "Un schéma AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Codegen lit la spécification et génère la colle native afin que les appels JS correspondent aux types déclarés.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Pourquoi les TurboModules évitent-ils la file de messages de l'ancien bridge ?",
    "options": [
      "Ils mettent les données en cache dans AsyncStorage",
      "Ils ne tournent que sur le web",
      "JSI appelle directement et de façon synchrone les méthodes natives quand c'est nécessaire",
      "Ils suppriment le besoin de code natif"
    ],
    "correctIndex": 2,
    "explanation": "JSI permet à JS d'invoquer directement les modules natifs au lieu de messages asynchrones groupés du bridge.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Qu'est-ce que le chargement paresseux d'un TurboModule dans la nouvelle architecture ?",
    "options": [
      "La mise en cache dans AsyncStorage",
      "Le chargement paresseux des images",
      "Le report de la navigation",
      "Le charger seulement au premier accès au lieu de façon eager au démarrage"
    ],
    "correctIndex": 3,
    "explanation": "Les TurboModules peuvent s'initialiser à la demande, ce qui réduit le coût de démarrage par rapport aux modules legacy eager.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que fait EAS Build pour un projet Expo ?",
    "options": [
      "Il exécute des tests unitaires dans le navigateur",
      "Il édite les fichiers StyleSheet",
      "Il compile des binaires natifs dans le cloud pour les stores/appareils",
      "Il démarre Metro"
    ],
    "correctIndex": 2,
    "explanation": "EAS Build produit des binaires Android/iOS à distance afin que les développeurs n'aient pas à compiler en local.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que livre EAS Update aux applications installées ?",
    "options": [
      "Un nouveau binaire natif",
      "Des données AsyncStorage",
      "Des mises à jour JavaScript/assets par liaison aérienne sans reconstruction via l'app store",
      "Uniquement un nouveau AndroidManifest"
    ],
    "correctIndex": 2,
    "explanation": "EAS Update envoie en OTA des changements du bundle JS et des assets, dans les limites du code natif.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Qu'apporte app.config.js dans un projet Expo par rapport à un app.json statique ?",
    "options": [
      "Des traductions automatiques",
      "Uniquement des icônes",
      "Des scripts de build Linux",
      "Une configuration dynamique calculée en JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "app.config.js est du JavaScript évalué, les valeurs peuvent donc varier selon l'environnement ou les variables d'environnement.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "À quoi sert expo-constants dans une application Expo ?",
    "options": [
      "À stocker des mots de passe",
      "À compiler du code natif",
      "À lire la configuration Expo et les constantes de plateforme comme les valeurs du manifeste",
      "Au routage"
    ],
    "correctIndex": 2,
    "explanation": "expo-constants expose la configuration et les constantes d'exécution issues du manifeste/de la configuration Expo.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Que selectable sur Text permet-il aux utilisateurs de faire sur les plateformes prises en charge ?",
    "options": [
      "Soumettre le texte comme formulaire",
      "Redimensionner la police",
      "Sélectionner et copier le texte",
      "Naviguer avec lui"
    ],
    "correctIndex": 2,
    "explanation": "selectable rend Text sélectionnable/copiable comme les contrôles de texte natifs.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que contrôle selectionColor sur TextInput (là où c'est pris en charge) ?",
    "options": [
      "Le thème du clavier",
      "La couleur du placeholder",
      "La couleur du surlignage du texte sélectionné",
      "Uniquement la fréquence de clignotement du curseur"
    ],
    "correctIndex": 2,
    "explanation": "selectionColor teinte le surlignage affiché sur le texte sélectionné dans le champ.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Entre quoi resizeMethod sur Image choisit-il pour les ressources locales ?",
    "options": [
      "La politique de mise en cache",
      "Le rognage contre l'étirement uniquement",
      "La conversion de format",
      "Les stratégies de décodage 'auto' pour le redimensionnement contre 'scale' ou 'resize'"
    ],
    "correctIndex": 3,
    "explanation": "resizeMethod sélectionne la façon dont l'image est redimensionnée/décodée (auto, scale, resize), ce qui affecte qualité et mémoire.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Pourquoi passer des en-têtes dans un objet source uri d'Image pour une image distante protégée ?",
    "options": [
      "Pour la compresser",
      "Pour la redimensionner",
      "Pour envoyer les en-têtes d'authentification dont la requête d'image a besoin",
      "Pour la stocker dans AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les objets source uri peuvent porter des en-têtes, ce qui permet le chargement d'images distantes authentifiées.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que joue defaultSource pendant le chargement d'une Image distante ?",
    "options": [
      "C'est l'image finale",
      "Une copie en cache dans AsyncStorage",
      "Une variante en plus haute résolution",
      "Un placeholder affiché jusqu'au chargement de la vraie source"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource s'affiche pendant le chargement afin que l'emplacement ne reste pas vide en attendant l'image réseau.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Quelle épaisseur de bordure StyleSheet.hairlineWidth donne-t-il ?",
    "options": [
      "Toujours 2px",
      "Une largeur d'ombre",
      "Exactement 1 dp partout",
      "La ligne la plus fine que l'écran peut dessiner nettement"
    ],
    "correctIndex": 3,
    "explanation": "hairlineWidth est la ligne visible la plus fine de la plateforme, utile pour des séparateurs fins.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Que fait StyleSheet.flatten avec un tableau de styles ?",
    "options": [
      "Il valide en release",
      "Il convertit en CSS",
      "Il met en cache sur disque",
      "Il les fusionne en un seul objet de style, les entrées ultérieures l'emportant"
    ],
    "correctIndex": 3,
    "explanation": "flatten résout les tableaux de styles/styles enregistrés en un seul objet, les valeurs ultérieures écrasant les antérieures.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Pourquoi garder les objets StyleSheet.create à portée module pour les lignes de liste ?",
    "options": [
      "Metro l'exige",
      "Cela active la navigation",
      "Cela persiste sur disque",
      "Les styles enregistrés sont réutilisés et évitent de recréer des objets à chaque rendu"
    ],
    "correctIndex": 3,
    "explanation": "Les styles à portée module sont créés une fois et réutilisés, ce qui réduit l'allocation dans les lignes chaudes.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Que fait zIndex pour des frères qui se chevauchent dans React Native ?",
    "options": [
      "Il modifie la priorité réseau",
      "Il focalise un élément",
      "Il définit l'elevation sur iOS uniquement comme ombre",
      "Il ordonne le rendu des frères/éléments absolus qui se chevauchent"
    ],
    "correctIndex": 3,
    "explanation": "zIndex contrôle l'ordre de peinture des vues qui se chevauchent, en complément de l'ordre du document.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "À quoi se rapporte la recommandation de zone tactile autour de 44pt ?",
    "options": [
      "Les tailles de police minimales",
      "La vitesse de défilement",
      "La DPI des images",
      "La zone de tap minimale confortable pour une touche fiable"
    ],
    "correctIndex": 3,
    "explanation": "Les recommandations des plateformes favorisent des cibles d'environ 44pt afin que les doigts puissent toucher les contrôles de façon fiable.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que fait importantForAccessibility sur un View ?",
    "options": [
      "Il active le tactile",
      "Il définit accessibilityLabel",
      "Il masque dans les captures d'écran",
      "La priorité dans l'ordre de focus lors de la traversée VoiceOver/TalkBack, y compris les distinctions auto/yes/no"
    ],
    "correctIndex": 3,
    "explanation": "Elle contrôle si l'élément (et ses enfants) est important/inclus pour la traversée d'accessibilité.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi tester les performances sur un build release sur un appareil d'entrée de gamme ?",
    "options": [
      "Le profilage est impossible sinon",
      "Les builds dev sont plus rapides",
      "Les appareils d'entrée de gamme correspondent toujours au dev",
      "Les builds release suppriment les aides de développement et montrent les vrais coûts Hermes/natifs sous contrainte"
    ],
    "correctIndex": 3,
    "explanation": "Les builds de développement incluent des avertissements, des couches supplémentaires et aucune minification, ils représentent donc mal les performances livrées.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Qu'améliore Hermes par rapport à l'ancien moteur JSC dans les applications RN typiques ?",
    "options": [
      "Il remplace FlatList",
      "Il supprime le besoin de modules natifs",
      "Il traduit automatiquement les chaînes",
      "Un démarrage plus rapide et une mémoire moindre pour le JS dans les builds de production"
    ],
    "correctIndex": 3,
    "explanation": "Hermes précompile le JS en bytecode, ce qui améliore le temps de démarrage et la mémoire dans les builds release.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "À quoi servent les inline requires (cycle de requires / requires paresseux) dans la configuration Metro ?",
    "options": [
      "Au routage",
      "À mettre les images en cache",
      "À chiffrer le stockage",
      "À reporter l'évaluation des modules jusqu'au premier usage pour accélérer le démarrage"
    ],
    "correctIndex": 3,
    "explanation": "Les requires paresseux/inline reportent l'exécution des modules jusqu'au besoin, ce qui allège le cold start.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que permet une source map à un débogueur de faire avec une erreur d'un bundle minifié ?",
    "options": [
      "Remplacer le serveur de développement",
      "Stocker le bundle dans AsyncStorage",
      "Signer l'application",
      "Ramener les frames de pile aux emplacements source d'origine"
    ],
    "correctIndex": 3,
    "explanation": "Les source maps traduisent les frames minifiées en fichiers/lignes d'origine pour un débogage lisible.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Que risque LogBox.ignoreAllLogs(true) en développement ?",
    "options": [
      "Il masque des avertissements utiles dont vous pourriez avoir besoin en développement",
      "Il fait planter Metro",
      "Il efface AsyncStorage",
      "Il désactive le tactile"
    ],
    "correctIndex": 0,
    "explanation": "Supprimer tous les logs masque aussi de vrais bugs ; limitez la suppression aux messages bruyants connus.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Pourquoi bloquer le thread JS avec une longue boucle synchrone donne-t-il l'impression de touches figées ?",
    "options": [
      "Les gestes et les rendus attendent que le thread JS se libère",
      "Le code natif s'arrête",
      "Les images échouent au décodage",
      "La navigation se met en pause définitivement"
    ],
    "correctIndex": 0,
    "explanation": "Les touches, mises à jour d'état et rendus sont traités sur le thread JS ; une boucle occupée les retarde tous.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Qu'aide à vérifier l'inspecteur d'éléments des DevTools React Native / de l'ère Flipper ?",
    "options": [
      "Uniquement les en-têtes réseau",
      "La signature du store",
      "Uniquement le contenu d'AsyncStorage",
      "L'arbre des composants, les props/état et les bornes de mise en page de l'application en cours d'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Les inspecteurs montrent la hiérarchie vivante des composants et les props/la mise en page de l'élément sélectionné.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que fait fetch avec une URL contenant des paramètres de requête construits à la main ?",
    "options": [
      "Il encode automatiquement les espaces et supprime la requête",
      "Il rejette les URLs contenant ?",
      "Il envoie cette URL telle quelle au serveur",
      "Il les stocke dans AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "fetch émet l'URL donnée, chaîne de requête incluse ; encoder soi-même les valeurs dynamiques évite les requêtes cassées.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Pourquoi envelopper un fetch dans un hook personnalisé avec nettoyage dans un effet d'écran ?",
    "options": [
      "Pour mettre les images en cache",
      "Pour activer le pilote natif",
      "Pour changer la méthode HTTP",
      "Pour éviter de définir l'état après démontage et annuler le travail périmé"
    ],
    "correctIndex": 3,
    "explanation": "Le nettoyage annule ou ignore les réponses tardives, ce qui évite des mises à jour d'état sur des écrans démontés.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Qu'instruit généralement une réponse 429 d'une API à faire à un client mobile ?",
    "options": [
      "Réessayer immédiatement en boucle serrée",
      "Effacer AsyncStorage",
      "Passer à un autre navigateur",
      "Lever le pied et réessayer plus tard au lieu de marteler l'API"
    ],
    "correctIndex": 3,
    "explanation": "429 signifie limitation de débit ; un backoff exponentiel respecte la limite au lieu de l'aggraver.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "performance"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Pourquoi l'URL de base d'une API ne devrait-elle pas être codée en dur par composant ?",
    "options": [
      "Cela casse StyleSheet",
      "C'est réservé au web",
      "Les copies par composant divergent et ne peuvent pas changer d'environnement de façon centralisée",
      "Fetch interdit les constantes"
    ],
    "correctIndex": 2,
    "explanation": "Un seul module de configuration garde les URLs dev/staging/prod cohérentes dans toute l'application.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "À quoi AsyncStorage n'est-il PAS adapté à stocker malgré sa persistance ?",
    "options": [
      "Un petit indicateur de réglage",
      "Un profil utilisateur JSON",
      "De gros blobs comme des vidéos ou plusieurs mégaoctets de données",
      "Une chaîne de jeton de session"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage convient aux petites données clé-valeur ; les gros médias appartiennent à des fichiers ou à un store dédié.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que fait removeItem sur AsyncStorage aux autres clés ?",
    "options": [
      "Il efface tout",
      "Il fusionne les clés restantes",
      "Il supprime uniquement les clés ayant le même préfixe",
      "Il supprime uniquement cette clé et laisse le reste"
    ],
    "correctIndex": 3,
    "explanation": "removeItem supprime une clé ; clear() est l'opération qui efface toutes les clés.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Pourquoi envelopper l'analyse du JSON stocké dans un try/catch à la lecture ?",
    "options": [
      "L'analyse lève normalement une erreur à chaque lecture",
      "JSON.parse exige le réseau",
      "AsyncStorage renvoie des objets",
      "Les données stockées peuvent être corrompues ou issues d'un ancien schéma, les erreurs d'analyse ne doivent donc pas faire planter le démarrage"
    ],
    "correctIndex": 3,
    "explanation": "Une analyse défensive traite les payloads absents/corrompus/hérités comme des données absentes plutôt qu'un plantage.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Qu'indique I18nManager.isRTL dans React Native ?",
    "options": [
      "La locale de l'appareil utilise une direction de mise en page de droite à gauche",
      "Le réseau est mis en miroir",
      "Les images sont retournées",
      "Le clavier est en RTL"
    ],
    "correctIndex": 0,
    "explanation": "isRTL reflète la direction de mise en page courante, permettant aux styles de tenir compte des interfaces RTL.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "En quoi Dimensions.get('screen') diffère-t-il de 'window' ?",
    "options": [
      "Rien sur les téléphones modernes",
      "Window est réservé à Android",
      "Screen est verrouillé en rotation",
      "Screen inclut des zones comme la barre de statut, window est la fenêtre de l'application"
    ],
    "correctIndex": 3,
    "explanation": "Les dimensions d'écran couvrent toute la zone d'affichage ; window couvre la fenêtre de l'application, ce dont les mises en page ont généralement besoin.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Pourquoi le style de la StatusBar compte-t-il sur les barres Android translucides ?",
    "options": [
      "Il modifie l'icône de l'application",
      "Il verrouille la rotation",
      "Il active le réseau",
      "Le contenu se dessine sous la barre, le style de la barre affecte donc la lisibilité"
    ],
    "correctIndex": 3,
    "explanation": "Avec des barres translucides, le contenu se trouve sous la zone de statut, le style de fond de la barre influe donc sur le contraste.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Que cible une extension .native.js quand Metro résout les imports ?",
    "options": [
      "Uniquement Android",
      "Uniquement iOS",
      "Les builds natifs iOS et Android à la fois, de préférence aux replis web ou génériques",
      "Uniquement les émulateurs"
    ],
    "correctIndex": 2,
    "explanation": ".native.js est choisi pour les plateformes natives (iOS/Android) avant les fichiers génériques, mais derrière les fichiers spécifiques à une plateforme.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "De quoi une spécification de composant hôte Fabric est-elle responsable ?",
    "options": [
      "Les props et événements que la vue native expose à JS, imposés par codegen",
      "L'icône de l'application",
      "Les routes de navigation",
      "Les clés de stockage"
    ],
    "correctIndex": 0,
    "explanation": "La spécification déclare props/événements afin que codegen puisse générer le contrat JS-natif des composants Fabric.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Pourquoi TurboModuleRegistry.get peut-il renvoyer null pour un nom non lié de l'ère legacy ?",
    "options": [
      "Les TurboModules doivent être enregistrés sous le nom/la spécification de la nouvelle architecture au démarrage",
      "Il exige AsyncStorage",
      "Il exige un NavigationContainer",
      "Le registre ne fonctionne qu'en release"
    ],
    "correctIndex": 0,
    "explanation": "Les modules de la nouvelle architecture se résolvent via TurboModuleRegistry par leur nom de spécification enregistré.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Qu'apporte conceptuellement expo-router à un projet Expo ?",
    "options": [
      "Un routage basé sur les fichiers où les fichiers sous app/ deviennent des routes",
      "Un remplacement pour StyleSheet",
      "La synchronisation AsyncStorage",
      "Le codegen de modules natifs"
    ],
    "correctIndex": 0,
    "explanation": "Expo Router mappe automatiquement la structure du dossier app/ vers les routes de navigation.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Que vérifie expo-doctor dans un projet Expo ?",
    "options": [
      "Uniquement les tailles d'icônes",
      "Les valeurs AsyncStorage",
      "Les couleurs de capture d'écran",
      "Les erreurs de configuration courantes et les problèmes de dépendances/versions du projet"
    ],
    "correctIndex": 3,
    "explanation": "expo-doctor diagnostique les problèmes de configuration comme des packages SDK incompatibles ou une configuration invalide.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Pourquoi un utilisateur de lecteur d'écran a-t-il besoin d'accessibilityRole sur un View tactile personnalisé ?",
    "options": [
      "Il colore la vue",
      "Il définit la police",
      "Sans lui, l'élément peut ne pas du tout être annoncé comme bouton/contrôle",
      "Il active le défilement"
    ],
    "correctIndex": 2,
    "explanation": "Le rôle transmet le type de contrôle (bouton, lien, etc.) afin que la technologie d'assistance annonce comment interagir.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que communique accessibilityState checked qu'un libellé seul ne communique pas ?",
    "options": [
      "La couleur",
      "L'état du réseau",
      "La taille de police",
      "L'état coché/développé/sélectionné d'un contrôle"
    ],
    "correctIndex": 3,
    "explanation": "Les props d'état transmettent aux technologies d'assistance des attributs dynamiques comme coché, désactivé ou sélectionné.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Pourquoi associer la couleur à un texte/icône dans le retour d'erreur pour l'accessibilité ?",
    "options": [
      "La couleur seule échoue pour les daltoniens et dans les contextes en niveaux de gris",
      "Le texte ralentit l'interface",
      "Les icônes ne peuvent pas être colorées",
      "Le rouge est réservé par l'OS"
    ],
    "correctIndex": 0,
    "explanation": "Le sens ne doit pas reposer sur la couleur seule ; des indices texte ou icône redondants gardent les erreurs perceptibles.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Que fait le fait d'autoriser la mise à l'échelle système de la police (au lieu de la désactiver) pour les utilisateurs malvoyants ?",
    "options": [
      "Rien",
      "Cela rétrécit tout le texte",
      "Cela verrouille la mise en page",
      "Cela respecte leur préférence de texte plus grand afin que le contenu reste lisible"
    ],
    "correctIndex": 3,
    "explanation": "Respecter la mise à l'échelle de la police laisse les utilisateurs agrandir le texte ; les mises en page doivent la tolérer plutôt que la supprimer.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Sur quoi une largeur en pourcentage comme '50%' se résout-elle dans la mise en page flex de React Native ?",
    "options": [
      "La largeur de l'écran",
      "La DPI de l'appareil",
      "La largeur du frère",
      "La largeur du conteneur parent"
    ],
    "correctIndex": 3,
    "explanation": "Les dimensions en pourcentage se résolvent par rapport à la dimension correspondante du parent.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que fait alignContent que justifyContent ne fait pas, dans une ligne avec retour à la ligne ?",
    "options": [
      "Il définit l'alignement du texte",
      "Il définit les couleurs des éléments",
      "Il change le sens de défilement",
      "Il contrôle l'espacement des lignes enveloppées le long de l'axe transversal quand il y a de l'espace supplémentaire"
    ],
    "correctIndex": 3,
    "explanation": "alignContent distribue les lignes enveloppées entières ; justifyContent distribue les éléments dans une ligne.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Que flexShrink laisse-t-il faire à un élément en cas de débordement ?",
    "options": [
      "Croître au-delà de flex",
      "Devenir en positionnement absolu",
      "Passer à une nouvelle ligne",
      "Rétrécir sous sa taille de contenu proportionnellement quand les frères débordent"
    ],
    "correctIndex": 3,
    "explanation": "flexShrink permet aux éléments de se contracter (par défaut 0 dans RN dans bien des cas) afin que la ligne tienne.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Qu'empêche réellement minHeight sur un enfant flex ?",
    "options": [
      "Il empêche le défilement",
      "Il fixe la largeur",
      "Il plafonne la croissance",
      "Il empêche l'enfant de s'effondrer sous cette hauteur même sous pression de rétrécissement"
    ],
    "correctIndex": 3,
    "explanation": "minHeight impose un plancher de taille, l'emportant sur les tentatives de rétrécissement sous ce plancher.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Comment SectionList rend-il les séparateurs entre sections différemment de FlatList ?",
    "options": [
      "Il ne le peut pas",
      "Il désactive les en-têtes collants",
      "Il fusionne les sections en un seul tableau",
      "Les séparateurs/en-têtes de section sont de première classe via renderSectionHeader et les données de section"
    ],
    "correctIndex": 3,
    "explanation": "SectionList modélise nativement les données groupées avec en-têtes/pieds de section et séparateurs.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Que change stickySectionHeadersEnabled={false} sur SectionList ?",
    "options": [
      "Il désactive totalement les en-têtes de section",
      "Les en-têtes de section défilent au lieu de coller en haut",
      "Il fusionne toutes les sections",
      "Il trie les sections par ordre alphabétique"
    ],
    "correctIndex": 1,
    "explanation": "Désactiver les en-têtes collants les laisse défiler avec le contenu, tandis que true épingle l'en-tête de la section courante.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "La spécification TurboModule déclare syncNumber(): number. JS appelle TurboModules.X.syncNumber(). Qu'est-ce qui revient ?",
    "options": [
      "Une Promise<number> qui se résout plus tard",
      "Le nombre de façon synchrone via JSI",
      "Une chaîne AsyncStorage",
      "Une action de navigation"
    ],
    "correctIndex": 1,
    "explanation": "Une méthode TurboModule synchrone renvoie sa valeur directement via JSI sans passage par une promesse.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "TurboModuleRegistry.get('Missing') renvoie null dans une application de la nouvelle architecture. Appeler une méthode dessus fait quoi ?",
    "options": [
      "Se rabat sur AsyncStorage",
      "Renvoie 0 en silence",
      "Lève une erreur, car il n'y a aucune instance de module à appeler",
      "Navigue à l'accueil"
    ],
    "correctIndex": 2,
    "explanation": "Null signifie aucun module enregistré ; le déréférencer échoue plutôt que de fournir silencieusement une valeur par défaut.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "eas build --platform android se termine. Quel artefact obtenez-vous ?",
    "options": [
      "Uniquement un bundle JS",
      "Une mise à jour OTA",
      "Un StyleSheet",
      "Un binaire Android installable (AAB/APK selon le profil)"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build compile et signe un artefact Android natif prêt pour la distribution/les tests.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "app.config.js exporte ({extra}) => ({...}) en utilisant process.env.API_URL. Pourquoi ?",
    "options": [
      "Pour redimensionner les images",
      "Pour intégrer des secrets en sécurité dans JS",
      "Pour calculer la configuration par environnement au moment du build/de la configuration",
      "Pour remplacer Metro"
    ],
    "correctIndex": 2,
    "explanation": "La configuration dynamique lit les variables d'environnement afin que les valeurs dev/staging/prod diffèrent sans éditer app.json.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Constants.expoConfig?.extra?.apiUrl est lu dans une application Expo. D'où vient extra ?",
    "options": [
      "D'AsyncStorage",
      "Du champ extra de la configuration Expo",
      "D'un module natif",
      "Des données FlatList"
    ],
    "correctIndex": 1,
    "explanation": "expo-constants expose des valeurs de configuration telles que extra.apiUrl définies dans la configuration de l'application.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "networking"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "<Text selectable> long paragraphe, l'utilisateur appuie longuement sur un mot sur iOS. Qu'est-ce qui devient possible ?",
    "options": [
      "L'application navigue",
      "Le paragraphe est supprimé",
      "Des poignées de sélection apparaissent afin de pouvoir copier le texte",
      "La police double"
    ],
    "correctIndex": 2,
    "explanation": "selectable active les affordances natives de sélection/copie de texte sur Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "TextInput selectionColor=\"#f00\" sur les plateformes qui le prennent en charge. Le texte sélectionné montre ?",
    "options": [
      "Un surlignage bleu toujours",
      "Un curseur vert uniquement",
      "Cela efface la sélection",
      "Un surlignage de sélection teinté rouge"
    ],
    "correctIndex": 3,
    "explanation": "selectionColor teinte le surlignage de sélection sur le texte choisi.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Image resizeMethod=\"resize\" contre \"scale\" pour un gros PNG local sur Android. Globalement, resize ?",
    "options": [
      "Redécode à la taille cible, échangeant CPU contre mémoire/qualité différemment de scale",
      "Affecte uniquement le réseau",
      "Supprime le fichier",
      "Change le rapport d'aspect"
    ],
    "correctIndex": 0,
    "explanation": "resize décode/redimensionne le bitmap, tandis que scale dessine en mise à l'échelle ; les modes diffèrent en qualité et en compromis mémoire.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Remote Image source={{uri, headers:{Authorization:'Bearer t'}}} renvoie 401 sans l'objet d'en-tête. Avec lui, la requête ?",
    "options": [
      "Envoie l'en-tête Authorization et peut réussir",
      "Ignore les en-têtes",
      "Stocke l'image dans AsyncStorage",
      "Envoie un formulaire à la place"
    ],
    "correctIndex": 0,
    "explanation": "Les objets source uri portent des en-têtes, les endpoints d'images authentifiés reçoivent donc le jeton.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "defaultSource est un pixel gris 1x1 ; l'image distante se charge lentement. Avant la fin du chargement, l'emplacement montre ?",
    "options": [
      "Un plantage",
      "Le placeholder gris",
      "L'image finale à faible opacité",
      "Rien, la mise en page s'effondre"
    ],
    "correctIndex": 1,
    "explanation": "defaultSource remplit l'emplacement jusqu'à l'arrivée de la source distante, évitant un trou vide.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "borderBottomWidth: StyleSheet.hairlineWidth sur un téléphone haute densité. Le séparateur est ?",
    "options": [
      "Toujours invisible",
      "Toujours épais de 3dp",
      "La ligne nette la plus fine que l'affichage peut dessiner",
      "Une ombre"
    ],
    "correctIndex": 2,
    "explanation": "hairlineWidth s'adapte à la densité pour dessiner une ligne capillaire d'un pixel d'appareil.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "StyleSheet.flatten([styles.a, {opacity: 0.2}, styles.b]) où b n'a pas d'opacity. Opacité résultante ?",
    "options": [
      "0.2 de l'objet en ligne, car b ne l'écrase pas",
      "1",
      "Cela lève une erreur",
      "L'opacity de styles.a"
    ],
    "correctIndex": 0,
    "explanation": "Flatten fusionne dans l'ordre, les propriétés définies plus tard l'emportant ; b omet opacity donc 0.2 demeure.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Des styles créés dans le rendu pour une liste de 1 000 lignes sont recréés à chaque rendu. Par rapport à la portée module, cela cause ?",
    "options": [
      "Moins d'allocations",
      "Une persistance automatique",
      "Plus de churn d'objets et de retraitement des styles par rendu",
      "Un défilement plus rapide"
    ],
    "correctIndex": 2,
    "explanation": "Recréer les objets de style à chaque rendu alloue constamment ; l'enregistrement à portée module les réutilise.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Deux frères absolus se chevauchent ; le plus tardif a zIndex 1, le plus ancien zIndex 5. Lequel se peint au-dessus ?",
    "options": [
      "Le plus tardif l'emporte toujours",
      "Le plus ancien en JSX l'emporte toujours",
      "Le hit testing décide",
      "Le frère à zIndex 5 se peint au-dessus"
    ],
    "correctIndex": 3,
    "explanation": "Un zIndex plus élevé se peint au-dessus des valeurs plus basses parmi les frères qui se chevauchent.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Un Pressable icône seule de 20x20 n'a ni libellé ni zone tactile étendue. Problème d'accessibilité/d'utilisabilité ?",
    "options": [
      "Parfaitement acceptable partout",
      "Trop petit pour être touché de façon fiable, sous les recommandations de cible des plateformes",
      "Il fait défiler la liste",
      "Il casse FlatList"
    ],
    "correctIndex": 1,
    "explanation": "Les cibles minuscules échouent aux recommandations tactiles et sont difficiles à toucher avec précision, surtout pour les utilisateurs à motricité réduite.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "View importantForAccessibility=\"no-hide-descendants\" enveloppe un bouton. Traversée au lecteur d'écran ?",
    "options": [
      "Le bouton est annoncé en premier",
      "Le sous-arbre est masqué de la traversée d'accessibilité",
      "Le bouton obtient le focus deux fois",
      "Il devient un lien"
    ],
    "correctIndex": 1,
    "explanation": "no-hide-descendants exclut la vue et ses descendants de l'accessibilité.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Le build release défile à 60fps mais le build dev saccade sur le même appareil. Explication la plus probable ?",
    "options": [
      "Hermes est cassé",
      "L'appareil a changé",
      "Les avertissements/superpositions dev et le code non minifié ajoutent un surcoût absent en release",
      "La release désactive les images"
    ],
    "correctIndex": 2,
    "explanation": "Les builds de développement transportent des diagnostics et du JS non optimisé, jugez donc la fluidité livrée sur la release.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Le démarrage de l'application s'améliore après l'activation de Hermes en release. Pourquoi ?",
    "options": [
      "Hermes précompile le JS en bytecode, ce qui accélère l'analyse/le démarrage",
      "Il supprime les modules natifs",
      "Il met en cache dans AsyncStorage",
      "Il minifie les images"
    ],
    "correctIndex": 0,
    "explanation": "Le bytecode supprime le temps d'analyse du démarrage, ce qui améliore le cold start dans les builds de production.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "La configuration Metro active les inline requires et le démarrage s'améliore. Qu'est-ce qui a changé ?",
    "options": [
      "Les modules s'exécutent paresseusement au premier require au lieu de tous d'avance",
      "Les images se préchargent",
      "Les styles s'aplatissent",
      "La navigation se pré-rend"
    ],
    "correctIndex": 0,
    "explanation": "L'évaluation paresseuse diffère l'initialisation des modules jusqu'au moment où ils sont réellement nécessaires.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "La pile de production minifiée montre bundle ligne 1 col 99999. Avec une source map envoyée, le débogueur montre ?",
    "options": [
      "Uniquement des dumps hexadécimaux",
      "Rien d'utile",
      "Le fichier et la ligne d'origine qui a levé l'erreur",
      "Les clés AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les source maps retraduisent les positions générées vers la source d'origine pour le diagnostic.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LogBox.ignoreAllLogs(true) est laissé actif en développement. Un nouvel avertissement réel apparaît. Vous ?",
    "options": [
      "Le voyez uniquement en release",
      "Il s'imprime bruyamment sur stderr",
      "Ne le voyez jamais, car tous les avertissements LogBox sont supprimés",
      "Il fait planter l'application"
    ],
    "correctIndex": 2,
    "explanation": "Ignorer tous les logs masque chaque avertissement, y compris de vrais nouveaux bugs.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Un tri synchrone de 400ms s'exécute dans onPress. Les taps semblent figés car ?",
    "options": [
      "Le thread JS est bloqué, ce qui retarde le travail tactile/d'état/rendu",
      "Le GPU est désactivé",
      "AsyncStorage est verrouillé",
      "La navigation est en pause pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "Un JS synchrone lourd bloque le thread qui traite les appuis et les rendus, l'entrée semble donc figée.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "L'inspecteur d'éléments montre les bornes d'une ligne plus larges que sa carte visible. Que vérifiez-vous ?",
    "options": [
      "Uniquement le temps réseau",
      "Si un débordement/padding rend la boîte tactile/de mise en page plus grande que la carte visuelle",
      "Les formats d'image",
      "Les clés de stockage"
    ],
    "correctIndex": 1,
    "explanation": "Les bornes de mise en page dans l'inspecteur révèlent l'écart entre la zone tactile/de mise en page et les visuels dessinés.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "fetch(url + '?q=' + encodeURIComponent(userQuery)) avec userQuery 'a b&c'. La requête envoyée est ?",
    "options": [
      "Brute 'a b&c' qui corrompt les paramètres",
      "Un corps de POST formulaire",
      "Cela lève une erreur avant l'envoi",
      "Correctement encodée pour que les espaces et & ne cassent pas la requête"
    ],
    "correctIndex": 3,
    "explanation": "encodeURIComponent échappe les espaces et esperluettes, gardant intact un seul paramètre de requête.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Le nettoyage d'un hook de chargement de données avorte le contrôleur au démontage. Une réponse tardive arrivant ensuite ?",
    "options": [
      "Définit quand même l'état complètement",
      "Navigue ailleurs",
      "Est avortée/ignorée, donc aucun setState sur un écran démonté",
      "Fait planter le chargeur"
    ],
    "correctIndex": 2,
    "explanation": "L'annulation par AbortSignal arrête le travail en cours et la garde empêche les mises à jour d'état périmées.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "L'API renvoie 429 pendant une boucle de réessai sans délai. Comportement client correct ?",
    "options": [
      "Réessayer instantanément indéfiniment",
      "Effacer le stockage local",
      "Lever le pied avec un délai croissant avant de réessayer",
      "Changer d'écran"
    ],
    "correctIndex": 2,
    "explanation": "Le backoff respecte les limites de débit ; marteler un endpoint 429 ne fait que prolonger la limitation.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Un module de configuration exporte API_URL depuis l'environnement ; trois écrans l'importent. Passer de staging à prod exige ?",
    "options": [
      "D'éditer chaque écran",
      "De reconstruire le code natif",
      "Rien, il bascule automatiquement",
      "De changer l'unique valeur/source de configuration"
    ],
    "correctIndex": 3,
    "explanation": "Une configuration centralisée signifie un seul endroit à changer par environnement au lieu de littéraux dispersés.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Vous stockez une chaîne base64 de vidéo de 40MB dans AsyncStorage et les lectures deviennent lentes. Qu'est-ce qui a mal tourné ?",
    "options": [
      "Les clés étaient trop courtes",
      "AsyncStorage convient aux petites chaînes, pas aux gros blobs médias",
      "JSON.parse est interdit",
      "La vidéo avait besoin d'un en-tête"
    ],
    "correctIndex": 1,
    "explanation": "Les gros blobs appartiennent au système de fichiers ou aux bibliothèques médias ; AsyncStorage est pour les petites paires clé-valeur.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Après la déconnexion vous supprimez removeItem('session') mais laissez 'prefs'. Lire prefs ensuite ?",
    "options": [
      "Aussi effacé",
      "Impossible à savoir",
      "Renvoie toujours la chaîne des prefs stockée",
      "Renvoie un objet"
    ],
    "correctIndex": 2,
    "explanation": "removeItem ne supprime que sa clé ; les autres clés restent lisibles.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "La valeur stockée 'not-json{' est analysée au lancement avec un try/catch retombant sur les valeurs par défaut. Résultat ?",
    "options": [
      "L'application plante à l'analyse",
      "Les valeurs par défaut sont utilisées au lieu d'un plantage",
      "Cela répare la chaîne",
      "Cela navigue toujours vers la connexion"
    ],
    "correctIndex": 1,
    "explanation": "Capturer les erreurs d'analyse et retomber sur les défauts empêche les données corrompues/héritées de bloquer le démarrage.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "L'appareil est en RTL (locale arabe). I18nManager.isRTL vaut true, donc la mise en page en ligne avec flexDirection row ?",
    "options": [
      "Les lignes basculent en ordre visuel de droite à gauche",
      "Les lignes deviennent verticales",
      "Le texte disparaît",
      "Les images s'inversent"
    ],
    "correctIndex": 0,
    "explanation": "RTL inverse automatiquement le sens des lignes ; concevoir avec flex respecte la mise en page en miroir.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "StatusBar barStyle=\"light-content\" sur un en-tête photo sombre. Résultat ?",
    "options": [
      "Icônes sombres sur photo sombre",
      "Icônes de statut claires et lisibles sur l'en-tête sombre",
      "Barre totalement masquée",
      "L'horloge change de couleur"
    ],
    "correctIndex": 1,
    "explanation": "light-content convient aux fonds sombres afin que les icônes système restent lisibles.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "accessibility"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Widget.native.js et Widget.js existent tous les deux ; le bundling pour Android choisit ?",
    "options": [
      "Widget.js toujours",
      "Widget.web.js",
      "Le fichier .native.js pour les plateformes natives",
      "Ni l'un ni l'autre, cela lève une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La résolution native préfère .native.js au fichier générique pour les bundles iOS/Android.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "app/(tabs)/settings.tsx existe dans Expo Router. Sa route est ?",
    "options": [
      "/settings",
      "La route settings.js",
      "Ce n'est pas routable",
      "(tabs) littéralement dans l'URL"
    ],
    "correctIndex": 0,
    "explanation": "Les segments entre parenthèses regroupent les routes sans apparaître dans le chemin d'URL.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "expo-doctor signale une incompatibilité de version de package après une montée de SDK. Étape suivante ?",
    "options": [
      "L'ignorer pour toujours",
      "Éditer node_modules à la main",
      "Aligner le package sur la version du SDK (par ex. via expo install)",
      "Supprimer app.json"
    ],
    "correctIndex": 2,
    "explanation": "Doctor signale le décalage ; installer la version compatible avec le SDK le résout correctement.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Un View bascule personnalisé a onPress mais pas d'accessibilityRole. VoiceOver l'annonce comme ?",
    "options": [
      "Bouton automatiquement parce qu'il est tactile",
      "Texte uniquement, sans sémantique de bouton",
      "Un lien",
      "Un curseur"
    ],
    "correctIndex": 1,
    "explanation": "Sans rôle, la technologie d'assistance ne sait pas qu'il s'agit d'un contrôle interactif de type bouton.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Switch reçoit accessibilityState={{checked:true}}. Le lecteur d'écran transmet ?",
    "options": [
      "L'état coché/activé",
      "La taille de police",
      "La couleur",
      "Uniquement l'état développé"
    ],
    "correctIndex": 0,
    "explanation": "L'état checked est annoncé pour les contrôles à bascule.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Le texte d'erreur n'est que rouge sans changement de message. Les utilisateurs daltoniens obtiennent ?",
    "options": [
      "Le sens complet de l'erreur",
      "Rien",
      "Uniquement une vibration",
      "Une police plus grande automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "La couleur seule ne transmet pas l'erreur ; une redondance texte/icône est requise.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "L'utilisateur règle l'échelle de police système à 1.6 ; votre Text n'a pas de maxFontSizeMultiplier et la mise en page se casse au retour à la ligne. Cause ?",
    "options": [
      "Bug Hermes",
      "Corruption AsyncStorage",
      "Texte agrandi qui déborde de conteneurs fixes",
      "État de navigation"
    ],
    "correctIndex": 2,
    "explanation": "Un agrandissement non plafonné augmente le texte par conception ; les mises en page flexibles doivent l'accommoder.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Parent de largeur 200, enfant de largeur '50%'. La largeur de mise en page de l'enfant est ?",
    "options": [
      "50",
      "200",
      "100, la moitié du parent",
      "Non définie"
    ],
    "correctIndex": 2,
    "explanation": "Les pourcentages se résolvent par rapport à la dimension du parent, 50% de 200 vaut donc 100.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Ligne avec retour à la ligne : alignContent 'space-between' avec espace transversal supplémentaire. Qu'est-ce qui s'écarte ?",
    "options": [
      "Uniquement les éléments dans chaque ligne",
      "Les lignes enveloppées elles-mêmes",
      "Uniquement les colonnes",
      "Les indicateurs de défilement"
    ],
    "correctIndex": 1,
    "explanation": "alignContent distribue les lignes le long de l'axe transversal quand le wrapping laisse de l'espace libre.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Les enfants d'une ligne débordent ; l'un a flexShrink 1, les autres 0 (défaut RN). Que se passe-t-il ?",
    "options": [
      "Tous rétrécissent également",
      "L'enfant rétrécissable se contracte tandis que les autres gardent leur taille",
      "La ligne passe à la ligne suivante",
      "Les enfants disparaissent"
    ],
    "correctIndex": 1,
    "explanation": "Seuls les éléments avec rétrécissement activé cèdent de l'espace sous pression de débordement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Un enfant avec minHeight 60 est comprimé par des frères flex. Sa hauteur reste au moins ?",
    "options": [
      "0",
      "60",
      "La hauteur du frère",
      "100"
    ],
    "correctIndex": 1,
    "explanation": "minHeight impose un plancher de hauteur indépendamment de la pression de rétrécissement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Les données SectionList ont les sections A(2 éléments) et B(1). renderSectionHeader pour B s'affiche quand ?",
    "options": [
      "Toujours en haut",
      "Jamais",
      "Quand le défilement atteint l'emplacement de la section B (collant si activé)",
      "Uniquement sur Android"
    ],
    "correctIndex": 2,
    "explanation": "Les en-têtes de section se rendent à la frontière de leur section et collent pendant que cette section défile.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "stickySectionHeadersEnabled={false} sur SectionList : défiler au-delà de l'en-tête de la section A fait quoi ?",
    "options": [
      "L'en-tête colle indéfiniment",
      "L'en-tête défile avec le contenu",
      "La section suivante fusionne",
      "La liste cesse de défiler"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes non collants s'éloignent avec la liste au lieu de s'épingler.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "La spécification Fabric ajoute une nouvelle prop d'événement onCopy. Codegen régénère quoi pour JS/natif ?",
    "options": [
      "Uniquement les icônes de l'application",
      "La plomberie typée des props/événements entre JS et la vue native",
      "Les routes de navigation",
      "Les migrations de stockage"
    ],
    "correctIndex": 1,
    "explanation": "Codegen met à jour les interfaces générées afin que le nouvel événement circule en sécurité entre les couches.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Un appel JS à une méthode TurboModule revient avant la fin du travail natif (spécification async). L'appelant utilise ?",
    "options": [
      "La valeur de retour immédiate",
      "await sur la promesse renvoyée",
      "Un argument callback jamais",
      "Un polling AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes TurboModule async renvoient des promesses qui se résolvent avec le résultat natif.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "networking"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "KeyboardAvoidingView behavior=\"padding\" sur iOS avec le clavier ouvert. Le contenu fait quoi ?",
    "options": [
      "Des flashs de zoom",
      "Il ajoute un padding bas égal à la hauteur du clavier afin que les champs restent visibles",
      "Il navigue en arrière",
      "Il masque définitivement la barre d'onglets"
    ],
    "correctIndex": 1,
    "explanation": "Le comportement padding soulève le contenu de la hauteur du clavier, gardant les champs focalisés visibles.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Modal animationType=\"slide\" visible passe à true. Qu'est-ce qui s'anime ?",
    "options": [
      "Uniquement la liste sous-jacente",
      "Rien, les modales ne s'animent jamais",
      "La modale glisse par-dessus l'application",
      "Les écritures AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "animationType contrôle l'entrée/sortie de la modale ; slide la déplace verticalement.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "animations"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "SectionList onEndReachedThreshold={0} se déclenche trop tard pour que les réseaux lents préchargent. Le porter à 0.5 ?",
    "options": [
      "Désactive la pagination",
      "Se déclenche à moins d'une demi-fenêtre de la fin, plus tôt",
      "Efface les sections",
      "Trie les sections"
    ],
    "correctIndex": 1,
    "explanation": "Le seuil est en longueurs de fenêtre depuis la fin ; des valeurs plus grandes déclenchent le chargement plus tôt.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  }
];

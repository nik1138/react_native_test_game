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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Quand le callback onLayout d'un View se déclenche-t-il ?",
    "options": [
      "Après la mesure et le positionnement de la mise en page, y compris les changements de taille ou de position",
      "Une seule fois, quand le composant est monté",
      "Avant chaque rendu JavaScript, de manière synchrone",
      "Uniquement quand un enfant est touché"
    ],
    "correctIndex": 0,
    "explanation": "onLayout est une notification de mise en page venant du côté natif ; elle rapporte donc les measuredX, measuredY, width et height finaux après le positionnement, plutôt que de les prédire pendant le rendu.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "À quoi sert testID sur un View ?",
    "options": [
      "D'identifiant stable pour les tests d'interface automatisés",
      "De libellé pour le lecteur d'écran",
      "De classe CSS pour une bibliothèque de styles",
      "De tag de vue natif utilisé pour la mise en page"
    ],
    "correctIndex": 0,
    "explanation": "testID est un crochet réservé aux tests permettant à l'automatisation de trouver l'élément de façon fiable ; il n'est pas annoncé par les technologies d'assistance, contrairement à accessibilityLabel.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Que fait nativeID sur un View React Native ?",
    "options": [
      "Il définit l'id utilisé par la traversée d'accessibilité native et la recherche de vues de la plateforme",
      "Il remplace keyExtractor pour les listes",
      "Il stocke le composant dans AsyncStorage",
      "Il rend le View sélectionnable au clavier"
    ],
    "correctIndex": 0,
    "explanation": "nativeID est propagé à la vue native sous-jacente, que les plateformes et l'automatisation peuvent utiliser pour identifier cette instance native précise.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Pourquoi définir color ou fontSize dans le style d'un View ne modifie-t-il pas le Text imbriqué ?",
    "options": [
      "La couleur du texte et fontSize doivent être définis sur Text lui-même ; View n'est pas un conteneur de texte pour l'héritage de style",
      "Les styles de View sont rejetés à l'exécution",
      "Les valeurs sont arrondies par le moteur de mise en page",
      "Seul StyleSheet.create peut définir les propriétés de texte"
    ],
    "correctIndex": 0,
    "explanation": "Les styles de texte appartiennent aux éléments Text. Un View dispose ses enfants sur l'arbre de boîtes proche du web, mais ne transmet pas la police ni la couleur à Text comme le feraient des styles de texte CSS hérités.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "text"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Quel est le comportement d'overflow par défaut d'un View en React Native ?",
    "options": [
      "Les enfants sont automatiquement rognés aux limites du parent",
      "'scroll' pour que le contenu puisse défiler à l'intérieur",
      "Overflow est entièrement retiré de la mise en page",
      "Les enfants peuvent dépasser visiblement, sauf si overflow vaut 'hidden'"
    ],
    "correctIndex": 3,
    "explanation": "Les Views RN ont par défaut un overflow visible ; le rognage n'a lieu que lorsqu'un parent définit overflow: 'hidden', ce qui explique pourquoi les badges et les ombres peuvent dépasser de leur parent.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Un View vide n'a ni style de taille, ni flex, ni enfants. Quelle est sa taille mise en page ?",
    "options": [
      "Il s'étend pour remplir son parent",
      "Il prend par défaut 44 par 44 points",
      "Il se réduit à une hauteur et une largeur nulles dans le flux en colonne",
      "Il prend la taille de son frère Text le plus proche"
    ],
    "correctIndex": 2,
    "explanation": "Sans contenu, flex ni dimensions explicites, rien ne dimensionne la boîte ; Yoga la dispose donc avec une largeur et une hauteur nulles.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "En quoi display: 'none' sur un View diffère-t-il de opacity: 0 ?",
    "options": [
      "opacity supprime l'espace de mise en page ; display le conserve",
      "Les deux retirent l'élément et ses enfants de l'arbre",
      "display supprime l'espace de mise en page ; opacity conserve l'espace mais masque le rendu",
      "display ne fonctionne que sur Text, opacity que sur View"
    ],
    "correctIndex": 2,
    "explanation": "display: 'none' retire la boîte de la mise en page, donc les frères remontent, tandis qu'opacity laisse la géométrie intacte et rend simplement les pixels affichés transparents.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "overflow: 'scroll' est-il une valeur d'overflow valide pour un View simple ?",
    "options": [
      "Oui, il rend le View défilant comme un ScrollView",
      "Oui, sur Android uniquement",
      "Non, l'overflow de RN View accepte 'visible' et 'hidden' ; le défilement requiert un ScrollView",
      "Non, overflow lui-même n'est pas pris en charge sur View"
    ],
    "correctIndex": 2,
    "explanation": "L'overflow de View ne permet que visible ou hidden pour le rognage ; le comportement défilant est fourni par ScrollView ou une liste, pas par un mode d'overflow.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Que fait pointerEvents='box-only' sur un View conteneur ?",
    "options": [
      "Ni la vue ni ses enfants ne reçoivent les touches",
      "Les enfants reçoivent les touches, mais pas la vue elle-même",
      "La vue elle-même peut recevoir les touches, mais pas ses enfants",
      "Les touches traversent tout le sous-arbre jusqu'aux éléments en dessous"
    ],
    "correctIndex": 2,
    "explanation": "box-only inverse box-none : le conteneur participe au système de répondeur tandis que son sous-arbre est ignoré, ce qui est utile pour un arrière-plan tactile qui bloque son contenu.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Pourquoi deux Views frères qui se chevauchent ne peuvent-ils pas compter sur des contextes d'empilement comme en DOM en React Native ?",
    "options": [
      "Les Views n'ont aucun ordre de peinture",
      "Le frère ultérieur est toujours derrière le précédent",
      "Seuls les modules natifs peuvent faire se chevauchent des Views",
      "L'ordre de peinture suit l'ordre des frères et zIndex, et non les règles CSS de contextes d'empilement avec les transforms créant des couches"
    ],
    "correctIndex": 3,
    "explanation": "RN peint dans l'ordre de l'arbre ajusté par zIndex/elevation, sans le modèle complet de contextes d'empilement CSS ; les badges qui se chevauchent doivent donc être ordonnés délibérément plutôt que supposés.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Pourquoi textAlign: 'center' sur Text semble-t-il sans effet dans un Text étroit à largeur automatique ?",
    "options": [
      "L'alignement agit dans la boîte du Text ; la boîte doit donc recevoir une largeur ou être alignée par flex pour centrer à l'intérieur",
      "L'alignement du texte n'est pas pris en charge par RN",
      "center ne fonctionne qu'avec numberOfLines={1}",
      "Le View parent doit être un ScrollView"
    ],
    "correctIndex": 0,
    "explanation": "textAlign positionne les glyphes dans la boîte Text mise en page ; si la boîte épouse le texte, il n'y a aucun mou à aligner, donc il faut d'abord une largeur, alignSelf: 'stretch' ou un centrage par le parent.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Que fait textAlign: 'justify' au Text multiligne en React Native ?",
    "options": [
      "Il étire les lignes sauf la dernière pour que les deux bords s'alignent",
      "Il justifie toutes les lignes, y compris la dernière",
      "Il aligne toutes les lignes à droite comme un texte RTL",
      "Il est silencieusement traité comme 'left'"
    ],
    "correctIndex": 0,
    "explanation": "Le texte justifié distribue l'espace entre les mots pour aligner les lignes des deux côtés, la dernière ligne restant alignée à gauche comme dans une composition normale.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Que contrôle suppressHighlighting={true} sur le Text sélectionnable iOS ?",
    "options": [
      "Si le texte peut être copié",
      "La surbrillance grise de sélection affichée pendant la sélection",
      "Si les liens dans le texte sont touchables",
      "La troncature du texte quand les lignes débordent"
    ],
    "correctIndex": 1,
    "explanation": "Sur iOS, suppressHighlighting masque l'arrière-plan de surbrillance par défaut pendant le appui long de sélection, tandis que selectable autorise toujours la copie.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Un span Text imbriqué peut-il gérer son propre appui avec une prop onPress ?",
    "options": [
      "Non, seul Pressable peut répondre aux appuis",
      "Seulement si le Text externe est aussi un Pressable",
      "Oui, Text prend en charge onPress pour les spans comme les liens en ligne",
      "Uniquement sur Android"
    ],
    "correctIndex": 2,
    "explanation": "Text lui-même est pressable, donc un span imbriqué peut agir comme lien en ligne avec son propre onPress, sans envelopper toute la phrase dans un bouton.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "gestures-and-touch"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Pourquoi un petit lineHeight peut-il rogner les descendantes ou faire se chevaucher un Text imbriqué de tailles différentes ?",
    "options": [
      "lineHeight multiplie fontSize par PixelRatio",
      "Le Text imbriqué ignore entièrement lineHeight",
      "Les lignes sont disposées dans des boîtes de lineHeight, donc des valeurs serrées rognent les glyphes qui dépassent la boîte",
      "lineHeight ne s'applique qu'à la première ligne"
    ],
    "correctIndex": 2,
    "explanation": "Chaque boîte de ligne fait lineHeight de haut ; lorsqu'elle est plus petite que les glyphes (surtout un span imbriqué plus grand), les ascendantes et descendantes débordent ou entrent en collision.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Qu'ajoute letterSpacing à un style Text ?",
    "options": [
      "De l'espace entre les lignes",
      "Un crénage supplémentaire entre les caractères, élargissant le texte",
      "De l'espace avant le premier caractère, uniquement sur le web",
      "Des paires de crénage définies par la police"
    ],
    "correctIndex": 1,
    "explanation": "letterSpacing insère un crénage uniforme après les glyphes, ce qui élargit le texte mesuré et peut le pousser à passer à la ligne plus tôt.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "À quoi sert fontVariant sur le Text React Native ?",
    "options": [
      "À choisir une liste de polices de secours",
      "À activer des fonctionnalités OpenType comme les nombres tabulaires",
      "À basculer entre la synthèse gras et italique",
      "À définir le multiplicateur d'échelle de police"
    ],
    "correctIndex": 1,
    "explanation": "fontVariant sélectionne des fonctionnalités OpenType numériques et stylistiques (par exemple tabular-nums) que la police sous-jacente doit réellement fournir.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Qu'active dataDetectorType='link' sur le Text iOS ?",
    "options": [
      "Le chargement de data URIs comme images",
      "La correction orthographique du contenu textuel",
      "La détection automatique qui rend les URL et numéros de téléphone touchables dans le texte",
      "Les actions du rotor VoiceOver pour les liens"
    ],
    "correctIndex": 2,
    "explanation": "Les détecteurs de données iOS examinent le Text brut à la recherche de liens, de numéros de téléphone et de motifs similaires, et les rendent interactifs sans spans imbriqués explicites.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Comment un span Text imbriqué avec un fontSize différent affecte-t-il la hauteur de la ligne parente ?",
    "options": [
      "Le span le plus grand contribue à la boîte de ligne, donc des tailles mixtes relèvent ou étirent la ligne",
      "La hauteur parente est fixée uniquement par le fontSize externe",
      "Le fontSize imbriqué est ignoré pendant la mise en page",
      "Chaque span reçoit automatiquement sa propre ligne distincte"
    ],
    "correctIndex": 0,
    "explanation": "La mise en page en ligne utilise les glyphes les plus hauts de la ligne pour la hauteur de sa boîte, ce qui explique pourquoi un grand mot imbriqué rend toute la ligne plus haute.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Pourquoi les longues chaînes destinées à l'utilisateur doivent-elles éviter de compter sur la troncature automatique sans numberOfLines ?",
    "options": [
      "La troncature a toujours lieu après deux lignes par défaut",
      "La croissance est limitée par le parent quelle que soit la taille du contenu",
      "Text ne se tronque jamais sans numberOfLines, donc les mises en page peuvent croître sans borne",
      "iOS et Android tronquent identiquement par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Sans numberOfLines, Text passe simplement à la ligne et grandit ; un long titre peut donc pousser les frères hors de l'écran au lieu d'être tronqué par une ellipse.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Comment Metro choisit-il entre logo.png, logo@2x.png et logo@3x.png pour un require ?",
    "options": [
      "Il prend toujours le premier fichier par ordre alphabétique",
      "Le développeur doit brancher avec Platform.OS",
      "Il prend l'échelle d'asset la plus proche du PixelRatio de l'appareil",
      "Il fusionne les trois en un seul bitmap"
    ],
    "correctIndex": 2,
    "explanation": "Metro résout les variantes @2x/@3x selon l'échelle de l'appareil, donc un téléphone 3x reçoit l'asset le plus net sans changement de code.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "platform-specific"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Que rapportent onLoadStart, onLoad et onError sur Image ?",
    "options": [
      "La fréquence d'images d'une image animée",
      "La position de défilement d'une liste parente",
      "La progression de décodage de chaque asset intégré",
      "Le cycle de vie du chargement d'une source particulière"
    ],
    "correctIndex": 3,
    "explanation": "Ces callbacks encadrent le chargement d'une source : start le commence, load signale le succès avec les dimensions, et error signale l'échec pour cette source.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Quand onLoadEnd se déclenche-t-il sur Image ?",
    "options": [
      "Uniquement après un chargement réussi",
      "Quand l'image est retirée de l'arbre",
      "Quand le chargement se termine, qu'il ait réussi ou échoué",
      "Avant onLoadStart"
    ],
    "correctIndex": 2,
    "explanation": "onLoadEnd est le signal d'achèvement symétrique ; les indicateurs liés à start doivent donc y être effacés pour couvrir à la fois les chemins de succès et d'erreur.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Que fait resizeMode='repeat' que 'cover' et 'contain' ne font pas ?",
    "options": [
      "Il met l'image en mosaïque à sa taille naturelle pour remplir la boîte",
      "Il étire l'image de façon non uniforme",
      "Il recadre le centre de l'image",
      "Il met l'image en miroir horizontalement"
    ],
    "correctIndex": 0,
    "explanation": "repeat met le bitmap en mosaïque à sa taille intrinsèque sur toute la boîte, ce qui convient aux motifs mais produit des coutures sur les photos.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Pourquoi les Images distantes ont-elles généralement besoin d'une largeur et d'une hauteur explicites dans le style ?",
    "options": [
      "Les dimensions de style sont requises par TypeScript pour les sources uri",
      "Les en-têtes ne peuvent être envoyés que lorsque la taille est fixée",
      "Sans elles, l'image est traitée comme un GIF",
      "Les images distantes n'ont aucune taille intrinsèque tant qu'elles ne sont pas téléchargées et décodées"
    ],
    "correctIndex": 3,
    "explanation": "Le moteur de mise en page ne peut pas connaître le ratio d'une image distante avant son chargement, donc des dimensions explicites réservent l'espace et évitent les sauts à son arrivée.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Qu'influence la prop priority sur Image (lorsqu'elle est prise en charge) ?",
    "options": [
      "La diligence avec laquelle l'image est récupérée/décodée par rapport aux autres",
      "L'ordre z parmi les images qui se chevauchent",
      "Le resizeMode appliqué",
      "L'ordre d'éviction du cache"
    ],
    "correctIndex": 0,
    "explanation": "priority indique qu'une image principale doit se charger tôt, tandis que les vignettes à basse priorité peuvent être différées, réduisant la contention sur les réseaux lents.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Une Image est purement décorative à côté d'un bouton étiqueté. Quelle est la bonne pratique ?",
    "options": [
      "Lui donner le même libellé que le bouton",
      "Définir resizeMode='contain' comme correctif d'accessibilité",
      "L'envelopper dans un Pressable sans libellé",
      "La masquer de l'accessibilité avec accessibilityElementsHidden/importantForAccessibility selon le cas"
    ],
    "correctIndex": 3,
    "explanation": "Les images décoratives ne doivent pas ajouter de bruit à la traversée du lecteur d'écran ; les masquer (de façon adaptée à la plateforme) pendant que le contrôle conserve son libellé évite les annonces en double.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "accessibility"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Que se passe-t-il si source passe d'une uri à une autre sur une Image montée ?",
    "options": [
      "L'ancien bitmap reste jusqu'au remontage du composant",
      "Une erreur est levée car source est immutable",
      "Seuls les en-têtes de la nouvelle source sont appliqués",
      "La nouvelle source commence à se charger et remplace l'image affichée dès qu'elle est prête"
    ],
    "correctIndex": 3,
    "explanation": "Image réagit aux changements de la prop source en chargeant la nouvelle uri et en échangeant le bitmap rendu dès qu'il est disponible.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "state-and-props"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Pourquoi fournir width et height dans un objet source distant peut-il aider la mise en page ?",
    "options": [
      "Cela évite d'avoir besoin d'un style quelconque",
      "Cela force le serveur à renvoyer cette taille",
      "Cela annonce le ratio avant l'arrivée des octets, pour réserver l'espace",
      "Cela désactive le cache pour cette image"
    ],
    "correctIndex": 2,
    "explanation": "Des dimensions intrinsèques connues permettent à la mise en page de réserver immédiatement la boîte au bon ratio, réduisant les sauts de défilement à l'arrivée des octets (bien que le dimensionnement par style reste prioritaire pour l'affichage).",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "À quoi sert onProgress sur Image sur les plateformes qui le prennent en charge ?",
    "options": [
      "À rapporter la progression d'animation des GIF",
      "À rapporter les octets téléchargés pendant le chargement d'une image distante",
      "À rapporter la progression de défilement d'une liste",
      "À rapporter la progression d'envoi d'images POSTées"
    ],
    "correctIndex": 1,
    "explanation": "onProgress diffuse des événements partiels de téléchargement pour les grandes images distantes, afin d'afficher un indicateur déterminé ; la prise en charge variant selon la plateforme, il ne peut pas être le seul retour.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Que définit flexBasis sur un enfant flex ?",
    "options": [
      "Sa taille sur l'axe transversal",
      "Sa taille de base sur l'axe principal avant la distribution grow/shrink",
      "Sa marge depuis le bord du parent",
      "Sa taille minimale qui ne peut jamais rétrécir"
    ],
    "correctIndex": 1,
    "explanation": "flexBasis est la taille de départ sur l'axe principal que flexGrow et flexShrink ajustent ensuite ; lorsqu'elle est définie, elle remplace le dimensionnement auto/contenu.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "À quoi se développe le raccourci flex flex: 1 en React Native (Yoga) ?",
    "options": [
      "flexGrow: 1, flexShrink: 0, flexBasis: auto",
      "flexGrow: 1, flexShrink: 1, flexBasis: 0",
      "flexGrow: 0, flexShrink: 1, flexBasis: auto",
      "Uniquement flexGrow: 1, sans comportement de rétrécissement"
    ],
    "correctIndex": 1,
    "explanation": "flex: 1 signifie grandir dans l'espace libre et rétrécir en cas de trop-plein à partir d'une base de 0, ce qui explique pourquoi des frères flex:1 égaux se partagent l'espace uniformément.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Que change le style order sur les enfants flex ?",
    "options": [
      "L'ordre de peinture/accessibilité et l'ordre visuel se réordonnent tous deux légalement partout",
      "L'ordre de placement visuel le long de l'axe, sans changer l'ordre de l'arbre",
      "L'enfant qui reçoit le focus en premier pour les lecteurs d'écran",
      "Le zIndex de l'enfant"
    ],
    "correctIndex": 1,
    "explanation": "order réordonne visuellement les boîtes pour la mise en page, mais l'ordre de l'arbre de composants (et donc la traversée d'accessibilité typique) est inchangé ; il ne doit donc pas servir à corriger l'ordre de lecture.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "accessibility"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Quel est le comportement alignItems par défaut pour un enfant flex sans taille sur l'axe transversal ?",
    "options": [
      "'flex-start', pour conserver sa taille intrinsèque",
      "'center' dans chaque conteneur",
      "'stretch', pour remplir l'axe transversal du conteneur",
      "'baseline' par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Yoga utilise par défaut alignItems à stretch ; un enfant sans taille transversale explicite est étiré, tandis qu'une taille explicite refuse l'étirement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "En quoi alignSelf: 'auto' diffère-t-il des autres valeurs d'alignSelf ?",
    "options": [
      "Il délègue à la valeur alignItems du parent",
      "Il centre l'enfant",
      "Il étire quelles que soient les réglages du parent",
      "Il retire l'enfant du flux"
    ],
    "correctIndex": 0,
    "explanation": "auto signifie hériter de l'alignItems du conteneur pour cet enfant ; les valeurs explicites le remplacent pour cet élément uniquement.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Pourquoi margin: 'auto' n'est-il pas une technique de centrage fiable en React Native ?",
    "options": [
      "Les marges ne peuvent pas être négatives",
      "Les marges auto ne fonctionnent qu'à l'intérieur d'un ScrollView",
      "Yoga ne distribue pas les marges auto comme la mise en page CSS web pour centrer",
      "Elles requièrent StyleSheet.create"
    ],
    "correctIndex": 2,
    "explanation": "La distribution de l'espace libre se fait avec justifyContent/alignItems et flex en RN ; les marges auto ne procurent pas le comportement de centrage CSS web auquel les développeurs peuvent s'attendre.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Qu'ajoutent rowGap et columnGap au raccourci gap ?",
    "options": [
      "Des espaces uniquement entre les lignes retournées, pas dans une ligne",
      "Un padding à l'intérieur de chaque enfant",
      "Un espacement indépendant pour les axes lignes et colonnes dans les mises en page retournées",
      "Des décalages de positionnement absolu"
    ],
    "correctIndex": 2,
    "explanation": "gap définit les deux axes à la fois ; rowGap/columnGap règlent séparément l'espacement des lignes et celui des éléments, ce qui compte dans les grilles retournées.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Comment un enfant flex positionné en absolu est-il placé lorsque top/left sont omis ?",
    "options": [
      "Toujours dans le coin supérieur gauche du parent",
      "À sa position statique dictée par l'alignement justifyContent/alignItems",
      "Centré automatiquement dans le parent",
      "Il ne peut pas être placé sans décalages et s'effondre"
    ],
    "correctIndex": 1,
    "explanation": "Les enfants absolus participent à l'alignement via leur position statique ; alignItems/justifyContent peuvent donc placer un badge sans décalages explicites.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Lorsqu'un enfant en position relative définit top: 10, que se passe-t-il pour les frères dans le flux ?",
    "options": [
      "L'enfant est peint 10 plus bas, mais les positions de mise en page des frères sont inchangées",
      "Les frères descendent aussi de 10",
      "Le parent grandit de 10",
      "L'enfant quitte le flux comme en absolu"
    ],
    "correctIndex": 0,
    "explanation": "Les décalages relatifs ne déplacent que la boîte peinte ; Yoga réserve l'espace de flux d'origine, donc les voisins ne refluent pas.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Qu'aligne alignItems: 'baseline' dans une rangée d'enfants Text ?",
    "options": [
      "Les bords inférieurs des boîtes",
      "Leurs lignes de base de texte pour que les glyphes s'alignent typographiquement",
      "Les centres des boîtes",
      "Les bords supérieurs quelle que soit la taille de police"
    ],
    "correctIndex": 1,
    "explanation": "L'alignement sur ligne de base aligne la ligne de base invisible du texte entre des polices de tailles différentes, ce que l'alignement par bords de boîte ne peut pas obtenir.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "text"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Que renvoie StyleSheet.create pour chaque style nommé dans les builds de développement ?",
    "options": [
      "Un objet simple que vous pouvez librement muter",
      "Une chaîne de nom de classe CSS",
      "Une instance de View native",
      "Une référence de style enregistré validée contre les propriétés connues"
    ],
    "correctIndex": 3,
    "explanation": "create valide les clés en développement et enregistre le style afin que le moteur de rendu puisse résoudre une référence stable au lieu de renvoyer le contenu de l'objet à chaque rendu.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Pourquoi muter un objet résultat de StyleSheet.create (styles.card.opacity = 1) est-il peu fiable ?",
    "options": [
      "Les styles enregistrés sont gelés/résolus par référence, donc la mutation peut ne pas être prise en compte ni signalée",
      "L'opacité ne peut pas être définie après la création, par règle de plateforme",
      "La mutation ne fonctionne qu'en TypeScript",
      "Cela requiert un nouveau NavigationContainer"
    ],
    "correctIndex": 0,
    "explanation": "Une fois enregistré, le moteur de rendu résout la définition d'origine ; modifier ensuite l'objet JS ne met pas le style enregistré à jour de façon fiable, donc créez un nouveau style ou utilisez une surcharge en tableau.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Que se passe-t-il pour les noms de propriétés de style inconnus passés à StyleSheet.create en développement ?",
    "options": [
      "Ils sont silencieusement transmis au natif",
      "Ils deviennent des props d'accessibilité",
      "Ils avertissent/échouent car create valide contre les propriétés prises en charge",
      "Ils sont convertis en pourcentages"
    ],
    "correctIndex": 2,
    "explanation": "La validation en développement attrape tôt des fautes comme margnTop ; en production, les clés inconnues sont beaucoup moins visibles, ce qui rend create au niveau du module plus sûr que les objets improvisés.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Comment StyleSheet.flatten traite-t-il les tableaux imbriqués et les entrées faux ?",
    "options": [
      "Il ne conserve que la première entrée",
      "Il aplatit récursivement les tableaux, ignore false/undefined/null, et les propriétés ultérieures l'emportent",
      "Il lève une erreur sur les entrées faux",
      "Il concatène les valeurs pour les propriétés numériques"
    ],
    "correctIndex": 1,
    "explanation": "flatten est l'outil qui résout les tableaux de styles (y compris les entrées conditionnelles false) en un seul objet, les entrées ultérieures remplaçant les précédentes.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Pourquoi préférer un objet de styles partagé pour de nombreuses lignes de liste identiques plutôt que construire des objets en ligne équivalents ?",
    "options": [
      "Les styles en ligne ne peuvent pas être utilisés dans les listes",
      "Les références enregistrées partagées restent identiques entre les rendus, aidant les lignes mémoïsées à sauter le travail",
      "Les objets en ligne sont illégaux dans le renderItem de FlatList",
      "Les styles partagés ajoutent automatiquement des clés"
    ],
    "correctIndex": 1,
    "explanation": "Des références de style stables préservent l'égalité référentielle afin que les lignes React.memo ne soient pas invalidées par un objet de style fraîchement alloué à chaque rendu.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Quelle est la différence sémantique entre elevation sur Android et les props shadow sur iOS ?",
    "options": [
      "Ce sont des alias définis par StyleSheet.create",
      "elevation fonctionne sur iOS, les ombres sur Android",
      "Les deux sont ignorés dans la Nouvelle Architecture",
      "elevation pilote l'ombre/ordre de hauteur Android ; iOS utilise shadowColor/Offset/Opacity/Radius"
    ],
    "correctIndex": 3,
    "explanation": "Android n'a pas de modèle d'ombre iOS, donc elevation synthétise une ombre et influence l'ordre de chevauchement ; iOS requiert les quatre props d'ombre et ignore elevation.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Pourquoi étaler un objet StyleSheet dans un style en ligne ({...styles.card}) peut-il annuler ses bénéfices ?",
    "options": [
      "L'étalement n'est pas pris en charge dans les props de style",
      "Il convertit les couleurs en pourcentages",
      "Il désenregistre le style en un nouvel objet simple à chaque rendu, perdant identité stable et validation",
      "Il force un nouveau rendu de toute l'application"
    ],
    "correctIndex": 2,
    "explanation": "L'étalement copie les valeurs dans un objet frais à chaque rendu, abandonnant l'enregistrement et la stabilité référentielle sur lesquels comptent les descendants mémoïsés.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Que fournit StyleSheet.absoluteFillObject ?",
    "options": [
      "Un style qui remplit uniquement la largeur de l'écran",
      "Un style épinglant un enfant à tous les bords du parent (position absolue avec décalages 0)",
      "Un style enregistré nommé absoluteFill",
      "Le raccourci Flex: 1"
    ],
    "correctIndex": 1,
    "explanation": "absoluteFillObject est la forme objet simple de absoluteFill, à composer dans des tableaux, utile pour les superpositions devant couvrir leur parent.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Pourquoi garder les surcharges dynamiques de couleur comme dernière entrée de tableau plutôt que modifier le style de base ?",
    "options": [
      "Les styles de base ne peuvent pas être partagés",
      "Modifier la base muterait chaque ligne",
      "Les entrées ultérieures de tableau l'emportent, donc {[styles.base, {color}]} superpose une surcharge par instance sur une base stable",
      "Les objets en fin de tableau ne sont traités que nativement"
    ],
    "correctIndex": 2,
    "explanation": "L'ordre de résolution des tableaux fait que l'objet dynamique en fin remplace uniquement color, tandis que la base enregistrée reste partagée et stable entre les lignes.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "state-and-props"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "À quoi se résout StyleSheet.hairlineWidth et pourquoi l'utiliser pour les séparateurs ?",
    "options": [
      "Exactement 1dp sur chaque appareil",
      "La largeur du trait de police le plus fin",
      "La ligne la plus fine que l'appareil peut dessiner, évitant des séparateurs 1px flous sur les écrans haute densité",
      "Une largeur qui suit la taille de police"
    ],
    "correctIndex": 2,
    "explanation": "hairlineWidth s'adapte au PixelRatio afin qu'un séparateur reste net au lieu d'apparaître comme une ligne délavée ou doublée sur les écrans de classe rétina.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Que contrôle windowSize sur FlatList ?",
    "options": [
      "Le nombre de fenêtres d'éléments rendus autour de la zone visible",
      "La taille de la fenêtre du téléphone en dp",
      "La vitesse de défilement pendant l'élan",
      "Le nombre de colonnes d'une grille"
    ],
    "correctIndex": 0,
    "explanation": "windowSize (en longueurs de fenêtre d'affichage) borne la fenêtre rendue afin que les lignes lointaines soient démontées, échangeant un petit risque de blanc lors des lancers rapides contre une mémoire bornée.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Que limite maxToRenderPerBatch sur FlatList ?",
    "options": [
      "Les éléments rendus dans chaque lot incrémental après le rendu initial",
      "Les éléments récupérés par requête réseau",
      "Les colonnes par rangée en mode numColumns",
      "La distance que la liste peut parcourir par geste"
    ],
    "correctIndex": 0,
    "explanation": "Plafonner les rendus par lot répartit le travail de montage entre les cadres afin qu'une grande liste initiale ne bloque pas le thread JS en un seul passage.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Pourquoi getItemLayout a-t-il besoin d'une hauteur de ligne fixe pour être correct ?",
    "options": [
      "Ce n'est qu'une indication et n'importe quelle hauteur convient",
      "FlatList l'utilise pour calculer les décalages sans mesurer, donc des hauteurs fausses placent mal les cibles de défilement",
      "Il définit lui-même la hauteur de ligne",
      "Il ne s'applique qu'à SectionList"
    ],
    "correctIndex": 1,
    "explanation": "Avec getItemLayout, la liste peut appeler scrollToIndex instantanément et dimensionner son contenu sans mesurer les cellules ; des longueurs inexactes corrompent cette arithmétique.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Que change numColumns={3} sur FlatList dans la mise en page et les clés ?",
    "options": [
      "Il rend trois listes côte à côte",
      "Il désactive la virtualisation",
      "Il requiert des données SectionList",
      "Il crée une grille en enveloppant les éléments en rangées de trois, nécessitant toujours des clés uniques par élément"
    ],
    "correctIndex": 3,
    "explanation": "numColumns dispose les éléments en grille via le même moteur de rendu virtualisé ; le retour à la ligne est géré en interne tandis que keyExtractor identifie toujours les éléments.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Que rend ListEmptyComponent et quand ?",
    "options": [
      "Pendant le chargement des données depuis le réseau",
      "Après le dernier élément comme pied de page",
      "Uniquement lorsque onEndReached se déclenche",
      "Lorsque data a une longueur nulle, en remplaçant la zone des éléments"
    ],
    "correctIndex": 3,
    "explanation": "ListEmptyComponent est le substitut pour zéro donnée (message plus appel à l'action), distinct des emplacements d'en-tête/pied de page rendus une fois autour du contenu.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Pourquoi les gestionnaires onEndReached doivent-ils se protéger contre les récupérations concurrentes ?",
    "options": [
      "FlatList le déclenche une fois par session d'application",
      "Il ne se déclenche qu'à la fin de l'élan",
      "La protection ne vaut que pour SectionList",
      "Il peut se déclencher à répétition pendant que le contenu est dans le seuil pendant une récupération, causant des requêtes de page en double"
    ],
    "correctIndex": 3,
    "explanation": "Le déclenchement basé sur un seuil n'est pas déclenché sur front par page ; un drapeau d'en-cours (ou la vérification de hasNextPage) est donc requis pour éviter de récupérer deux fois la même page.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Que requiert scrollToIndex lorsque getItemLayout n'est pas fourni ?",
    "options": [
      "Rien, il fonctionne toujours instantanément",
      "La liste doit être inversée",
      "Une SectionList à la place",
      "FlatList doit déjà avoir rendu/mesuré jusqu'à cet index, sinon il échoue et le signale via onScrollToIndexFailed"
    ],
    "correctIndex": 3,
    "explanation": "Sans décalages connus, la liste ne peut pas sauter à un index non rendu ; le callback d'échec permet à l'application de réessayer après rendu, ou getItemLayout supprime le problème.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "debugging"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Que change horizontal={true} sur FlatList au-delà de la direction ?",
    "options": [
      "Il échange l'axe de défilement et inverse les attentes de mise en page des éléments",
      "Il désactive windowSize",
      "Il en fait une SectionList",
      "Il supprime le besoin de clés"
    ],
    "correctIndex": 0,
    "explanation": "Le mode horizontal défile latéralement et dispose les éléments en rangée, donc les largeurs et les longueurs getItemLayout renvoient à l'axe horizontal.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Pourquoi CellComponent est-il rarement nécessaire sur FlatList ?",
    "options": [
      "Il est entièrement déprécié",
      "Il remplace la prop data",
      "Il permet d'envelopper chaque cellule (par exemple pour la mesure ou les gestes), mais la logique de clé/mise en page appartient généralement aux rangées renderItem",
      "Il ne fonctionne que sur le web"
    ],
    "correctIndex": 2,
    "explanation": "CellComponent personnalise le conteneur de cellule virtualisé ; la plupart des comportements de rangée sont plus simples dans renderItem, donc CellComponent est réservé à la mesure ou aux besoins natifs par cellule.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Que fait legacyInvertedDefault dans les versions récentes de FlatList (lorsqu'il est présent) ?",
    "options": [
      "Il active le rendu inversé par défaut pour les listes de type chat",
      "Il trie automatiquement les données par ordre décroissant",
      "Il change la valeur historique par défaut de inverted ; vérifiez les valeurs par défaut de la version avant de supposer l'orientation chat",
      "Il désactive maintainVisibleContentPosition"
    ],
    "correctIndex": 2,
    "explanation": "La prop existe car la valeur par défaut historique de inverted a changé entre versions ; compter sur le basculement chat sans vérifier la valeur par défaut produit des listes à l'envers.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue navigate de push dans un navigateur de pile ?",
    "options": [
      "push revient en arrière vers un écran existant",
      "navigate va vers un écran existant dans la pile s'il est présent (avec fusion des params) ou l'empile ; push ajoute toujours une nouvelle instance",
      "navigate ne sert que pour les onglets",
      "push ne sert que pour les modales"
    ],
    "correctIndex": 1,
    "explanation": "navigate dédoublonne par nom d'écran et fusionne les params dans la route existante, tandis que push empile délibérément une autre copie (par exemple détail-vers-détail).",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Pourquoi l'état de navigation doit-il vivre dans NavigationContainer plutôt que dans le useState d'un composant ?",
    "options": [
      "Le conteneur possède le linking, la gestion des deep links et l'intégration de restauration d'état pour tous les navigateurs qu'il contient",
      "useState ne peut pas contenir d'écrans",
      "Cela améliore les performances de FlatList",
      "Ce n'est requis que pour TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Le conteneur est le point d'intégration unique pour la configuration de linking, l'état persisté et le thème ; dupliquer cette logique dans les écrans casse les deep links et la restauration.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Que mappe une configuration de linking dans React Navigation ?",
    "options": [
      "Les chemins d'URL vers l'état de navigation/noms d'écran pour les deep links",
      "Les noms StyleSheet vers les routes",
      "Les endpoints API vers les appels fetch",
      "Les icônes d'onglet vers les libellés"
    ],
    "correctIndex": 0,
    "explanation": "La configuration de linking traduit les URL entrantes (et les chemins générés) en écrans et params, permettant aux liens externes et aux notifications d'ouvrir la bonne route.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Que identifie uniquement route.key à propos d'une instance d'écran ?",
    "options": [
      "Cette instance de route montée en particulier, même parmi des doublons du même écran",
      "Son nom d'écran",
      "Son index d'onglet",
      "Son préfixe de deep link"
    ],
    "correctIndex": 0,
    "explanation": "Deux copies empilées de Details partagent un nom mais ont des clés différentes, ce qui est la bonne identité pour l'état par instance et les effets de focus.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Pourquoi préférer les params pour les petits arguments d'écran sérialisables plutôt que passer des objets entiers de façon non sérialisable ?",
    "options": [
      "Les params sont stockés automatiquement dans AsyncStorage",
      "Les objets ne peuvent pas être passés du tout",
      "L'état de navigation doit rester sérialisable pour la persistance, la restauration et les deep links",
      "Les params sont chiffrés"
    ],
    "correctIndex": 2,
    "explanation": "Les params sérialisables survivent à la réhydratation d'état et peuvent être encodés dans des deep links ; des fonctions ou des instances de classe dans les params cassent la restauration.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "storage"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Que préserve un navigateur d'onglets lors d'un changement d'onglet par défaut (onglets mobiles) ?",
    "options": [
      "Rien, les écrans sont démontés et perdent défilement/état",
      "Seul le premier onglet conserve l'état",
      "Les écrans montés conservent état/défilement tandis que l'onglet actif change",
      "Il réinitialise la pile de chaque onglet"
    ],
    "correctIndex": 2,
    "explanation": "Les écrans d'onglet restent montés (montage différé mis à part), donc revenir illes restaure défilement et état local, contrairement à un pop de pile qui démonte l'écran.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Quel est le rôle d'un navigateur racine (parent) dans une grande application React Navigation ?",
    "options": [
      "Il rend lui-même tous les écrans sans enfants",
      "Il remplace NavigationContainer",
      "Il stocke les données dans AsyncStorage",
      "Il compose les piles/onglets de fonctionnalités et conditionne les flux comme auth contre app"
    ],
    "correctIndex": 3,
    "explanation": "Un navigateur racine monte conditionnellement la pile d'authentification ou l'application principale selon l'état, gardant les navigateurs de fonctionnalités imbriqués et structurés indépendamment.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Pourquoi navigation.setParams fusionne-t-il au lieu de remplacer les params de route ?",
    "options": [
      "Pour éviter les nouveaux rendus",
      "Parce que les params sont immuables",
      "Seul le web prend en charge la fusion",
      "Pour qu'un écran puisse mettre à jour un param (le filtre courant) sans renvoyer et perdre les autres"
    ],
    "correctIndex": 3,
    "explanation": "La fusion permet à un écran de corriger ses propres params incrémentalement ; le remplacement forcerait chaque écrivain à connaître l'ensemble complet des params.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Que fait detachInactiveScreens dans une pile native sur Android ?",
    "options": [
      "Il désinstalle les écrans inactifs",
      "Il détache les écrans natifs inactifs de la fenêtre pour économiser la mémoire tout en préservant l'état de navigation",
      "Il les retire de l'historique de la pile",
      "Il ne s'applique qu'à iOS"
    ],
    "correctIndex": 1,
    "explanation": "Le détachement libère les ressources de vue native des écrans couverts sans détruire l'état de navigation JS, réduisant la pression mémoire sur les appareils Android d'entrée de gamme.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "performance",
      "platform-specific"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Pourquoi les options d'écran dépendant des params de route doivent-elles être définies via navigation.setOptions dans l'écran ?",
    "options": [
      "Les options statiques ne peuvent pas être utilisées du tout",
      "Les valeurs par route comme un titre dynamique ne sont connues que depuis les params/l'état dans l'écran",
      "La configuration d'en-tête doit vivre dans AsyncStorage",
      "Cela évite NavigationContainer"
    ],
    "correctIndex": 1,
    "explanation": "Les options statiques du navigateur ne peuvent pas voir les params d'une route précise ; les écrans utilisent donc setOptions (souvent dans un effet de mise en page) pour les titres dérivés de leurs propres données.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un contrat de props contrôlées dans un composant feuille React Native ?",
    "options": [
      "L'enfant possède l'état et ignore les props",
      "Le parent possède la valeur, l'enfant l'affiche et rapporte les changements via des callbacks",
      "Les props ne sont lues qu'une fois au montage",
      "Le contexte remplace entièrement les callbacks"
    ],
    "correctIndex": 1,
    "explanation": "Contrôlé signifie que le parent est la source de vérité : l'enfant affiche props.value et rappelle en cas de changement, donc deux sources ne divergent jamais.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Quand copier une prop dans l'état est-il légitime plutôt qu'un anti-pattern ?",
    "options": [
      "Chaque fois que la prop pourrait changer plus tard",
      "Jamais, les copies sont toujours fausses",
      "Quand la copie est un brouillon éditable amorcé une fois par conception (et réinitialisé en cas de changement d'identité)",
      "Uniquement pour les nombres, pas les objets"
    ],
    "correctIndex": 2,
    "explanation": "Un état de brouillon local amorcé depuis les props va bien si le composant laisse intentionnellement l'utilisateur éditer une copie et définit quand il se ré-amorce (changement de clé ou réinitialisation explicite).",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Pourquoi l'état de liste doit-il être mis à jour de façon immuable (nouveaux tableaux/objets) plutôt que par mutation ?",
    "options": [
      "La mutation est plus lente sur Hermes en particulier",
      "La détection de changement et la mémoïsation reposent sur de nouvelles références ; la mutation masque les changements à React",
      "RN interdit push/splice à l'exécution",
      "Les mises à jour immuables ne sont thread-safe que pour cela"
    ],
    "correctIndex": 1,
    "explanation": "React compare les références, donc muter sur place produit la même référence et les enfants mémoïsés/les sorties d'état sautent la mise à jour.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Que déplacent les motifs de rendu des enfants comme props (par exemple les callbacks type renderItem) ?",
    "options": [
      "L'état dans AsyncStorage",
      "Les décisions de mise en page/rendu vers le parent tandis que les données/l'état restent là où ils appartiennent",
      "La navigation dans les props",
      "Les styles dans le code natif"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks de rendu permettent au composant définisseur de contrôler la présentation sans posséder les données de l'enfant, séparant qui rend de qui détient l'état.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Pourquoi l'état dérivé (recalculer des comptes depuis des listes) est-il préféré au stockage de la liste et du compte dans l'état ?",
    "options": [
      "Les comptes ne peuvent pas être stockés",
      "L'état dérivé est mis en cache dans AsyncStorage",
      "Cela évite de remonter l'état",
      "Les valeurs dérivées ne peuvent pas se désynchroniser de leur source lorsqu'elles sont calculées pendant le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Calculer pendant le rendu depuis props/état garantit que le compte correspond toujours à la liste ; une copie stockée exige une synchronisation manuelle à chaque site de mutation.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Que garantit un changement de clé sur un composant en React ?",
    "options": [
      "Il se rend à nouveau avec de nouvelles props mais conserve l'état local",
      "Il ne change que l'animation",
      "Il remonte le composant, réinitialisant l'état local aux valeurs initiales",
      "Il déplace l'état vers le parent"
    ],
    "correctIndex": 2,
    "explanation": "Une clé différente est une identité différente, donc React démonte l'ancienne instance et en monte une nouvelle ; c'est la réinitialisation idiomatique pour un état de brouillon amorcé.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Quand faut-il remonter l'état à un ancêtre commun plutôt que le garder local ?",
    "options": [
      "Toujours tout remonter globalement",
      "Ne jamais remonter, utiliser le contexte à la place",
      "Remonter uniquement lorsque des frères (ou un parent) doivent lire/modifier la même valeur ; sinon le garder colocalisé",
      "Remonter lorsqu'une valeur dépasse 100 caractères"
    ],
    "correctIndex": 2,
    "explanation": "La colocalisation minimise les nouveaux rendus et le couplage ; la remontée ne se justifie que par une propriété partagée, pas par habitude.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Quel risque y a-t-il à passer un objet store entier comme prop à de nombreuses feuilles ?",
    "options": [
      "Les feuilles ne peuvent pas le lire",
      "Les props doivent être sérialisables vers le natif",
      "Tout changement du store re-rend chaque feuille recevant l'objet, même si sa tranche est inchangée",
      "Cela casse NavigationContainer"
    ],
    "correctIndex": 2,
    "explanation": "Les props larges élargissent le rayon de re-rendu ; passer des tranches étroites (ou mémoïser les sélecteurs) évite que des mises à jour sans rapport ne se propagent.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Pourquoi des callbacks stables comme props de fonction sont-ils préférables aux flèches en ligne pour les enfants mémoïsés ?",
    "options": [
      "Une identité useCallback stable permet à memo de sauter le re-rendu lorsque les autres props sont inchangées",
      "Les flèches en ligne ne peuvent pas fermer sur des valeurs",
      "Les flèches en ligne s'exécutent sur le thread natif",
      "Les callbacks doivent être stockés dans l'état"
    ],
    "correctIndex": 0,
    "explanation": "La mémoïsation est référentielle pour les props aussi, donc une nouvelle flèche à chaque rendu ressemble à un changement même lorsque le comportement est identique.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks",
      "performance"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Que protège le traitement des props comme en lecture seule dans les rendus concurrents/StrictMode ?",
    "options": [
      "Cela arrête les erreurs TypeScript",
      "Cela rend les props sérialisables",
      "Cela garde les rendus purs et répétables, donc le double rendu ou les rendus écartés ne peuvent pas corrompre les données",
      "Cela empêche la navigation"
    ],
    "correctIndex": 2,
    "explanation": "Les props sont des entrées appartenant au parent ; les muter rend le rendu impur et casse sous la double invocation, le regroupement et le travail concurrent écarté.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "En quoi useLayoutEffect diffère-t-il de useEffect dans le timing en React Native ?",
    "options": [
      "Il s'exécute avant la peinture/mise en page selon la sémantique web, de façon synchrone après les mutations DOM (vue native) avant le cadre suivant",
      "Il ne s'exécute qu'au montage",
      "Il remplace le besoin de nettoyage",
      "Il s'exécute sur le thread natif"
    ],
    "correctIndex": 0,
    "explanation": "Les effets de mise en page s'exécutent après les mutations de vue mais avant que le navigateur peigne (par analogie avant la présentation du cadre suivant), donc les mesures lues dedans évitent un scintillement visible ; les effets ordinaires s'exécutent après la peinture.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Pourquoi les dépendances d'effet doivent-elles inclure les valeurs lues dans l'effet ?",
    "options": [
      "React exige des listes exhaustives pour les performances",
      "Les deps ne sont qu'une suggestion de lint sans effet à l'exécution",
      "Inclure les deps provoque des doubles abonnements",
      "Des deps manquantes capturent des valeurs périmées, donc l'effet peut agir sur d'anciennes données"
    ],
    "correctIndex": 3,
    "explanation": "La fermeture capture les valeurs du rendu ; des deps incomplètes signifient que l'effet continue de s'exécuter avec la copie capturée (périmée) jusqu'à ce qu'une dep listée change.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Que garantit la forme de mise à jour fonctionnelle setCount(c => c + 1) par rapport à setCount(count + 1) ?",
    "options": [
      "Elle regroupe automatiquement même hors de React",
      "Elle écrit dans AsyncStorage",
      "Elle saute le nouveau rendu",
      "Elle reçoit le dernier état en file, ce qui est sûr lorsque plusieurs mises à jour se produisent dans un gestionnaire"
    ],
    "correctIndex": 3,
    "explanation": "Les mises à jour fonctionnelles s'enchaînent sur la valeur en attente la plus récente, tandis que count+1 snapshot la valeur du temps de rendu et peut perdre des incréments dans un même lot.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Quand muter ref.current est-il le bon outil plutôt que l'état ?",
    "options": [
      "Pour les valeurs qui doivent déclencher un nouveau rendu",
      "Pour les valeurs de champs de formulaire affichées à l'écran",
      "Pour les valeurs à évolution rapide (minuteurs, position de défilement, valeurs d'animation) qui ne doivent pas re-rendre",
      "Pour les params de navigation"
    ],
    "correctIndex": 2,
    "explanation": "Les refs détiennent des valeurs mutables invisibles pour le rendu, idéales pour les poignées/minuteurs/positions où une mise à jour d'état causerait des rendus coûteux ou saccadés.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Quel problème useCallback résout-il que useMemo sur la fonction seule ne résout pas entièrement ?",
    "options": [
      "Il mémoïse l'identité du callback afin que les enfants mémoïsés voient une prop stable entre les rendus",
      "Il fait s'exécuter les fonctions nativement",
      "Il limite les appels par débounce",
      "Il persiste les callbacks"
    ],
    "correctIndex": 0,
    "explanation": "useCallback mémoïse l'identité (deps permettant), ce que React.memo compare exactement ; une flèche en ligne simple est une nouvelle référence à chaque rendu.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Que fait useContext lorsqu'aucun Provider n'existe au-dessus du composant ?",
    "options": [
      "Il renvoie la valeur par défaut du contexte",
      "Il lève immédiatement une erreur",
      "Il renvoie toujours undefined",
      "Il crée un provider implicite"
    ],
    "correctIndex": 0,
    "explanation": "Sans provider, le hook retombe sur createContext(defaultValue), ce qui explique pourquoi les valeurs par défaut doivent être des substituts sûrs plutôt que de supposer un provider.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Pourquoi un réducteur avec des objets d'action passe-t-il mieux à l'échelle que de nombreux drapeaux booléens useState ?",
    "options": [
      "Les réducteurs s'exécutent sur le thread natif",
      "Les drapeaux ne peuvent pas être trois ou plus",
      "Les actions sont stockées dans AsyncStorage",
      "Les transitions sont des règles explicites de type machine à états dans une fonction pure unique, réduisant les combinaisons impossibles de drapeaux"
    ],
    "correctIndex": 3,
    "explanation": "Un réducteur centralise les transitions autorisées, donc les combinaisons invalides (chargement et erreur simultanés via des drapeaux égarés) deviennent irreprésentables.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "À quoi aide useDeferredValue dans un filtre lourd à chaque frappe ?",
    "options": [
      "À stocker la requête de façon persistante",
      "À supprimer le besoin de mémoïsation",
      "À déplacer le filtrage dans le code natif",
      "À laisser une saisie urgente se rendre immédiatement tandis que la liste coûteuse retarde sur la valeur différée"
    ],
    "correctIndex": 3,
    "explanation": "La copie différée se met à jour hors du chemin urgent, gardant le TextInput réactif tandis que React re-rend la liste lorsqu'elle rattrape son retard.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Quel contrat un hook personnalisé doit-il respecter pour être un hook (et non une fonction simple) ?",
    "options": [
      "Il doit renvoyer du JSX",
      "Il doit accepter des props",
      "Il doit utiliser useState",
      "Il doit appeler uniquement des hooks sans condition au niveau supérieur et être nommé useX"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks personnalisés sont des hooks en suivant les Règles des Hooks et le nommage ; le lint et le répartiteur de React imposent le motif d'appel inconditionnel au niveau supérieur.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Pourquoi lire ref.current pendant le rendu peut-il être faux alors qu'il détient une valeur ?",
    "options": [
      "Les refs sont vides pendant le rendu en RN",
      "Les refs ne détiennent que des nœuds DOM",
      "La lecture des refs requiert un effet, par loi TypeScript",
      "Le rendu peut être écarté/répété en concurrence, et les écritures de ref pendant le rendu dépendent de l'ordre"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu concurrent peut écarter des rendus, donc muter/lire une ref avec des effets de bord pendant le rendu fait dépendre la sortie d'un travail qui peut ne jamais être validé.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Qu'ajoute inputMode (lorsqu'il est pris en charge) au-delà de keyboardType sur TextInput ?",
    "options": [
      "Il définit la couleur du placeholder",
      "Il désactive la correction automatique",
      "Il indique le type de saisie sémantique aux claviers/autofill de la plateforme au-delà de la disposition brute des touches",
      "Il soumet le formulaire"
    ],
    "correctIndex": 2,
    "explanation": "keyboardType choisit les touches ; inputMode/textContentType donnent ensemble l'intention de plateforme (email, numérique, recherche) qui pilote aussi l'autofill et les accessoires.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Pourquoi valider les champs de formulaire à la soumission en plus de onChangeText ?",
    "options": [
      "onChangeText ne se déclenche jamais pour la validation",
      "La validation à la soumission remplace l'état contrôlé",
      "RN n'a aucun support de validation onChangeText",
      "Les vérifications pendant la saisie peuvent être prématurées (en pleine frappe) et contournées ; la soumission est le garde-fou faisant autorité avant d'utiliser les données"
    ],
    "correctIndex": 3,
    "explanation": "Les indications en direct améliorent l'UX, mais seule la validation à la soumission voit les valeurs complètes et couvre de façon cohérente les chemins programmatiques/collés.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Que contrôlent contextMenuHidden / les props de style menuItems sur TextInput (lorsqu'ils sont pris en charge) ?",
    "options": [
      "Si le menu couper/copier/sélectionner au appui long apparaît et quels éléments il contient",
      "La hauteur du clavier",
      "Le texte du placeholder",
      "Le libellé de la touche retour"
    ],
    "correctIndex": 0,
    "explanation": "Les menus d'édition de la plateforme peuvent être masqués ou personnalisés par champ, par exemple retirer le collage sur un champ de code, sans affecter la gestion de la valeur.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Pourquoi un TextInput non contrôlé (defaultValue, sans synchronisation onChangeText) complique-t-il la soumission multi-champs ?",
    "options": [
      "Il ne peut pas être soumis",
      "Les entrées non contrôlées perdent le focus",
      "Le parent doit lire les valeurs via des refs/onSubmitEditing plutôt que l'état, dispersant la source de vérité",
      "Ils ignorent keyboardType"
    ],
    "correctIndex": 2,
    "explanation": "Sans état contrôlé, les valeurs ne vivent que dans le champ natif, donc rassembler/valider de nombreux champs requiert une tuyauterie de refs au lieu d'un seul objet d'état.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "hooks"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Qu'activent onFocus/onBlur sur TextInput dans les formulaires ?",
    "options": [
      "Le suivi des champs touchés et l'affichage/masquage des erreurs uniquement après interaction",
      "La soumission automatique des formulaires",
      "Le défilement du clavier hors écran",
      "La définition dynamique de keyboardType par champ autrement impossible"
    ],
    "correctIndex": 0,
    "explanation": "Le suivi focus/blur implémente l'UX d'état touché (ne pas crier les erreurs avant que l'utilisateur quitte un champ) et les indicateurs de progression.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Pourquoi passer autoComplete/textContentType pour les champs de code à usage unique ?",
    "options": [
      "Pour styliser les chiffres",
      "Pour qu'iOS/Android proposent l'autofill du code SMS dans le champ",
      "Pour activer secureTextEntry",
      "Pour désactiver la correction automatique"
    ],
    "correctIndex": 1,
    "explanation": "Déclarer l'intention de code à usage unique permet à l'OS de proposer le code reçu comme suggestion, supprimant les erreurs de transcription manuelle.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Que contrôle placeholderTextColor que placeholder ne contrôle pas ?",
    "options": [
      "Le contenu de la chaîne d'indication",
      "La couleur du texte après saisie",
      "La couleur de sélection",
      "Uniquement la couleur de l'indication lorsque le champ est vide"
    ],
    "correctIndex": 3,
    "explanation": "placeholder fournit la chaîne ; placeholderTextColor stylise cette indication d'état vide indépendamment de la couleur du texte saisi.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Pourquoi stocker chaque frappe de tout le formulaire dans AsyncStorage est-il généralement faux ?",
    "options": [
      "AsyncStorage ne peut pas stocker de chaînes",
      "C'est une E/S disque asynchrone par frappe et cela fuit des brouillons jamais soumis ; persister à blur/soumission à la place",
      "L'état ne peut pas contenir de données de formulaire",
      "Les claviers y écrivent automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "La persistance par frappe gaspille l'E/S et préserve des brouillons abandonnés/mauvais ; débouncez ou persistez aux frontières significatives.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "storage"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Qu'exige un TextInput multiline pour le défilement interne lorsque le texte dépasse sa hauteur ?",
    "options": [
      "Il défile dans ses limites lorsque la hauteur est bornée (considérations scrollEnabled mises à part)",
      "Il ne défile jamais, il fait grandir l'écran",
      "onScroll doit être fourni",
      "Il requiert toujours un parent ScrollView"
    ],
    "correctIndex": 0,
    "explanation": "Un champ multiline à hauteur bornée fait défiler son contenu en interne ; la croissance illimitée se produit lorsque les parents le laissent se dimensionner au contenu dans un défileur externe.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Pourquoi désactiver le bouton d'envoi pendant qu'une requête de formulaire est en vol ?",
    "options": [
      "Pour arrêter les soumissions en double dues aux doubles appuis pendant l'achèvement de l'appel asynchrone",
      "Pour éviter le scintillement de style",
      "Parce que onSubmitEditing ne peut pas se déclencher deux fois",
      "Pour satisfaire TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Les appuis mobiles sont bon marché et les réseaux lents ; sans garde en vol, la même commande/le même paiement peut être envoyé deux fois.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "networking"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Que fait onPressRetainOffset sur Pressable ?",
    "options": [
      "Il conserve le décalage de l'élément après la mise en page",
      "Il conserve l'état visuel pressé si le doigt glisse hors des limites de frappe dans le décalage, gardant onPress en vie",
      "Il empêche l'appui long",
      "Il retarde onPress d'un montant fixe"
    ],
    "correctIndex": 1,
    "explanation": "Une petite tolérance de repositionnement garde une pression valide lorsque le doigt dérive légèrement dehors, comme la mansuétude des boutons natifs.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Pourquoi onResponderGrant sur un View parent laisse-t-il les enfants recevoir les touches par défaut ?",
    "options": [
      "La négociation capture/bulle décide : les enfants ont la première chance en phase bulle sauf si la capture revendique",
      "Les événements répondeur sont diffusés à tous",
      "Les enfants gagnent toujours, uniquement sur Android",
      "Le grant ne sert qu'à PanResponder"
    ],
    "correctIndex": 0,
    "explanation": "Le système de répondeur négocie la capture (racine-vers-feuille) puis cible/bulle ; un grant parent ne bloque pas automatiquement les enfants qui revendiquent la touche.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Qu'intercepte onStartShouldSetResponderCapture ?",
    "options": [
      "Les touches en phase de capture avant de descendre aux enfants",
      "Les événements de défilement avant qu'ils atteignent les enfants",
      "Uniquement les appuis longs",
      "Les événements clavier"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks de phase de capture s'exécutent d'abord sur les ancêtres, permettant à un conteneur de revendiquer un geste (par exemple le bord d'un tiroir) avant que les enfants le voient.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Pourquoi un Pressable a-t-il besoin d'une zone tactile minimale même si son icône est petite ?",
    "options": [
      "RN impose 44pt à l'exécution en levant une erreur",
      "La précision motrice et les recommandations de plateforme rendent les cibles sous ~44pt sujettes à l'erreur ; hitSlop ou padding élargit la zone touchable",
      "Les petites cibles cassent le recyclage FlatList",
      "Pressable agrandit automatiquement les petites icônes"
    ],
    "correctIndex": 1,
    "explanation": "Taille visuelle et taille de frappe sont séparables : padding/hitSlop font grandir la zone tactile jusqu'à une cible utilisable sans agrandir le glyphe.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Que rapporte gestureState.numberActiveTouches dans PanResponder ?",
    "options": [
      "Le nombre de touches actuellement actives dans ce geste (pour la logique pincement/multitouche)",
      "Le total des gestes dans l'application",
      "La vitesse de défilement",
      "Le nombre d'enfants de la vue"
    ],
    "correctIndex": 0,
    "explanation": "Le nombre de touches actives distingue les panoramiques à un doigt des débuts de pincement à deux doigts, bien qu'un multitouche robuste requière généralement une bibliothèque de gestes.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Pourquoi des gestes simultanés (défiler une liste en pressant une rangée) peuvent-ils entrer en conflit sans gestion explicite ?",
    "options": [
      "La pression de rangée et le défilement de liste rivalisent pour le répondeur ; delayPressIn/négociation décident qui gagne",
      "RN n'autorise qu'un seul geste par écran, jamais",
      "ScrollView annule toutes les touches des enfants",
      "Pressable désactive le défilement tant qu'il est monté"
    ],
    "correctIndex": 0,
    "explanation": "Une touche ne peut avoir qu'un seul résultat de répondeur ; des délais délibérés ou des demandes de résiliation de répondeur résolvent la contention pression-contre-défilement.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Que communique onResponderTerminationRequest sur un enfant ?",
    "options": [
      "Il termine l'application",
      "C'est identique à onRelease",
      "Il ne se déclenche que pour les événements souris",
      "Il demande la résiliation par un parent (par exemple ScrollView prenant le relais), renvoyez false pour refuser lorsque c'est permis"
    ],
    "correctIndex": 3,
    "explanation": "Les ancêtres peuvent demander au répondeur courant de céder la touche (le défilement prenant le relais d'un glissement) ; le répondeur peut refuser, façonnant le comportement des gestes imbriqués.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Quel est le rôle de delayPressOut sur Pressable ?",
    "options": [
      "Retarder les événements de défilement",
      "Retarder le callback de relâchement visuel de la pression pour laisser le temps au retour avant la navigation",
      "Empêcher onLongPress",
      "Augmenter le hitSlop au fil du temps"
    ],
    "correctIndex": 1,
    "explanation": "delayPressOut retient brièvement l'état pressé/le callback afin que les appuis rapides montrent encore un retour avant la transition d'écran.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Pourquoi les Views de superposition opaques bloquent-elles les touches vers les éléments en dessous même sans gestionnaires ?",
    "options": [
      "Elles sont toujours au-dessus dans l'ordre de la fenêtre",
      "Avec pointerEvents auto, elles participent et revendiquent les touches dans les tests de frappe",
      "RN bloque globalement tous les éléments couverts",
      "Seule une Modal bloque les touches"
    ],
    "correctIndex": 1,
    "explanation": "Le test de frappe commence à la vue auto du sommet ; un conteneur de superposition revendique les touches même sans onPress, agissant comme bouclier.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Qu'exige accessibilityRole='button' d'un Pressable personnalisé en termes de geste ?",
    "options": [
      "Rien quant à la taille tactile",
      "Cela désactive hitSlop",
      "Cela force android_ripple",
      "Cela annonce une sémantique de bouton, donc il doit réellement être actionnable par touche/activation assistive comme un bouton"
    ],
    "correctIndex": 3,
    "explanation": "Le rôle est une promesse aux technologies d'assistance ; une vue étiquetée bouton mais non activable (ou minuscule) trompe les utilisateurs à commutateur/vocal.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Que tire généralement Animated.event d'un gestionnaire de geste ?",
    "options": [
      "Des params de navigation",
      "Des réponses réseau",
      "Des valeurs comme gestureState.dx/dy mappées sur des valeurs Animated",
      "Des définitions StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "Animated.event(touchHandler, {useNativeDriver}) lie les champs de geste natifs directement à des Animated.ValueXY afin que le glissement se mette à jour sans setState JS à chaque mouvement.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Pourquoi animer transform: translateX est-il préféré à left pour un tiroir coulissant ?",
    "options": [
      "Les transforms peuvent s'exécuter sur le pilote natif/compositeur tandis que les propriétés de mise en page forcent une remesure et un reflow à chaque cadre",
      "left n'est pas pris en charge",
      "translateX est sérialisable",
      "left déclenche la navigation"
    ],
    "correctIndex": 0,
    "explanation": "Les propriétés de mise en page invalident la mise en page Yoga à chaque cadre ; les transforms déplacent la couche rendue, ce qui est moins coûteux et sans saccade, surtout avec useNativeDriver.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Que contrôlent bounciness/tension dans Animated.spring ?",
    "options": [
      "La raideur/l'amortissement du ressort gouvernant dépassement et vitesse d'établissement",
      "La durée directement en millisecondes",
      "La plage de sortie de l'interpolation",
      "Le nombre de boucles"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres physiques du ressort façonnent le dépassement et l'établissement ; la durée en émerge, contrairement à la durée explicite du timing.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Que fait Animated.Value.stopAnimation() en plein vol ?",
    "options": [
      "Il saute à toValue",
      "Il gèle la valeur à sa position courante et arrête l'animation en cours",
      "Il redémarre à zéro",
      "Il retire automatiquement les écouteurs"
    ],
    "correctIndex": 1,
    "explanation": "Arrêter fige la progression là où est la valeur, permettant aux gestes interrompables de reprendre depuis la position visuelle courante.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Comment l'interpolation avec inputRange [0, 0.5, 1] vers [0, 100, 50] se comporte-t-elle à 0.75 ?",
    "options": [
      "Elle se limite à 50",
      "Elle interpole par morceaux entre 100 et 50, donnant 75",
      "Elle lève une erreur pour les plages multipoints",
      "Elle renvoie toujours une moyenne des sorties"
    ],
    "correctIndex": 1,
    "explanation": "L'interpolation multipoint est linéaire par morceaux entre les points adjacents, donc 0.75 se situe à mi-chemin entre les sorties 0.5 et 1.0.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Qu'empêche le retrait d'un écouteur Animated (removeListener/removeAllListeners) ?",
    "options": [
      "Les mises à jour de navigation",
      "La mise en page",
      "Des callbacks périmés se déclenchant après démontage ou après réaffectation (fuites/doubles mises à jour)",
      "La résolution de style"
    ],
    "correctIndex": 2,
    "explanation": "Les écouteurs continuent de se déclencher aux changements de valeur ; sans retrait, ils fuient et peuvent appeler setState sur des composants démontés, d'où le nettoyage dans les effets.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Pourquoi LayoutAnimation doit-il être activé (UIManager.setLayoutAnimationEnabledExperimental) sur Android dans les configurations héritées ?",
    "options": [
      "C'est un drapeau sans effet",
      "Android a besoin du consentement expérimental pour que les animations de mise en page s'exécutent du tout",
      "Cela active les ressorts",
      "C'est requis pour useNativeDriver"
    ],
    "correctIndex": 1,
    "explanation": "Historiquement, Android conditionnait LayoutAnimation à un drapeau UIManager expérimental ; sans lui, configureNext ne fait silencieusement rien là-bas.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "platform-specific"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Qu'exige reduceMotion / la gestion de la réduction des animations par l'accessibilité aux animations ?",
    "options": [
      "Rien, les réglages de l'OS sont ignorés en RN",
      "Désactiver tous les changements d'état",
      "Respecter les préférences de réduction des mouvements en raccourcissant/désactivant les mouvements non essentiels",
      "N'affecte que le web"
    ],
    "correctIndex": 2,
    "explanation": "Les utilisateurs sensibles au vestibule ont besoin que les transitions essentielles soient conservées mais que les grands glissements/parallaxes soient réduits ; vérifier l'état de réduction de la plateforme évite le mal des transports.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Qu'apportent Animated.divide et les valeurs dérivées (add/multiply) par rapport aux écouteurs manuels ?",
    "options": [
      "La priorité de thread",
      "Des appels de modules natifs",
      "Des nœuds Animated dérivés déclaratifs qui se mettent à jour sans churn de setState",
      "La persistance AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les nœuds dérivés composent les valeurs dans le graphe d'animation, donc les transforms dépendants se mettent à jour à la vitesse de l'animation sans nouveaux rendus JS.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Pourquoi une animation pilotée en JS (sans pilote natif) peut-elle saccader pendant un défilement de liste chargé ?",
    "options": [
      "Les valeurs Animated ne sont stockées que nativement",
      "Les ressorts requièrent JS",
      "Chaque cadre retraverse vers le thread JS par le pont, en concurrence avec le travail de défilement/rendu",
      "Le pilote natif ne peut pas animer l'opacité"
    ],
    "correctIndex": 2,
    "explanation": "Sans useNativeDriver, chaque cadre est calculé en JS et expédié par le pont, en contention avec le travail de liste et en perdant des cadres.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Pourquoi fetch se résout-il (ne rejette-t-il pas) pour les réponses HTTP 404 en React Native ?",
    "options": [
      "Le fetch RN traite 404 comme un succès",
      "Les 404 sont convertis en 200 par la plateforme",
      "Le polyfill aval(e) les erreurs",
      "fetch ne rejette qu'en cas d'échec réseau ; le statut HTTP doit être vérifié via response.ok/status"
    ],
    "correctIndex": 3,
    "explanation": "La sémantique fetch sépare l'échec de transport (rejet) de l'échec HTTP (réponse résolue avec ok=false), donc la gestion du statut est obligatoire.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Que fait response.json() si le corps est vide (par exemple 204 No Content) ?",
    "options": [
      "Il renvoie null",
      "Il rejette/levée une erreur d'analyse car il n'y a aucun texte JSON à analyser",
      "Il renvoie automatiquement un objet vide",
      "Il attend indéfiniment plus d'octets"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses 204 n'ont pas de corps, donc l'analyse json() échoue ; le code doit brancher sur le statut/content-length avant d'analyser.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Pourquoi un délai d'expiration est-il nécessaire en plus du câblage du signal AbortController ?",
    "options": [
      "AbortController ne peut pas annuler fetch",
      "Le signal n'annule que lorsque l'appelant annule ; un minuteur reste nécessaire pour imposer une échéance",
      "Les délais accélèrent le DNS",
      "Fetch n'a aucun délai par défaut en RN, donc des requêtes bloquées peuvent bloquer les flux d'interface"
    ],
    "correctIndex": 3,
    "explanation": "Deux correctifs distincts : le signal donne la capacité d'annulation, un minuteur (AbortSignal.timeout ou setTimeout+abort manuel) donne la politique du moment d'abandon.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "De quoi dépend credentials/include ou la gestion des cookies dans le fetch React Native ?",
    "options": [
      "Des réglages du bundler Metro",
      "De StyleSheet",
      "Des magasins de cookies de la plateforme et d'un mode credentials explicite ; RN ne partage pas automatiquement le comportement cookie des navigateurs",
      "De NavigationContainer"
    ],
    "correctIndex": 2,
    "explanation": "Le comportement cookie du fetch mobile est spécifique à la plateforme et opt-in via credentials ; supposer que les cookies de session web fonctionnent tels quels provoque de mystérieux 401.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "platform-specific"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Pourquoi les chaînes de requête doivent-elles être construites avec URLSearchParams/encodeURIComponent plutôt que par concaténation ?",
    "options": [
      "La concaténation n'est pas prise en charge",
      "Les serveurs rejettent les signes plus",
      "Le fetch RN supprime les chaînes de requête",
      "Les valeurs utilisateur contenant &, = ou des espaces corrompent les frontières de paramètres sans encodage"
    ],
    "correctIndex": 3,
    "explanation": "L'encodage préserve un paramètre logique par valeur ; la concaténation brute laisse une valeur comme 'a& administered=true' diviser ou usurper des paramètres.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Quel est le risque de la mise à jour optimiste lorsque le serveur rejette ensuite la mutation ?",
    "options": [
      "Aucun, l'interface est déjà correcte",
      "Cela désactive fetch",
      "Cela requiert des WebSockets",
      "Le client affiche des données non confirmées et doit annuler/réconcilier en cas d'échec, y compris les caches dépendants"
    ],
    "correctIndex": 3,
    "explanation": "L'optimisme échange la latence contre une complexité de réconciliation : les échecs doivent défaire les changements locaux et tous les enregistrements qui en dérivent.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Pourquoi ne réessayer automatiquement que les requêtes idempotentes (sémantique GET/PUT/DELETE) ?",
    "options": [
      "Les POST ne peuvent pas être réessayés techniquement",
      "Réessayer un POST non idempotent après un échec ambigu peut dupliquer des charges/commandes",
      "Les serveurs bloquent les réessais",
      "Le fetch RN interdit les réessais POST"
    ],
    "correctIndex": 1,
    "explanation": "Si le premier POST est réellement passé mais que la réponse s'est perdue, un réessai aveugle crée un second enregistrement ; les opérations idempotentes peuvent se répéter sans risque.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Qu'exige un en-tête Authorization: Bearer au client de protéger ?",
    "options": [
      "Le nom de l'en-tête uniquement",
      "Le jeton lui-même : le stocker de façon sûre (pas AsyncStorage/journaux en clair) et ne jamais le valider",
      "L'URL du serveur",
      "Le Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "Les jetons Bearer sont des identifiants ; un stockage en clair ou la journalisation fuitent l'accès au compte, donc un stockage sûr et des journaux expurgés sont requis.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Pourquoi préférer un client API central plutôt que le code fetch par écran ?",
    "options": [
      "Le fetch par écran est banni",
      "Cela ajoute la navigation",
      "Cela supprime le besoin de vérifications de statut",
      "Centraliser en-têtes, URL de base, réessais, délais et mapping d'erreurs garde un comportement cohérent entre les écrans"
    ],
    "correctIndex": 3,
    "explanation": "Un seul client impose l'injection d'auth, le rafraîchissement sur 401, la politique de journalisation et les formes d'erreur uniformément au lieu de dériver par écran.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Qu'exige un 401 avec un flux de jeton de rafraîchissement au client avant de réessayer ?",
    "options": [
      "Rien, réessayer immédiatement pour toujours",
      "Vider AsyncStorage",
      "Échanger le jeton de rafraîchissement une fois (dédoublonné), mettre à jour le jeton d'accès stocké, puis réessayer la requête d'origine une fois",
      "Redémarrer l'application"
    ],
    "correctIndex": 2,
    "explanation": "Un rafraîchissement coordonné à vol unique évite une ruée d'appels de rafraîchissement et des boucles de réessai infinies lorsque de nombreuses requêtes reçoivent 401 simultanément.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "À quoi AsyncStorage.flush() (lorsqu'il est disponible/historique) se rapporte-t-il historiquement ?",
    "options": [
      "À vider le cache RAM vers l'état",
      "À effacer l'état de navigation",
      "À vider le bundle JS",
      "À garantir que les écritures en file sont persistées sur disque avant de continuer"
    ],
    "correctIndex": 3,
    "explanation": "Les écritures passaient par un lot natif ; flush forçait l'ordre de durabilité, rappelant que les promesses setItem sont le signal d'achèvement moderne plutôt que de supposer des écritures disque instantanées.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Pourquoi nommer les clés AsyncStorage par espaces (par exemple 'user:prefs:theme') ?",
    "options": [
      "Les clés ont une limite globale de longueur exigeant des préfixes",
      "Le code natif requiert des deux-points",
      "Cela chiffre les clés",
      "L'espace de noms évite les collisions entre fonctionnalités/bibliothèques partageant un même magasin plat et permet des effacements ciblés"
    ],
    "correctIndex": 3,
    "explanation": "AsyncStorage est une seule carte de chaînes plate pour toute l'application (et les bibliothèques) ; les préfixes empêchent le 'session' d'une bibliothèque de colliding avec le vôtre et laissent la déconnexion effacer un sous-arbre.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Que deviennent les données AsyncStorage à la désinstallation/réinstallation de l'application ?",
    "options": [
      "Elles sont retirées avec le bac à sable de l'application à la désinstallation",
      "Elles migrent vers la nouvelle installation",
      "Elles sont envoyées au serveur",
      "Seul iOS les supprime"
    ],
    "correctIndex": 0,
    "explanation": "Le stockage local vit dans le bac à sable de l'application, donc la désinstallation le supprime ; tout ce qui doit survivre à une réinstallation requiert un compte serveur, pas un stockage d'appareil.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "platform-specific"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Pourquoi les lectures AsyncStorage peuvent-elles être lentes pour un très grand nombre de clés ?",
    "options": [
      "Il est répliqué dans le cloud",
      "Les clés sont hachées vers des secteurs disque",
      "getAllKeys/multiGet chargent et pontent de grandes cartes de chaînes ; il est conçu pour de petites données clé-valeur, pas des bases de données",
      "Les chaînes JS se compressent mal"
    ],
    "correctIndex": 2,
    "explanation": "Un magasin de chaînes plat avec lectures par clé entière se dégrade avec le volume ; une persistance structurée/interrogeable appartient à une base de données (SQLite/style Watermelon) à la place.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Quelle garantie transactionnelle AsyncStorage ne fournit-il PAS entre plusieurs clés ?",
    "options": [
      "La durabilité d'un seul setItem après résolution de sa promesse",
      "Les types de retour chaîne",
      "La persistance entre redémarrages",
      "Des validations atomiques tout-ou-rien sur un groupe multiSet si l'application meurt en pleine écriture"
    ],
    "correctIndex": 3,
    "explanation": "multiSet réduit les appels mais n'est pas une transaction ; un plantage au milieu d'un lot peut laisser un mélange d'anciennes et de nouvelles valeurs, donc les invariants multi-clés requièrent un versionnage ou une vraie base de données.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Pourquoi stocker un champ schéma/version dans les blobs JSON persistés ?",
    "options": [
      "Pour les chiffrer",
      "Pour les compresser",
      "Pour que getAllKeys fonctionne",
      "Pour que les lectures puissent migrer les anciennes formes vers l'avant au lieu de planter sur une structure inattendue après une mise à jour de l'application"
    ],
    "correctIndex": 3,
    "explanation": "Les données persistées survivent aux versions du code ; un champ de version laisse le code de lancement mettre à jour/migrer ou écarter en sécurité les formes périmées.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Quelle est la différence entre removeItem et laisser une clé définie à null/'null' ?",
    "options": [
      "Aucune différence",
      "removeItem supprime la clé pour que getItem se résolve en null-absent ; une chaîne 'null' stockée se relit comme les quatre caractères",
      "removeItem efface toutes les clés",
      "Le 'null' stocké est automatiquement réanalysé en null"
    ],
    "correctIndex": 1,
    "explanation": "L'absence et la chaîne littérale diffèrent pour l'itération des clés et l'analyse ; utiliser removeItem garde getAllKeys et les vérifications d'existence honnêtes.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Pourquoi les jetons sensibles doivent-ils utiliser un stockage sûr (Keychain/Keystore) plutôt qu'AsyncStorage ?",
    "options": [
      "AsyncStorage a une limite de secret de 1MB",
      "AsyncStorage est lisible par tous sur l'appareil et sauvegardé en clair",
      "Le stockage sûr est plus rapide",
      "AsyncStorage ne peut pas stocker de jetons de plus de 64 caractères"
    ],
    "correctIndex": 1,
    "explanation": "Le contenu d'AsyncStorage est constitué de fichiers en clair dans le bac à sable de l'application (et peut entrer dans les sauvegardes/dumps de débogage) ; les magasins de clés de plateforme chiffrent les secrets au repos avec la protection de l'OS.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Que doit-il se passer lorsque du JSON stocké s'analyse mais a la mauvaise forme après une mise à jour ?",
    "options": [
      "Planter pour révéler le bogue en production",
      "Valider la forme, retomber sur les valeurs par défaut/migrer, et écraser la mauvaise valeur",
      "Re-stringifier et continuer",
      "L'envoyer au serveur"
    ],
    "correctIndex": 1,
    "explanation": "La validation de forme à la frontière de stockage contient la corruption/la désynchronisation de version dans un repli sur les valeurs par défaut au lieu de propager des champs undefined dans le rendu.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Pourquoi regrouper les écritures liées avec multiSet plutôt que des awaits setItem séquentiels en boucle ?",
    "options": [
      "setItem interdit les boucles",
      "Cela compresse les valeurs",
      "Cela trie les clés",
      "Un seul appel natif groupé réduit les allers-retours du pont et la fenêtre où un plantage laisse un groupe à demi mis à jour"
    ],
    "correctIndex": 3,
    "explanation": "Le regroupement coupe la surcharge async par clé et rétrécit (sans l'éliminer) les fenêtres d'écriture partielle lors de la persistance d'un groupe de préférences à la déconnexion/connexion.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Que renvoie Platform.select lorsque la clé de l'OS précis et default sont tous deux absents ?",
    "options": [
      "La première valeur définie dans l'objet",
      "undefined",
      "Un View vide",
      "Elle lève une erreur uniquement en développement"
    ],
    "correctIndex": 1,
    "explanation": "select retombe sur la clé OS, puis native/default, sinon undefined ; le code consommant le résultat doit gérer l'absence ou fournir une valeur par défaut.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Quelle cible de résolution d'extension '.web.js' vise Metro sur le web ?",
    "options": [
      "iOS Safari uniquement",
      "Android WebView uniquement",
      "Le bundling web, choisi avant les replis génériques/natifs pour les cibles web",
      "Rien, elle est ignorée"
    ],
    "correctIndex": 2,
    "explanation": "Les extensions de plateforme Metro (ios/android/web/native) permettent à un import de se résoudre par cible ; les builds web préfèrent les variantes .web.js.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Pourquoi préférer Platform.select aux ternaires Platform.OS dispersés pour les valeurs de style ?",
    "options": [
      "Les ternaires ne sont pas pris en charge en style",
      "select s'exécute nativement",
      "Les ternaires cassent StyleSheet.create",
      "select centralise les valeurs par OS en une carte typée unique, réduisant les branchements répétés et les fautes"
    ],
    "correctIndex": 3,
    "explanation": "Une seule carte select déclare toutes les valeurs de plateforme ensemble, rendant les plateformes manquantes et les valeurs par défaut auditables d'un coup d'œil.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Qu'exclut Dimensions.get('window') par rapport à 'screen' sur Android ?",
    "options": [
      "Rien, ils sont identiques partout",
      "La fenêtre exclut uniquement l'encoche",
      "Window est la zone utilisable par l'application ; screen inclut les barres système comme les barres de statut/navigation",
      "Screen est en pixels physiques"
    ],
    "correctIndex": 2,
    "explanation": "Sur Android, 'screen' est tout l'écran tandis que 'window' est la zone de la fenêtre d'application ; dimensionner des superpositions depuis screen peut déborder sous les barres système.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Que fait PixelRatio.roundToNearestPixel ?",
    "options": [
      "Il convertit dp en px en multipliant par l'échelle",
      "Il aligne la position de défilement",
      "Il arrondit une valeur dp à une frontière de pixel physique entier pour des filets nets",
      "Il arrondit la taille de police aux entiers"
    ],
    "correctIndex": 2,
    "explanation": "Aligner les tailles (surtout filets/bordures) sur les pixels physiques évite un rendu flou à demi-pixel sur les écrans haute densité.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Pourquoi I18nManager.allowRTL/forceRTL requiert-il un redémarrage de l'application pour prendre effet ?",
    "options": [
      "C'est un réglage Metro",
      "Le RTL ne s'applique que dans les locales arabes chargées au démarrage",
      "La direction de mise en page est intégrée à la hiérarchie de vues native au démarrage ; le basculement requiert un relancement pour reconstruire",
      "Cela se met à jour automatiquement au rendu suivant"
    ],
    "correctIndex": 2,
    "explanation": "La direction de mise en page native est établie à la création de la hiérarchie, donc basculer le RTL à l'exécution ne met pas les vues existantes en miroir avant redémarrage.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Qu'intercontrôle StatusBar.setHidden / les props translucides sur Android ?",
    "options": [
      "Si le contenu se dessine sous une barre de statut translucide et sa gestion des marges internes",
      "La visibilité de l'icône de l'application",
      "Le type de clavier",
      "Le mode économie de batterie"
    ],
    "correctIndex": 0,
    "explanation": "Les barres translucides laissent le contenu s'étendre derrière elles, transférant la responsabilité des marges internes supérieures (SafeAreaView) à l'application.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Pourquoi tester les fichiers spécifiques à une plateforme sur les deux OS même lorsque la logique semble identique ?",
    "options": [
      "Metro ne diffère que par la casse des noms de fichiers",
      "TypeScript requiert les deux",
      "Les bogues ne peuvent pas exister entre plateformes",
      "Les replis par défaut, l'arbitrage de gestes et le rendu natif diffèrent subtilement, donc un contrôle iOS uniquement manque le comportement Android"
    ],
    "correctIndex": 3,
    "explanation": "La résolution d'extension, ombre-contre-elevation et les constantes de touche divergent par OS ; le JS partagé masque les résultats natifs divergents jusqu'à leur exercice.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "debugging"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Que renvoie useColorScheme et pourquoi s'y abonner plutôt que le lire une fois ?",
    "options": [
      "Une chaîne fixe définie à l'installation",
      "Le schéma clair/sombre courant qui se met à jour lorsque le réglage de l'OS change, si les composants se rendent à nouveau dessus",
      "Uniquement 'dark' sur Android",
      "Le thème d'application choisi dans app.json"
    ],
    "correctIndex": 1,
    "explanation": "Le hook s'abonne aux changements d'Appearance, donc les styles thématiques suivent un basculement de l'OS sans redémarrage lorsque les couleurs en dérivent.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Pour quoi .native.js est-il le repli sous la résolution Metro ?",
    "options": [
      "iOS et Android tous deux lorsqu'aucun fichier spécifique à l'OS n'existe, avant la chaîne de repli .js simple selon les règles du résolveur",
      "Le web uniquement",
      "Electron bureau",
      "Les plateformes TV uniquement"
    ],
    "correctIndex": 0,
    "explanation": ".native.js est du code natif partagé pour téléphones/tablettes ; Metro essaie d'abord la plateforme spécifique, puis .native.js, puis .js simple.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Que définit la spécification de props (codegen) d'un composant Fabric ?",
    "options": [
      "Les props/événements typés que le composant natif accepte, générant la colle des deux côtés",
      "Les routes de navigation JS",
      "Les clés AsyncStorage",
      "Les règles du résolveur Metro"
    ],
    "correctIndex": 0,
    "explanation": "La spécification est le contrat que codegen compile en interfaces JS et natives (C++/plateforme), donc les types de props ne peuvent pas diverger entre les couches.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Pourquoi JSI supprime-t-il le besoin de sérialiser chaque appel TurboModule via la file du pont ?",
    "options": [
      "Il compresse le JSON",
      "Il stocke les appels dans AsyncStorage",
      "Il utilise des WebSockets",
      "Les valeurs/objets hôtes JSI permettent à JS et C++ de partager des références et d'appeler directement dans le processus"
    ],
    "correctIndex": 3,
    "explanation": "Les appels directs dans le processus évitent la surcharge copie/sérialisation/mise en file qui rendait les appels du pont hérité asynchrones et limités par la latence.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Que détecte la vérification codegen au moment du build dans une spécification TurboModule ?",
    "options": [
      "Les réseaux lents",
      "Les images manquantes",
      "Les fautes de style",
      "Les incohérences de type entre la spécification déclarée et la signature d'implémentation native"
    ],
    "correctIndex": 3,
    "explanation": "Les deux côtés étant générés depuis une seule spécification, une méthode native à signature fausse échoue à la compilation au lieu d'échouer silencieusement à l'exécution.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Que peut faire une méthode TurboModule synchrone qu'un module de pont asynchrone ne pouvait pas ?",
    "options": [
      "Écrire des fichiers sur le thread JS",
      "Naviguer entre écrans",
      "Renvoyer des objets par référence et bloquer JS brièvement pour un travail réellement peu coûteux",
      "Remplacer StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "Les appels JSI synchrones renvoient les valeurs immédiatement, adaptés uniquement aux opérations rapides ; le travail lourd doit rester asynchrone pour éviter de geler le thread JS.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Pourquoi les composants Fabric interoperent-ils avec les gestionnaires de vues hérités pendant la migration ?",
    "options": [
      "Pour éviter codegen",
      "Pour un rendu rétrocompatible pendant que des parties de l'arbre sont encore en ancienne architecture",
      "Pour activer l'analyse JSON",
      "Pour AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Les couches d'interopération permettent aux écrans Fabric d'encadrer des composants hérités (et vice versa), pour migrer incrémentalement plutôt qu'en big-bang.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Que fait TurboModuleRegistry.getEnforcing différemment de get ?",
    "options": [
      "Il lève un invariant lorsque le module n'est pas enregistré, échouant tôt au démarrage",
      "Il crée le module s'il manque",
      "Il renvoie un null mis en cache",
      "Il charge depuis AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "La variante enforcing transforme un undefined silencieux en plantage précoce avec un message clair, préférable en développement pour les modules mal liés.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Pourquoi les abonnements d'événements de module natif doivent-ils être retirés (addListener/removeListeners) côté JS ?",
    "options": [
      "Les écouteurs non retirés fuient et se déclenchent dans des écrans démontés, comme les autres nettoyages d'effet",
      "Les modules natifs ne peuvent plus émettre après que les API de désabonnement existent inutilisées",
      "C'est requis par TypeScript uniquement",
      "Les écouteurs se retirent automatiquement à la navigation"
    ],
    "correctIndex": 0,
    "explanation": "L'émetteur natif détient les callbacks JS ; sans retrait, ils s'accumulent et livrent des événements à des composants morts, donc le nettoyage reflète le démontage useEffect.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "hooks"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Que contient le payload nativeEvent d'un événement Fabric ?",
    "options": [
      "Tout l'état de navigation",
      "Le contenu d'AsyncStorage",
      "Une Promise",
      "Les détails d'événement de plateforme (par exemple texte, coordonnées) déclarés par cet événement dans la spécification"
    ],
    "correctIndex": 3,
    "explanation": "Les événements portent un payload défini par la spécification reflétant les données d'événement natives, typé pour que les gestionnaires lisent texte/position sans conversions devinées.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Pourquoi écrire un TurboModule pour un calcul synchrone trivial est-il souvent un mauvais signe ?",
    "options": [
      "Le coût de traversée pont/JSI et les soucis de thread dépassent généralement faire le travail peu coûteux en JS ; le natif sert la capacité de plateforme",
      "Les TurboModules ne peuvent pas faire de mathématiques",
      "Les maths doivent rester dans StyleSheet",
      "Les modules synchrones sont bannis"
    ],
    "correctIndex": 0,
    "explanation": "Les modules natifs méritent leur coût pour les API matériel/OS et le travail natif lourd ; une logique triviale calculable en JS ajoute un risque de liaison et de threading sans gain.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Qu'activer la Nouvelle Architecture au niveau de l'application change-t-il pour les auteurs de bibliothèques ?",
    "options": [
      "Les bibliothèques n'ont jamais besoin de codegen",
      "Seul app.json change",
      "La syntaxe JSX change",
      "Les bibliothèques doivent fournir des spécifications/des implémentations compatibles codegen ou des cales d'interopération pour fonctionner sous Fabric/TurboModules"
    ],
    "correctIndex": 3,
    "explanation": "Le nouveau moteur/module attend des implémentations pilotées par spécification ; les bibliothèques héritées uniquement requièrent interopération ou mises à jour, ce qui explique pourquoi des échecs de liaison surgissent après l'activation.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "expo-and-tooling"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Pourquoi le profilage en build release sur un appareil d'entrée de gamme compte-t-il plus que les chiffres de dev ?",
    "options": [
      "Les builds dev sont plus rapides, donc ils sous-estiment les problèmes",
      "Les builds release ne peuvent pas saccader",
      "La surcharge dev (boîte rouge, Fast Refresh, JS non minifié) fausse le timing ; l'artefact livré sur matériel faible est le vrai budget",
      "Les appareils d'entrée de gamme sautent Hermes"
    ],
    "correctIndex": 2,
    "explanation": "Les outils de développement ajoutent une surcharge substantielle et changent l'optimisation, donc seuls les profils release sur du matériel représentatif prédisent les temps de cadre perçus par l'utilisateur.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Quelle est la part de responsabilité du thread JS dans un défilement saccadé ?",
    "options": [
      "Uniquement la récupération réseau",
      "Le stockage des images",
      "L'ordonnancement de l'OS",
      "Le rendu des listes, la gestion des événements et l'exécution des animations hors pilote natif, tous en contention pour le budget de cadre"
    ],
    "correctIndex": 3,
    "explanation": "Les cadres sont produits coopérativement : lorsque le travail JS dépasse sa tranche, les animations et les mises à jour liées au défilement perdent des cadres même si le côté natif est au repos.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Pourquoi réduire les images surdimensionnées avant le rendu aide-t-il les performances de défilement ?",
    "options": [
      "Décoder un bitmap 4000px dans une rangée 100dp gaspille CPU/bande passante mémoire par cellule pendant les lancers",
      "Cela change la profondeur de couleur",
      "Les petites images sautent le cache",
      "Les listes ne peuvent pas gérer les grandes images"
    ],
    "correctIndex": 0,
    "explanation": "Le coût de décodage et de redimensionnement suit les pixels source ; des vignettes dimensionnées près de la taille d'affichage se décodent vite et gardent plus de cellules résidentes.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "images",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Contre quoi React.memo ne protège-t-il pas ?",
    "options": [
      "Les changements de props en général",
      "Les changements de contexte et les mises à jour d'enfants pilotées par le parent (nouvelles identités d'éléments), qui re-rendent toujours les sous-arbres mémoïsés",
      "Les changements d'état à l'intérieur du composant lui-même",
      "Rien, memo bloque tous les rendus"
    ],
    "correctIndex": 1,
    "explanation": "Memo ne sort que sur des props superficiellement égales ; la propagation de contexte et les éléments enfants frais le contournent, donc ce n'est pas un gel global.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "state-and-props"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Pourquoi mesurer (onLayout) puis définir l'état pendant le défilement est-il un risque de va-et-vient ?",
    "options": [
      "onLayout est sur le thread natif",
      "L'état ne peut pas être défini pendant le défilement",
      "Les boucles mesure->setState->mise en page->mesure consomment le cadre et peuvent se propager dans l'arbre à chaque tick de défilement",
      "Les mesures sont toujours périmées"
    ],
    "correctIndex": 2,
    "explanation": "Les cycles synchrones mesure/setState dans un gestionnaire de défilement monopolisent les cadres ; préférez des valeurs de pilote natif ou des lectures limitées/basées sur des refs.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Qu'améliore la réduction du trafic du pont (moins d'appels natifs, plus gros) ?",
    "options": [
      "La sécurité de typage",
      "La latence et la contention de thread, car chaque traversée sérialisée coûte du temps de thread JS",
      "Les animations de navigation",
      "Le contraste des images"
    ],
    "correctIndex": 1,
    "explanation": "Chaque message du pont est un travail sérialisé sur des threads contraints ; regrouper les appels natifs (nouvelle architecture/JSI) ou réduire les appels libère directement le budget de cadre.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "native-modules"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Pourquoi éviter JSON.parse de réponses d'un mégaoctet sur le chemin d'appui/navigation ?",
    "options": [
      "L'analyse se fait nativement",
      "L'analyse synchrone bloque le thread JS pendant toute la durée d'analyse, gelant touches et transitions",
      "Les données analysées ne peuvent pas être listées",
      "Cela requiert AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Les grandes analyses synchrones sont des sources classiques de ANR/saccades ; découpez, différez après la navigation, ou déplacez l'analyse hors du chemin critique.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "networking"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Que change une optimisation Metro inline-requires au chargement des modules ?",
    "options": [
      "Elle met tout le CSS en ligne",
      "Elle diffère l'exécution de la plupart des require() jusqu'à leur utilisation réelle, coupant l'évaluation des modules au démarrage à froid",
      "Elle supprime le bundle",
      "Elle force le chargement eager"
    ],
    "correctIndex": 1,
    "explanation": "L'exécution différée des require signifie que le démarrage n'évalue pas d'emblée chaque module importé transitif, améliorant mesurablement le temps jusqu'à l'interactivité.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Pourquoi un keyExtractor stable peut-il améliorer la performance perçue d'une liste au-delà de la correction ?",
    "options": [
      "Une identité stable permet à FlatList de réutiliser des cellules et sauter la remesure des rangées inchangées lorsque les données se mettent à jour",
      "Les clés compressent les données",
      "Les clés activent le pilote natif",
      "Cela désactive windowSize"
    ],
    "correctIndex": 0,
    "explanation": "La stabilité d'identité est ce sur quoi reposent recyclage de cellules et mémoïsation ; des clés instables forcent un churn de remontage/remesure indiscernable d'un rendu lent.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Quel est le premier pas de diagnostic pour une saccade inexpliquée en build release ?",
    "options": [
      "Réécrire l'écran",
      "Profiler avec les outils officiels de performance sur l'appareil (thread JS, cadres) pour localiser la longue tâche avant d'optimiser à l'aveugle",
      "Augmenter windowSize",
      "Activer Hermes s'il ne l'est pas déjà"
    ],
    "correctIndex": 1,
    "explanation": "La mesure distingue blocage JS, rendu natif et causes de décodage d'images ; deviner les correctifs cible souvent le mauvais thread.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Que dit à un développeur le compteur d'avertissements yellow-box/LogBox ?",
    "options": [
      "À quelle fréquence un avertissement s'est déclenché, regroupant les répétitions pour qu'un avertissement de boucle de rendu soit visible sous forme de compteur croissant",
      "Le nombre d'utilisateurs affectés",
      "L'utilisation de la batterie",
      "La taille du bundle"
    ],
    "correctIndex": 0,
    "explanation": "LogBox agrège les avertissements identiques ; un compteur croissant signale du code exécuté à chaque rendu (par exemple un avertissement dans une rangée) plutôt qu'une seule fois.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Pourquoi Fast Refresh peut-il masquer un bogue d'état qui apparaît au démarrage à froid ?",
    "options": [
      "Il désactive les erreurs",
      "Il exécute le code de production",
      "Il préserve l'état entre les modifications, donc les bogues d'initialisation (mauvais état d'amorce, effet manquant au montage) sont masqués jusqu'au rechargement",
      "Il vide AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "La préservation d'état est une commodité dev qui saute les initialiseurs de montage ; un rechargement complet est requis pour reproduire le comportement d'un nouvel utilisateur.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une frontière d'erreur ne détecte pas en React Native ?",
    "options": [
      "Les erreurs dans les gestionnaires d'événements, les callbacks asynchrones et la frontière elle-même, qui se propagent normalement",
      "Les erreurs de rendu chez les enfants",
      "Les erreurs de navigation chez les enfants",
      "Les erreurs dans les écrans imbriqués"
    ],
    "correctIndex": 0,
    "explanation": "Les frontières attrapent les échecs de rendu/cycle de vie dans leur sous-arbre pendant la phase de validation de React ; les gestionnaires impératifs et les promesses requièrent leur propre try/catch.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Pourquoi téléverser des source maps pour les plantages en production ?",
    "options": [
      "Pour réduire le bundle",
      "Pour activer Fast Refresh en prod",
      "Pour que les traces minifiées se remappent vers les fichiers/lignes/fonctions d'origine pour le triage",
      "Pour les mises à jour OTA"
    ],
    "correctIndex": 2,
    "explanation": "Sans symboles, un plantage rapporte la ligne 1 du bundle chez tous les fournisseurs ; les source maps restaurent des emplacements actionnables, généralement via le service de rapport de plantages.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Qu'ignoreLogs fait-il réellement lorsqu'on ignore un avertissement LogBox avec ignoreLogs ?",
    "options": [
      "Il corrige le problème sous-jacent",
      "Il supprime les messages correspondants uniquement en développement, masquant le symptôme pendant que le chemin de code s'exécute toujours",
      "Il retire la bibliothèque qui l'émet",
      "Il s'applique aux rapports de plantage en production"
    ],
    "correctIndex": 1,
    "explanation": "ignoreLogs filtre des motifs d'affichage (sous-chaînes fragiles) ; c'est un outil anti-bruit, et des motifs trop larges masquent de vrais avertissements derrière lui.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Pourquoi inspecter l'arbre de composants pour un bogue de valeur périmée avant d'ajouter des journaux partout ?",
    "options": [
      "Les journaux ne peuvent pas montrer les valeurs",
      "L'inspection de l'arbre corrige automatiquement les bogues",
      "La reproduction props/état/hooks dans DevTools montre exactement quel rendu portait la valeur périmée et où elle a pris naissance",
      "Les journaux modifient trop le timing pour jamais être utiles"
    ],
    "correctIndex": 2,
    "explanation": "Voir les props que chaque composant a réellement reçues désigne si la périmétion vient de l'état parent, de la mémoïsation ou d'un problème de fermeture/deps.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Que réinitialise un rechargement depuis le menu dev que Fast Refresh ne réinitialise pas ?",
    "options": [
      "Tout le contexte JS : l'état global, les singletons de modules et l'état de navigation saisi reviennent à l'initial",
      "Rien",
      "Le code natif",
      "Les paquets installés"
    ],
    "correctIndex": 0,
    "explanation": "Un rechargement ré-exécute le bundle depuis zéro, reproduisant l'initialisation à froid que Fast Refresh préserve délibérément.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Pourquoi traiter un plantage uniquement en production (fonctionne en dev) d'abord comme soupçon de liaison/bundling ?",
    "options": [
      "Les plantages prod sont toujours natifs",
      "Les différences entre dev et prod sont config de build, minification, branches __DEV__ et liaison native, qui ne surgissent qu'en release",
      "Les builds dev masquent les erreurs",
      "Hermes supprime les traces de pile"
    ],
    "correctIndex": 1,
    "explanation": "Les échecs uniquement en release remontent généralement à une divergence code-mort/__DEV__, une liaison native manquante dans la variante release, ou du code sensible au minifieur.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "native-modules"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Quelle information un rapport de bogue utile pour un plantage natif requiert-il au-delà de la pile ?",
    "options": [
      "Uniquement la couleur de l'appareil",
      "Le mot de passe de l'utilisateur",
      "Appareil/OS, variante de build/architecture, version de l'application et étapes de reproduction, car les cadres natifs seuls identifient rarement le déclencheur JS",
      "La taille du bundle uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les plantages natifs requièrent un contexte d'environnement (ABI, OS, numéro de build) plus une reproduction côté JS pour mapper un symbole vers un chemin de fonctionnalité.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "platform-specific"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Pourquoi envelopper AsyncStorage JSON.parse dans un try/catch à la frontière de lecture ?",
    "options": [
      "L'analyse ne peut jamais échouer sur des chaînes que vous avez écrites",
      "L'analyse JSON est asynchrone",
      "Des valeurs corrompues/partielles/migrées doivent retomber sur les valeurs par défaut au lieu de planter le lancement, car le stockage survit aux versions",
      "Le natif plante sur un mauvais JSON"
    ],
    "correctIndex": 2,
    "explanation": "Les octets persistés peuvent être tronqués ou d'un schéma plus ancien ; une analyse gardée convertit la corruption en un chemin de repli récupérable.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "storage"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Qu'est-ce que la Génération Native Continue (CNG) dans Expo ?",
    "options": [
      "Les dossiers natifs ios/android sont générés depuis la configuration à la demande et non versionnés en édition manuelle",
      "La génération de bundles JS en CI",
      "Le déploiement continu vers les stores",
      "Une fonctionnalité caméra"
    ],
    "correctIndex": 0,
    "explanation": "CNG traite la configuration/plugins versionnés comme source de vérité et régénère les projets natifs au moment du build, évitant la dérive due aux éditions natives manuelles.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Que livre eas update (EAS Update) qu'un rebuild par store ne livre pas ?",
    "options": [
      "De nouveaux binaires natifs",
      "De nouvelles icônes d'application",
      "Les autorisations Android",
      "Des mises à jour JS/assets par voie aérienne vers les applications déjà installées sur le même runtime natif"
    ],
    "correctIndex": 3,
    "explanation": "Les mises à jour OTA échangent la charge bundle JS/assets, donc les correctifs partent instantanément sans revue du store, mais les changements natifs requièrent toujours un rebuild.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Que fait un plugin de configuration Expo pendant le prebuild ?",
    "options": [
      "Il exécute le serveur dev",
      "Il signe l'application",
      "Il héberge les images",
      "Il modifie les projets natifs générés programmatiquement depuis la configuration JS (autorisations, manifestes, plists)"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins sont des transformations de code reproductibles appliquées aux fichiers natifs générés, remplaçant les éditions manuelles que le prebuild effacerait sinon.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Que fournit un build de développement (expo-dev-client) par rapport à Expo Go ?",
    "options": [
      "La fiche store",
      "L'OTA automatique",
      "Un binaire natif personnalisé contenant vos plugins/config-libs, connectable à Metro pour Fast Refresh",
      "Le déploiement web"
    ],
    "correctIndex": 2,
    "explanation": "Les builds dev embarquent du code natif arbitraire tandis qu'Expo Go est un runtime fixe ; le client dev restaure Fast Refresh pour les applications ayant dépassé Expo Go.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Pourquoi épingler les versions de paquets adaptées au SDK (expo install) plutôt que le dernier npm ?",
    "options": [
      "Le dernier est toujours cassé",
      "Le registre npm bloque les paquets expo",
      "Les SDK Expo livrent des paires natif/JS compatibles ; des versions incompatibles causent une désynchronisation de liaison native et d'exécution",
      "Les numéros de version sont cosmétiques"
    ],
    "correctIndex": 2,
    "explanation": "Les binaires natifs et le JS sont verrouillés par version pour chaque SDK ; expo install résout la combinaison testée au lieu de versions arbitraires récentes.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Qu'active le fait qu'app.config.js renvoie une fonction par rapport à app.json statique ?",
    "options": [
      "Rien",
      "Un bundling plus rapide",
      "Une configuration dynamique/dépendante de l'environnement calculée au build/démarrage (par exemple des URL API par canal)",
      "La génération de code natif dans des fichiers JS"
    ],
    "correctIndex": 2,
    "explanation": "La configuration fonction peut lire process.env et des profils pour émettre différents manifestes par environnement, ce qu'un fichier JSON statique ne peut pas exprimer.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Que configure eas.json ?",
    "options": [
      "Les styles de composants",
      "Les profils EAS Build/Update/Submit : plateformes, distribution, canaux et env par profil",
      "Le port Metro",
      "La couverture Jest"
    ],
    "correctIndex": 1,
    "explanation": "eas.json sépare les profils de build (development/preview/production) de la configuration d'application afin que CI et builds locaux partagent des réglages reproductibles.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Pourquoi Expo Go rejette-t-il les applications utilisant des modules natifs arbitraires ?",
    "options": [
      "C'est un logiciel obsolète",
      "Apple bannit les modules natifs",
      "Expo Go est un runtime fixe préconstruit ; du code natif inconnu ne peut pas y être injecté sans un build dev personnalisé",
      "Le scanner QR les bloque"
    ],
    "correctIndex": 2,
    "explanation": "L'application Go livre un ensemble fixe de modules natifs pour le SDK ; tout ce qui le dépasse requiert de construire votre propre binaire avec ces modules liés.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Que vérifie `npx expo-doctor` dans un projet ?",
    "options": [
      "Les problèmes connus du projet : compatibilité SDK/paquets, correction de configuration et mauvaises configurations courantes",
      "Le classement App Store",
      "La qualité des traductions",
      "L'optimisation des images"
    ],
    "correctIndex": 0,
    "explanation": "Doctor exécute les contrôles diagnostiques d'Expo (versions, schéma de configuration, configuration native) afin que les ruptures courantes de mise à niveau soient attrapées avant le build.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Que protège runtimeVersion dans un déploiement EAS Update ?",
    "options": [
      "La durée de batterie",
      "Les clés API",
      "Que le JS OTA n'atteigne que les installations dont le runtime natif est compatible avec ce bundle",
      "La luminosité de l'écran"
    ],
    "correctIndex": 2,
    "explanation": "Si le code natif a changé, l'ancien JS ne doit pas être livré aux nouveaux binaires (ni l'inverse) ; le runtimeVersion conditionne la compatibilité des mises à jour.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Que communique accessibilityState={{expanded: true}} qu'un libellé ne peut pas ?",
    "options": [
      "Le contenu textuel de l'élément",
      "Sa couleur",
      "Sa position à l'écran",
      "Si un contrôle de divulgation/accordéon est actuellement développé, aux technologies d'assistance"
    ],
    "correctIndex": 3,
    "explanation": "Les props d'état transmettent des attributs dynamiques (expanded, selected, busy) séparément du libellé statique, pour que les lecteurs d'écran annoncent les changements d'état, pas seulement les noms.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "state-and-props"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Pourquoi les éléments interactifs doivent-ils exposer un accessibilityRole plutôt que compter sur onPress seul ?",
    "options": [
      "Les rôles restylent l'élément",
      "Les rôles activent hitSlop",
      "VoiceOver/TalkBack annoncent le rôle (button, link, switch) ; une vue touchable simple est souvent lue comme du texte inerte",
      "Seul le web a besoin de rôles"
    ],
    "correctIndex": 2,
    "explanation": "Sans rôle, l'utilisateur entend le texte mais pas qu'il agit, ni comment l'activer ; le rôle plus le libellé forment l'identité parlée du contrôle.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Que fait importantForAccessibility='no' (Android) à une section décorative ?",
    "options": [
      "Il la masque visuellement",
      "Il l'exclut de la traversée d'accessibilité tout en la gardant à l'écran",
      "Il désactive ses touches",
      "Il la rend focalisable en premier"
    ],
    "correctIndex": 1,
    "explanation": "La prop Android élague les sous-arbres de l'ordre du lecteur d'écran sans changement visuel, pendant d'accessibilityElementsHidden iOS.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "platform-specific"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Pourquoi prendre en charge Dynamic Type / la mise à l'échelle des polices jusqu'aux grandes tailles d'accessibilité ?",
    "options": [
      "Pour les captures d'écran des stores",
      "Cela réduit la taille du bundle",
      "Les polices se rendent plus vite agrandies",
      "Les utilisateurs malvoyants agrandissent le texte dans tout le système ; les mises en page doivent envelopper/grandir au lieu de rogner"
    ],
    "correctIndex": 3,
    "explanation": "Respecter l'échelle de texte de l'OS (ne pas la plafonner) est une exigence d'accessibilité ; un retour à la ligne réactif évite les libellés tronqués aux tailles 200%+.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Que protègent les recommandations de contraste (environ 4.5:1 pour le texte normal) ?",
    "options": [
      "La lisibilité pour les utilisateurs malvoyants et âgés et en plein soleil",
      "La batterie",
      "L'identité de marque couleur",
      "La parité du mode sombre"
    ],
    "correctIndex": 0,
    "explanation": "Un contraste de luminance suffisant entre texte et arrière-plan est la base qui garde le texte courant lisible selon les niveaux de vision et l'éclairage.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "stylesheet"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Pourquoi associer la couleur à une icône/texte dans les états d'erreur ?",
    "options": [
      "Pour la décoration",
      "La couleur seule est autorisée par WCAG si elle est saturée",
      "Les déficiences de vision des couleurs suppriment les signaux uniquement par teinte ; un codage redondant texte/icône garde le sens",
      "Les icônes accélèrent le GPU"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs uniquement rouge/vert disparaissent pour les daltoniens (et dans les captures en niveaux de gris) ; un message plus une icône survit à tous les canaux.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Qu'obtient accessible={true} sur un conteneur pour des contrôles groupés ?",
    "options": [
      "Chaque enfant devient séparément focalisable",
      "Il fusionne le sous-arbre en un seul élément d'accessibilité annoncé comme unité",
      "Il désactive les touches des enfants",
      "Il définit le mode sombre"
    ],
    "correctIndex": 1,
    "explanation": "Le groupement fait d'un widget composite (note par étoiles, curseur personnalisé) un seul arrêt dans la traversée avec un seul libellé/valeur au lieu de nombreux arrêts dénués de sens.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Pourquoi l'ordre de focus doit-il suivre l'ordre visuel/de lecture sans recourir à des astuces du style order ?",
    "options": [
      "L'ordre de focus est alphabétique",
      "L'ordre flex change automatiquement l'ordre de l'arbre",
      "La traversée lecteur d'écran/clavier lit l'arbre ; le seul réordonnancement visuel (ordre flex) désynchronise l'ordre parlé de l'ordre vu",
      "Seul le web a un focus"
    ],
    "correctIndex": 2,
    "explanation": "Changer l'ordre de mise en page ne réordonne pas l'arbre d'accessibilité, produisant des sauts confus ; l'ordre DOM/arbre lui-même doit être logique.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "À quoi accessibilityValue (min/max/now/text) convient-il ?",
    "options": [
      "Aux titres statiques",
      "Aux boutons",
      "Aux curseurs/indicateurs de progression dont un lecteur d'écran doit annoncer l'état numérique",
      "Aux images"
    ],
    "correctIndex": 2,
    "explanation": "La valeur complète l'état pour les contrôles réglables/plage, permettant à VoiceOver de dire 'Volume, 70 percent' pendant que le curseur bouge.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Pourquoi annoncer accessiblement les résultats asynchrones (enregistré, erreur) plutôt que seulement changer couleur/coches ?",
    "options": [
      "La couleur suffit pour tout le monde",
      "Les annonces accélèrent le réseau",
      "Seul iOS a des régions dynamiques",
      "Les utilisateurs de lecteur d'écran ne reçoivent aucun changement visuel ; le texte de statut/région dynamique rend les résultats perceptibles sans la vue"
    ],
    "correctIndex": 3,
    "explanation": "Ajouter/mettre à jour un texte de statut (ou une annonce d'accessibilité) est ce qui rend le succès/l'échec perceptible sans la vue, l'équivalent non visuel de la coche.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "networking"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "Scénario : un callback journalise onLayout et le View est disposé à x=10, y=20, width=200, height=50. Que contient e.nativeEvent.layout ?",
    "options": [
      "{pageX: 10, pageY: 20, width: 0, height: 0}",
      "Uniquement width/height, jamais les positions",
      "La taille de la fenêtre quel que soit le View",
      "{x: 10, y: 20, width: 200, height: 50} par rapport à son parent"
    ],
    "correctIndex": 3,
    "explanation": "layout rapporte la géométrie propre de la vue en coordonnées du parent, ce que consomme le code de collision/ancrage.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "Scénario :\n\n```\n<View style={{display: 'none'}}><Text>Ad</Text></View><Text>Content</Text>\n```\n\nle premier étant omis par display none. Comment Content se positionne-t-il ?",
    "options": [
      "Immédiatement en haut, puisque le frère ne prend aucun espace de mise en page",
      "Après un blanc de la hauteur de la publicité",
      "En chevauchant la publicité masquée",
      "Il disparaît aussi"
    ],
    "correctIndex": 0,
    "explanation": "display: 'none' retire entièrement la boîte du flux, contrairement à opacity qui aurait réservé la hauteur de la publicité.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```\n<View style={{width: 100, height: 100, overflow: 'hidden'}}>\n  <View style={{width: 200, height: 50, backgroundColor: 'red'}} />\n</View>\n``` Que s'affiche-t-il ?",
    "options": [
      "Une barre rouge de 200 de large dépassant du parent",
      "Une barre rouge rognée à la largeur 100 du parent",
      "Une erreur : les enfants ne peuvent pas dépasser les parents",
      "Le parent grandit à 200 de large"
    ],
    "correctIndex": 1,
    "explanation": "overflow: 'hidden' rogne les descendants aux limites du parent ; seuls les 100 premiers dp de l'enfant se peignent donc.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "Scénario : un test E2E fait screen.getByTestId('checkout') pour <Pressable testID='checkout' accessibilityLabel='Pay'>. Pourquoi testID est-il préféré ici au libellé ?",
    "options": [
      "Les libellés changent avec la localisation ; testID est un crochet stable, non destiné à l'utilisateur",
      "testID est annoncé par VoiceOver",
      "Les libellés ne peuvent pas être interrogés",
      "testID stylise aussi le bouton"
    ],
    "correctIndex": 0,
    "explanation": "Les tests doivent se lier à un identifiant que les changements du texte produit ne peuvent pas casser, tandis que le libellé reste le nom destiné à l'humain.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```\n<View>\n  <View />\n  <Text>Below</Text>\n</View>\n``` Le View interne vide n'a aucun style. Où se trouve 'Below' ?",
    "options": [
      "50dp sous le haut",
      "Below ne s'affiche jamais actuellement",
      "Immédiatement sous le haut, le View vide fait 0 de haut",
      "Centré verticalement"
    ],
    "correctIndex": 2,
    "explanation": "Un View vide sans taille s'effondre à hauteur nulle, donc le frère suivant suit directement.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "Scénario : deux Views frères en absolu se chevauchent (rouge d'abord, bleu ensuite), aucun n'a de zIndex. Quelle couleur est visible au-dessus dans le chevauchement ?",
    "options": [
      "Rouge, le premier frère gagne",
      "Un mélange de rouge et de bleu",
      "Aucune, le chevauchement est une erreur",
      "Bleu, les frères ultérieurs peignent par défaut par-dessus les précédents"
    ],
    "correctIndex": 3,
    "explanation": "L'ordre de peinture suit l'ordre des frères sans zIndex, donc le second (bleu) couvre le premier dans l'intersection.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```\n<View style={{color: 'red', fontSize: 30}}>\n  <Text>Price</Text>\n</View>\n``` De quelle couleur/taille est 'Price' ?",
    "options": [
      "Couleur/taille de texte par défaut, les styles de texte de View ne se cascadent pas dans Text",
      "Rouge, 30pt",
      "Rouge mais taille par défaut",
      "Il ne parvient pas à s'afficher à cause d'un style View invalide"
    ],
    "correctIndex": 0,
    "explanation": "Les props police/couleur sur View sont inertes pour le Text imbriqué en RN ; le style doit aller sur l'élément Text lui-même.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "text"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "Scénario : un conteneur a pointerEvents='box-only' et contient un Button. Toucher le Button fait quoi ?",
    "options": [
      "Le Button ne reçoit pas la touche ; le conteneur la revendique",
      "Le Button se déclenche normalement",
      "Les deux se déclenchent",
      "L'application plante sur box-only avec des enfants"
    ],
    "correctIndex": 0,
    "explanation": "box-only fait du conteneur lui-même la cible tactile et exclut son sous-arbre des tests de frappe.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "Scénario : le onLayout d'une carte journalise width 360 en portrait ; l'utilisateur pivote le téléphone et la carte passe à width 740. Que deviennent les journaux et pourquoi ?",
    "options": [
      "Aucun nouveau journal, onLayout ne va qu'au montage",
      "Le journal se répète avec l'ancienne valeur 360",
      "Le composant se remonte avec un état frais",
      "onLayout se redéclenche avec la nouvelle géométrie car la mise en page a changé"
    ],
    "correctIndex": 3,
    "explanation": "onLayout est une notification de changement, donc des mises à jour de géométrie dues à une rotation ou un redimensionnement le redéclenchent avec les valeurs mesurées.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "platform-specific"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```\n<View style={{flex: 1}}>\n  <View style={{flex: 1, backgroundColor: 'blue'}} />\n</View>\n``` sur un écran de 700 de haut. Hauteur de la zone bleue ?",
    "options": [
      "700 moins les barres système/zone sûre, puisque la chaîne flex:1 imbriquée remplit l'écran",
      "0, flex ne fonctionne que sur les rangées",
      "La moitié de l'écran (350)",
      "La hauteur de contenu du View bleu vide = 0"
    ],
    "correctIndex": 0,
    "explanation": "flex: 1 se propage dans la chaîne en colonne : l'externe remplit l'écran et l'interne remplit l'externe, quel que soit le contenu.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```\n<Text style={{color: 'blue'}}>Total: <Text style={{color: 'green'}}>42</Text></Text>\n``` Quelles couleurs s'affichent ?",
    "options": [
      "Tout bleu",
      "'Total: ' bleu, '42' vert (la surcharge imbriquée gagne pour son span)",
      "Tout vert",
      "Noir et bleu"
    ],
    "correctIndex": 1,
    "explanation": "Le Text imbriqué hérite des propriétés non définies, mais une couleur explicitement définie sur le span remplace localement celle héritée.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Text numberOfLines={2} ellipsizeMode='clip'>A very long headline indeed</Text>\n```\n\nle texte déborde. Qu'est-ce qui s'affiche à la coupure ?",
    "options": [
      "Une ellipse au milieu",
      "Le texte est simplement coupé à la deuxième ligne sans ellipse",
      "Une ellipse finale par défaut",
      "Il passe à trois lignes"
    ],
    "correctIndex": 1,
    "explanation": "ellipsizeMode 'clip' tronque silencieusement sans insérer de marqueur d'ellipse.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```\n<Text>Read the <Text onPress={openTerms} style={{textDecorationLine: 'underline'}}>terms</Text> now</Text>\n``` Toucher 'terms' fait quoi ?",
    "options": [
      "Rien, le onPress de Text n'est pas pris en charge",
      "Appelle openTerms et sélectionne le paragraphe",
      "Déclenche le défilement du ScrollView parent",
      "Appelle openTerms ; le reste du texte est inerte"
    ],
    "correctIndex": 3,
    "explanation": "Un Text imbriqué avec onPress se comporte comme une zone de lien en ligne, donc seul le gestionnaire de ce span se déclenche.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "gestures-and-touch"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "Scénario : un titre\n\n```\n<Text style={{letterSpacing: 4, fontSize: 16}}>SALE</Text>\n```\n\nse trouve dans une rangée de 200dp de large. Comparé à letterSpacing 0, le titre est ?",
    "options": [
      "De même largeur mesurée",
      "Plus court car le crénage compresse les runs",
      "Centré automatiquement",
      "Plus large d'environ 4dp par intervalle inter-caractères, pouvant envelopper plus tôt"
    ],
    "correctIndex": 3,
    "explanation": "Le crénage ajoute de l'espace après les glyphes, augmentant la largeur mesurée et avançant le point de retour à la ligne.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Text style={{textAlign: 'justify', width: 200}}>long paragraph spanning several lines</Text>\n```\n\nComment les lignes intérieures s'alignent-elles ?",
    "options": [
      "Étirées pour que les deux bords s'alignent, dernière ligne alignée à gauche",
      "Bord gauche irrégulier comme par défaut",
      "Chaque ligne centrée",
      "Alignées à droite"
    ],
    "correctIndex": 0,
    "explanation": "Justify distribue l'espacement des mots sur toutes les lignes sauf la dernière dans la boîte de texte à largeur fixe.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "Scénario : sur iOS, <Text selectable suppressHighlighting> est pressé longuement. Que se passe-t-il ?",
    "options": [
      "Des poignées de sélection apparaissent avec la surbrillance grise permanente",
      "Le texte devient sélectionnable/copiable sans l'arrière-plan de surbrillance par défaut",
      "Rien, suppressHighlighting désactive la sélection",
      "L'application plante sur iOS"
    ],
    "correctIndex": 1,
    "explanation": "suppressHighlighting ne retire que l'arrière-plan de surbrillance pendant la sélection ; la copie reste disponible.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Text dataDetectorType='link'>(555) 010-2030</Text>\n```\n\nsur iOS. Toucher le numéro fait quoi ?",
    "options": [
      "Rien, les détecteurs ne soulignent que",
      "Le copie dans AsyncStorage",
      "Navigue vers une route nommée 'link'",
      "Ouvre l'interface téléphone/appel pour le numéro détecté"
    ],
    "correctIndex": 3,
    "explanation": "Les détecteurs de données iOS transforment les motifs téléphoniques reconnus en actions touchables sans spans de lien explicites.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```\n<Text style={{fontSize: 24, lineHeight: 14}}>Tall glyphs</Text>\n``` Résultat visuel probable ?",
    "options": [
      "Paragraphe de trois lignes parfaitement espacé",
      "La police rétrécit pour tenir dans 14",
      "Une erreur au moment du build",
      "Des lignes serrées/rognees car la boîte de ligne (14) est bien plus petite que les glyphes (24)"
    ],
    "correctIndex": 3,
    "explanation": "Des boîtes de ligne plus courtes que les glyphes chevauchent ou rognent ascendantes/descendantes, un artefact classique d'interlignage serré.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Text style={{fontStyle: 'italic'}}>a <Text style={{fontStyle: 'normal'}}>plain</Text> b</Text>\n```\n\nQuels mots sont en italique ?",
    "options": [
      "Uniquement 'a' et 'b' ; le span normal imbriqué remplace l'inclinaison",
      "Tous",
      "Uniquement 'plain'",
      "Aucun, fontStyle ne s'hérite pas"
    ],
    "correctIndex": 0,
    "explanation": "L'héritage remplit les emplacements de style non définis ; un fontStyle explicite sur le span remplace l'italique du parent pour ce span uniquement.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```\n<Text>Items: {0}</Text>\n``` Que s'affiche-t-il ?",
    "options": [
      "Rien après les deux-points, 0 est faux et sauté",
      "Une erreur, les nombres requièrent String()",
      "Uniquement '0' sans le libellé",
      "Le texte 'Items: 0'"
    ],
    "correctIndex": 3,
    "explanation": "À l'intérieur de Text, les enfants numériques (y compris zéro) sont convertis en chaîne et affichés ; le saut des valeurs fausses s'applique aux motifs conditionnels hors contenu textuel, pas au texte numérique.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "Scénario : les assets icon.png, icon@2x.png, icon@3x.png existent et l'échelle du téléphone est 3. require('./icon.png') charge quel fichier ?",
    "options": [
      "icon@3x.png, l'échelle correspondant à l'appareil",
      "icon.png toujours",
      "Les trois mélangés",
      "icon@2x.png comme valeur médiane par défaut"
    ],
    "correctIndex": 0,
    "explanation": "Metro choisit la variante d'asset pour le PixelRatio de l'appareil, donnant à un écran 3x le bitmap @3x.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "platform-specific"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "Scénario : une uri distante renvoie 404. Quels callbacks se déclenchent (avec onLoadStart/onLoad/onError/onLoadEnd attachés) ?",
    "options": [
      "onLoadStart, onLoad",
      "onLoadStart, onError, onLoadEnd — onLoad ne se déclenche pas",
      "onLoad uniquement",
      "Aucun, les échecs sont silencieux en RN"
    ],
    "correctIndex": 1,
    "explanation": "L'erreur complète le chargement sans succès, donc le cycle est start -> error -> end, ce que les indicateurs doivent gérer sur les deux branches.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```\n<Image source={tile} style={{width: 120, height: 60}} resizeMode='repeat' />\n``` tile fait intrinsèquement 30x30. Que remplit la boîte ?",
    "options": [
      "Une copie 120x60 étirée",
      "Une seule image centrée 30x30 avec des bordures vides seulement (pas de mosaïque)",
      "Une grille 4-sur-2 de tuiles 30x30",
      "Une région centrale recadrée"
    ],
    "correctIndex": 2,
    "explanation": "'repeat' met en mosaïque à taille naturelle sur toute la boîte, donc un motif 30px se répète quatre en largeur et deux en hauteur.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "Scénario : resizeMode='center' sur une photo 200x200 dans une boîte de style 100x100. Qu'est-ce qui s'affiche ?",
    "options": [
      "La photo agrandie pour remplir",
      "Une photo 100x100 étirée",
      "Rien avant onLoad",
      "La photo à taille naturelle centrée, l'excédent recadré (ou letterbox si plus petite)"
    ],
    "correctIndex": 3,
    "explanation": "center place l'image non mise à l'échelle au milieu, recadrant le débordement plutôt que de la redimensionner pour s'adapter.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "Scénario : onLoadStart={() => setLoading(true)} et onLoadEnd={() => setLoading(false)} sur une image distante lente. Comportement de l'indicateur sur un 404 ?",
    "options": [
      "Il tourne pour toujours",
      "Il ne commence jamais en cas d'erreur",
      "Il plante avec deux terminaux",
      "Il s'arrête lorsque onLoadEnd se déclenche même si le chargement a échoué"
    ],
    "correctIndex": 3,
    "explanation": "onLoadEnd se déclenche pour le succès comme pour l'erreur, ce qui en fait précisément le crochet sûr pour éteindre l'indicateur.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```\n<Image source={require('./photo.png')} />\n``` photo.png fait intrinsèquement 300x150 et aucune taille de style n'est définie. Taille mise en page ?",
    "options": [
      "0x0 jusqu'à l'arrivée des dimensions distantes",
      "300x150 taille intrinsèque (équivalent dp de l'asset)",
      "La largeur d'écran par défaut",
      "40x40 valeur par défaut de cible tactile"
    ],
    "correctIndex": 1,
    "explanation": "Les assets intégrés exposent leurs dimensions intrinsèques à la mise en page ; les sources distantes non, d'où le conseil de taille explicite pour les uris.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "Scénario : une Image d'en-tête principal a priority='high' (lorsque pris en charge) tandis que les vignettes de rangées sont par défaut. Sur un réseau lent, l'effet attendu est ?",
    "options": [
      "Le principal est récupéré/décodé plus tôt que les vignettes à basse priorité",
      "Le principal est teinté",
      "Les vignettes ne sont jamais récupérées",
      "La priorité désactive le cache du principal"
    ],
    "correctIndex": 0,
    "explanation": "La priorité est une indication d'ordonnancement pour que l'imagerie au-dessus du pli gagne la contention de bande passante/décodage sur les vignettes différées.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```\n<Image source={require('./arrow.png')} style={{tintColor: '#333'}} />\n``` arrow.png est une silhouette noire avec transparence. Résultat ?",
    "options": [
      "Couleurs photo inchangées",
      "Silhouette recolorée en #333, transparence préservée",
      "Entièrement transparent",
      "Inversé en blanc"
    ],
    "correctIndex": 1,
    "explanation": "tintColor multiplie/remplace les pixels non transparents, ce qui est idéal pour les icônes monochromes et inutile pour les photos multicolores.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "stylesheet"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "Scénario : un carrousel re-rend avec une nouvelle chaîne uri dans source pour la même Image montée. Que voit l'utilisateur ?",
    "options": [
      "Un substitut/ancienne image brièvement, puis la nouvelle image une fois chargée ; onLoad se déclenche pour la nouvelle source",
      "L'ancienne image jusqu'au remontage de l'écran",
      "Du noir définitivement",
      "Un push de navigation"
    ],
    "correctIndex": 0,
    "explanation": "Image réagit aux changements de source en chargeant la nouvelle uri et en invoquant à nouveau le cycle de chargement.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "state-and-props"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "Scénario : une FlatList de photos distantes utilise des objets source Image incluant des métadonnées width/height plus des styles avec width 100%. Principal bénéfice avant l'arrivée des octets ?",
    "options": [
      "Le serveur renvoie des fichiers plus petits",
      "Des boîtes de ratio peuvent être réservées, empêchant les rangées de sauter de 0 de haut au chargement",
      "Les en-têtes sont ajoutés automatiquement",
      "Le cache est désactivé"
    ],
    "correctIndex": 1,
    "explanation": "Un ratio connu permet à la mise en.page de réserver immédiatement les bonnes hauteurs de rangée, donc les images arrivantes remplissent l'espace au lieu de refluer la liste.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "Scénario : le conteneur rangée fait 300 de large. Enfant A : width 100. Enfant B : flexBasis 150, flexGrow 1. Quelle largeur fait B ?",
    "options": [
      "150 exactement",
      "100, grow ne divise que sans base",
      "300, la base est ignorée sous grow",
      "200 — B grandit de l'espace libre restant 50"
    ],
    "correctIndex": 3,
    "explanation": "L'espace libre est 300-100-150=50 ; B est le seul à grandir, donc sa base 150 plus 50 donne 200.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "Scénario : les enfants rangée dans l'ordre de l'arbre sont A(order 2), B(order 0), C(order 1), chacun 50 de large dans un conteneur 150. Ordre visuel de gauche à droite ?",
    "options": [
      "A, B, C (ordre de l'arbre préservé)",
      "C, B, A inversé",
      "B, C, A par valeur order croissante",
      "Aléatoire à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "order trie le placement visuel par ordre croissant (0 par défaut), donc B(0) mène, puis C(1), puis A(2).",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "Scénario : conteneur colonne alignItems='stretch', hauteur 400. Un enfant a alignSelf='flex-end' et width 80. Où se place-t-il horizontalement ?",
    "options": [
      "Étiré pleine largeur comme les frères",
      "Centré",
      "Bord droit, 80 de large, remplaçant stretch pour lui-même",
      "Il déborde du conteneur"
    ],
    "correctIndex": 2,
    "explanation": "alignSelf remplace par enfant l'alignItems du conteneur ; flex-end épingle cet enfant de 80 au bord transversal final.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "Scénario : conteneur rangée hauteur 120, alignItems par défaut. Un enfant définit seulement width 50 (pas de hauteur). Sa hauteur rendue ?",
    "options": [
      "0",
      "Uniquement sa hauteur de contenu intrinsèque",
      "44 minimum de cible tactile",
      "120 étiré à l'axe transversal du conteneur"
    ],
    "correctIndex": 3,
    "explanation": "Le stretch par défaut remplit l'axe transversal lorsqu'aucune taille transversale explicite n'est donnée, donc l'enfant devient 120 de haut.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\n<View style={{alignItems: 'flex-end', justifyContent: 'flex-end', width: 300, height: 200}}>\n  <View style={{position: 'absolute', width: 40, height: 40}} />\n</View>\n``` Où se trouve l'enfant absolu ?",
    "options": [
      "Coin supérieur gauche",
      "Centré",
      "Coin inférieur droit via sa position d'alignement statique",
      "Hors du parent"
    ],
    "correctIndex": 2,
    "explanation": "Sans décalages, l'enfant absolu prend sa position statique, que l'alignement envoie ici dans le coin inférieur droit.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "Scénario : conteneur rangée retournée largeur 220, gap via rowGap 10 columnGap 20, éléments 100x30. Combien d'éléments par ligne et quel est le décalage y de la deuxième ligne depuis la première ?",
    "options": [
      "2 par ligne ; la deuxième ligne commence à y=40 (30 de hauteur + 10 rowGap)",
      "1 par ligne ; y=50",
      "3 par ligne ; y=30",
      "2 par ligne ; y=30 sans gap compté"
    ],
    "correctIndex": 0,
    "explanation": "100+20+100=220 accueille deux éléments ; les lignes retournées s'empilent par hauteur d'élément plus rowGap, donc la ligne deux commence à 40.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "Scénario : enfants colonne A(height 50), B(height 50, position relative, top 10), C(height 50). Où se trouve le bord supérieur de C ?",
    "options": [
      "100 — B se peint 10 plus bas mais la mise en page de C suit comme si B était à 50-100",
      "110 — le déplacement de B pousse C vers le bas",
      "90 — le chevauchement compacte la mise en page",
      "C est caché derrière B"
    ],
    "correctIndex": 0,
    "explanation": "Les décalages relatifs ne concernent que la peinture ; les positions de flux sont calculées depuis des boîtes non décalées, donc C commence à 100 quel que soit le déplacement visuel de B.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "Scénario : rangée largeur 320 : enfant fixe 80, plus deux enfants flex:1. Largeur de chaque enfant flex ?",
    "options": [
      "160 chacun (ils ignorent l'enfant fixe)",
      "120 chacun — des bases 0 flexibles se partagent également l'espace restant 240",
      "80 chacun comme l'enfant fixe",
      "240 chacun débordant de la rangée"
    ],
    "correctIndex": 1,
    "explanation": "flex:1 signifie base 0 grow 1, donc l'espace libre 320-80=240 se divise également en deux enfants de 120 de large.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "Scénario : un badge utilise marginLeft: -10 dans une rangée pour chevaucher un bord d'avatar. Qu'est-ce qui est vrai de la mise en page ?",
    "options": [
      "Les marges négatives sont rejetées par Yoga",
      "Toute la rangée glisse à gauche hors de l'écran",
      "Le badge tire 10dp dans l'espace de l'élément précédent, chevauchant par conception",
      "Les marges ne déplacent que la peinture comme les décalages top"
    ],
    "correctIndex": 2,
    "explanation": "Les marges négatives participent à la mise en page en tirant le contenu suivant en arrière, créant un chevauchement intentionnel (contrairement aux décalages relatifs).",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\n<View style={{flexDirection: 'row', alignItems: 'baseline'}}>\n  <Text style={{fontSize: 12}}>small</Text>\n  <Text style={{fontSize: 28}}>BIG</Text>\n</View>\n``` Comment les textes sont-ils alignés ?",
    "options": [
      "Leurs lignes de base de texte s'alignent sur une même ligne",
      "Les bords inférieurs des boîtes s'alignent",
      "Les centres s'alignent, le petit texte flotte",
      "Les hauts s'alignent et les descendantes de BIG sont rognées"
    ],
    "correctIndex": 0,
    "explanation": "L'alignement baseline dans une rangée aligne les lignes de base typographiques, donc un texte de tailles mixtes se lit sur une ligne de base partagée.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "text"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```\nconst s = StyleSheet.create({card: {opacity: 0.5}});\ns.card.opacity = 1;\n<View style={s.card} />\n``` Quelle opacité s'affiche (dans une implémentation de style enregistré) ?",
    "options": [
      "1, la mutation met à jour le style enregistré",
      "Elle lève une erreur d'objet gelé partout",
      "Toujours 0.5 — muter l'objet renvoyé ne change pas de façon fiable la définition enregistrée",
      "L'opacité devient undefined et retombe à 1"
    ],
    "correctIndex": 2,
    "explanation": "Les styles enregistrés se résolvent depuis leur définition au moment de la création ; la mutation d'objet a posteriori n'est pas un canal de mise à jour pris en charge.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```\nstyle={[styles.base, false, undefined, styles.active]}\n``` avec active remplaçant color. Style effectif ?",
    "options": [
      "Il lève une erreur sur les entrées false",
      "Base fusionnée avec active ; false/undefined sautés, active gagne les conflits",
      "Seule la première entrée s'applique",
      "Seules les entrées fausses s'appliquent"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux de styles tolèrent uniformément les trous false/undefined, et les entrées ultérieures gagnent, ce pourquoi les styles conditionnels utilisent des gardes &&.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "Scénario : StyleSheet.create({x: {margnTop: 8}}) en développement. Qu'est-ce qui surgit ?",
    "options": [
      "Rien, les fautes sont silencieusement ignorées",
      "La marge s'applique automatiquement à la prop valide la plus proche (marginTop)",
      "L'application passe en mode sombre",
      "Un avertissement/erreur de développement nommant la propriété inconnue"
    ],
    "correctIndex": 3,
    "explanation": "La validation à la création existe précisément pour signaler les clés mal orthographiées en développement avant qu'elles ne deviennent silencieusement sans effet en production.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "Scénario : StyleSheet.flatten([styles.a, [styles.b, {opacity: 0.2}]]) avec b définissant opacity 0.9. Opacité aplatie ?",
    "options": [
      "0.9 toujours (l'enregistré bat l'en ligne)",
      "0.2 — l'entrée en ligne ultérieure gagne sur b",
      "Moyenne 0.55",
      "flatten lève une erreur sur les tableaux imbriqués"
    ],
    "correctIndex": 1,
    "explanation": "flatten résout récursivement les tableaux imbriqués dans l'ordre, donc l'opacité en ligne en fin remplace l'enregistrée précédente.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```\n<View style={{...styles.card, opacity: 0.5}} />\n``` à l'intérieur d'une rangée mémoïsée rendue 1 000 fois. Coût contre style={[styles.card, {opacity: 0.5}]} ?",
    "options": [
      "L'étalement alloue un nouvel objet non enregistré par rangée/rendu, perdant une identité stable pour la mémoïsation",
      "L'étalement est plus rapide (copie native)",
      "Les deux sont des objets identiques",
      "L'étalement fusionne durablement dans le style enregistré"
    ],
    "correctIndex": 0,
    "explanation": "La composition en tableau garde la référence enregistrée plus une petite surcharge, tandis que l'étalement reconstruit un objet simple frais à chaque rendu.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "Scénario : un style de carte définit les props shadow* et elevation: 6. Sur Android, qu'est-ce qui projette l'ombre, et sur iOS ?",
    "options": [
      "shadow* sur Android, elevation sur iOS",
      "elevation sur Android ; les props shadow* sur iOS",
      "Les deux props contribuent sur les deux plateformes",
      "Aucune, RN ignore toutes les ombres"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes utilisent des modèles d'ombre incompatibles, donc chaque OS lit ses propres props et ignore celles de l'autre.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```\n<View style={[StyleSheet.absoluteFill, {backgroundColor: 'rgba(0,0,0,0.5)'}]} />\n``` à l'intérieur d'un parent relative. Que s'affiche-t-il ?",
    "options": [
      "Une vue invisible de taille 0",
      "Un arrière-plan carré centré",
      "Le parent grandit à la taille de l'écran",
      "Un assombrissement pleine-parent épinglé à tous les bords"
    ],
    "correctIndex": 3,
    "explanation": "absoluteFill épingle top/left/right/bottom à 0, donc la vue translucide couvre le parent comme un voile.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "core-components"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "Scénario : 500 rangées partagent styles.card depuis le niveau du module ; le parent se re-rend sans changements de style. Identité props.style du Row mémoïsé ?",
    "options": [
      "Nouvel objet à chaque rendu, memo échoue toujours",
      "Même référence enregistrée, donc memo peut sortir lorsque les autres props sont stables",
      "JSON stringifié à chaque fois",
      "Les styles sont réenregistrés par rangée"
    ],
    "correctIndex": 1,
    "explanation": "create au niveau du module renvoie une référence stable unique réutilisée par toutes les rangées et rendus, préservant l'égalité référentielle.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```\n<Text style={[styles.text, {color: theme === 'dark' ? '#fff' : '#000'}]} />\n``` Pourquoi cette forme tableau plutôt que modifier styles.text ?",
    "options": [
      "styles.text est gelé et partagé ; l'entrée dynamique en fin remplace color par thème",
      "Les thèmes ne peuvent pas être des objets",
      "Text ignore les styles enregistrés",
      "Modifier ferait passer l'application définitivement en mode sombre"
    ],
    "correctIndex": 0,
    "explanation": "La base enregistrée reste partagée ; un objet en fin par instance superpose la couleur du thème car les entrées ultérieures gagnent.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "Scénario : borderBottomWidth: StyleSheet.hairlineWidth sur un téléphone 3x. Épaisseur rendue du séparateur ?",
    "options": [
      "Un pixel physique (1/3dp) — la ligne nette la plus fine",
      "Exactement 3dp",
      "0, hairline n'est pas pris en charge sur Android",
      "Dépendant de la taille de police"
    ],
    "correctIndex": 0,
    "explanation": "hairlineWidth se résout en 1/PixelRatio dp, alignant le séparateur sur un seul pixel physique au lieu d'une ligne fractionnaire floue.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "Scénario : FlatList windowSize={1} sur un lancer rapide à travers 10 000 rangées. Symptôme probable ?",
    "options": [
      "De brèves zones blanches pendant que la petite fenêtre de rendu rattrape son retard",
      "Des rangées blanches supplémentaires sont conservées, aucun symptôme",
      "La liste ne peut pas défiler du tout",
      "Les rangées se dupliquent aux extrémités"
    ],
    "correctIndex": 0,
    "explanation": "Une fenêtre d'une viewport démonte agressivement, donc le défilement rapide devance le rendu des cellules et fait clignoter des blancs.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```\n<FlatList data={items} initialNumToRender={5} maxToRenderPerBatch={5} />\n``` avec 500 éléments. Après montage, combien de rangées sont rendues immédiatement ?",
    "options": [
      "Les 500 d'un coup",
      "5 initialement, puis des lots de 5 par tick d'image approximatif",
      "0 jusqu'au défilement",
      "La valeur de windowSize"
    ],
    "correctIndex": 1,
    "explanation": "initialNumToRender plafonne la première peinture et maxToRenderPerBatch étage le reste, gardant la première image peu coûteuse.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "Scénario : scrollToIndex({index: 900}) sans getItemLayout sur une liste fraîche de 1 000 éléments. Attendu ?",
    "options": [
      "Échec : onScrollToIndexFailed se déclenche car le décalage de 900 n'est pas mesuré",
      "Saut instantané à l'élément 900",
      "La liste plante nativement",
      "Il défile jusqu'à l'élément 900 après des réessais de mesure automatiques toujours"
    ],
    "correctIndex": 0,
    "explanation": "Les décalages non rendus sont inconnus, donc le saut échoue et le callback d'échec (ou getItemLayout) doit gérer l'atteinte d'index lointains.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "debugging"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "Scénario : numColumns={3} avec une largeur d'élément '33.33%'. Après 7 éléments, la grille affiche ?",
    "options": [
      "7 éléments sur une rangée débordante",
      "Des rangées de 3, 3 et 1",
      "Une erreur : numColumns requiert SectionList",
      "3 colonnes au total, le reste démonté"
    ],
    "correctIndex": 1,
    "explanation": "FlatList enveloppe les éléments en lignes de 3 par rangée, laissant une dernière ligne partielle d'un élément.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "Scénario : data=[] et ListEmptyComponent rend 'No results'. L'en-tête s'affiche, le pied de page ?",
    "options": [
      "Le pied de page s'affiche aussi sous le message vide",
      "Ni l'en-tête ni le pied de page ne s'affichent",
      "onEndReached se déclenche pour des données vides",
      "Le pied de page s'affiche toujours (il est hors du contenu des éléments), le corps vide remplace les éléments"
    ],
    "correctIndex": 3,
    "explanation": "En-tête/pied de page sont le chrome autour du corps de la liste ; le vide n'échange que la zone des éléments contre ListEmptyComponent.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "Scénario : onEndReached récupère une page (2s). L'utilisateur reste à la fin de la liste ; le gestionnaire n'a pas de garde en vol. Résultat ?",
    "options": [
      "Une récupération, RN dédoublonne",
      "Des récupérations répétées ajoutant des pages en double",
      "La récupération est annulée automatiquement",
      "ListEmptyComponent s'affiche"
    ],
    "correctIndex": 1,
    "explanation": "Le déclenchement par seuil se répète tant que l'utilisateur est garé à la fin pendant la récupération, donc les gestionnaires non gardés demandent et ajoutent des doublons.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```\n<FlatList data={rows} getItemLayout={(_, i) => ({length: 56, offset: 56 * i, index: i})} />\n``` le défilement vers des index lointains est amélioré car ?",
    "options": [
      "Les rangées deviennent plus hautes",
      "windowSize est désactivé",
      "Les décalages sont calculés arithmétiquement sans mesurer chaque cellule",
      "Les clés deviennent inutiles"
    ],
    "correctIndex": 2,
    "explanation": "getItemLayout donne à la liste tous les décalages d'avance, permettant des sauts instantanés et un dimensionnement correct du contenu sans rendre toutes les rangées.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "Scénario : FlatList horizontale avec getItemLayout longueur 120 (largeur de rangée). scrollToIndex(5) vise quel décalage ?",
    "options": [
      "120 (un seul élément)",
      "600 le long de l'axe horizontal (5*120)",
      "Le défaut vertical ~56",
      "La hauteur de la fenêtre"
    ],
    "correctIndex": 1,
    "explanation": "En mode horizontal, longueurs/décalages sont le long de x, donc l'index 5 se situe à 5*120=600dp du début.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "Scénario : CellComponent enveloppe les cellules pour mesurer chacune pour une hauteur d'animation. Pourquoi est-ce rarement la bonne couche contre renderItem ?",
    "options": [
      "La mesure/identité appartient aux cellules FlatList, mais la plupart de la logique de présentation est plus simple et sûre dans la rangée mémoïsée elle-même",
      "CellComponent ne peut pas envelopper les rangées",
      "CellComponent casse les clés",
      "Il ne fonctionne que pour SectionList"
    ],
    "correctIndex": 0,
    "explanation": "CellComponent est un conteneur spécialisé ; le travail ordinaire de rangée (y compris la mémoïsation) vit dans renderItem sans lutter contre les internes de virtualisation.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "Scénario : une FlatList de chat suppose des valeurs inverted par défaut d'une ancienne version RN ; sur la nouvelle version les messages se rendent le texte à l'envers en bas. Premier contrôle ?",
    "options": [
      "L'ordre des données uniquement (inverser le tableau)",
      "Les valeurs keyExtractor",
      "La prop inverted et le comportement legacyInvertedDefault de la version",
      "windowSize"
    ],
    "correctIndex": 2,
    "explanation": "La valeur par défaut de inverted a changé entre versions (d'où legacyInvertedDefault) ; définir explicitement inverted rend l'orientation chat indépendante de la version.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "platform-specific"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "Scénario : depuis Details, navigation.navigate('Details', {id: 2}) alors que Details(id 1) est déjà sur la pile. Résultat ?",
    "options": [
      "Un second Details est empilé",
      "Rien ne se passe (le nom est déjà actif)",
      "L'application se réinitialise sur Home",
      "Le Details existant est revenu et ses params fusionnent à id 2"
    ],
    "correctIndex": 3,
    "explanation": "navigate dédoublonne par nom : il revient à la route existante et fusionne les nouveaux params au lieu d'empiler une copie comme push.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "Scénario : la configuration de linking mappe 'shop/product/:id' vers Product. Une notification ouvre myapp://shop/product/42. Product lit ?",
    "options": [
      "Rien, les deep links ne peuvent pas porter de params",
      "42 comme nombre automatiquement",
      "route.params.id === '42' (chaîne depuis le chemin)",
      "L'URL complète comme nom d'écran"
    ],
    "correctIndex": 2,
    "explanation": "Les segments de chemin deviennent des params chaîne sauf si une fonction d'analyse les convertit, donc id arrive comme '42'.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "networking"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "Scénario : deux écrans Details empilés ont route.params {id:1} (clé a) et {id:2} (clé b). Qu'est-ce qui les distingue pour le nettoyage useFocusEffect ?",
    "options": [
      "route.key — chaque instance a une clé unique",
      "Le nom d'écran 'Details'",
      "L'index d'onglet tous deux -1",
      "Leurs titres"
    ],
    "correctIndex": 0,
    "explanation": "Les clés sont une identité par instance, donc les effets de focus et l'état par écran peuvent distinguer des noms en double.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```\nnavigation.setParams({sort: 'price'});\n``` sur un écran dont les params étaient {q: 'shoes', sort: 'new'}. Params ensuite ?",
    "options": [
      "{sort: 'price'} uniquement",
      "{q: 'shoes', sort: 'price'} — setParams fusionne",
      "Inchangés, les params sont en lecture seule",
      "{q: 'shoes'} avec sort retiré"
    ],
    "correctIndex": 1,
    "explanation": "setParams fusionne dans les params existants, laissant un écran corriger un champ sans renvoyer le reste.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "Scénario : l'utilisateur change d'onglet depuis un onglet Feed défilé et y revient à répétition. Comportement mobile par défaut pour le défilement/état de Feed ?",
    "options": [
      "Réinitialisation en haut, état effacé à chaque changement",
      "Préservé — les écrans d'onglet restent montés avec défilement et état local",
      "Feed se démonte seulement à son premier changement",
      "NavigationContainer remonte tout"
    ],
    "correctIndex": 1,
    "explanation": "Les onglets gardent les écrans montés par défaut, donc revenir restaure exactement où l'utilisateur a laissé l'onglet.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "Scénario : le navigateur racine rend AuthStack lorsque token==null sinon AppTabs, lisant token depuis l'état. Après la connexion définissant token, qu'est-ce qui transite ?",
    "options": [
      "AuthStack reste, token ignoré",
      "La racine bascule vers AppTabs ; retour ne peut pas revenir à la pile Login car elle a été démontée",
      "Les deux piles restent visibles",
      "Une animation push vers Login se produit"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu conditionnel de la racine conditionne les flux par l'état d'auth ; démonter la pile d'auth la retire entièrement de l'historique.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```\nconst filter = useState(() => route.params?.filter ?? 'all')[0];\n``` puis navigate fusionne un nouveau filtre. L'écran affiche ?",
    "options": [
      "Le nouveau filtre instantanément",
      "Le parent démonte l'écran",
      "Le filtre initial toujours — l'initialiseur useState n'a tourné qu'une fois, la prop params est la source vivante",
      "Un plantage dû à une fermeture périmée"
    ],
    "correctIndex": 2,
    "explanation": "Amorcer l'état depuis les params fige la première valeur ; une interface pilotée par params devrait lire route.params directement (ou clé par param pour réinitialiser).",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "Scénario : un objet param collé contient un callback fonction. Au rechargement avec un état de navigation persisté, qu'est-ce qui casse ?",
    "options": [
      "Les params non sérialisables ne peuvent pas être restaurés/réhydratés, causant des avertissements et des valeurs perdues",
      "Rien, les fonctions se sérialisent en JSON",
      "La pile native plante",
      "Metro recompile la fonction"
    ],
    "correctIndex": 0,
    "explanation": "L'état persisté/la restauration et les deep links requièrent des params sérialisables ; les fonctions et instances de classe disparaissent ou avertissent à la réhydratation.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "storage"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "Scénario : un écran détail exécute navigation.setOptions({title: item.name}) dans un effet de mise en page après chargement. Avant le chargement, l'en-tête affiche ?",
    "options": [
      "item.name garanti",
      "Du blanc pour toujours",
      "route.params.id stringifié comme titre uniquement",
      "Le titre par défaut/statique du navigateur jusqu'à ce que l'effet définisse le dynamique"
    ],
    "correctIndex": 3,
    "explanation": "setOptions met à jour l'en-tête impérativement après l'arrivée des données ; jusque-là, le titre statique/par défaut est ce que le navigateur a préparé.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "Scénario : appareil Android à mémoire faible, pile native profonde avec detachInactiveScreens activé. Les écrans couverts se comportent comment ?",
    "options": [
      "Toutes les vues natives restent pleinement attachées",
      "La pile est tronquée à 2 écrans",
      "Les écrans inactifs se détachent nativement (vues libérées) tandis que l'état de navigation JS reste restaurable",
      "L'application utilise AsyncStorage pour les écrans"
    ],
    "correctIndex": 2,
    "explanation": "Le détachement est une optimisation mémoire : les surfaces natives sont libérées pour les routes couvertes sans perdre leur place dans l'état de navigation.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "performance",
      "platform-specific"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```\nfunction Draft({value}) { const [d, setD] = useState(value); return <Text>{d}</Text>; }\n``` Le parent change value de 'a' à 'b'. Draft affiche ?",
    "options": [
      "'b', l'état suit les props",
      "'a' jusqu'à ce que le parent le remonte avec une nouvelle clé, ce qui réinitialise l'état à 'b'",
      "'b' après un délai, l'état suit toujours les props à la longue",
      "Une erreur à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "useState(initial) ne capture que la valeur du premier rendu ; la resynchronisation requiert une logique de ré-amorçage ou un changement de clé pour remonter avec un nouvel état initial.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Row key={item.id} item={item} />\n```\n\nla liste se réordonne ; une rangée avait un useState local 'liked'. Avec des ids stables, l'état liked ?",
    "options": [
      "Perdu à chaque réordonnancement",
      "Se déplace vers la rangée qui atterrit à cette position",
      "Voyage avec l'élément (l'état suit l'identité de la clé)",
      "Copié dans AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les clés définissent l'identité entre rendus, donc les rangées réordonnées gardent leurs instances de composants et l'état local attaché à l'élément.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```\nconst add = () => { items.push(x); setItems(items); };\n``` avec une liste mémoïsée. Pourquoi le nouvel élément peut-il ne pas apparaître ?",
    "options": [
      "push mute le dispatch",
      "push est banni en RN",
      "Même référence de tableau après mutation, donc React/memo ne voient aucun changement et sortent",
      "L'élément a été ajouté aux props à la place"
    ],
    "correctIndex": 2,
    "explanation": "La mutation garde la référence identique ; setItems(sameArray) est une sortie Object.is, d'où les mises à jour immuables créant un nouveau tableau.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "Scénario : le parent calcule const count = list.length pendant le rendu et le stocke aussi avec setCount(list.length) dans chaque mutateur. Risque illustré ?",
    "options": [
      "Aucun, redondant mais sûr",
      "Double source de vérité : un chemin de mutateur manqué laisse count périmé tandis qu'un count dérivé au temps de rendu ne peut pas dériver",
      "count devient AsyncStorage",
      "React interdit les valeurs dérivées"
    ],
    "correctIndex": 1,
    "explanation": "Garder le même fait à deux endroits requiert une synchronisation à chaque site de changement ; dériver pendant le rendu rend la dérive impossible.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "Scénario : un badge d'en-tête et un écran panier ont tous deux besoin du compte du panier ; le stepper de quantité n'est que sur l'écran panier. Où l'état du compte appartient-il ?",
    "options": [
      "AsyncStorage lu indépendamment par les deux",
      "useState dupliqué dans les deux, synchronisé par minuteurs",
      "Dans les params de route de l'écran panier",
      "Remonté à leur ancêtre commun (ou contexte/store) avec le stepper écrivant via callback/setter"
    ],
    "correctIndex": 3,
    "explanation": "La propriété partagée dicte la remontée : une source à l'ancêtre commun, une API d'écriture, les deux lecteurs cohérents.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```\n<Child theme={theme} data={store} />\n``` l'identité de l'objet store ne change que lorsque sa tranche change, mais theme bascule. Régressions attendues pour Child mémoïsé ?",
    "options": [
      "Tout changement d'identité de prop (theme) re-rend Child même s'il ne lit que data — les props larges élargissent les re-rendus",
      "Child ne se re-rend que lorsque data change",
      "Memo ignore tous les changements de props",
      "Child lit AsyncStorage à la place"
    ],
    "correctIndex": 0,
    "explanation": "Memo compare chaque prop superficiellement ; passer des props changeantes sans rapport le défait, donc rétrécissez les props dont chaque feuille a réellement besoin.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "Scénario : key={selectedUser.id} enveloppe un formulaire d'édition amorcé par useState(prop). Sélectionner un autre utilisateur réinitialise le brouillon car ?",
    "options": [
      "Les props mutent automatiquement le brouillon",
      "Nouvelle clé = nouvelle identité, React remonte et useState se ré-amorce depuis la nouvelle prop",
      "Le formulaire lit AsyncStorage",
      "Les clés déclenchent la navigation"
    ],
    "correctIndex": 1,
    "explanation": "Le remontage piloté par clé est la réinitialisation sanctionnée pour un état de brouillon amorcé lorsque l'identité de l'entité change.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```\nconst onSelect = useCallback(id => choose(id), []);\n``` passé à des rangées mémoïsées pendant que le parent se re-rend pour un état sans rapport. Rangées ?",
    "options": [
      "Re-rendues à cause de l'identité du callback",
      "Toujours re-rendues avec useCallback présent",
      "Peuvent sortir si les props item/onSelect sont stables",
      "Plantent avec des deps vides"
    ],
    "correctIndex": 2,
    "explanation": "Un callback stable plus des références d'éléments stables satisfont memo, donc les rendus parents sans rapport ne se propagent pas dans les rangées.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks",
      "performance"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "Scénario : un enfant mute props.user.name = 'x' puis appelle onSave. Le rendu suivant du parent peut revenir/corrompre car ?",
    "options": [
      "onSave est ignoré",
      "Les props sont des entrées appartenant au parent ; la mutation rend les rendus impurs et la valeur peut être écrasée/écartée de façon incohérente",
      "Le nom doit vivre dans AsyncStorage",
      "Les enfants ne peuvent pas appeler de callbacks"
    ],
    "correctIndex": 1,
    "explanation": "Muter les props casse le contrat de flux de données unidirectionnel et interagit mal avec les rendus doubles/concurrents ; les mises à jour doivent refluer via callbacks/état.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```\n<Layout title={title}>{content}</Layout>\n``` où content est un élément variable créé une fois dans le parent. Un Layout mémoïsé se re-rend-il ?",
    "options": [
      "Les éléments sont toujours recréés par position JSX",
      "Memo ne peut pas recevoir d'enfants",
      "L'identité de content est stable (même objet élément), aidant memo à sortir lorsque title est inchangé",
      "title est stocké automatiquement dans l'état"
    ],
    "correctIndex": 2,
    "explanation": "Réutiliser le même objet élément préserve l'égalité référentielle des enfants, un des rares moyens pour lesquels la composition garde memo efficace.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```\nuseLayoutEffect(() => { measureRef.current?.measureInWindow((x,y,w,h)=>setSize(w)); }, []);\n``` Pourquoi un effet de mise en page ici plutôt que useEffect ?",
    "options": [
      "Les effets de mise en page s'exécutent sur le thread natif",
      "La mesure/setSize se fait avant la peinture, évitant un éclair de taille fausse",
      "Il persiste la taille dans AsyncStorage",
      "Les effets ne peuvent pas lire les refs"
    ],
    "correctIndex": 1,
    "explanation": "Les mises à jour synchrones en phase de mise en page se valident avant l'affichage, donc les corrections mesurées ne font pas clignoter un cadre de géométrie fausse.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```\nuseEffect(() => { fetchUser(userId); }, []);\n``` userId change 1 -> 2 -> 3. Récupérations ?",
    "options": [
      "Pour 1, 2 et 3",
      "Aucune",
      "Pour 3 uniquement rétroactivement",
      "Uniquement pour 1 — des deps vides capturent la fermeture du montage, les changements ultérieurs de userId sont invisibles"
    ],
    "correctIndex": 3,
    "explanation": "Une dépendance manquante signifie que l'effet ne se relance jamais, donc il agit sur le userId périmé du montage (fermeture périmée classique).",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```\nconst inc3 = () => { setN(n => n + 1); setN(n => n + 1); setN(n => n + 1); };\n``` Partant de n=0, un appui donne n final ?",
    "options": [
      "1 (la dernière écriture gagne)",
      "Il lève une erreur en StrictMode",
      "0 jusqu'au rendu suivant",
      "3 (les mises à jour fonctionnelles s'enchaînent sur l'état en file)"
    ],
    "correctIndex": 3,
    "explanation": "Chaque mise à jour reçoit le résultat précédent en file, donc trois incréments se composent en +3 dans un même lot.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "Scénario : le décalage de défilement est gardé dans une ref mise à jour depuis onScroll, et un bouton lit ref.current à la pression (aucun re-rendu requis). Pourquoi une ref plutôt que l'état ?",
    "options": [
      "Les refs persistent sur disque",
      "Mettre à jour à chaque événement de défilement dans l'état re-rendrait l'écran à chaque cadre ; la ref se lit silencieusement à la demande",
      "L'état ne peut pas contenir de nombres",
      "Les refs animent nativement"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs à haute fréquence qui ne pilotent pas l'interface appartiennent aux refs ; l'état provoquerait un churn de rendus pour des données que personne n'affiche par cadre.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "Scénario : useCallback(() => save(userId), [userId]) passé à un enfant mémoïsé ; userId reste 5 entre rendus. Identité du callback ?",
    "options": [
      "Nouvelle à chaque rendu quoi qu'il arrive",
      "Stable tant que userId vaut 5, laisse l'enfant mémoïsé sortir",
      "Change lorsque le parent se re-rend",
      "Stockée dans AsyncStorage entre rendus"
    ],
    "correctIndex": 1,
    "explanation": "useCallback met en cache par deps, donc un userId inchangé renvoie la fonction identique, préservant l'efficacité de memo.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "Scénario : un composant utilise useContext(ThemeContext) mais aucun Provider n'est monté dans un test. Il reçoit ?",
    "options": [
      "La valeur par défaut de createContext (substitut sûr ou undefined selon sa définition)",
      "Un plantage au premier rendu",
      "Un provider frais automatiquement",
      "L'état de navigation"
    ],
    "correctIndex": 0,
    "explanation": "Absent un provider, la valeur par défaut est le contrat ; les tests/rendus doivent soit monter un provider, soit concevoir une valeur par défaut sensée.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props",
      "debugging"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```\nconst [s, dispatch] = useReducer(reducer, {status: 'idle'});\ndispatch({type: 'START'});\n``` le réducteur renvoie {status: 'loading'} pour START. s.status ?",
    "options": [
      "'loading' — le réducteur calcule le prochain état depuis l'action",
      "'idle' jusqu'au remontage",
      "L'objet action lui-même",
      "Inchangé, dispatch requiert useState"
    ],
    "correctIndex": 0,
    "explanation": "dispatch alimente le réducteur pur, dont le résultat de transition devient le nouvel état, centralisant les changements de statut valides.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "Scénario : l'état de requête TextInput se met à jour à chaque frappe ; la FlatList filtre par useDeferredValue(query). Taper vite donne quelle sensation ?",
    "options": [
      "La saisie bloque jusqu'à la fin du filtrage",
      "La liste ne se met jamais à jour",
      "Le clavier se ferme à chaque frappe",
      "La saisie reste réactive ; la liste retarde brièvement sur la requête différée puis rattrape"
    ],
    "correctIndex": 3,
    "explanation": "La valeur différée dépriorise le rendu coûteux de la liste pour que la saisie urgente se valide d'abord, puis le résultat du filtre atterrit.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance",
      "inputs-and-forms"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```\nfunction useFlag() { if (ready) { const [x] = useState(0); } return null; }\n``` ready bascule false->true entre rendus. Résultat ?",
    "options": [
      "Ça fonctionne, les hooks conditionnels sont bien lorsque stables",
      "Erreur de violation d'ordre des hooks — le nombre de hooks a changé entre rendus",
      "Uniquement une indication de lint, aucun problème à l'exécution",
      "Ready est lu comme une ref"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks doivent être inconditionnels car React les suit par ordre d'appel ; sauter useState sur un rendu corrompt le mappage des emplacements.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "Scénario : un rendu concurrent écarté incrémente countRef.current pendant le rendu, puis le rendu validé le lit. Problème ?",
    "options": [
      "Aucun, les refs sont transactionnelles",
      "Les refs se réinitialisent à l'écartement",
      "La mutation du rendu écarté fuit dans la sortie validée — les écritures de ref pendant le rendu sont impures et dépendantes de l'ordre",
      "Seuls les composants de classe ont ce problème"
    ],
    "correctIndex": 2,
    "explanation": "React concurrent peut jeter des rendus, donc les effets de bord pendant le rendu (comme la mutation de ref) ne peuvent pas être tenus pour correspondre à ce qui se valide.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```\n<TextInput value={v} onChangeText={setV} inputMode='email' keyboardType='email-address' />\n``` La combinaison gagne principalement ?",
    "options": [
      "Un clavier adapté à l'email plus une intention sémantique/autofill pour la plateforme",
      "Une frappe plus rapide uniquement",
      "Une entrée sûre automatiquement",
      "Le style du placeholder"
    ],
    "correctIndex": 0,
    "explanation": "keyboardType choisit les touches tandis qu'inputMode/textContentType déclarent l'intention, améliorant ensemble clavier, autofill et comportement Retour pour les emails.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "Scénario : onChangeText affiche 'Invalid' à 3 caractères d'un mot de passe à minimum 8 caractères, la soumission valide aussi. Meilleur motif UX ?",
    "options": [
      "Validation à la soumission uniquement, jamais d'indications en direct",
      "Bloquer entièrement la frappe au-delà des états invalides",
      "Indications de format en direct pendant la frappe, contrôle de longueur minimale faisant autorité à la soumission/blur (tenant compte du touché)",
      "Valider contre le serveur à chaque frappe"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs immédiates par frappe harcellent en pleine saisie ; le conditionnement touché/soumission garde les indications opportunes sans crier au loup.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "Scénario : un champ de code définit contextMenuHidden (lorsque pris en charge) et un collage par appui long est tenté. Résultat ?",
    "options": [
      "Le menu de collage est supprimé pour ce champ uniquement",
      "Tout l'accès au presse-papiers est désactivé dans l'application",
      "Le champ devient en lecture seule",
      "L'application plante sur Android"
    ],
    "correctIndex": 0,
    "explanation": "La prop limite la suppression du menu à cette entrée, utile pour les champs OTP où la saisie manuelle est visée.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```\n<TextInput ref={emailRef} defaultValue='' /> // uncontrolled, three fields\n``` La soumission rassemble les valeurs comment ?",
    "options": [
      "Via les refs (équivalents ref.current.value / données onSubmitEditing) car aucun état ne reflète le texte",
      "Depuis un seul objet d'état automatiquement",
      "Depuis AsyncStorage",
      "Impossible sans convertir en contrôlé"
    ],
    "correctIndex": 0,
    "explanation": "Les champs non contrôlés gardent le texte nativement, donc la soumission lit via refs/gestionnaires au lieu d'un seul objet d'état contrôlé.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "hooks"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "Scénario : les erreurs ne doivent apparaître qu'après avoir quitté un champ. onBlur définit touched[name]=true et les erreurs ne se rendent que si touché. Avant blur, un email invalide affiche ?",
    "options": [
      "Une erreur rouge immédiatement",
      "Le focus est repris de force",
      "KeyboardType change",
      "Aucune erreur encore (vierge), bien qu'interne invalide"
    ],
    "correctIndex": 3,
    "explanation": "Le conditionnement touché sépare validité (calculée toujours) de visibilité (après interaction), évitant de crier les erreurs prématurément.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "Scénario : un champ de code SMS a textContentType='oneTimeCode'. Sur iOS lorsque le texte arrive, l'utilisateur reçoit ?",
    "options": [
      "Un champ de code en mode sombre",
      "Une suggestion d'autofill proposant d'insérer le code reçu",
      "Un masquage sûr des chiffres",
      "Une soumission automatique au serveur"
    ],
    "correctIndex": 1,
    "explanation": "Déclarer l'intention de code à usage unique permet à iOS de proposer le code SMS au-dessus du clavier pour une insertion en un appui.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```\n<TextInput placeholder='Search' placeholderTextColor='#999' style={{color: '#000'}} />\n``` Couleurs du texte vide contre tapé ?",
    "options": [
      "Les deux #999",
      "Les deux #000",
      "Le placeholder hérite de la couleur de style #000",
      "Placeholder #999 lorsque vide ; texte saisi #000"
    ],
    "correctIndex": 3,
    "explanation": "placeholderTextColor ne stylise que l'indication d'état vide ; style.color gouverne le texte réellement saisi.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "stylesheet"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "Scénario : chaque frappe attend AsyncStorage.setItem('draft', wholeForm). La frappe rame et les brouillons abandonnés persistent. Mieux ?",
    "options": [
      "Débouncer/persister aux frontières blur ou soumission plutôt qu'à chaque frappe",
      "Garder, la persistance est gratuite",
      "Stocker dans les params de route par touche",
      "Vider le stockage à chaque touche"
    ],
    "correctIndex": 0,
    "explanation": "L'E/S disque par frappe nuit à la réactivité et enregistre des déchets ; une persistance aux frontières significatives corrige les deux.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "storage",
      "performance"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```\n<TextInput multiline style={{height: 80}} value={bio} onChangeText={setBio} />\n``` Une longue bio au-delà de 80dp fait quoi ?",
    "options": [
      "Pousse tout l'écran plus haut pour toujours",
      "Tronque définitivement à 80dp",
      "Défile en interne dans le champ 80dp",
      "Ouvre une seconde entrée"
    ],
    "correctIndex": 2,
    "explanation": "Un champ multiline borné fait défiler son contenu en interne au lieu de faire grandir la mise en page indéfiniment.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "Scénario : le bouton Payer reste activé pendant une requête de paiement de 3s ; l'utilisateur double-appuie. Issue probable sans garde ?",
    "options": [
      "Le second appui est ignoré automatiquement par RN",
      "Le clavier se ferme et annule",
      "La navigation réinitialise le formulaire",
      "Des soumissions de paiement en double (risque de double facturation)"
    ],
    "correctIndex": 3,
    "explanation": "Les fenêtres de soumission async requièrent une garde en vol (désactivé/chargement) ; le mobile n'a aucune dédoublonnage de double appui inhérent.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "networking"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```\n<Pressable onPressRetainOffset={false} onPress={save}>\n``` Le doigt part sur le bouton, glisse 20dp dehors, relâche en continuant dehors puis revient et relâche dedans. onPress ?",
    "options": [
      "Se déclenche à la relâche finale dedans (tolérance par défaut indulgente)",
      "Se déclenche au moment du glissement dehors",
      "Se déclenche deux fois",
      "Ne se déclenche pas pour le motif d'excursion avec retain désactivé jusqu'à une nouvelle pression dedans"
    ],
    "correctIndex": 3,
    "explanation": "Avec retain-offset désactivé, la pression est annulée en quittant les limites (comme les boutons natifs stricts) et doit recommencer dedans.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "Scénario : une View de bord de tiroir utilise onStartShouldSetResponderCapture renvoyant true pour les touches de bord. Les boutons enfants près du bord ?",
    "options": [
      "Reçoivent toujours toutes les touches (la capture ne fait rien)",
      "Plantent sur la capture",
      "Fonctionnent uniquement sur iOS",
      "Perdent ces touches de bord au profit de la revendication du tiroir en phase de capture"
    ],
    "correctIndex": 3,
    "explanation": "La capture s'exécute d'abord sur les ancêtres, donc un retour true revendique la touche avant qu'elle descende aux enfants — la prise de geste intentionnelle du tiroir.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "Scénario : un Pressable icône 28x28 utilise hitSlop={12} sur tous les côtés. La cible tactile effective est d'environ ?",
    "options": [
      "28x28 toujours (hitSlop est visuel)",
      "12x12",
      "44x44 exactement forcé par RN",
      "52x52 (28 + 12 + 12 par axe)"
    ],
    "correctIndex": 3,
    "explanation": "hitSlop élargit invisiblement le rectangle de frappe, transformant un petit glyphe en une cible d'environ 52dp sans changer les pixels.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "Scénario : gestureState.numberActiveTouches de PanResponder passe à 2 en plein glissement. Interprétation correcte ?",
    "options": [
      "Un second doigt a rejoint ; un pincement/multitouche peut commencer (logique personnalisée ou bibliothèque de gestes)",
      "Le panoramique s'est terminé",
      "ScrollView a pris le relais",
      "La vue a été démontée"
    ],
    "correctIndex": 0,
    "explanation": "Le nombre de touches actives suit les doigts dans ce geste, signalant un possible début de pincement que le code PanResponder simple délègue généralement.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "Scénario : un Pressable rangée dans une FlatList déclenche onPress alors que l'utilisateur visait défiler la liste. Premiers ajustements à essayer ?",
    "options": [
      "Retirer entièrement le Pressable",
      "Augmenter windowSize",
      "Définir accessibilityRole='link'",
      "delayPressIn sur la rangée et/ou négociation de répondeur pour que le défilement gagne l'intention, gardant l'appui pour les pressions arrêtées"
    ],
    "correctIndex": 3,
    "explanation": "L'arbitrage pression-contre-défilement se résout en retardant l'activation de la pression pour que les vrais défilements revendiquent la touche d'abord.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "Scénario : onResponderTerminationRequest d'une carte glissable renvoie false lorsque le ScrollView parent demande à prendre la touche. Résultat ?",
    "options": [
      "ScrollView gagne toujours quoi qu'il arrive",
      "Défilement et glissement procèdent tous deux identiquement",
      "L'application termine le système de gestes",
      "La carte garde le répondeur et continue de glisser ; le défilement se voit refuser la touche"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer false refuse la résiliation, ce qui permet à un glissement enfant de défendre sa touche contre une prise de défilement d'un ancêtre.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```\n<Pressable delayPressOut={250} onPress={go}>\n``` Le visuel pressé d'un appui rapide ?",
    "options": [
      "Persiste ~250ms après la relâche avant que le retour de navigation se termine",
      "Ne s'affiche jamais",
      "Retarde onPress de 250ms de temps réseau",
      "Répète onPress après 250ms"
    ],
    "correctIndex": 0,
    "explanation": "delayPressOut retient le callback/visuel de relâche pour que les appuis rapides enregistrent encore un retour perceptible avant la transition.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "Scénario : une View pleine écran transparente (sans gestionnaires, pointerEvents par défaut) recouvre le contenu pendant le chargement. Les appuis en dessous ?",
    "options": [
      "Passent au travers (pas de gestionnaire = pas de revendication)",
      "Sont bloqués — la vue auto du sommet revendique le test de frappe même sans onPress",
      "Fonctionnent uniquement sur iOS",
      "Déclenchent l'indicateur de chargement"
    ],
    "correctIndex": 1,
    "explanation": "Le test de frappe honore les vues auto du sommet quel que soit le gestionnaire ; pointerEvents='none' est requis pour les véritables superpositions traversantes.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "Scénario : une View touchable personnalisée a accessibilityRole='button' mais fait 16x16 sans hitSlop. Verdict accessibilité/utilisabilité ?",
    "options": [
      "Bien, le rôle corrige les besoins de taille",
      "16dp est le minimum de plateforme imposé",
      "Le rôle promet un bouton mais la cible est inutilisablement petite pour les utilisateurs tactiles/commutateurs ; agrandir la zone de frappe à ~44dp",
      "Le rôle devrait être 'text' à la place"
    ],
    "correctIndex": 2,
    "explanation": "Sémantique annoncée et opérabilité physique doivent correspondre ; les cibles minuscules échouent aux recommandations d'accès moteur malgré un étiquetage correct.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "Scénario : la View parente accorde le répondeur en capture pour un carrousel tandis que les Pressables internes attendent des appuis. Appuis sur les boutons ?",
    "options": [
      "Le parent revendique d'abord en capture, les boutons peuvent mourir de faim sauf si la capture renvoie false pour les touches à intention d'appui",
      "Les boutons gagnent (la capture est consultative)",
      "Les deux se déclenchent toujours",
      "La capture n'affecte que la souris"
    ],
    "correctIndex": 0,
    "explanation": "La revendication en phase de capture préempte les descendants, donc les ancêtres avides doivent sélectivement décliner pour préserver les appuis des enfants.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```\nconst x = new Animated.Value(0);\nAnimated.event([null, {dx: x}], {useNativeDriver: true})(e, gestureState);\n``` où gestureState.dx vaut 40. x devient ?",
    "options": [
      "40, dx est mappé directement sur x",
      "0 (les événements ne peuvent pas définir de valeurs)",
      "Un résultat de ressort aléatoire",
      "Un nouvel objet Value"
    ],
    "correctIndex": 0,
    "explanation": "Animated.event lie le champ du geste à la valeur, donc la distance de glissement pilote x sans setState par mouvement.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "Scénario : un tiroir anime left: -300 -> 0 sur pilote JS et saccade ; basculer vers transform translateX avec useNativeDriver corrige car ?",
    "options": [
      "Transform s'exécute sur le compositeur/côté natif sans mise en page JS par cadre, tandis que left force Yoga à redisposer chaque cadre",
      "translateX est sérialisable",
      "left n'est pas pris en charge dans le nouveau RN",
      "Le pilote natif ajoute des ressorts"
    ],
    "correctIndex": 0,
    "explanation": "Les propriétés affectant la mise en page invalident la mesure à chaque cadre ; les transforms déplacent la couche rendue à moindre coût et peuvent rester côté natif.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "Scénario : Animated.spring(v, {toValue: 1, tension: 40, friction: 7}) contre la même avec friction 20 (amortissement plus rigide). Différence de sensation ?",
    "options": [
      "Durées identiques (friction inutilisée)",
      "Le rebond ne dépasse jamais en RN",
      "Une friction plus basse dépasse/rebondit davantage avant de s'établir ; une friction plus haute s'établit plus calmement",
      "La friction change outputRange"
    ],
    "correctIndex": 2,
    "explanation": "L'amortissement du ressort gouverne le dépassement : une friction basse sonne au-delà de la cible, une friction haute l'amortit critique vers elle.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "Scénario : l'utilisateur saisit une carte en plein vol ; le gestionnaire appelle v.stopAnimation() puis mappe la touche sur v. Pourquoi arrêter d'abord ?",
    "options": [
      "Sinon l'animation en cours continue d'écraser la valeur que le geste veut définir",
      "Arrêter est cosmétique",
      "Arrêter déclenche la navigation",
      "Les valeurs se réinitialisent à 0 à la saisie"
    ],
    "correctIndex": 0,
    "explanation": "Une animation vivante et un geste écrivant tous deux une valeur se combattent ; arrêter fige la position courante comme point de départ du geste.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "Scénario : v.interpolate({inputRange: [0, 0.5, 1], outputRange: [0, 100, 50]}) évalué à 0.75 donne ?",
    "options": [
      "100 limité",
      "50",
      "75 (à mi-chemin entre les points 100 et 50)",
      "Une erreur pour les plages décroissantes"
    ],
    "correctIndex": 2,
    "explanation": "L'interpolation par morceaux entre les points 0.5->100 et 1->50 place 0.75 exactement à mi-chemin à 75.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "Scénario : un écouteur de valeur Animated appelle setState ; le composant se démonte sans retirer l'écouteur. Risque de symptôme ?",
    "options": [
      "Rien, les écouteurs se nettoient automatiquement",
      "La navigation réinitialise les valeurs",
      "Les styles se figent",
      "Un écouteur fuité continue de se déclencher et appelle setState sur un composant démonté (bruit d'avertissement/journal)"
    ],
    "correctIndex": 3,
    "explanation": "Les écouteurs survivent aux composants sauf retrait ; l'appariement nettoyage d'effet addListener avec retrait évite les fuites.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "Scénario : LayoutAnimation.configureNext(preset) puis setState sur Android (configuration héritée) n'affiche aucune animation. Étape manquante ?",
    "options": [
      "useNativeDriver:true quelque part",
      "Une configuration de ressort",
      "Un rechargement Metro",
      "Un consentement UIManager.setLayoutAnimationEnabledExperimental(true) sur Android"
    ],
    "correctIndex": 3,
    "explanation": "Android conditionne historiquement LayoutAnimation au drapeau UIManager expérimental ; sans lui, configureNext est un no-op silencieux là-bas.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "platform-specific"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "Scénario : la réduction des mouvements de l'OS est activée, mais une parallaxe principale glisse de 300dp au défilement. Gestion correcte ?",
    "options": [
      "Raccourcir/désactiver le mouvement de parallaxe tout en gardant les transitions de contenu/état",
      "Ignorer, les réglages iOS n'atteignent pas RN",
      "Désactiver toutes les animations, y compris le retour d'opacité des boutons",
      "Forcer le mode clair"
    ],
    "correctIndex": 0,
    "explanation": "Les recommandations de réduction des mouvements suppriment les grands déplacements non essentiels (parallaxe/glissements) tout en retenant les changements essentiels d'état/opacité.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "Scénario : opacity = Animated.multiply(scale, fade) avec les deux valeurs changeantes. Les styles dépendants se mettent à jour ?",
    "options": [
      "Uniquement via des écouteurs setState",
      "Jamais, multiply est statique",
      "Le nœud dérivé recalcule dans le graphe d'animation sans re-rendus JS",
      "À la navigation uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les nœuds Animated dérivés composent les valeurs déclarativement, se mettant à jour à la vitesse de l'animation hors du chemin de rendu.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "Scénario : une animation d'opacité pilotée en JS (sans pilote natif) bégaie pendant qu'une FlatList défile. Cause racine et correctif ?",
    "options": [
      "L'opacité ne peut pas s'animer",
      "Le travail JS/pont par cadre rivalise avec le rendu de défilement ; useNativeDriver déplace les cadres hors de JS",
      "FlatList bloque l'opacité",
      "Les ressorts sont requis pour l'opacité"
    ],
    "correctIndex": 1,
    "explanation": "La production de cadres sur le thread JS rivalise avec le travail de liste ; les animations à pilote natif s'exécutent sans cette contention.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```\nconst res = await fetch(url);\nconsole.log('ok?', res.ok); // url returns 404 with JSON body\n``` Journal et gestion requise ?",
    "options": [
      "fetch a levé une exception, catch la gère",
      "se résout avec ok=false, statut 404 ; le code doit brancher sur ok/statut plutôt que via catch",
      "ok=true parce que fetch a réussi",
      "res.json() lève automatiquement une exception"
    ],
    "correctIndex": 1,
    "explanation": "Un succès de transport avec un échec HTTP est une réponse résolue ; seuls les échecs au niveau réseau rejettent, donc les vérifications de statut sont le chemin d'erreur.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```\nconst res = await fetch(deleteUrl, {method: 'DELETE'});\nif (res.status === 204) setDeleted(true);\nconst data = await res.json();\n``` La branche 204 appelle json(). Résultat ?",
    "options": [
      "json() lève une erreur d'analyse sur le corps vide — la branche doit éviter l'analyse",
      "data = null proprement",
      "data = {}",
      "Fetch réessaie automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "204 signifie aucun contenu ; analyser un corps vide lève une exception, donc le statut doit conditionner l'analyse du corps.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "Scénario : une recherche fetch reste bloquée 60s sur une connexion figée ; l'écran n'a aucun délai d'expiration. Modèle de délai correct ?",
    "options": [
      "Signal seul, il expirera de lui-même",
      "AbortController plus un minuteur (par ex. setTimeout abort / AbortSignal.timeout) pour annuler à l'échéance et afficher une erreur",
      "Réessayer immédiatement en boucle",
      "Augmenter windowSize"
    ],
    "correctIndex": 1,
    "explanation": "La capacité d'annulation (signal) plus un minuteur d'échéance donne au fetch une durée de vie bornée avec un état d'expiration récupérable.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "Scénario : la version Web reste connectée via des cookies ; le fetch RN n'envoie aucun Cookie et l'API renvoie 401. Cause probable ?",
    "options": [
      "Le fetch RN ne peut pas envoyer d'en-têtes",
      "L'API bloque les agents utilisateurs mobiles",
      "Metro supprime les cookies",
      "Le fetch mobile ne partage pas automatiquement le comportement des cookies du navigateur ; la gestion des identifiants/cookies est spécifique à la plateforme et doit être configurée"
    ],
    "correctIndex": 3,
    "explanation": "Supposer des cookies de session Web est un bug classique de portage ; RN exige une gestion explicite des identifiants ou une authentification par token selon le comportement de la plateforme.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "platform-specific"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```\nfetch(base + '/search?q=' + userInput);\n``` userInput vaut 'a&admin=true'. Que reçoit le serveur ?",
    "options": [
      "Un seul paramètre q='a&admin=true'",
      "Un espace encodé automatiquement",
      "Toujours un 414 URI-too-long",
      "q='a' plus un paramètre admin=true forgé — une concaténation non encodée corrompt les frontières"
    ],
    "correctIndex": 3,
    "explanation": "Un & brut sépare les paramètres ; encodeURIComponent/URLSearchParams préserve une seule valeur logique et empêche l'injection de paramètres.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "Scénario : un like optimiste s'incrémente instantanément ; le serveur répond 409 (déjà aimé différemment). Comportement client correct ?",
    "options": [
      "Conserver la valeur optimiste, elle est la source de vérité",
      "Réessayer le POST indéfiniment",
      "Effacer AsyncStorage",
      "Annuler le changement optimiste (et les compteurs dérivés) et afficher l'état/erreur du serveur"
    ],
    "correctIndex": 3,
    "explanation": "L'optimisme est provisoire : un rejet exige des changements locaux compensatoires pour que l'UI reconverge vers la vérité du serveur.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "Scénario : POST /charge expire de façon ambiguë (la requête a peut-être abouti). Décision de nouvel essai automatique ?",
    "options": [
      "Réessayer 3 fois aveuglément, les expirations sont sûres",
      "Basculer sur GET et réessayer",
      "Refaire un POST avec une nouvelle clé",
      "Ne pas réessayer aveuglément un débit non idempotent ; réconcilier via une clé d'idempotence/un endpoint de statut à la place"
    ],
    "correctIndex": 3,
    "explanation": "Des expirations ambiguës sur des opérations non idempotentes risquent des doubles débits ; un nouvel essai sûr exige des clés d'idempotence ou une réconciliation côté serveur.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```\nfetch(url, {headers: {Authorization: 'Bearer ' + token}});\nconsole.log(token);\n``` Constat de revue ?",
    "options": [
      "Correct, les tokens sont publics",
      "L'en-tête doit être en minuscules uniquement",
      "Bearer exige HTTP et non HTTPS",
      "Le token ne doit ni être journalisé ni stocké en clair dans AsyncStorage ; utiliser un stockage sécurisé et des journaux expurgés"
    ],
    "correctIndex": 3,
    "explanation": "Les tokens Bearer sont des identifiants de compte ; les journaliser ou les persister en clair les fuit, donc un stockage sécurisé et une hygiène des journaux sont indispensables.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage",
      "debugging"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "Scénario : cinq écrans codent chacun à la main l'URL de base, l'en-tête d'authentification et la gestion du 401, et ils divergent. Que corrige un client API centralisé ?",
    "options": [
      "Supprimer les vérifications de statut partout",
      "Désactiver le cache de fetch",
      "Imposer une seule URL de base, l'injection d'authentification, le rafraîchissement sur 401 et le mappage d'erreurs pour tous les appels",
      "Déplacer la logique dans StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "Un client unique rend la politique réseau transversale uniforme au lieu d'être copiée-collée (et divergente) par écran.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "Scénario : le token expire ; huit appels parallèles reçoivent tous un 401. Flux de rafraîchissement correct ?",
    "options": [
      "Huit appels de rafraîchissement parallèles, puis huit nouveaux essais",
      "Rafraîchissement dédupliqué (un seul échange), stocker le nouveau token, réessayer chaque requête originale une fois",
      "Réessayer les originaux sans rafraîchir",
      "Forcer la déconnexion au premier 401"
    ],
    "correctIndex": 1,
    "explanation": "Un rafraîchissement dédupliqué empêche les ruées/les courses d'invalidation de token et borne les nouveaux essais à un par requête.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "Scénario : la connexion écrit les préférences avec quatre appels setItem séquentiels attendus ; l'app est tuée après le deuxième. Au relancement, les préférences sont ?",
    "options": [
      "Les quatre ou aucune (atomique)",
      "Peut-être deux nouvelles + deux anciennes — des écritures séquentielles ne forment pas une transaction",
      "Aucune, la fermeture annule tout",
      "Écrites sur le serveur à la place"
    ],
    "correctIndex": 1,
    "explanation": "Sans regroupement transactionnel, un plantage en pleine séquence laisse une génération mélangée ; multiSet rétrécit mais n'abolit pas cette fenêtre.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "Scénario : deux bibliothèques utilisent toutes deux la clé 'session'. La déconnexion de l'app supprime 'session'. Symptôme ?",
    "options": [
      "Rien, les clés sont namespacées automatiquement",
      "Les clés sont chiffrées par bibliothèque",
      "La suppression ne cible que le dernier écrivain",
      "La session de l'autre bibliothèque est aussi supprimée — un magasin plat exige des clés préfixées comme 'app:session'"
    ],
    "correctIndex": 3,
    "explanation": "Une seule carte plate de chaînes signifie que des clés non préfixées entrent en collision entre fonctionnalités/bibliothèques ; le namespacing délimite la propriété et les effacements.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "Scénario : l'utilisateur supprime et réinstalle l'app ; le drapeau d'onboarding dans AsyncStorage ?",
    "options": [
      "Restauré automatiquement depuis la sauvegarde du sandbox",
      "Disparu avec le sandbox désinstallé ; le drapeau revient à la valeur par défaut du premier lancement",
      "Téléversé vers le serveur à la désinstallation",
      "Conservé par défaut dans le trousseau de l'appareil"
    ],
    "correctIndex": 1,
    "explanation": "Le stockage du sandbox de l'app meurt avec la désinstallation ; survivre à une réinstallation exige un état de compte côté serveur, pas des clés d'appareil.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "platform-specific"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```\nconst keys = await AsyncStorage.getAllKeys();\nconst vals = await AsyncStorage.multiGet(keys);\n``` avec 20,000 clés au lancement. Coût attendu ?",
    "options": [
      "Lourd : charger/ponter toute la carte de chaînes au lancement ; une conception avec peu de clés est nécessaire",
      "Négligeable, AsyncStorage est une base de données",
      "Impossible, getAllKeys est plafonné à 100",
      "Plus rapide qu'un seul getItem"
    ],
    "correctIndex": 0,
    "explanation": "Les lectures en bloc matérialisent chaque valeur à travers le pont ; AsyncStorage convient à de petits ensembles de préférences, pas à des jeux de 20k enregistrements.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "Scénario : un objet prefs {theme:'dark', v:1} enregistré par l'ancienne version de l'app ; la nouvelle version attend {theme, v:2, fontScale}. Que fait la lecture au lancement ?",
    "options": [
      "Plante sur fontScale manquant",
      "Envoie l'objet au serveur pour réparation",
      "Migration tenant compte de la version / remplissage par défaut (et ré-enregistrement) au lieu de faire confiance à l'ancienne forme",
      "Supprime toutes les clés"
    ],
    "correctIndex": 2,
    "explanation": "Un champ de version stocké permet au lancement de migrer les anciennes formes vers l'avant avec des valeurs par défaut au lieu de propager des champs undefined.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```\nawait AsyncStorage.setItem('flag', 'null');\n(await AsyncStorage.getItem('flag')) === null;\n``` Résultat ?",
    "options": [
      "true — 'null' stocké est analysé automatiquement en retour",
      "Lève une exception à la lecture de 'null'",
      "false — la chaîne 'null' (4 caractères) n'est pas null ; utiliser removeItem pour l'absence",
      "getItem renvoie undefined pour les chaînes"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage renvoie les chaînes verbatim ; l'absence (removeItem) et la chaîne littérale 'null' diffèrent de façon observable pour les clés et l'égalité.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "Scénario : un token d'authentification est lu depuis AsyncStorage dans une extraction forensic d'un appareil rooté. Échec de processus ?",
    "options": [
      "Aucun, AsyncStorage est chiffré au repos",
      "Les secrets appartenaient à un stockage sécurisé de la plateforme (Keychain/Keystore), pas à des fichiers sandbox en clair",
      "Les tokens devraient être dans les paramètres de route",
      "getItem l'a chiffré à la lecture"
    ],
    "correctIndex": 1,
    "explanation": "Un stockage sandbox en clair (plus sauvegardes/journaux) expose les tokens ; les trousseaux de l'OS sont le domicile requis des identifiants.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```\ntry { data = JSON.parse(raw); } catch { data = defaults; }\n``` raw vaut '{corrupt'. Comportement au lancement ?",
    "options": [
      "Plantage avec une erreur d'analyse au démarrage",
      "Envoie raw au serveur",
      "Replie sur les valeurs par défaut et peut écraser la valeur corrompue par une valeur propre",
      "Boucle de nouveaux essais infinie"
    ],
    "correctIndex": 2,
    "explanation": "Une analyse protégée à la frontière du stockage transforme une corruption en chemin de récupération par valeurs par défaut au lieu d'un plantage au lancement.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "Scénario : des prefs analysées ont theme=42 (nombre) après une modification manuelle/restauration de sauvegarde. Lecture défensive ?",
    "options": [
      "Lui faire confiance, les types JSON sont honorés",
      "La resérialiser en chaîne inchangée",
      "Valider la forme/le type des champs, replier champ par champ sur les valeurs par défaut pour les entrées invalides",
      "Planter pour signaler la corruption en prod"
    ],
    "correctIndex": 2,
    "explanation": "Un JSON valide peut toujours avoir une forme erronée ; une validation champ par champ contient les mauvaises données au lieu de casser le rendu en aval.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "Scénario : persister un groupe de six clés de prefs à la déconnexion. multiSet contre six setItems attendus apporte principalement ?",
    "options": [
      "Le chiffrement",
      "Le versionnage automatique",
      "Moins d'allers-retours sur le pont et une fenêtre d'écriture partielle plus étroite",
      "La synchronisation serveur"
    ],
    "correctIndex": 2,
    "explanation": "Un seul appel natif groupé réduit la surcharge asynchrone et la fenêtre d'entrelacement par plantage lors de l'écriture d'un groupe de clés liées.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```\nPlatform.select({ios: 'a', android: 'b'})\n``` sur le web. Résultat ?",
    "options": [
      "'a' (la première clé gagne)",
      "Lève un invariant",
      "'b' via le repli natif",
      "undefined — aucune entrée web/native/default ne correspond"
    ],
    "correctIndex": 3,
    "explanation": "select a besoin d'une entrée web/default pour les cibles web ; des entrées manquantes donnent undefined plutôt que de deviner la valeur d'un autre OS.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "Scénario : Widget.web.js, Widget.native.js et Widget.js existent ; le bundling pour le web importe './Widget'. Que charge Metro ?",
    "options": [
      "Widget.native.js",
      "Widget.js toujours",
      "Widget.web.js (l'extension de plateforme gagne pour le web)",
      "Les trois fusionnés"
    ],
    "correctIndex": 2,
    "explanation": "L'ordre de résolution préfère le fichier de la plateforme cible, puis les replis native/communs, donc le web obtient sa variante .web.js.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```\nconst pad = Platform.OS === 'ios' ? 20 : Platform.OS === 'android' ? 12 : 8;\n``` plus une nouvelle cible 'windows' plus tard. Problème de maintenance par rapport à Platform.select ?",
    "options": [
      "Aucun, les ternaires scalent à l'infini",
      "Les ternaires ne peuvent pas être typés",
      "Un branchement éparpillé masque les plateformes manquantes ; une carte select déclare chaque cible (et les valeurs par défaut) en un seul endroit",
      "select s'évalue paresseusement en natif"
    ],
    "correctIndex": 2,
    "explanation": "Les cartes select centralisées rendent la couverture par plateforme auditable ; les ternaires imbriqués cachent quelles cibles ont été oubliées.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "Scénario : une superposition Android dimensionnée avec Dimensions.get('screen').height se trouve en partie sous la barre de navigation. Source correcte ?",
    "options": [
      "'screen' est correct, les barres sont dedans",
      "PixelRatio.get()",
      "useWindowDimensions().screen",
      "'window' (zone utilisable par l'app) ou screen moins les insets pour le contenu sous les barres système"
    ],
    "correctIndex": 3,
    "explanation": "Screen inclut les barres système sur Android tandis que window est la zone de l'app ; les superpositions doivent se dimensionner/décaler par rapport à window (plus les insets de zone sûre).",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "Scénario : PixelRatio.roundToNearestPixel(0.6) sur un appareil 3x est utilisée pour une largeur de bordure. Objectif ?",
    "options": [
      "Convertit en px physiques",
      "Arrondit les tailles de police",
      "Définit le décalage de défilement",
      "Aligne 0.6dp sur une frontière entière de pixel physique (environ 0.67dp) pour que le hairline reste net"
    ],
    "correctIndex": 3,
    "explanation": "Des bordures dp fractionnaires se brouillent entre pixels sur les écrans haute densité ; arrondir aux frontières de pixels garde les hairlines nets.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "Scénario : allowRTL(true) est appelé après le premier rendu en attendant un miroir instantané. Effet visible ?",
    "options": [
      "Tout l'arbre se met en miroir immédiatement",
      "Rien avant le redémarrage de l'app — la direction de mise en page est fixée à la création de la hiérarchie native",
      "Seul le nouveau Text se met en miroir, les vues restent",
      "Un rechargement Metro l'applique"
    ],
    "correctIndex": 1,
    "explanation": "Le basculement RTL change la direction de mise en page native à la création de la hiérarchie, donc un redémarrage/reconstruction est requis pour l'appliquer de façon cohérente.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "Scénario : barre de statut Android translucide avec un en-tête photo ; le titre se trouve sous l'horloge. Élément manquant ?",
    "options": [
      "Une plus grande police",
      "La gestion de l'inset de zone sûre supérieure pour les barres translucides (SafeAreaView/useSafeAreaInsets)",
      "Le mode sombre",
      "L'arrondi PixelRatio"
    ],
    "correctIndex": 1,
    "explanation": "La translucidité laisse le contenu se dessiner derrière les barres système, transférant la responsabilité des insets à la mise en page de l'app.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "Scénario : un style d'ombre partagé fonctionne sur iOS ; Android affiche des cartes plates, et une vérification partagée « ça marche sur mon iPhone » a réussi. Correction de processus ?",
    "options": [
      "Exercer les variantes de plateforme sur les deux OS — l'elevation/les fonctionnalités divergent silencieusement du JS partagé",
      "Ajouter plus de props d'ombre",
      "Désactiver les ombres partout",
      "Utiliser des fichiers .web.js"
    ],
    "correctIndex": 0,
    "explanation": "Un rendu divergent selon la plateforme (elevation contre ombres, gestes, résolveurs) signifie qu'une vérification sur un seul OS ne peut pas certifier du code partagé.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "debugging"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```\nconst scheme = useColorScheme();\nconst bg = scheme === 'dark' ? '#000' : '#fff';\n``` L'utilisateur bascule le mode sombre de l'OS pendant que l'app est ouverte. Arrière-plan ?",
    "options": [
      "Inchangé jusqu'au redémarrage",
      "Devient bleu plateforme",
      "Se met à jour en direct — le hook s'abonne aux changements d'Appearance et se re-rend",
      "Se met à jour uniquement à la navigation"
    ],
    "correctIndex": 2,
    "explanation": "useColorScheme s'abonne plutôt que de prendre un instantané, donc les couleurs dérivées suivent les changements de thème de l'OS sans relancement.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "Scénario : seuls Widget.native.js et Widget.js existent ; bundling pour iOS. Que choisit Metro ?",
    "options": [
      "Widget.js (native est Android uniquement)",
      "Les deux, fusionnés",
      "Widget.native.js — repli natif partagé avant le .js simple dans la chaîne",
      "Erreur : fichiers ambigus"
    ],
    "correctIndex": 2,
    "explanation": ".native.js est la variante commune iOS+Android ; sans .ios.js présent, il bat le repli .js générique.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "Scénario : une spec codegen ajoute la prop 'level: Int32' à un composant Fabric. Après régénération et reconstruction, que fait le JS qui passe level='high' ?",
    "options": [
      "Convertit silencieusement en 0",
      "Un mismatch de type/codegen surface (erreur de compilation/dev) au lieu d'une valeur native fausse silencieuse",
      "Les niveaux sont ignorés à l'exécution",
      "Metro convertit les chaînes en ints"
    ],
    "correctIndex": 1,
    "explanation": "La colle pilotée par la spec impose les types de props à travers la frontière, donc des valeurs mal typées échouent visiblement au lieu de corrompre l'état natif.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "Scénario : une méthode synchrone TurboModule analyse une charge utile de 5MB sur le chemin d'appel JS. Les appuis de l'utilisateur se figent parce que ?",
    "options": [
      "JSI est de toute façon asynchrone",
      "Les TurboModules ne peuvent pas analyser",
      "Le pont la met en file correctement",
      "Le travail natif synchrone bloque le thread JS pendant sa durée ; le travail lourd appartient aux méthodes asynchrones"
    ],
    "correctIndex": 3,
    "explanation": "Les retours JSI synchrones qui semblent libres — l'appelant stagne quand même pour le travail ; les API asynchrones gardent le thread JS réactif.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "Scénario : la compilation échoue : le natif 'getCount' renvoie String mais la spec déclare number. Que la vérification codegen a-t-elle détecté ?",
    "options": [
      "Une faute de style",
      "Un mismatch de signature spec/implémentation au moment de la compilation",
      "Une clé AsyncStorage manquante",
      "Un réseau lent"
    ],
    "correctIndex": 1,
    "explanation": "Les deux côtés dérivent d'une seule spec, donc des signatures natives divergentes échouent à la compilation au lieu de produire des surprises à l'exécution.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```\nconst n = TurboModules.Math.add(2, 3); // sync spec: add(a,b): number\n``` n est ?",
    "options": [
      "Promise<number>",
      "5 en synchrone via JSI",
      "undefined jusqu'au rechargement",
      "Une action de navigation"
    ],
    "correctIndex": 1,
    "explanation": "Une méthode de spec synchrone renvoie sa valeur directement dans le processus, sans promesse ni file de pont impliquée.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "Scénario : un nouvel écran Fabric embarque un composant gestionnaire de vue natif hérité pendant une migration. Qu'est-ce qui rend cela possible ?",
    "options": [
      "Les composants hérités sont bannis de Fabric",
      "Codegen réécrit l'ancien composant",
      "Metro aliasifie .js vers le natif",
      "Les couches d'interop Fabric/ancienne arch pontent les modèles de composants pendant une migration progressive"
    ],
    "correctIndex": 3,
    "explanation": "Les shims d'interop laissent les anciens et nouveaux systèmes de composants coexister écran par écran, donc la migration est progressive, pas big-bang.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```\nimport {TurboModuleRegistry} from 'react-native';\nconst m = TurboModuleRegistry.getEnforcing('Missing');\n``` Au démarrage, ceci ?",
    "options": [
      "Renvoie null discrètement",
      "Lève un invariant immédiatement — fail-fast pour les modules non liés",
      "Crée un module vide",
      "Replie sur AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "getEnforcing transforme une inscription manquante en plantage précoce et diagnostiquable au lieu d'une erreur d'appel undefined ultérieure.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "Scénario : un écran ajoute un écouteur d'événements natif dans un effet et ne le retire jamais ; naviguer dedans/dehors à répétition multiplie les callbacks par événement. Correction ?",
    "options": [
      "Augmenter le tampon natif",
      "Mémoïser l'écran",
      "Retirer l'abonnement dans le nettoyage de l'effet (remove/removeListeners), en miroir du nettoyage du hook",
      "Redémarrer Metro"
    ],
    "correctIndex": 2,
    "explanation": "Les émetteurs natifs retiennent les callbacks JS ; sans nettoyage, chaque montage ajoute un autre gestionnaire vivant qui délivre à des instances périmées.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "hooks"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "Scénario : un gestionnaire onChange Fabric lit e.nativeEvent.text depuis un composant natif de type champ de texte. Source du texte ?",
    "options": [
      "AsyncStorage",
      "Les paramètres de navigation",
      "La charge utile d'événement natif déclarée par la spec émise par le composant de plateforme",
      "Une réponse fetch"
    ],
    "correctIndex": 2,
    "explanation": "Les événements Fabric portent des charges natives définies par la spec, donc le texte arrive typé depuis le côté natif avec chaque événement de changement.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "Scénario : un développeur enveloppe un trivial a+b dans un TurboModule et le publie. Verdict de revue ?",
    "options": [
      "Usage natif idéal",
      "Banni par codegen",
      "Mauvaise odeur : coût de traversée/liaison/threading pour un travail trivial en JS ; réserver les modules natifs à une capacité de plateforme ou à un travail natif lourd",
      "Rend l'app toujours plus rapide"
    ],
    "correctIndex": 2,
    "explanation": "Les modules natifs justifient leur complexité pour du matériel/OS/travail lourd ; un calcul trivial en JS évite le risque de liaison et de cycle de vie.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "Scénario : activer la New Architecture rend une bibliothèque uniquement héritée incapable de se lier/se rendre. Mouvement requis de l'auteur de la bibliothèque ?",
    "options": [
      "Fournir des specs codegen/une implémentation compatible New Architecture (ou s'appuyer sur l'interop là où c'est pris en charge)",
      "Dire aux utilisateurs de rester éternellement sur l'ancienne arch",
      "Renommer le fichier d'entrée JS",
      "L'ajouter à AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Fabric/TurboModules attendent des implémentations pilotées par la spec ; les modules uniquement hérités exigent des mises à jour ou des shims d'interop sous le nouveau moteur de rendu.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "expo-and-tooling"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "Scénario : un build dev défile à 20fps, un build release sur le même appareil milieu de gamme à 58fps. Conclusion ?",
    "options": [
      "La release triche",
      "Hermes n'existe qu'en release",
      "L'appareil s'est mis à niveau tout seul",
      "La surcharge dev a faussé le profil ; juger les saccades depuis des builds release sur du matériel représentatif"
    ],
    "correctIndex": 3,
    "explanation": "Les outils de développement (JS non minifié, red box, Fast Refresh) gonflent les temps de frame ; les chiffres release sur appareil sont le budget utilisateur.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "Scénario : toucher une rangée déclenche 900ms de filtrage/tri avant toute réponse visuelle. Premier outil de diagnostic ?",
    "options": [
      "Profiler le thread JS/les longues tâches sur l'appareil pour confirmer un blocage JS avant d'optimiser",
      "Réécrire toutes les rangées",
      "Augmenter windowSize",
      "Activer le mode sombre"
    ],
    "correctIndex": 0,
    "explanation": "Un long travail JS synchrone sur le chemin du toucher se mesure directement ; profiler d'abord pour que le correctif cible le thread réellement saturé.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "Scénario : une rangée décode une photo 4032x3024 dans une vignette de 80dp. Pipeline moins coûteux ?",
    "options": [
      "Un hitSlop plus grand",
      "Servir/rendre un dérivé miniaturisé proche de la taille d'affichage pour réduire le coût de décodage et la bande passante mémoire",
      "Désactiver le cache",
      "Utiliser tintColor"
    ],
    "correctIndex": 1,
    "explanation": "Le coût de décodage croît avec les pixels source ; des dérivés à la taille d'affichage se décodent vite et tiennent pendant les défilements rapides.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "images",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```\nconst Row = React.memo(({item, theme}) => ...);\n``` La valeur ThemeContext change mais item est inchangé. Rangée ?",
    "options": [
      "Se court-circuite (memo bloque le contexte)",
      "Se re-rend — la propagation du contexte contourne memo quand les valeurs consommées changent",
      "Ne se re-rend jamais après le montage",
      "Passe au thread natif"
    ],
    "correctIndex": 1,
    "explanation": "Memo protège les props, pas le contexte : un contexte consommé changé re-rend quand même le sous-arbre par conception.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "Scénario : un gestionnaire onScroll mesure une vue (:measure), définit son état hauteur via setState, la mise en page bouge, le gestionnaire se déclenche encore... Meilleure direction de correction ?",
    "options": [
      "Casser la boucle measure->setState->layout : valeurs à pilote natif, refs, ou lectures étranglées/moins optimales",
      "Mesurer plus souvent",
      "Ajouter plus d'état",
      "Désactiver le défilement"
    ],
    "correctIndex": 0,
    "explanation": "Les cycles synchrones measure/setState dans les gestionnaires de défilement martèlent les frames ; lire via des refs/valeurs natives supprime la boucle.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "Scénario : 200 petits appels à un module natif par seconde pour des ticks de capteur saturent le JS. Correction architecturale ?",
    "options": [
      "Grouper/fusionner le reporting natif (moins de messages plus gros, JSI/nouvelle arch le cas échéant)",
      "Les appeler plus lentement dans des boucles JS",
      "Sérialiser les résultats dans AsyncStorage",
      "Augmenter les délais d'expiration"
    ],
    "correctIndex": 0,
    "explanation": "Les coûts de traversée sérialisée par message dominent ; le grouping réduit directement la contention pont/thread.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "native-modules"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```\nconst data = JSON.parse(hugeBody); // 4MB, inside onPress\nnavigate('Details');\n``` Le toucher semble figé avant la navigation parce que ?",
    "options": [
      "La navigation est lente",
      "L'analyse synchrone bloque le thread JS pendant toute sa durée, retardant le travail de transition",
      "JSON.parse est lié au réseau",
      "Details a besoin d'AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Une analyse synchrone de plusieurs mégaoctets monopolise le thread JS ; la différer/la découper ou la sortir du chemin du toucher.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "networking"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "Scénario : activer les inline-requires de Metro fait chuter le démarrage à froid de ~800ms. Mécanisme ?",
    "options": [
      "Le bundle rétrécit jusqu'à rien",
      "La plupart des require() diffèrent jusqu'à la première utilisation, donc le démarrage n'évalue plus chaque module transitif avec avidité",
      "Le bytecode Hermes est généré au moment du packaging",
      "Les images se chargent paresseusement"
    ],
    "correctIndex": 1,
    "explanation": "L'exécution paresseuse des require saute l'évaluation initiale des modules inutilisés, réduisant le temps jusqu'à l'interactivité.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "Scénario : les données de liste se mettent à jour chaque seconde ; des clés stables gardent seules les rangées changées en re-rendu parce que ?",
    "options": [
      "Les clés compressent les mises à jour",
      "windowSize grandit",
      "Le pilote natif s'engage",
      "La stabilité d'identité des cellules laisse FlatList réutiliser/sauter les rangées inchangées (avec memo) au lieu d'un churn démontage+remesure"
    ],
    "correctIndex": 3,
    "explanation": "Une identité stable est le substrat du recyclage et des désistements memo ; des clés instables font passer chaque mise à jour pour un remplacement complet.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "Scénario : des saccades inexpliquées sur un build publié ; l'équipe devine des correctifs d'images pendant un sprint sans effet. Première étape sautée ?",
    "options": [
      "Profiler sur l'appareil le thread JS/les frames pour localiser la longue tâche/le thread en faute",
      "Plus de suppositions, plus larges",
      "windowSize=21 partout",
      "Le mode sombre"
    ],
    "correctIndex": 0,
    "explanation": "Une optimisation non mesurée cible aussi souvent le mauvais thread que le bon ; le profiling sépare les causes JS, de rendu natif et de décodage.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "Scénario : LogBox affiche le même avertissement avec un compteur ×250 qui grimpe pendant le défilement. Interprétation ?",
    "options": [
      "Un avertissement qui se déclenche à chaque rendu/tick de défilement (par ex. dans une rangée) — trouver le composant émetteur",
      "250 bugs distincts",
      "Les utilisateurs sont affectés 250 fois",
      "Batterie à 250 unités"
    ],
    "correctIndex": 0,
    "explanation": "Les compteurs agrégés exposent des boucles : des avertissements identiques répétés à chaque rendu pointent vers du code chaud, pas 250 défauts séparés.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "Scénario : un bug de préservation de brouillon ne se reproduit jamais pendant l'édition, seulement sur une installation fraîche. Pourquoi ?",
    "options": [
      "Fast Refresh efface le stockage",
      "Fast Refresh préserve l'état et saute les initialiseurs de montage, masquant les bugs d'amorçage à froid jusqu'au rechargement",
      "L'édition répare AsyncStorage",
      "Les builds prod ajoutent le bug"
    ],
    "correctIndex": 1,
    "explanation": "Un état préservé contourne le chemin d'initialisation que les nouveaux utilisateurs rencontrent ; un rechargement complet le reproduit.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "hooks"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```\n<ErrorBoundary fallback={<Text>Oops</Text>}>\n  <Screen />\n</ErrorBoundary>\n``` Le onPress de Screen lève une exception. Résultat pour la frontière ?",
    "options": [
      "Affiche le repli Oops",
      "Plante seulement parfois",
      "Ne capte pas l'erreur du gestionnaire — elle se propage comme une exception normale sauf si le gestionnaire la capte",
      "Navigue automatiquement vers l'accueil"
    ],
    "correctIndex": 2,
    "explanation": "Les frontières capturent les erreurs du sous-arbre en phase de rendu ; les exceptions des gestionnaires d'événements/async se produisent hors du commit de rendu de React et exigent une gestion locale.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "Scénario : un rapport de plantage prod dit 'bundle line 1 col 48213'. L'équipe téléverse la source map du build. Gain pour le triage ?",
    "options": [
      "Un bundle plus rapide",
      "Le fichier/ligne/fonction d'origine de la frame minifiée, rendant le plantage actionnable",
      "La livraison OTA",
      "Le mode sombre"
    ],
    "correctIndex": 1,
    "explanation": "Les source maps resymbolisent les piles prod minifiées vers les emplacements du code écrit.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```\nLogBox.ignoreLogs(['Warning: ...third-party...']);\n``` en dev. Effet sur l'avertissement de cette bibliothèque ?",
    "options": [
      "La bibliothèque est corrigée",
      "Seuls les messages dev correspondants sont supprimés ; le comportement sous-jacent continue et la prod n'est pas affectée",
      "L'avertissement devient une erreur",
      "Metro cesse de bundler la bibliothèque"
    ],
    "correctIndex": 1,
    "explanation": "ignoreLogs filtre l'affichage par motif en développement ; il ne corrige ni la cause ni ne s'applique au reporting de production.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "Scénario : un enfant affiche un total périmé. L'inspection de composant DevTools révèle que le parent passe total=5 alors que l'état dit 9. Prochain mouvement ?",
    "options": [
      "Remonter : trouver où la prop périmée est calculée/mémoïsée (souvent un problème de deps/memo au parent)",
      "Ajouter plus de console.logs dans l'enfant",
      "Redémarrer Metro aveuglément",
      "Effacer AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Voir les props reçues localise la péremption à sa source (dérivation/memo du parent), au lieu de journaliser des suppositions dans la feuille.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "Scénario : après une modification, un état global bizarre de l'ancienne session persiste sous Fast Refresh. Que fait Reload du menu dev pour corriger cela ?",
    "options": [
      "Efface AsyncStorage",
      "Réexécute le bundle avec un contexte JS frais (singletons/globaux réinitialisés aux valeurs initiales)",
      "Reconstruit le code natif",
      "Efface seulement le cache"
    ],
    "correctIndex": 1,
    "explanation": "Reload est un redémarrage JS à froid ; Fast Refresh préserve intentionnellement le contexte en cours et ses globaux accumulés.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "Scénario : un écran fonctionne en dev, écran blanc en release avec une erreur de type liaison. Premiers suspects ?",
    "options": [
      "Des valeurs de style",
      "La mise à l'échelle des polices",
      "Des branches uniquement __DEV__ et des différences de liaison native/minification de la variante release que les builds dev masquent",
      "Des clés FlatList"
    ],
    "correctIndex": 2,
    "explanation": "Les échecs uniquement en release se regroupent autour des différences de variante de build : élimination de code mort, liaison native et sensibilité du minifieur.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "native-modules"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "Scénario : un rapport de plantage natif arrive avec seulement une stack trace .so/.dylib. Pour un triage actionnable, il faut aussi ?",
    "options": [
      "Le mot de passe de l'utilisateur",
      "Des tokens de style",
      "La variante de build/ABI, l'OS/appareil, la version de l'app et les étapes de reproduction JS pour mapper les symboles à une fonctionnalité",
      "La taille du bundle seule"
    ],
    "correctIndex": 2,
    "explanation": "L'environnement + la version + le contexte de reproduction transforment une frame native opaque en défaut traçable.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "platform-specific"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```\nconst raw = await AsyncStorage.getItem('prefs');\nconst prefs = JSON.parse(raw);\n``` raw a été tronqué par une terminaison en pleine écriture. Sans try/catch, au lancement ?",
    "options": [
      "Renvoie automatiquement les valeurs par défaut",
      "JSON.parse attend plus de données",
      "La couche native répare le JSON",
      "Lève une exception pendant l'analyse au démarrage et plante le lancement ; une analyse protégée replie sur les valeurs par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Un JSON persisté tronqué est un vecteur réaliste de plantage au lancement ; le capter et appliquer les valeurs par défaut le contient.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "storage"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "Scénario : un coéquipier modifie à la main le ios/Podfile généré dans un projet CNG ; le prochain prebuild/build régénère les fichiers natifs. Modification manuelle ?",
    "options": [
      "Persiste indéfiniment",
      "Appliquée au bundle JS",
      "Promue automatiquement vers app.json",
      "Perdue — l'exprimer plutôt comme un plugin de config, puisque les dossiers natifs sont générés"
    ],
    "correctIndex": 3,
    "explanation": "CNG traite la config/les plugins comme source de vérité ; des modifications natives non consignées sont écrasées à la régénération.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "Scénario : un correctif JS seul (aucun changement natif) doit atteindre les apps installées aujourd'hui sans revue du store. Mécanisme ?",
    "options": [
      "EAS Update OTA vers des runtimeVersions compatibles",
      "eas build d'un nouveau binaire uniquement",
      "Rescan du QR Expo Go",
      "Push sur npm"
    ],
    "correctIndex": 0,
    "explanation": "Les mises à jour OTA JS/assets se déploient instantanément vers des runtimes natifs correspondants ; seuls les changements natifs forcent une reconstruction pour le store.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "Scénario : une permission est requise dans AndroidManifest/plist pour une bibliothèque. Voie idiomatique CNG ?",
    "options": [
      "Ajouter/maintenir un plugin de config qui applique la modification native pendant le prebuild",
      "Modifier android/ directement et le commiter",
      "La coder en dur dans un composant",
      "La définir dans StyleSheet"
    ],
    "correctIndex": 0,
    "explanation": "Les plugins encodent les ajustements natifs de façon reproductible à chaque génération, remplaçant des fichiers générés modifiés à la main et fragiles.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "Scénario : l'app a besoin d'un module natif personnalisé absent d'Expo Go ; Fast Refresh est toujours souhaité. Voie ?",
    "options": [
      "Construire un build de développement expo-dev-client contenant le module, le connecter à Metro",
      "Rester dans Expo Go et espérer",
      "Publier d'abord sur le store",
      "Utiliser l'export web dans Go"
    ],
    "correctIndex": 0,
    "explanation": "Les builds dev embarquent du code natif arbitraire tout en conservant Metro/Fast Refresh que le runtime fixe d'Expo Go ne peut pas fournir.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "Scénario : après une mise à niveau du SDK, un package caméra 'latest' fraîchement installé via npm plante nativement dans le build dev. Première remédiation ?",
    "options": [
      "Rétrograder le SDK au hasard",
      "Effacer AsyncStorage",
      "Épingler la version compatible avec le SDK (expo install <pkg>) et reconstruire le client dev",
      "Désactiver Hermes"
    ],
    "correctIndex": 2,
    "explanation": "Des paires natif/JS verrouillées par le SDK doivent correspondre ; installer la version testée et reconstruire le binaire résout le décalage de versions.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```\n// app.config.js\nexport default ({config}) => ({...config, extra: {apiUrl: process.env.API_URL}});\n``` Pourquoi une config fonction ici ?",
    "options": [
      "Pour des raisons de style",
      "Cela active TypeScript",
      "Cela signe l'app",
      "Des valeurs dépendantes de l'environnement (URL API staging vs prod) calculées par environnement de build à la résolution de la config"
    ],
    "correctIndex": 3,
    "explanation": "Les configs fonctions évaluent l'environnement au moment du build/démarrage, donc un seul codebase émet des manifestes par environnement.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "networking"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "Scénario : les builds preview continuent d'utiliser les variables d'environnement de production. Remède eas.json ?",
    "options": [
      "Modifier les composants",
      "Renommer app.json par profil manuellement",
      "Stocker les clés dans AsyncStorage",
      "Définir des profils de build dans eas.json avec des réglages env/distribution par profil"
    ],
    "correctIndex": 3,
    "explanation": "Les profils eas.json séparent de façon reproductible les réglages de build développement/preview/production de la config de l'app.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "Scénario : importer une bibliothèque native Bluetooth dans Expo Go lève une erreur de liaison. Explication et voie ?",
    "options": [
      "Le QR code a expiré",
      "Le Bluetooth est banni sur mobile",
      "Metro ne peut pas bundler le Bluetooth",
      "Expo Go est un runtime fixe sans ce module ; utiliser plutôt un build dev personnalisé (ou une bibliothèque prise en charge)"
    ],
    "correctIndex": 3,
    "explanation": "Du code natif inconnu ne peut pas être injecté dans l'app Go préconstruite ; un binaire dev-client le lie.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "Scénario : un build post-mise à niveau échoue mystérieusement. En quoi `npx expo-doctor` contribue-t-il ?",
    "options": [
      "Réécrit le code natif",
      "Publie l'app",
      "Optimise les images",
      "Exécute des vérifications diagnostiques Expo (versions/config/mauvaises configurations courantes) pour signaler tôt les ruptures connues"
    ],
    "correctIndex": 3,
    "explanation": "Doctor codifie les pièges courants de mise à niveau/config en vérifications, réduisant les échecs mystérieux à des problèmes connus.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "Scénario : une mise à jour OTA JS construite pour un nouveau runtime natif atteint d'anciens binaires et plante. Garde manquante ?",
    "options": [
      "Le gating runtimeVersion pour que les mises à jour ne soient livrées qu'aux runtimes natifs compatibles",
      "Un bundle plus gros",
      "Le mode sombre",
      "Plus de RAM"
    ],
    "correctIndex": 0,
    "explanation": "Le versionnage de runtime empêche les livraisons avec mismatch JS/natif ; les installations incompatibles sautent/échouent la mise à jour en sécurité au lieu de planter.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```\n<Pressable accessibilityState={{expanded: open}}>\n``` VoiceOver annonce-t-il au basculement ?",
    "options": [
      "L'étiquette plus le changement d'état expanded/collapsed",
      "Seulement l'étiquette, comme en fermé",
      "Rien tant que le focus ne part pas",
      "Expanded seulement si le rôle est link"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityState transmet des attributs dynamiques séparément de l'étiquette, donc la technologie d'assistance annonce le nouvel état expanded.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "state-and-props"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "Scénario : une View carte tactile a onPress et une étiquette mais VoiceOver la lit comme du texte simple. Élément manquant ?",
    "options": [
      "Une plus grande police",
      "hitSlop",
      "Le mode sombre",
      "accessibilityRole='button' (ou un vrai Pressable/Button) pour qu'elle soit annoncée et activée comme un contrôle"
    ],
    "correctIndex": 3,
    "explanation": "Le rôle dit à la technologie d'assistance qu'il s'agit d'un contrôle activable ; sans lui, l'élément est du texte inerte malgré la gestion tactile.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```\n<View importantForAccessibility='no-hide-descendants'>\n``` englobant un art décoratif sur Android. Effet sur la traversée ?",
    "options": [
      "L'art devient focalisable en premier",
      "Les touches sont transmises",
      "Le texte à l'intérieur est mis en majuscules",
      "Le sous-arbre est exclu de la traversée du lecteur d'écran tout en restant visible"
    ],
    "correctIndex": 3,
    "explanation": "no-hide-descendants élague le sous-arbre de l'ordre d'accessibilité Android sans changements visuels ni tactiles.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "platform-specific"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "Scénario : l'utilisateur règle le texte plus grand iOS à la taille d'accessibilité 5 ; les titres de cartes sont rognés avec … et les boutons débordent. Cause/correctif ?",
    "options": [
      "Un bug de police, désactiver la mise à l'échelle",
      "Des hauteurs fixes/des mises en page sur une ligne ne peuvent pas absorber la mise à l'échelle système ; autoriser le retour à la ligne/la croissance et respecter l'échelle au lieu de la plafonner",
      "Passer au mode clair",
      "Augmenter PixelRatio"
    ],
    "correctIndex": 1,
    "explanation": "Les tailles de texte d'accessibilité sont un contrat de plateforme ; des mises en page flexibles avec retour à la ligne les honorent au lieu de tronquer le texte des utilisateurs malvoyants.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "Scénario : un texte de corps #8a8a8a sur #ffffff est difficile à lire en extérieur. Recommandation violée ?",
    "options": [
      "Le contraste texte/fond exige environ 4.5:1 pour le texte normal",
      "Cible de 44pt",
      "Le nommage des rôles",
      "L'ordre de focus"
    ],
    "correctIndex": 0,
    "explanation": "Un gris clair sur blanc est loin des recommandations de contraste, échouant à la lisibilité pour les malvoyants et en pleine lumière.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "stylesheet"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "Scénario : un champ invalide a seulement une bordure rose ; un utilisateur daltonien soumet à répétition. Correctif ?",
    "options": [
      "Un rose plus saturé",
      "Donner plus de hauteur au champ",
      "Ajouter un texte/une icône d'erreur à côté de la couleur pour que le sens ne dépende pas de la teinte seule",
      "Désactiver la validation"
    ],
    "correctIndex": 2,
    "explanation": "Un codage redondant (texte + icône) survit à la déficience de la vision des couleurs et au niveau de gris, contrairement au signalement par teinte seule.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```\n<View accessible accessibilityLabel='Rate 4 stars'>rating widgets</View>\n``` La traversée traite le groupe comme ?",
    "options": [
      "Chaque étoile individuellement",
      "Un seul élément d'accessibilité fusionné avec l'étiquette du groupe",
      "Rien (accessible le cache)",
      "Un rôle de bouton automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Le regroupement accessible réduit un widget composite à un seul arrêt parlé avec son étiquette de valeur.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "Scénario : l'ordre flex place 'Delete' visuellement en premier, mais VoiceOver l'atteint en dernier (ordre de l'arbre). Expérience utilisateur ?",
    "options": [
      "Désynchronisation déroutante — la traversée suit l'ordre de l'arbre, donc réordonner l'arbre lui-même selon la séquence logique",
      "Parfait, le visuel est tout ce qui compte",
      "VoiceOver suit automatiquement l'ordre flex",
      "Delete est inaccessible"
    ],
    "correctIndex": 0,
    "explanation": "L'ordre de mise en page ne réordonne pas l'arbre d'accessibilité ; l'ordre logique de l'arbre doit correspondre à la séquence de lecture prévue.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```\n<Slider accessibilityValue={{min: 0, max: 100, now: volume, text: volume + '%'}} />\n``` VoiceOver/TalkBack annonce ?",
    "options": [
      "Rien de numérique",
      "Seulement l'étiquette 'Slider'",
      "L'état expanded",
      "La valeur/le pourcentage ajustable au fur et à mesure que le curseur bouge"
    ],
    "correctIndex": 3,
    "explanation": "accessibilityValue expose la position dans la plage à la technologie d'assistance, complétant l'état pour les contrôles ajustables.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "Scénario : l'enregistrement réussit ; seule une coche verte remplace le bouton. Qu'entend un utilisateur de lecteur d'écran ?",
    "options": [
      "Rien — ajouter un texte de statut/une annonce pour que le résultat soit perceptible non visuellement",
      "'Saved' automatiquement",
      "Le nom de la couleur de la coche",
      "Seulement un son de navigation"
    ],
    "correctIndex": 0,
    "explanation": "Des résultats purement visuels sont invisibles aux lecteurs d'écran ; des textes de statut/annonces fournissent l'équivalent non visuel.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "networking"
    ]
  }
];

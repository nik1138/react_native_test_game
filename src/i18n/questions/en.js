// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What role does the View component play in a React Native app?",
    "options": [
      "It renders raw text directly to the screen",
      "It is a container that lays out child components using Flexbox and can handle touch and styling",
      "It fetches remote data and caches responses",
      "It navigates between screens on its own"
    ],
    "correctIndex": 1,
    "explanation": "View is the basic building block for layout: children are positioned with Flexbox, and it supports style, touch handling, and accessibility props.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Why must raw strings in React Native be wrapped in a Text component?",
    "options": [
      "Text automatically converts strings to uppercase",
      "Bare strings are allowed but render italic by default",
      "React Native renders text only through Text, and bare strings outside Text cause a runtime error",
      "Text is required only inside lists"
    ],
    "correctIndex": 2,
    "explanation": "Native surfaces expect a text node; a string directly inside a View throws an invariant error, so all copy goes in <Text>.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does the resizeMode prop on Image control?",
    "options": [
      "The compression quality of a network image",
      "Whether the image is cached to disk",
      "The playback speed of animated GIFs",
      "How the image is resized to fit its container, such as cover, contain, or stretch"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode determines how image content scales within its bounds: cover crops to fill, contain fits entirely, and stretch distorts to fill.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What is the default flexDirection in React Native?",
    "options": [
      "column, stacking children top to bottom",
      "row, stacking children left to right",
      "row-reverse",
      "column-reverse"
    ],
    "correctIndex": 0,
    "explanation": "React Native defaults to flexDirection: 'column', unlike CSS on the web where row is the default, so children stack vertically unless changed.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Why use StyleSheet.create instead of only inline style objects?",
    "options": [
      "It compiles styles to CSS classes in a stylesheet file",
      "It registers styles ahead of time, catches typos, and avoids recreating objects on every render",
      "It automatically makes styles responsive to screen size",
      "It removes the need for Flexbox layout"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create validates property names and creates stable style objects, which is cheaper and safer than building new inline objects each render.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does FlatList do that a plain ScrollView with map does not?",
    "options": [
      "It automatically sorts the data alphabetically",
      "It renders items on a remote server",
      "It virtualizes rendering, only mounting items near the visible window",
      "It converts the list into a native table view automatically"
    ],
    "correctIndex": 2,
    "explanation": "FlatList recycles and windows rows, rendering only a subset at a time, which keeps long lists scrollable without mounting every row at once.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "What is a stack navigator best suited for?",
    "options": [
      "Showing several destinations side by side in tabs",
      "Rendering lists inside a drawer",
      "Switching themes between screens",
      "Moving forward and back through a sequence of screens, like pushing and popping pages"
    ],
    "correctIndex": 3,
    "explanation": "A stack navigator manages a history of screens: navigating pushes a new screen and going back pops it, matching common drill-in flows.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "How does data normally flow in a React Native component tree?",
    "options": [
      "Downward from parent to child through props, while state is owned locally",
      "Upward only, from child state to parents through globals",
      "Sideways through the filesystem",
      "In both directions through direct mutation"
    ],
    "correctIndex": 0,
    "explanation": "React data flow is unidirectional: parents pass props down, and children request changes by calling callbacks the parent supplied.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What happens when a useState setter is called in React Native?",
    "options": [
      "The app restarts the JavaScript runtime",
      "The component re-renders with the new state value",
      "The value is written to storage automatically",
      "Only the next screen sees the change"
    ],
    "correctIndex": 1,
    "explanation": "Calling a state setter schedules a re-render of the component (and affected children) with the updated value.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What makes a TextInput controlled?",
    "options": [
      "It is placed inside a form element",
      "It uses a ref to read its value on submit",
      "Its value comes from state and onChangeText updates that state on each keystroke",
      "It sets keyboardType to default"
    ],
    "correctIndex": 2,
    "explanation": "A controlled input pairs value={state} with onChangeText so React state is the single source of truth for the text.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "How does Pressable differ from the older Touchable components?",
    "options": [
      "It only works on Android",
      "It requires a gesture handler library for basic taps",
      "It cannot accept custom styles",
      "It exposes pressed state and works with the modern responder system, and is the recommended API"
    ],
    "correctIndex": 3,
    "explanation": "Pressable is the current recommended touchable: it provides a style function receiving pressed state, hover, and focus information.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What does the Animated API provide in React Native?",
    "options": [
      "A library for describing time-based animations driven by values such as Animated.Value",
      "Automatic screen transitions between navigators",
      "CSS keyframe support identical to the web",
      "A replacement for state management"
    ],
    "correctIndex": 0,
    "explanation": "Animated lets you interpolate values over time with timing or spring physics and bind them to styles such as opacity or transform.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What does fetch return in React Native networking code?",
    "options": [
      "The parsed JSON body directly",
      "A promise that resolves to a Response, which you then convert with methods like .json()",
      "An array of requests sent to the server",
      "A native view showing the response"
    ],
    "correctIndex": 1,
    "explanation": "Like the web, fetch resolves to a Response object; the body must be read asynchronously, for example with response.json().",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What kind of storage is AsyncStorage?",
    "options": [
      "A synchronous relational database",
      "An encrypted vault for passwords and tokens",
      "An asynchronous, unencrypted, persistent key-value store for strings",
      "A cache that is cleared on every cold start"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage persists string key-value pairs asynchronously on device; it is convenient but unencrypted and unsuitable for secrets.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "How do you branch UI code by operating system at runtime?",
    "options": [
      "By checking window.location.platform",
      "By reading process.platform in the app bundle",
      "By the device model name only",
      "By checking Platform.OS, which is 'ios' or 'android'"
    ],
    "correctIndex": 3,
    "explanation": "Platform.OS lets one file render platform-appropriate values, and more specific files can be split using platform extensions.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What did the legacy bridge do between JavaScript and native code?",
    "options": [
      "It serialized calls and results asynchronously across a bridge between the JS runtime and native modules",
      "It ran JavaScript inside native views directly",
      "It compiled JavaScript to native machine code",
      "It stored all state on the native side"
    ],
    "correctIndex": 0,
    "explanation": "In the legacy architecture, JS and native communicated over an asynchronous bridge, with calls and callbacks serialized across it.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Why can unnecessary re-renders hurt a React Native screen?",
    "options": [
      "Re-renders always reload images from the network",
      "Children re-execute render logic and reconcile work even when their props did not change",
      "Re-renders clear component state",
      "Re-renders restart the animation clock"
    ],
    "correctIndex": 1,
    "explanation": "Every re-render runs render functions and diffing again, so avoiding them for unchanged subtrees keeps scrolling and interaction smooth.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What shows JavaScript errors and warnings on screen during development in React Native?",
    "options": [
      "The App Store console",
      "Flashlight overlays",
      "LogBox",
      "The production error page"
    ],
    "correctIndex": 2,
    "explanation": "LogBox surfaces fatal errors, console errors, and warnings inside the app while developing, with details on tap.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What describes the Expo managed workflow at a concept level?",
    "options": [
      "You must edit Xcode and Gradle files by hand for every change",
      "You cannot use any native modules at all",
      "The app runs only inside a web browser",
      "You write JavaScript/TypeScript and app config while Expo manages and generates the native projects"
    ],
    "correctIndex": 3,
    "explanation": "Managed Expo projects define native configuration in app config and prebuild, so teams rarely edit ios/ and android/ directories directly.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What does accessibilityLabel do on a touchable element?",
    "options": [
      "It provides the spoken label read by screen readers for elements without visible text",
      "It sets the text shown inside a Button",
      "It enlarges touch targets automatically",
      "It renames the component for debugging"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityLabel gives assistive technologies a meaningful name for an element, which is essential when an icon or image has no text.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What is SafeAreaView used for?",
    "options": [
      "Making views scrollable",
      "Padding content so it is not obscured by notches, status bars, or home indicators",
      "Centering content on screen",
      "Storing safe user credentials"
    ],
    "correctIndex": 1,
    "explanation": "SafeAreaView applies insets so interactive content stays clear of system UI areas such as the notch and status bar.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which Text behavior is specific to nested text styling?",
    "options": [
      "Nested Text throws an error in React Native",
      "Only one Text may appear per screen",
      "Inner Text components inherit many styles from an outer Text and can style spans inline",
      "Nested Text becomes a touchable automatically"
    ],
    "correctIndex": 2,
    "explanation": "A Text inside a Text acts like a styled span: font styles cascade from the parent text element.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "When should a local image use require instead of a uri source?",
    "options": [
      "Only for images loaded from a CDN",
      "Require works only for remote videos",
      "Uri sources cannot be used on iOS",
      "For bundled assets shipped in the app, referenced with require('./image.png')"
    ],
    "correctIndex": 3,
    "explanation": "Bundled assets are imported with require so the bundler includes them; uri sources are for remote or runtime file paths.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What does flex: 1 on a child mean in a column container?",
    "options": [
      "The child grows to fill all available space along the main axis",
      "The child renders with opacity 0.1",
      "The child becomes one pixel tall",
      "The child is removed from layout"
    ],
    "correctIndex": 0,
    "explanation": "A flex value of 1 makes the item flexible: it grows or shrinks to share free space, filling the container when it is the only flexible child.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "How do array styles resolve when the same property appears twice?",
    "options": [
      "The first entry always wins",
      "Later entries in the array override earlier ones for that property",
      "Conflicting properties are merged by summing numbers",
      "An error is thrown at runtime"
    ],
    "correctIndex": 1,
    "explanation": "Style arrays are flattened left to right, so {opacity: 0.5} followed by {opacity: 1} results in opacity 1.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "When is ScrollView acceptable instead of FlatList?",
    "options": [
      "For infinitely scrolling feeds with thousands of items",
      "For any list longer than three items",
      "For short, mostly static content with a small known number of children",
      "ScrollView is always preferable for lists"
    ],
    "correctIndex": 2,
    "explanation": "ScrollView renders all children at once, which is fine for short static pages but wasteful and slow for long dynamic lists.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What are route params in a stack navigator?",
    "options": [
      "Settings stored in AsyncStorage automatically",
      "The names of all registered navigators",
      "CSS variables for screen colors",
      "Values passed from one screen to the next and read from the route object"
    ],
    "correctIndex": 3,
    "explanation": "Params travel with navigation state, for example navigate('Profile', { userId: 42 }), and the destination reads them from its route.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What does lifting state up mean?",
    "options": [
      "Moving state to the closest common ancestor so sibling components can share it through props",
      "Raising the UI physically on screen",
      "Deleting state from leaf components",
      "Copying state into every child"
    ],
    "correctIndex": 0,
    "explanation": "When two components need the same data, the state moves to their shared parent, which passes values down and callbacks up.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What is the rule about calling hooks conditionally?",
    "options": [
      "Hooks may be skipped when a flag is false",
      "Hooks must be called unconditionally at the top level, in the same order every render",
      "Hooks are allowed inside loops if the count is stable",
      "Hooks must be called inside class render methods"
    ],
    "correctIndex": 1,
    "explanation": "React relies on a consistent hook order per component, so hooks belong at the top level, never inside conditions or loops.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does keyboardType on TextInput control?",
    "options": [
      "The physical keyboard attached to the device",
      "Whether the input accepts taps",
      "Which keyboard variant is shown, such as number-pad, email-address, or decimal-pad",
      "The color of the hardware keyboard"
    ],
    "correctIndex": 2,
    "explanation": "keyboardType hints the platform to show a purpose-built keyboard and can also affect input filtering behaviour.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What is hitSlop used for on a touchable?",
    "options": [
      "Delaying the onPress callback",
      "Making the element semi-transparent when pressed",
      "Increasing the font size of text",
      "Expanding the touchable area beyond the element bounds, making small targets easier to tap"
    ],
    "correctIndex": 3,
    "explanation": "hitSlop extends the region that responds to touches, helpful for small icons that still need a comfortable tap area.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "How does a spring animation differ from a timing animation in the Animated API?",
    "options": [
      "A spring simulates physics with tension and friction, producing natural overshoot motion",
      "A spring must be driven by user gestures only",
      "A timing animation cannot change opacity",
      "Springs only work on Android"
    ],
    "correctIndex": 0,
    "explanation": "Timing animations interpolate over a set duration with easing, while springs animate with physical parameters and can overshoot and settle.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Why is response.ok checked after a fetch in React Native?",
    "options": [
      "Because fetch rejects on every non-200 response",
      "Because fetch resolves even for HTTP error statuses like 404 or 500",
      "Because JSON parsing fails for error responses",
      "Because servers require it in the request"
    ],
    "correctIndex": 1,
    "explanation": "fetch rejects only on network failure; HTTP error statuses still resolve, so ok must be checked before trusting the body.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Why should passwords not be stored in AsyncStorage?",
    "options": [
      "Passwords are too long for storage values",
      "AsyncStorage deletes values hourly",
      "AsyncStorage is unencrypted, so anyone with device or backup access can read the values",
      "iOS forbids storing strings there"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage persists plain strings without encryption; credentials belong in a secure store such as the platform keychain or keystore.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "How does a file named Widget.ios.js get used by the bundler?",
    "options": [
      "The developer must import it manually by full path on iOS",
      "It is only a naming convention with no build effect",
      "It is compiled as a separate screen",
      "Metro resolves platform-specific extensions and picks Widget.ios.js on iOS"
    ],
    "correctIndex": 3,
    "explanation": "Metro automatically resolves .ios.js and .android.js variants, so importing './Widget' loads the right implementation per platform.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What is a TurboModule in the New Architecture?",
    "options": [
      "A typed native module defined by a JavaScript spec, with codegen generating native interfaces",
      "A JavaScript-only animation helper",
      "A replacement for FlatList",
      "A tool for bundling assets"
    ],
    "correctIndex": 0,
    "explanation": "TurboModules describe the JS-to-native interface in TypeScript or Flow so codegen can produce type-safe native code and lazy loading.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "What does React.memo do for a function component?",
    "options": [
      "It caches the component output on disk",
      "It skips re-rendering when its props are shallowly equal to the previous render",
      "It automatically virtualizes lists",
      "It converts the component to a class"
    ],
    "correctIndex": 1,
    "explanation": "memo memoizes rendering: if props have not changed since the last render, React reuses the previous output instead of re-running the function.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What can React DevTools show for a running React Native app?",
    "options": [
      "Native heap dumps only",
      "App Store review status",
      "The component tree with props, state, and hooks values for inspected components",
      "Gradle build logs"
    ],
    "correctIndex": 2,
    "explanation": "React DevTools connects to the app to inspect the component tree and examine props and state while debugging.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What is a common limitation of running an app in Expo Go?",
    "options": [
      "Expo Go cannot run on Android devices",
      "JavaScript reloads are disabled in Expo Go",
      "TypeScript files are not supported in Expo Go",
      "Custom native modules that are not included in Expo Go cannot run there; a development build is needed"
    ],
    "correctIndex": 3,
    "explanation": "Expo Go contains a fixed set of native modules, so apps needing custom native code should use a development build with prebuild.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What does accessibilityRole convey on a touchable?",
    "options": [
      "The semantic role, such as button, link, or header, announced by assistive technologies",
      "The color theme of the element",
      "The name of the screen it opens",
      "Whether the element is a list item"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityRole tells screen readers how to present and interact with an element, improving operability for switch and voice control users.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Besides being a container, what else can a View do?",
    "options": [
      "It can navigate to other screens",
      "It can respond to touches directly via responder props and be marked important for accessibility",
      "It can fetch JSON and parse it",
      "It replaces the need for Text components"
    ],
    "correctIndex": 1,
    "explanation": "View supports the responder system and accessibility props, so plain layout regions can also handle touches when needed.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What does numberOfLines={1} do on a Text component?",
    "options": [
      "Limits the component to a single character",
      "Shows only the first word",
      "Truncates the text to one line, often adding an ellipsis",
      "Forces the text onto one screen row only if it fits"
    ],
    "correctIndex": 2,
    "explanation": "numberOfLines caps lines and ellipsizes overflow, paired with ellipsizeMode to control where the ellipsis appears.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What does defaultSource do on an Image in React Native?",
    "options": [
      "Sets the fallback for missing local files at bundle time",
      "Chooses the default screen theme",
      "Sets the image used for all images",
      "Shows a placeholder image while a remote source loads or fails"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource displays a bundled placeholder behind a remote image so users are not left with a blank area while it loads.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "How do justifyContent and alignItems differ?",
    "options": [
      "justifyContent distributes items along the main axis, alignItems along the cross axis",
      "Both control margins around items",
      "justifyContent works only in row layouts",
      "alignItems controls the main axis in column layouts"
    ],
    "correctIndex": 0,
    "explanation": "On the main axis justifyContent positions items; on the perpendicular cross axis alignItems aligns them.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Why might inline object styles hurt performance slightly?",
    "options": [
      "Inline styles are not supported on iOS",
      "A new object identity is created on every render, defeating shallow comparisons in memoized children",
      "They require a network call to resolve",
      "Objects cannot be used as style values"
    ],
    "correctIndex": 1,
    "explanation": "Fresh object literals each render can trigger extra re-renders in memo-wrapped children, whereas StyleSheet.create returns stable references.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Why is keyExtractor important even though items look fine initially?",
    "options": [
      "Keys determine the text color of each row",
      "FlatList sorts rows by key automatically",
      "Stable keys let FlatList recycle rows correctly when items are inserted, removed, or reordered",
      "Keys replace the data prop"
    ],
    "correctIndex": 2,
    "explanation": "Stable keys preserve row identity across updates, preventing wrong content, lost scroll state, and flicker when data changes.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What happens to a tab screen when you switch to another tab and back by default?",
    "options": [
      "It is always unmounted and reset",
      "It is stored in AsyncStorage",
      "It reloads from the network automatically",
      "Its component state is generally preserved because tab screens stay mounted"
    ],
    "correctIndex": 3,
    "explanation": "Tab navigators keep visited screens mounted by default, so local state such as scroll position survives tab switches.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What should a useEffect return to clean up after itself?",
    "options": [
      "A cleanup function that runs before the effect re-runs or the component unmounts",
      "The new state value",
      "A promise resolving to the effect result",
      "Nothing is allowed to be returned"
    ],
    "correctIndex": 0,
    "explanation": "Effects may return a cleanup function that unsubscribes listeners, cancels timers, or aborts requests when deps change or on unmount.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What does the pressed state in a Pressable style function tell you?",
    "options": [
      "Whether the onPress handler has finished",
      "Whether the finger is currently pressing the element, so styles can react while pressed",
      "Whether the device battery is low",
      "That the element has keyboard focus"
    ],
    "correctIndex": 1,
    "explanation": "The style callback receives {pressed, hovered, focused}, letting you change opacity or background precisely while touched.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What is Fabric in the New Architecture?",
    "options": [
      "A JavaScript bundler plugin",
      "A replacement for StyleSheet",
      "The new renderer that manages native views and updates them synchronously and efficiently",
      "A navigation container"
    ],
    "correctIndex": 2,
    "explanation": "Fabric is the React Native renderer for native components in the New Architecture, giving finer-grained, synchronous updates compared with the legacy renderer.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What renders for this code?\n\n```\n<Text>{'Hello'}</Text>\n<View><Text>World</Text></View>\n```",
    "options": [
      "Hello inside the View and World as a sibling",
      "A runtime error because of the expression braces",
      "Only World, because Text cannot contain expressions",
      "The word Hello, then World on the next line inside the View"
    ],
    "correctIndex": 3,
    "explanation": "Text accepts expressions and strings alike, and the View lays out its child below the first text in normal column flow.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What is the result of rendering this?\n\n```\n<View>\n  <Text>Count: {42}</Text>\n</View>\n```",
    "options": [
      "The line 'Count: 42' appears",
      "A number alone renders outside Text with a warning",
      "The number 42 is ignored inside Text",
      "An error because numbers cannot be children"
    ],
    "correctIndex": 0,
    "explanation": "Numbers and strings are valid Text children and are concatenated within the Text element.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "In this snippet, what fills the box?\n\n```\n<Image source={{uri: 'https://x/a.png'}} style={{width: 100, height: 100}} resizeMode=\"contain\" />\n```",
    "options": [
      "The image cropped to fill, overflowing the box",
      "The whole image scaled to fit inside 100x100, possibly with empty space",
      "The image stretched to exactly 100x100 regardless of aspect",
      "A 1x1 pixel because uri images need resizeMode cover"
    ],
    "correctIndex": 1,
    "explanation": "contain scales the image uniformly until it fits entirely within the bounds, leaving letterbox space if aspects differ.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "A column container has no explicit height, and a child has flex: 1. What happens?",
    "options": [
      "The child always becomes full screen height",
      "The child collapses to zero height",
      "The child takes the space the container gets from its parent; with no bounded height it sizes to content",
      "flex is ignored outside row containers"
    ],
    "correctIndex": 2,
    "explanation": "flex distributes free space along the main axis; if the container height is content-driven, there is no extra space to distribute.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What color wins in this array style?\n\n```\nstyle={[{backgroundColor: 'red'}, {backgroundColor: 'blue'}]}\n```",
    "options": [
      "red, because the first entry wins",
      "A purple blend of red and blue",
      "An error for duplicate properties",
      "blue, because the later entry overrides the earlier one"
    ],
    "correctIndex": 3,
    "explanation": "Style arrays flatten left to right, so the last value for a given property takes effect.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What happens with this FlatList setup?\n\n```\n<FlatList data={items} renderItem={({item}) => <Row title={item.title} />} />\n```",
    "options": [
      "Each item renders a Row with its title when scrolled into view",
      "All rows render immediately like ScrollView",
      "Items are sorted by title before rendering",
      "Only the first item renders until tapped"
    ],
    "correctIndex": 0,
    "explanation": "renderItem is called per item as rows enter the window; the data array drives the list content.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "After navigation.navigate('Details', {id: 7}), how does the Details screen read the id?",
    "options": [
      "From AsyncStorage key 'id'",
      "From route.params.id in the screen props",
      "From a global window.id",
      "From the navigation prop's state only"
    ],
    "correctIndex": 1,
    "explanation": "Params passed to navigate become part of the route, readable as route.params in the destination screen.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What prints after tapping the button once?\n\n```\nconst [n, setN] = useState(0);\n<Pressable onPress={() => setN(n + 1)}><Text>{n}</Text></Pressable>\n```",
    "options": [
      "The text stays 0 until the component remounts",
      "An error because setN needs an updater function always",
      "The text changes from 0 to 1 when pressed",
      "The whole app reloads with n = 1"
    ],
    "correctIndex": 2,
    "explanation": "Calling the setter with a new value schedules a re-render showing the updated state.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What happens on every render of this component?\n\n```\nuseEffect(() => { console.log('ran'); });\n```",
    "options": [
      "It runs once on mount only",
      "It never runs in function components",
      "It runs before render like useMemo",
      "The effect runs after every render because it has no dependency array"
    ],
    "correctIndex": 3,
    "explanation": "Without a dependency array, useEffect fires after each committed render.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "A user types 'a' in this input. What is true?\n\n```\n<TextInput value={text} onChangeText={setText} placeholder=\"Name\" />\n```",
    "options": [
      "text state becomes 'a' and the input re-renders showing it",
      "The placeholder becomes the value",
      "The value only updates on submit",
      "Nothing changes unless defaultValue is set"
    ],
    "correctIndex": 0,
    "explanation": "The controlled pattern wires value and onChangeText together, so each keystroke updates state and re-renders the field.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What does style={({pressed}) => ({opacity: pressed ? 0.5 : 1})} do on a Pressable?",
    "options": [
      "Sets opacity permanently to 0.5",
      "Dims the element to 50% opacity only while it is being pressed",
      "Makes the element invisible when tapped once",
      "Animates opacity over one second automatically"
    ],
    "correctIndex": 1,
    "explanation": "The style function receives current interaction state, so pressed styling applies only during the press.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "In Animated.timing(value, {toValue: 1, duration: 300}).start(), what is 1?",
    "options": [
      "The number of times the animation repeats",
      "An animation ID starting from 1",
      "The target value the animated value moves to over 300 ms",
      "The index of the view to animate"
    ],
    "correctIndex": 2,
    "explanation": "toValue is where the Animated.Value ends up; duration is how long the timing interpolation takes to get there.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "fetch resolves, but this logs 'error 404'. Why?\n\n```\nconst res = await fetch(url);\nif (!res.ok) console.log('error', res.status);\n```",
    "options": [
      "The URL was malformed",
      "fetch only works with POST requests",
      "res.ok is always false in React Native",
      "fetch does not reject on HTTP errors; res.ok is false for 404, so the branch runs"
    ],
    "correctIndex": 3,
    "explanation": "fetch rejects only on network failure; HTTP statuses resolve normally, which is why ok and status are checked explicitly.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "After await AsyncStorage.setItem('k', 'v'), what does await AsyncStorage.getItem('k') return?",
    "options": [
      "The string 'v'",
      "The number v parsed automatically",
      "null, because setItem is fire-and-forget",
      "An object {k: 'v'}"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage stores strings by key and getItem resolves with the stored string, or null if absent.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "On Android, Platform.select({ios: 'a', android: 'b', default: 'c'}) returns what?",
    "options": [
      "'a', because ios is listed first",
      "'b', the android value",
      "'c', because default is listed for all platforms",
      "undefined, because select needs both keys"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select picks the entry matching the current OS, falling back to default when no match exists.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "A legacy native module method takes (a, b, callback). In JS you call it with one function argument. Which callback runs on success?",
    "options": [
      "No callback runs",
      "The failure callback",
      "The success callback, the last function argument",
      "Both callbacks run in order"
    ],
    "correctIndex": 2,
    "explanation": "Legacy bridge convention treats the last function argument as successCallback and the second-to-last as failureCallback when present.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "A memoized Row re-renders every time despite React.memo. The parent passes onPress={() => select(id)} inline. Why?",
    "options": [
      "React.memo only works for class components",
      "Memo is disabled in FlatList",
      "The id prop changed type",
      "The new function identity each render makes props shallow-unequal, defeating memo"
    ],
    "correctIndex": 3,
    "explanation": "Inline arrow functions are recreated per render, so memo sees changed props; useCallback stabilizes the handler.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "A red LogBox screen appears after a syntax error. What happens when you fix the file?",
    "options": [
      "Fast Refresh reloads the bundle and the fatal error box dismisses automatically",
      "You must reinstall the app from the store",
      "LogBox stays until the device reboots",
      "The error is sent to production crash reporting"
    ],
    "correctIndex": 0,
    "explanation": "Fatal errors block execution only until the code is fixed; Fast Refresh then dismisses the non-dismissable LogBox automatically.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "You run npx expo prebuild in a managed project. What is created?",
    "options": [
      "A production binary uploaded to the stores",
      "The ios/ and android/ native project folders, generated from app config and plugins",
      "A JavaScript bundle only, no native folders",
      "Backup copies of node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Prebuild generates the native directories from config so they can be inspected or committed for a bare-style workflow.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "An icon-only Pressable has accessibilityLabel=\"Close\" and accessibilityRole=\"button\". A screen reader announces what?",
    "options": [
      "The icon file name",
      "Nothing, because icons have no text",
      "A door-close action labeled Close, presented as a button",
      "The parent View's label"
    ],
    "correctIndex": 2,
    "explanation": "The label and role combine into a meaningful announcement, telling the user both the purpose and that it acts as a button.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "A View has style={{flexDirection: 'row'}} with two children. Where do they appear?",
    "options": [
      "Stacked vertically as usual",
      "Second child on top of the first",
      "Only the first child is visible",
      "Side by side, first child left, second child right"
    ],
    "correctIndex": 3,
    "explanation": "Row direction places children horizontally along the main axis.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What styles apply to the word 'big' here?\n\n```\n<Text style={{fontSize: 20}}>a <Text style={{fontSize: 30}}>big</Text> word</Text>\n```",
    "options": [
      "'big' renders at 30pt while surrounding text is 20pt",
      "All text becomes 30pt",
      "An error because nested Text needs its own color",
      "Nested Text is ignored and not rendered"
    ],
    "correctIndex": 0,
    "explanation": "Nested Text inherits outer styles but its own props override them for that span.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "source={require('./logo.png')} is used for a bundled logo. The file is missing at build time. What happens?",
    "options": [
      "The Image silently renders blank",
      "The bundler fails with a module-not-found error for the asset",
      "A network request is made instead",
      "The previous cached image is shown"
    ],
    "correctIndex": 1,
    "explanation": "require of a missing asset is a bundling error, unlike a remote uri which fails at runtime.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "In a row container with justifyContent: 'space-between' and two fixed-width children, where do they sit?",
    "options": [
      "Both centered together in the middle",
      "One on top of the other at the edges",
      "One flush left and one flush right, with free space between them",
      "Packed at the left with space after the second"
    ],
    "correctIndex": 2,
    "explanation": "space-between distributes free main-axis space between items, pinning the first and last to the ends.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "style={[styles.box, isActive && styles.active]} when isActive is false. What is the effective style?",
    "options": [
      "An error, because false is not a style object",
      "styles.box merged with opacity 0",
      "No style at all, the view becomes invisible",
      "Just styles.box, because false entries in style arrays are ignored"
    ],
    "correctIndex": 3,
    "explanation": "Falsy entries in style arrays are skipped, enabling the common conditional-style pattern.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Without a keyExtractor, FlatList falls back to what for row identity?",
    "options": [
      "The item's key property if present, otherwise its index as a string",
      "Random keys generated per render",
      "The item object identity",
      "No keys, so rows cannot update"
    ],
    "correctIndex": 0,
    "explanation": "FlatList defaults to item.key ?? String(index), which is why stable keys should be supplied for dynamic data.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "goBack() is called on the first screen of a stack. What happens?",
    "options": [
      "The app closes",
      "Nothing happens, because there is no previous screen to pop to",
      "It navigates to the initial route params",
      "An error is thrown and LogBox opens"
    ],
    "correctIndex": 1,
    "explanation": "Popping the root screen is a no-op in stack navigation; the stack always keeps at least its initial screen.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "A child calls props.onSave('x') and the parent sets state. Who re-renders?",
    "options": [
      "Only the child, because it initiated the call",
      "The whole app restarts",
      "The parent with new state, and children receiving changed props re-render",
      "Nobody, until navigation occurs"
    ],
    "correctIndex": 2,
    "explanation": "State lives in the parent, so updating it re-renders the parent subtree that depends on the new value.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "useEffect(() => { subscribe(); return unsubscribe; }, [userId]) runs. userId changes. What happens?",
    "options": [
      "Both subscriptions stay active forever",
      "The component unmounts automatically",
      "The effect is skipped because deps changed",
      "The previous cleanup runs first, then the effect runs again with the new userId"
    ],
    "correctIndex": 3,
    "explanation": "On dependency change React runs the prior cleanup, then the new effect, keeping subscriptions in sync.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "TextInput has keyboardType=\"numeric\" and the user presses a letter key on the software keyboard. What occurs?",
    "options": [
      "Letter keys are not offered on the numeric keypad",
      "The letter is inserted but styled differently",
      "The input clears its value",
      "An error is logged"
    ],
    "correctIndex": 0,
    "explanation": "keyboardType selects a purpose-built keypad; numeric pads simply do not present letters to type.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "onPressIn and onPressOut are placed on a Pressable. When does onPressOut fire relative to onPress?",
    "options": [
      "Before onPressIn",
      "After the finger is released, following onPressIn and typically just after onPress",
      "Only when the press is cancelled",
      "Never, because Pressable consolidates events"
    ],
    "correctIndex": 1,
    "explanation": "Press lifecycle events fire in order: pressIn on touch down, onPress on release within bounds, then pressOut.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Animated.Value is 0 and you interpolate outputRange [0, 1] to [0, 100]. At value 0.5 the derived value is what?",
    "options": [
      "0.5, unchanged by interpolation",
      "100, the end of the range",
      "50, the midpoint of the output range",
      "An error, because ranges must be equal length only"
    ],
    "correctIndex": 2,
    "explanation": "interpolate maps input proportions linearly onto the output range, so halfway input gives halfway output.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "await (await fetch(url)).json() throws 'JSON Parse error'. The server returned a 500 HTML page. Why?",
    "options": [
      "fetch cannot return JSON in React Native",
      "The URL must end in .json",
      "res.ok was not checked, causing the parse",
      "The body is HTML, not JSON, so parsing failed even though fetch resolved"
    ],
    "correctIndex": 3,
    "explanation": "fetch resolved with an error-status HTML body; blindly calling .json() throws when the body is not JSON.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "JSON.stringify({a: 1}) is stored, then JSON.parse is applied on read. What does the caller get back?",
    "options": [
      "An object {a: 1} reconstructed from the stored string",
      "The original object reference",
      "A string with extra quotes",
      "An error, because objects cannot be stored"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage holds strings only; serializing with JSON.stringify and parsing on read round-trips plain objects.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "You import {Platform} and Platform.OS === 'web' in tests. Platform.select({ios: 1, android: 2, default: 3}) returns what?",
    "options": [
      "1, the first listed value",
      "3, the default value, since neither ios nor android matches",
      "undefined, because web is unsupported",
      "2, because android is the fallback"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select falls back to default for any unlisted OS.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "A TurboModule spec declares getNumber(): number. Codegen does what with that declaration?",
    "options": [
      "Compiles the spec into the JS bundle only",
      "Creates a database table for the value",
      "Generates typed native interfaces for Android and iOS from the JavaScript spec",
      "Replaces the need for any native implementation"
    ],
    "correctIndex": 2,
    "explanation": "Codegen reads the Flow or TypeScript spec and generates platform interfaces the native implementation conforms to.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "useCallback(() => doThing(id), [id]) is passed to a memoized child. id stays 2 across three renders. What happens?",
    "options": [
      "The child re-renders because hooks always invalidate",
      "The callback is recreated on every render anyway",
      "Memo ignores function props entirely",
      "The callback identity stays stable, so the memoized child can skip equal-prop re-renders"
    ],
    "correctIndex": 3,
    "explanation": "useCallback memoizes the function until its dependencies change, preserving prop equality for memoized children.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "In the Dev Menu you press 'Reload'. What reloads?",
    "options": [
      "The JavaScript bundle is re-fetched and the app JS re-executes from the root component",
      "The native binary is recompiled",
      "Only images are refreshed",
      "The device restarts"
    ],
    "correctIndex": 0,
    "explanation": "Reload re-runs the JS bundle without rebuilding native code, which is the fast iteration loop during development.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "An Expo Go app imports a library with custom native code not in Expo Go. What is the standard solution?",
    "options": [
      "Switch the library import to a .web.js file",
      "Create a development build (expo-dev-client / prebuild + run) containing that native module",
      "Restart Metro with --reset-cache to inject native code",
      "Add the module to app.json plugins only"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go has a fixed native module set; a custom development client built with your dependencies includes the extra native code.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "accessibilityState={{disabled: true}} is set on a button. What changes for assistive tech users?",
    "options": [
      "The element is hidden from the screen",
      "The label is replaced with 'disabled' text visually",
      "The element is announced as dimmed/disabled and activation may be prevented by the component",
      "Focus order moves it to the end of the screen"
    ],
    "correctIndex": 2,
    "explanation": "accessibilityState communicates disabled semantics; good components also block the action while disabled.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "style={{flexDirection: 'row', gap: 8}} with three children. What spacing results?",
    "options": [
      "8 units of padding inside each child",
      "Children overlap by 8 units",
      "gap is ignored in React Native layout",
      "8 units of space between consecutive children along the row"
    ],
    "correctIndex": 3,
    "explanation": "gap inserts fixed space between flex items, replacing manual margins between siblings.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "<Text numberOfLines={2} ellipsizeMode=\"middle\">LongTitleHere</Text> overflows two lines. What appears?",
    "options": [
      "Truncated text with an ellipsis in the middle of the remaining content",
      "Text wrapping to unlimited lines",
      "Only the first line, no ellipsis",
      "The middle characters are deleted entirely"
    ],
    "correctIndex": 0,
    "explanation": "ellipsizeMode middle places the ellipsis in the center when truncating, preserving start and end of the string.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "An Image's remote uri returns 404. With no defaultSource, what does the user see?",
    "options": [
      "A broken-image icon like web browsers show",
      "An empty box with the styled size, and a possible network error logged",
      "The app crashes with a fatal error",
      "A placeholder from the bundle automatically"
    ],
    "correctIndex": 1,
    "explanation": "Failed remote images render blank in their frame; defaultSource is the way to show a bundled placeholder.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "alignItems: 'center' in a column container centers children along which axis?",
    "options": [
      "The vertical main axis",
      "Diagonally across the screen",
      "The horizontal cross axis, so children are centered left-to-right",
      "Both axes at once"
    ],
    "correctIndex": 2,
    "explanation": "In column layout the cross axis is horizontal, so alignItems center centers children horizontally.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "const s = StyleSheet.create({a: {opacity: 0.5}}); later s.a.opacity = 1. What happens to s.a?",
    "options": [
      "All components using s.a update to opacity 1",
      "The style is deregistered from the stylesheet",
      "A new stylesheet is created automatically",
      "The assignment is rejected in development because created styles are frozen/registered objects treated as immutable"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create returns registered, frozen style objects; mutate copies instead, for example spread into a new object.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "FlatList data changes from [a, b] to [b, a] with stable keys. What does FlatList do?",
    "options": [
      "It reorders the existing row components to match the new order without recreating them",
      "It remounts every row from scratch",
      "It appends the new order at the end",
      "It sorts back to the original order"
    ],
    "correctIndex": 0,
    "explanation": "Stable keys let React reuse row instances and move them, preserving per-row state across reordering.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "A stack screen sets options={{title: 'Home'}}. Where is that title used?",
    "options": [
      "As the app's bundle display name",
      "In the stack header bar for that screen, if a header is shown",
      "In AsyncStorage under key title",
      "As the key for the route"
    ],
    "correctIndex": 1,
    "explanation": "Screen options configure header appearance such as title, visibility, and colors per screen.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "const [a, setA] = useState(0); setA(a + 1); setA(a + 1); in one handler. Final a is what?",
    "options": [
      "2, because updates always accumulate",
      "An error for calling a setter twice",
      "1, because both calls read the same stale a from the current render",
      "0, because the second call cancels the first"
    ],
    "correctIndex": 2,
    "explanation": "Both updates compute from the rendered value a, so they set the same result; functional updates setA(prev => prev + 1) would give 2.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "A component calls useState inside an if (ready) block. ready flips between renders. What happens?",
    "options": [
      "It works fine as long as ready is boolean",
      "Only the missing hook is skipped safely",
      "The if block becomes the component body",
      "React throws a hooks order error because the hook count changed between renders"
    ],
    "correctIndex": 3,
    "explanation": "Conditional hooks corrupt the hook sequence React depends on, causing an invariant error.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "hitSlop={{top: 20, bottom: 20, left: 20, right: 20}} on a 24px icon button. Effective touch height is about what?",
    "options": [
      "64px, the 24px icon plus 20px expansion top and bottom",
      "24px, hitSlop only affects styling",
      "20px total height",
      "44px minimum enforced by the system exactly"
    ],
    "correctIndex": 0,
    "explanation": "hitSlop expands the tappable region beyond visual bounds in each direction, here adding 40px vertically.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which statement about View and div is most accurate?",
    "options": [
      "View renders as an HTML div in a webview",
      "View is the native layout container, but it has no native equivalent and renders no visible chrome by itself",
      "View is only for touch handling, not layout",
      "div and View are interchangeable in React Native imports"
    ],
    "correctIndex": 1,
    "explanation": "View is a platform-neutral container mapped to native layout views; unlike a web div it draws nothing unless styled.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Why does Text support nested Text but View does not accept raw text children?",
    "options": [
      "View forbids strings for performance only",
      "Nested Text is flattened into the parent at build time",
      "Text defines a native text layout that can compose styled spans, while View children must be components or elements",
      "Text children must be strings, View children must be components, by parser rule only"
    ],
    "correctIndex": 2,
    "explanation": "The native text system handles span styling and baselines; View layout expects element children, hence the invariant for bare strings.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What does the fadeDuration prop on Image control?",
    "options": [
      "How long the app icon fades on launch",
      "The duration of a GIF animation loop",
      "Autoplay duration for remote video",
      "How long the image cross-fades in after loading, in milliseconds"
    ],
    "correctIndex": 3,
    "explanation": "fadeDuration animates opacity from transparent to visible when an image finishes loading, softening pop-in.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What does alignSelf do on a single flex child?",
    "options": [
      "Overrides the parent's alignItems for that child only on the cross axis",
      "Aligns the child to the screen edges ignoring the parent",
      "Changes the child's flex direction",
      "Makes the child fill the main axis"
    ],
    "correctIndex": 0,
    "explanation": "alignSelf lets one item deviate from the container alignment, for example stretching or centering independently.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What does StyleSheet.flatten do?",
    "options": [
      "Removes all styles from a component",
      "Merges an array of styles into a single computed style object",
      "Converts styles to CSS text",
      "Sorts styles alphabetically"
    ],
    "correctIndex": 1,
    "explanation": "flatten resolves style arrays and registered styles into one plain object, useful for inspecting effective values.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What does ListHeaderComponent on FlatList render?",
    "options": [
      "A sticky header from the native navigation bar",
      "The first item assumed to be a header",
      "Content pinned above the items that scrolls with the list",
      "Footer content after the last item"
    ],
    "correctIndex": 2,
    "explanation": "ListHeaderComponent renders at the top of the scrollable content, commonly for titles or search fields above rows.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "In React Navigation, what is a navigator's state?",
    "options": [
      "The JavaScript heap snapshot of the app",
      "Native activity stack intents only",
      "The contents of AsyncStorage",
      "A serializable description of routes and params that can be persisted or driven programmatically"
    ],
    "correctIndex": 3,
    "explanation": "Navigation state models the current route tree as data, enabling deep linking, persistence, and testing, unlike ad-hoc screen globals.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Why should props be treated as read-only inside a child?",
    "options": [
      "Mutating them breaks unidirectional flow and the parent's single source of truth",
      "Props objects are frozen by the runtime always",
      "Children receive copies, so mutations are lost anyway in all cases",
      "React forbids it with a compile error"
    ],
    "correctIndex": 0,
    "explanation": "Props are inputs owned by the parent; changes belong in the parent via callbacks and state updates.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What value does useRef return across renders?",
    "options": [
      "A new object each render",
      "The same mutable object {current} for the lifetime of the component mount",
      "The rendered DOM node directly",
      "A setter plus value pair"
    ],
    "correctIndex": 1,
    "explanation": "useRef creates a stable box whose current you can mutate without triggering re-renders, unlike state.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What does returnKeyType on TextInput affect?",
    "options": [
      "Whether Enter submits a form automatically",
      "The hardware Enter key mapping only",
      "The label on the keyboard return key, such as done, go, or search",
      "Password visibility toggling"
    ],
    "correctIndex": 2,
    "explanation": "returnKeyType chooses the return key caption and can hint expected behaviour such as searching or sending.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What is the responder system in React Native touch handling?",
    "options": [
      "A remote server deciding tap winners",
      "The Android activity lifecycle",
      "A CSS pointer-events implementation",
      "A negotiation where the deepest touchable claims the gesture and parent views can capture or release it"
    ],
    "correctIndex": 3,
    "explanation": "Touchables negotiate responder status through onStartShouldSetResponder and capture/bubble callbacks to decide who handles a gesture.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What does useNativeDriver: true do in an Animated.timing call?",
    "options": [
      "Runs the animation on the native UI thread for smoother frames, limited to transform and opacity",
      "Enables JavaScript debuggers during animation",
      "Compiles the animation to native machine code",
      "Disables the animation on Android"
    ],
    "correctIndex": 0,
    "explanation": "Native-driven animations avoid the JS bridge per frame, but only non-layout properties like transform and opacity qualify.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does AbortController help with in fetch calls?",
    "options": [
      "Retrying failed requests automatically",
      "Cancelling an in-flight request, for example when a component unmounts or a new search starts",
      "Caching responses to disk",
      "Parsing XML responses"
    ],
    "correctIndex": 1,
    "explanation": "Passing a signal to fetch lets you abort pending requests, preventing stale results and work after unmount.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "When is AsyncStorage cleared by multiRemove or clear in practice?",
    "options": [
      "multiRemove deletes one key, clear deletes the app binary",
      "They only affect in-memory cache",
      "Both remove stored keys from device persistence; clear removes all keys for the app",
      "They require root permission on Android"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage offers bulk helpers: multiRemove deletes given keys and clear wipes the whole store.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does Platform.Version return?",
    "options": [
      "Always the React Native version",
      "The device battery percentage",
      "The OS build in all cases as a string",
      "On iOS a version string like 17.2, on Android an API level number"
    ],
    "correctIndex": 3,
    "explanation": "Platform.Version differs by OS: iOS exposes the OS version string, Android the SDK API integer.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What does Codegen generate for a TurboModule spec?",
    "options": [
      "Native interface code and registration so JS calls are type-checked against native implementations",
      "A Gradle build script only",
      "CSS for native views",
      "The JavaScript bundle entry file"
    ],
    "correctIndex": 0,
    "explanation": "Codegen transforms the typed spec into platform-specific glue code for both iOS and Android.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Why is avoiding inline functions in list rows a common optimization?",
    "options": [
      "Inline functions cannot access item data",
      "Fresh closures per render change props of memoized rows and cause extra row re-renders during scroll",
      "They are unsupported in FlatList renderItem",
      "They force synchronous layout"
    ],
    "correctIndex": 1,
    "explanation": "Stable callbacks via useCallback keep row props equal so memoization actually skips work.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does shaking the device or pressing the Dev Menu shortcut open in development?",
    "options": [
      "The app settings screen",
      "The OS accessibility menu",
      "The in-app developer menu with options like Reload, DevTools, and Perf Monitor",
      "A payment debug sheet"
    ],
    "correctIndex": 2,
    "explanation": "The Dev Menu is the hub for reload, inspector, and performance tooling while developing.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What is EAS in the Expo ecosystem?",
    "options": [
      "A JavaScript bundler replacement",
      "An emulator for Android only",
      "Expo's device farm test runner only",
      "Expo Application Services: cloud builds, updates, and submission tooling for native binaries"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build and related services compile and distribute native apps without local Xcode or Gradle setups.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Which prop hides a decorative element from screen readers?",
    "options": [
      "importantForAccessibility=\"no-hide-descendants\" or accessible={false} on the element",
      "visibility=\"hidden\" removes it from layout",
      "opacity={0} hides it from assistive tech",
      "It control props only work in lists"
    ],
    "correctIndex": 0,
    "explanation": "Accessibility props control focus and announcement independently of visual opacity; importantForAccessibility no-hide-descendants excludes a subtree.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "How does a View know to become scrollable?",
    "options": [
      "View scrolls automatically when children overflow",
      "It does not; scrolling needs a ScrollView, FlatList, or similar scrollable container wrapping content",
      "Setting overflow: 'scroll' enables scrolling",
      "Views scroll if flex children exceed bounds"
    ],
    "correctIndex": 1,
    "explanation": "Plain View lays out fixed content; overflow is clipped, so scrolling containers must be explicit components.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What style inheritance applies to nested Text regarding fontFamily?",
    "options": [
      "Nested Text resets all styles to platform defaults",
      "Outer Text styles never cascade to children",
      "Nested Text inherits font properties from the outer Text unless overridden",
      "Only color inherits, fonts do not"
    ],
    "correctIndex": 2,
    "explanation": "Text styling cascades: font family, size default, color, and weight flow into nested spans unless replaced.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What happens to aspect ratio when an Image style sets width 100, height 50 and resizeMode stretch?",
    "options": [
      "The image keeps its ratio with letterbox space",
      "Only width is honoured, height auto-adjusts",
      "The image is cropped from the center",
      "The image is distorted to fill 100x50 exactly"
    ],
    "correctIndex": 3,
    "explanation": "stretch ignores aspect ratio and fills the frame, unlike contain or cover.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "flexWrap: 'wrap' on a row container does what when items overflow?",
    "options": [
      "Extra items move to a new line below instead of overflowing",
      "Items shrink proportionally to fit one line",
      "Items are clipped and unreachable",
      "The container scrolls horizontally"
    ],
    "correctIndex": 0,
    "explanation": "wrap breaks flex lines, stacking overflow items on subsequent lines, governed by alignContent for spacing between lines.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Why are StyleSheet object keys validated at creation in development?",
    "options": [
      "Validation generates native shadow nodes faster",
      "Misspelled properties are reported early instead of being silently ignored at runtime",
      "It enforces alphabetical ordering",
      "CSS does not allow unknown properties"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create checks property names against known React Native styles, catching typos like colour vs color early.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What does initialNumToRender control on FlatList?",
    "options": [
      "The total items allowed in the list",
      "Items per row in a grid",
      "How many items render in the first window before incremental rendering batches more",
      "How many lists may exist per screen"
    ],
    "correctIndex": 2,
    "explanation": "initialNumToRender balances first-paint completeness against startup cost for long lists.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Deep linking in React Navigation depends on which mapping?",
    "options": [
      "AsyncStorage entries per user",
      "Native intent filters on Android only, never iOS",
      "Manual parsing inside every screen component",
      "A linking config that maps URL prefixes and paths to screens and params"
    ],
    "correctIndex": 3,
    "explanation": "The linking configuration translates incoming URLs into navigation state and vice versa.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Where should derived data like filteredItems usually live?",
    "options": [
      "Computed during render from props and state, not duplicated into separate state",
      "Copied into useState and kept in sync by effects",
      "Stored in a ref and mutated imperatively",
      "Persisted to storage on each keystroke"
    ],
    "correctIndex": 0,
    "explanation": "Deriving during render avoids stale duplicated state; state should hold source inputs, not their transformations.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "When does useMemo recompute its value?",
    "options": [
      "On every render regardless of deps",
      "When one of its dependencies changes, otherwise it returns the cached value",
      "Only on mount",
      "When the component receives any new props"
    ],
    "correctIndex": 1,
    "explanation": "useMemo caches by dependency comparison, recomputing only when deps differ from the previous render.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "What does secureTextEntry do on TextInput?",
    "options": [
      "Encrypts the value before storing it in state",
      "Prevents the keyboard from appearing",
      "Masks typed characters with bullets or dots",
      "Disables copy and paste globally"
    ],
    "correctIndex": 2,
    "explanation": "secureTextEntry only changes display masking; the underlying string in state remains plain text.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "What is PanResponder commonly used for in core React Native?",
    "options": [
      "Replacing all button onPress handlers",
      "Handling keyboard input",
      "Animating list scroll physics",
      "Building custom drag and pan gestures by claiming responder status and tracking touch movement"
    ],
    "correctIndex": 3,
    "explanation": "PanResponder implements the responder callbacks to track touches, enabling drag, swipe, and custom gesture logic.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What does Animated.spring do differently from Animated.timing with easing?",
    "options": [
      "It integrates velocity physics, so it can overshoot and settle at the target naturally",
      "It requires a repeated loop to move at all",
      "It always finishes in exactly 300 ms",
      "It cannot animate opacity"
    ],
    "correctIndex": 0,
    "explanation": "Spring animations model tension, friction, and velocity, producing organic motion rather than fixed-duration interpolation.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Why do many apps wrap fetch in a custom hook with useEffect cleanup?",
    "options": [
      "To make fetch synchronous",
      "To abort or ignore stale responses when dependencies change or the component unmounts",
      "To bypass CORS on native",
      "To cache responses in AsyncStorage automatically"
    ],
    "correctIndex": 1,
    "explanation": "Cleanup guards against setting state after unmount and against slow earlier requests overwriting newer results.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does AsyncStorage.multiGet(keys) return?",
    "options": [
      "Only values for existing keys concatenated",
      "A plain object mapping keys to values",
      "An array of [key, value] pairs that are not null-filtered for you",
      "An error if any key is missing"
    ],
    "correctIndex": 2,
    "explanation": "multiGet resolves with key-value tuples including null values for missing keys, mirroring batch reads.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which import resolves the same module name differently per platform?",
    "options": [
      "Node package.json main fields in the app",
      "CSS media queries",
      "AndroidManifest entries",
      "Metro platform extensions such as Button.ios.js versus Button.android.js"
    ],
    "correctIndex": 3,
    "explanation": "Metro's resolver prefers platform-suffixed files, enabling per-platform module implementations behind one import.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What is JSI in the New Architecture?",
    "options": [
      "JavaScript Interface: direct C++ bindings letting JS call native code synchronously without the serialized bridge",
      "A JSON serialization format",
      "A JavaScript package manager",
      "A native view renderer component"
    ],
    "correctIndex": 0,
    "explanation": "JSI gives the JS runtime typed, direct access to native objects, enabling TurboModules and Fabric to avoid bridge overhead.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Why can layout thrash happen when measuring and then setting state in a scroll handler?",
    "options": [
      "Scroll handlers always run on the native thread",
      "Alternating measure and mutate forces synchronous layout and re-render cycles, dropping frames",
      "State updates during scroll are disabled",
      "Measuring triggers a network request"
    ],
    "correctIndex": 1,
    "explanation": "Repeated layout reads and writes in tight loops are a classic jank source; batch or use native-driven values instead.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "What is Fast Refresh in React Native development?",
    "options": [
      "It compiles native code faster",
      "It refreshes only images",
      "It preserves component state while updating changed files, falling back to full reload when state would break",
      "It syncs code to production servers"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh hot-swaps edited modules and attempts to keep state, making iteration much faster than full reloads.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "What does app.json in an Expo project primarily configure?",
    "options": [
      "JavaScript bundle tree-shaking",
      "Gradle dependency versions directly",
      "Native module spec files",
      "App metadata and build settings such as name, icon, splash, and plugin configuration"
    ],
    "correctIndex": 3,
    "explanation": "app.json is the declarative config that prebuild and EAS consume to generate and build native projects.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What does accessible={false} on a parent do to its children for screen readers?",
    "options": [
      "Groups children into one accessible element or removes separate focus in some configurations",
      "Makes children invisible on screen",
      "Deletes the children from the tree",
      "Forces children to be buttons"
    ],
    "correctIndex": 0,
    "explanation": "accessible controls focus grouping: a View with accessible true becomes one focusable unit combining descendant labels.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which component should wrap screen content for keyboard-avoiding behaviour on inputs?",
    "options": [
      "A plain View never needs adjustment",
      "KeyboardAvoidingView, or platform scrolling containers that account for the keyboard",
      "Only Modal handles keyboards",
      "TextInput alone dismisses the keyboard"
    ],
    "correctIndex": 1,
    "explanation": "KeyboardAvoidingView shifts or pads content so inputs are not hidden behind the software keyboard.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": " selectable={true} on Text enables what?",
    "options": [
      "Touch handling for nested buttons",
      "Automatic translation of the text",
      "Long-press selection and copying of the text by the user",
      "Spell checking by default"
    ],
    "correctIndex": 2,
    "explanation": "selectable lets users select and copy text, handy for codes and messages, at the cost of also capturing some touches.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": " objectFit behaviour on web versus resizeMode on native Image: what is resizeMode analogous to?",
    "options": [
      "CSS background-size only",
      "Video playback fit",
      "SVG preserveAspectRatio for vector paths with different defaults",
      "CSS object-fit for images"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode covers cover, contain, stretch, repeat, and center like object-fit, and is the native Image equivalent.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "alignContent matters only when flexWrap is wrap because it controls what?",
    "options": [
      "How extra space is distributed between wrapped lines on the cross axis",
      "Item order within each line",
      "Text alignment inside items",
      "Whether wrapping is enabled"
    ],
    "correctIndex": 0,
    "explanation": "alignContent distributes leftover cross-axis space among flex lines when wrapping creates multiple lines.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Passing a registered style plus an inline override: style={[styles.card, {marginTop: 8}]}. Which margin wins?",
    "options": [
      "The StyleSheet value, because registered styles outrank inline",
      "8 from the inline object, because later entries override earlier ones",
      "Both margins are added together",
      "An error for mixing style sources"
    ],
    "correctIndex": 1,
    "explanation": "Flattening order decides: inline entries after registered ones take precedence per property.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What does removeClippedSubviews do on Android lists?",
    "options": [
      "Clips list headers to the screen",
      "Removes items whose data is null",
      "Unmounts off-screen row views to save memory, trading a bit of blank-flash risk",
      "Disables scrolling outside the list bounds"
    ],
    "correctIndex": 2,
    "explanation": "On Android, detaching clipped subviews reduces memory for long lists but can show brief blanks during fast scrolls.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "React Navigation's NavigationContainer is required because it does what?",
    "options": [
      "Renders the status bar",
      "Stores routes in AsyncStorage automatically",
      "Provides the JavaScript bundle entry",
      "Hosts navigation state, theme, and linking so navigators can render and respond to actions"
    ],
    "correctIndex": 3,
    "explanation": "NavigationContainer is the root that owns navigation context and state for everything inside it.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "A prop drilling problem grows deep. The idiomatic React remedy without a library is what?",
    "options": [
      "Context to provide shared values down the tree",
      "Mutating a global variable from leaf components",
      "Storing everything in AsyncStorage",
      "Passing props through navigation params only"
    ],
    "correctIndex": 0,
    "explanation": "Context lets ancestors provide values that distant descendants consume without intermediate prop forwarding.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "useReducer suits which kind of state logic better than several useState calls?",
    "options": [
      "Single boolean toggles only",
      "Complex transitions where next state depends on an action type and payload",
      "Storing DOM refs",
      "Replacing props entirely"
    ],
    "correctIndex": 1,
    "explanation": "A reducer centralizes dispatch-based transitions, making multi-field updates predictable in one place.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "autoCapitalize=\"none\" on an email TextInput prevents what?",
    "options": [
      "All autocorrect behaviour",
      "The keyboard from opening",
      "Automatic capitalization of the first letter and after periods",
      "Password managers from filling the field"
    ],
    "correctIndex": 2,
    "explanation": "autoCapitalize controls sentence-style capitalization hints, important for emails, codes, and usernames.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What renders visibly for this code?\n\n```\n<View style={{backgroundColor: 'yellow', width: 50, height: 50}} />\n```",
    "options": [
      "Nothing, because View has no children",
      "A white rectangle, because backgrounds need Text",
      "A yellow circle by default",
      "A yellow 50x50 square, because View paints its background"
    ],
    "correctIndex": 3,
    "explanation": "View draws its style box including backgroundColor even without children.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "style={{fontWeight: 'bold'}} is set on outer Text, inner span has no weight. What renders?",
    "options": [
      "The inner span inherits bold from the outer Text",
      "The inner span renders light by default",
      "Only the outer plain parts are bold",
      "An error because weight cannot cascade"
    ],
    "correctIndex": 0,
    "explanation": "Font weight is among the inherited text styles in nested Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "resizeMode=\"cover\" on a wide photo in a square frame. What happens to the photo?",
    "options": [
      "Letterbox bars appear top and bottom",
      "It fills the square and crops the left and right edges",
      "The photo distorts to square",
      "The photo shrinks to native size centered"
    ],
    "correctIndex": 1,
    "explanation": "cover scales until both dimensions are covered, cropping overflow.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Row container, children widths 50 and 50, justifyContent 'center'. Container width 200. Where is the first child?",
    "options": [
      "At x=0 flush left",
      "At x=150 flush right",
      "Starting at x=50, because the 100 total width is centered with 50 free on each side",
      "On a second line below"
    ],
    "correctIndex": 2,
    "explanation": "Centering distributes free main-axis space equally to both ends.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "styles = {box: {padding: 10}}; style={[styles.box, {padding: 4}]}. Effective padding?",
    "options": [
      "10, registered styles always win",
      "14, values add together",
      "An error for duplicate padding keys",
      "4, the later inline value overrides the stylesheet value"
    ],
    "correctIndex": 3,
    "explanation": "Array flattening is last-wins per property.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "FlatList has 10,000 items and windowSize small. During fast scroll, rows may appear blank briefly. Why?",
    "options": [
      "Off-window rows are unmounted and re-render as they approach; fast movement outpaces rendering",
      "The data was deleted from memory",
      "Images block the JS thread permanently",
      "FlatList intentionally shows blanks every ten items"
    ],
    "correctIndex": 0,
    "explanation": "Virtualization trades instant availability of far rows for memory savings; tuning windowSize and initialNumToRender reduces blanks.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "navigation.push('Details') is called while already on Details. What happens?",
    "options": [
      "Nothing, because the route already exists",
      "A second Details screen is pushed onto the stack with fresh params/state",
      "It pops back to the first Details",
      "It switches to a tab named Details"
    ],
    "correctIndex": 1,
    "explanation": "push always adds a new instance, unlike navigate which pops back if the screen exists in the stack.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Parent state count=5 passes value={count} to Child. Child renders props.value but never mutates it. Parent sets count=6. What does Child show?",
    "options": [
      "5 forever, because props are snapshots from mount",
      "An error because props changed",
      "6 on the next render, because props update with the parent state",
      "Whatever Child stored in its own state copy, ignoring props"
    ],
    "correctIndex": 2,
    "explanation": "Props flow down each render; unless the child copies to state, it reflects the new prop.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "useEffect(() => { const id = setTimeout(tick, 1000); return () => clearTimeout(id); }, []). On unmount after 500ms, what happens to tick?",
    "options": [
      "It fires immediately on unmount",
      "It fires once more after unmount",
      "Timers cannot be cleaned up in effects",
      "It never fires, because cleanup clears the pending timeout"
    ],
    "correctIndex": 3,
    "explanation": "Cleanup runs on unmount, cancelling the pending timer before it can fire.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "user types then erases all text in <TextInput value={name} onChangeText={setName} />. placeholder 'Name' shows again when?",
    "options": [
      "Whenever name is empty string, because the controlled value is ''",
      "Only after submit",
      "Never, placeholders show only on first mount",
      "When the field loses focus regardless of value"
    ],
    "correctIndex": 0,
    "explanation": "Placeholder renders when the controlled value is empty, which typing and erasing controls via state.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "A Pressable inside a ScrollView: tapping it scrolls the list instead of pressing. Likely cause?",
    "options": [
      "Pressable cannot work inside ScrollView",
      "The scroll gesture won responder negotiation; the pressable needs proper touch handling or delayPressIn tuning",
      "ScrollView disables all children touchables",
      "The style lacked flex: 1"
    ],
    "correctIndex": 1,
    "explanation": "Vertical scroll gestures can capture touches; Pressable still receives taps when the gesture resolves as a tap, but long drags become scrolls.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Animated.timing(v, {toValue: 10, duration: 1000, useNativeDriver: true}) animating layout height. What problem arises?",
    "options": [
      "The animation runs twice as fast",
      "It requires a spring instead",
      "Native driver does not support layout properties, so it warns/fails; use transform or opacity instead",
      "Duration is ignored on the native driver"
    ],
    "correctIndex": 2,
    "explanation": "Only transform and opacity can be native-driven; layout props need JS-driven updates or a different approach.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "const r = await fetch(url, {headers: {'Accept': 'application/json'}}); The server returns 401. fetch behavior?",
    "options": [
      "Rejects with an exception automatically",
      "Retries once with credentials",
      "Returns undefined",
      "Resolves with r.ok false and r.status 401; the body still needs reading"
    ],
    "correctIndex": 3,
    "explanation": "HTTP error statuses resolve normally; handling 401 is application logic by checking ok/status.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "await AsyncStorage.setItem('user', JSON.stringify({id: 3})); then getItem returns what type?",
    "options": [
      "A string like '{\"id\":3}' that must be JSON.parsed",
      "An object {id: 3} automatically",
      "A number 3",
      "null until the app restarts"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage stores only strings; structured values round-trip through stringify and parse.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Platform.OS is 'android' and style has marginTop: Platform.OS === 'ios' ? 20 : 8. Effective marginTop?",
    "options": [
      "20, because iOS is checked first",
      "8, the Android branch of the ternary",
      "0, platform styles are ignored",
      "An error because Platform must be imported differently"
    ],
    "correctIndex": 1,
    "explanation": "The ternary evaluates the current OS value, selecting 8 on Android.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "TurboModuleRegistry.get('Storage') returns undefined at startup in the New Architecture. Likely explanation?",
    "options": [
      "TurboModules never load lazily",
      "get always returns the spec file",
      "The module is lazily loaded on first request and not registered, or the spec name/package linking is missing",
      "Undefined means the JS bundle failed to parse"
    ],
    "correctIndex": 2,
    "explanation": "TurboModules load lazily by name via the registry; an unregistered or unlinked name yields null/undefined and a linking warning.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "A list row component receives item object recreated as {...item} each render. Memoized row re-renders anyway. Why?",
    "options": [
      "Memo compares deep equality and ignores identity",
      "FlatList clones items automatically",
      "Rows cannot be memoized",
      "New object identity each render fails shallow prop comparison"
    ],
    "correctIndex": 3,
    "explanation": "React.memo uses shallow comparison; spreading into a new object per render defeats it unless the parent memoizes item references.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "console.warn('x') appears in LogBox as a yellow banner. Tapping it does what?",
    "options": [
      "Opens the full warning details stack in LogBox",
      "Crashes the app intentionally",
      "Dismisses all future warnings permanently",
      "Opens the OS settings"
    ],
    "correctIndex": 0,
    "explanation": "LogBox groups warnings with counts and expands details for inspection during development.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "expo start serves the dev server. The phone Expo Go shows a QR code URL. Scanning connects to what?",
    "options": [
      "A compiled native binary download",
      "The Metro bundler serving your JS bundle to Expo Go over the network",
      "The App Store listing",
      "A remote desktop session"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go loads JS from Metro; native code is the fixed Expo Go binary, which is why custom native modules need a dev build.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "A Touchable has no accessible label and wraps only an Image with accessibilityLabel='Settings gear'. Screen reader announces what?",
    "options": [
      "Nothing, because touchables need their own label",
      "The file path of the image",
      "The image label 'Settings gear', inherited through the touchable subtree",
      "'button, unlabeled' always"
    ],
    "correctIndex": 2,
    "explanation": "Accessible labels can come from descendants, including images, though explicit labels on the touchable are clearer.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "View style={{position: 'absolute', right: 0, top: 0}} inside a relative parent. Where does it sit?",
    "options": [
      "Centered in the parent",
      "Below the parent content",
      "Fixed to the device screen regardless of parent",
      "Pinned to the top-right corner of the parent, removed from normal flow"
    ],
    "correctIndex": 3,
    "explanation": "Absolute positioning removes the element from flow and anchors it to the nearest positioned ancestor's padding box.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "<Text>{\"Line1\"} {\"Line2\"}</Text> renders as what?",
    "options": [
      "'Line1 Line2' on one flowing text layout",
      "Two separate views stacked vertically",
      "An error for multiple expressions",
      "Only Line2, because the last expression wins"
    ],
    "correctIndex": 0,
    "explanation": "All children concatenate within the single Text layout.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Image source is a data URI string. Compared with require, data URIs are mainly useful for?",
    "options": [
      "Large photographs for performance",
      "Small inline/generated images without bundling asset files",
      "Images that must reuse OS image cache by file path",
      "Avoiding any network or decode cost"
    ],
    "correctIndex": 1,
    "explanation": "Data URIs embed bytes in JS, convenient for tiny or generated assets but wasteful for large photos.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Column container height 300, children heights 50, 50, and flex: 1. Third child height?",
    "options": [
      "50, flex only affects width in column",
      "300, it fills the whole container",
      "200, it absorbs the remaining main-axis space",
      "Depends on alignItems only"
    ],
    "correctIndex": 2,
    "explanation": "Free space is 300-100=200, assigned to the sole flexible child.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "style={[cond && styles.on, styles.base]} with cond true. Effective styles?",
    "options": [
      "Only base, because arrays keep one entry",
      "An error mixing conditional styles",
      "Styles merge by summing numeric values",
      "base applied after on, so base wins conflicts, both non-conflicting props present"
    ],
    "correctIndex": 3,
    "explanation": "Flattening includes both entries in order when cond is true.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "keyExtractor returns index.toString() and a new item is prepended. Existing rows' local state now attaches to what?",
    "options": [
      "State sticks to positions, so row state appears on the wrong items after prepend",
      "State correctly follows each item automatically",
      "All row state resets safely",
      "FlatList regenerates keys by id internally"
    ],
    "correctIndex": 0,
    "explanation": "Index keys identity-bind to position; prepending shifts items into the wrong row instances and their state.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "navigate('Home') from a pushed Details screen. What happens to Details?",
    "options": [
      "A second Home is pushed on top of Details",
      "Navigation pops back to the existing Home screen, discarding Details above it",
      "Details remains visible under a transparent Home",
      "An error because Home already exists"
    ],
    "correctIndex": 1,
    "explanation": "navigate reuses an existing route in the stack by popping to it, unlike push.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Child copies props.value into useState(props.value) once. Parent later changes value. Child shows what?",
    "options": [
      "The new prop immediately",
      "An error for copying props to state",
      "The stale initial value, because useState initial value runs only on mount",
      "Both values alternating each render"
    ],
    "correctIndex": 2,
    "explanation": "useState captures the initial prop only; syncing later requires effect or key resets, usually by deriving instead.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "useEffect with [count] logs count. setCount called twice in one batch to 1 then 2. Effect log lines?",
    "options": [
      "Two runs, one per setter call",
      "No run, because updates were batched away",
      "Runs during render before commit",
      "One effect run after the batched render with count 2"
    ],
    "correctIndex": 3,
    "explanation": "React batches updates in an event, committing once, so effects observe the final committed value.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "onSubmitEditing fires on TextInput when?",
    "options": [
      "When the keyboard return key is pressed while the input is focused",
      "On every keystroke",
      "When the field loses focus",
      "Only if returnKeyType is done"
    ],
    "correctIndex": 0,
    "explanation": "Submit editing is tied to the return key action, useful for advancing focus or submitting search.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Pressable disabled={true} still has onPress defined. Tapping does what?",
    "options": [
      "onPress fires but without style change",
      "Nothing; disabled suppresses responds and interaction, often with reduced styling",
      "The parent receives the touch instead always",
      "It shows a loading spinner"
    ],
    "correctIndex": 1,
    "explanation": "Disabled prevents the press handler and signals non-interactive state to accessibility.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Animated.loop(Animated.timing(v, {toValue: 1, duration: 500})).start() with v starting 0. After finishing, v does what?",
    "options": [
      "Stays at 1 permanently",
      "Jumps to duration value",
      "Resets to 0 and repeats endlessly until stopped",
      "Errors because loop needs a spring"
    ],
    "correctIndex": 2,
    "explanation": "loop restarts the wrapped animation indefinitely, resetting animated values each iteration unless configured otherwise.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "fetch(url, {method: 'POST', body: JSON.stringify({a: 1})}) without Content-Type in React Native. Modern fetch sets what for a string body?",
    "options": [
      "application/json automatically for any string body",
      "No header is sent, servers infer JSON",
      "multipart/form-data",
      "text/plain;charset=UTF-8 by default, which some APIs reject, so set application/json explicitly"
    ],
    "correctIndex": 3,
    "explanation": "React Native fetch defaults string bodies to text/plain; JSON APIs usually require an explicit Content-Type header.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "setItem('k','v1') then setItem('k','v2') before any getItem. getItem('k') returns?",
    "options": [
      "'v2', the latest write for the key wins",
      "'v1', first write wins",
      "A concatenation 'v1v2'",
      "null because concurrent writes conflict"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage is a key-value map; the last completed write for a key determines reads.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "import Widget from './Widget' with Widget.ios.js and Widget.android.js present. On Android Metro loads which?",
    "options": [
      "Widget.ios.js because iOS is default",
      "Widget.android.js, the Android-specific resolution",
      "Both files merged at runtime",
      "An ambiguity error requiring explicit paths"
    ],
    "correctIndex": 1,
    "explanation": "Platform extensions resolve deterministically per target platform without an error.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "A Fabric component receives a prop update from JS. Fabric advantage over the legacy renderer here is what?",
    "options": [
      "Props are stored in AsyncStorage",
      "It eliminates the need for native view code",
      "It can apply updates synchronously on the native side without the async bridge round-trip per update",
      "Updates bypass React state entirely"
    ],
    "correctIndex": 2,
    "explanation": "Fabric integrates with the C++ layer via JSI, enabling finer-grained synchronous native updates.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "getItemLayout is supplied to FlatList. What does it improve?",
    "options": [
      "Image loading speed",
      "Key generation",
      "Network caching",
      "Scroll-to-index calculations for fixed-height rows without measuring them"
    ],
    "correctIndex": 3,
    "explanation": "getItemLayout lets FlatList compute offsets instantly for uniform rows instead of measuring each one.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Pressing j in the terminal running Metro opens what in modern React Native?",
    "options": [
      "React Native DevTools, the built-in debugger UI",
      "Android Studio profiler",
      "Xcode instruments",
      "The OS file manager"
    ],
    "correctIndex": 0,
    "explanation": "The j shortcut launches DevTools connected to the app runtime.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "eas build --platform ios produces what?",
    "options": [
      "A JS bundle only",
      "A compiled native iOS binary built on Expo's cloud infrastructure",
      "An Android APK for iOS platform",
      "A web deployment"
    ],
    "correctIndex": 1,
    "explanation": "EAS Build compiles native binaries in the cloud using your app config and credentials.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "accessibilityHint='Opens settings' with label 'Gear'. Screen reader conveys what?",
    "options": [
      "A tooltip shown visually on hover",
      "The element's testID",
      "The control purpose plus how activating it behaves",
      "Subtitle text for videos"
    ],
    "correctIndex": 2,
    "explanation": "Hints append guidance about the action outcome after the label and role.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "A View contains only an absolutely positioned child with no size. The parent's height is what?",
    "options": [
      "Equal to child height automatically",
      "Full screen height",
      "Determined by alignItems stretch",
      "Zero height from that child, because absolute children do not contribute to parent sizing"
    ],
    "correctIndex": 3,
    "explanation": "Out-of-flow children do not affect intrinsic parent size.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "allowFontScaling={false} on Text does what to system font size changes?",
    "options": [
      "Prevents the text from scaling with the user's accessibility font-size setting",
      "Disables pinch zoom on the text",
      "Locks rotation of the text",
      "Forces a minimum font size"
    ],
    "correctIndex": 0,
    "explanation": "allowFontScaling opts out of dynamic type scaling for that text, a deliberate tradeoff for fixed layouts.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Image style sets width/height but source has not loaded. Layout behaviour?",
    "options": [
      "The frame collapses until load completes",
      "The styled frame occupies space immediately, avoiding layout shift when it arrives",
      "The parent grows infinitely",
      "A spinner replaces layout automatically"
    ],
    "correctIndex": 1,
    "explanation": "Explicit dimensions reserve space, preventing content jump when remote images resolve.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "flexDirection 'row-reverse' with children A then B. Visual order left to right?",
    "options": [
      "A then B unchanged",
      "A on top of B",
      "B then A, reversed along the main axis",
      "Children stack vertically reversed"
    ],
    "correctIndex": 2,
    "explanation": "Reverse directions lay items from the end edge, flipping visual order while keeping DOM order.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "{...styles.base, opacity: 0.5} spread into inline style. Why might this be used?",
    "options": [
      "To register a new stylesheet at runtime",
      "It converts the style to CSS",
      "Spread is required for StyleSheet.create",
      "To override one property of a registered style while keeping the rest"
    ],
    "correctIndex": 3,
    "explanation": "Spreading copies registered values into a fresh object so a single property can be adjusted, though array syntax is usually simpler.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "ListFooterComponent renders after the last item. Scrolling to the very end shows it when?",
    "options": [
      "At the bottom of the scrollable content after the final row",
      "Pinned to the screen bottom always",
      "Only when the list is empty",
      "Before the header during overscroll only"
    ],
    "correctIndex": 0,
    "explanation": "Footer components are part of content flow at the end, not fixed chrome.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "setOptions({headerShown: false}) on a screen does what?",
    "options": [
      "Unregisters the screen from the navigator",
      "Hides that screen's navigation header bar",
      "Hides the status bar globally",
      "Removes the screen from history"
    ],
    "correctIndex": 1,
    "explanation": "Per-screen options control header visibility for that route only.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "const [list, setList] = useState([]); setList([...list, x]) twice quickly in same handler. Result?",
    "options": [
      "Two x entries guaranteed",
      "A mutated original array",
      "Only one x appended effectively, because both spreads read the same stale list",
      "An error for spreading state"
    ],
    "correctIndex": 2,
    "explanation": "Stale closure values again: both compute from the list at render time; functional update setList(prev => [...prev, x]) appends both.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "useRef(0).current += 1 during render, then reading it in same render. Is this idiomatic?",
    "options": [
      "It is the recommended counter pattern",
      "Refs update state automatically",
      "React forbids reading current during render",
      "It mutates during render and can double-apply in StrictMode double rendering; update refs in handlers/effects instead"
    ],
    "correctIndex": 3,
    "explanation": "Ref mutation during render is discouraged because renders may be discarded or repeated; mutate in events or effects.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Several TextInputs should chain focus on return. The usual mechanism is?",
    "options": [
      "Ref focus() calls from onSubmitEditing moving to the next field",
      "tabIndex attributes like web forms",
      "Navigation params per keystroke",
      "AsyncStorage focus keys"
    ],
    "correctIndex": 0,
    "explanation": "Imperative ref focus moves between fields on return, the native pattern without web tab order.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What makes FlatList preferable to mapping inside ScrollView for image carousels?",
    "options": [
      "It downloads images in parallel automatically",
      "It windows off-screen slides instead of mounting every image at once",
      "ScrollView cannot be horizontal",
      "It stores images in AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Virtualization matters most with heavy rows like images, where mounting all is costly.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Why does React Native warn about stray text whitespace inside View in JSX?",
    "options": [
      "Whitespace is rendered literally in all cases",
      "JSX whitespace becomes invisible Text automatically",
      "Whitespace-only text nodes can still be strings outside Text and trigger invariants in some layouts",
      "It only affects web builds"
    ],
    "correctIndex": 2,
    "explanation": "Bare strings, even whitespace from formatting in some configurations, belong inside Text to be safe.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What does blurRadius do on a React Native Image?",
    "options": [
      "Sets focus for camera capture",
      "Reduces image file size",
      "Blurs other UI behind the image",
      "Blurs the rendered image by the given radius"
    ],
    "correctIndex": 3,
    "explanation": "blurRadius applies a blur filter to the image itself while rendering.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What units do most layout styles use in React Native?",
    "options": [
      "Density-independent points or dp-like units, not physical pixels",
      "CSS pixels tied to device screen DPI 1:1",
      "Inches",
      "Percentages of the screen only"
    ],
    "correctIndex": 0,
    "explanation": "Layout numbers are in density-independent units scaled by the platform, so 44 means a comfortable 44pt touch target.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Why prefer StyleSheet.create for frequently rendered list rows?",
    "options": [
      "It writes styles to a CSS file",
      "Stable registered style references avoid new object identities and enable native-side style reuse",
      "It disables Flexbox",
      "It automatically memoizes components"
    ],
    "correctIndex": 1,
    "explanation": "Registered styles are created once, keeping row props shallow-equal and enabling efficient reuse.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What does inverted do on FlatList?",
    "options": [
      "Sorts data descending alphabetically",
      "Inverts item colors",
      "Renders items in reverse visual order starting from the bottom, common for chat",
      "Flips the list horizontally"
    ],
    "correctIndex": 2,
    "explanation": "inverted reverses presentation and initial scroll position, ideal for message threads anchored at the bottom.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Why separate a root navigator into stack and tab navigators in larger apps?",
    "options": [
      "It removes the need for NavigationContainer",
      "Tabs replace state management",
      "Stacks cannot contain lists",
      "Tabs handle top-level sections while stacks manage drill-in flows inside each tab"
    ],
    "correctIndex": 3,
    "explanation": "Composing navigators matches app information architecture: persistent tabs plus per-section stacks.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "When is Context a poor fit compared to lifting state?",
    "options": [
      "When the value changes at high frequency and many consumers would re-render together",
      "For theme tokens consumed widely",
      "For current user session data",
      "For locale settings"
    ],
    "correctIndex": 0,
    "explanation": "Context re-renders all consumers on value change; high-frequency data often belongs closer to where it is used or in external stores.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What is the dependency array for in useCallback?",
    "options": [
      "It lists components that may call the callback",
      "It declares values that, when changed, require recreating the callback",
      "It prevents the callback from ever changing",
      "It is optional documentation for readers"
    ],
    "correctIndex": 1,
    "explanation": "Deps drive identity stability: same deps means same function reference across renders.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "What does maxLength on TextInput enforce?",
    "options": [
      "Minimum password strength rules",
      "The longest word allowed",
      "A maximum number of characters the field accepts",
      "Storage quota for the value"
    ],
    "correctIndex": 2,
    "explanation": "maxLength caps input length at the field level, a first line of defence before validation.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Why use a gesture library instead of core touchables for pinch or simultaneous gestures?",
    "options": [
      "Core touchables cannot detect taps",
      "Libraries replace all layout components",
      "Pinch is impossible with any touch events",
      "Core responder handling gets complex for multi-touch recognition, arbitration, and native-driven tracking"
    ],
    "correctIndex": 3,
    "explanation": "Advanced simultaneous and platform gesture recognizers are better handled by dedicated gesture systems.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "LayoutAnimation animates what kind of changes?",
    "options": [
      "Automatic transitions when views are added, removed, or layout props change within a configured preset",
      "Only colour changes",
      "Network image loading",
      "Navigation state persistence"
    ],
    "correctIndex": 0,
    "explanation": "LayoutAnimation animates position and size changes resulting from renders, without manually interpolating values.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What does the JSON body of a POST need in React Native fetch?",
    "options": [
      "The raw JavaScript object directly",
      "JSON.stringify of the object plus a Content-Type: application/json header",
      "FormData only",
      "URL query params only"
    ],
    "correctIndex": 1,
    "explanation": "Fetch bodies are strings or FormData; objects must be serialized manually with the header set.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What distinguishes AsyncStorage from in-memory state(keeping data across app kills)?",
    "options": [
      "It is faster than state",
      "It syncs to a server automatically",
      "Persistence on device storage survives process death and relaunch",
      "It is shared between installed apps by default"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage writes to durable device storage, unlike useState which resets when the app process dies.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Platform.select is mainly useful for what values?",
    "options": [
      "Replacing navigation entirely",
      "Storing platform credentials",
      "Compiling native code",
      "Small per-platform differences like shadows, padding, or labels without duplicating files"
    ],
    "correctIndex": 3,
    "explanation": "Select handles minor divergences elegantly while full platform files suit structurally different implementations.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Why prefer TurboModules over legacy modules for new libraries?",
    "options": [
      "Typed specs, lazy loading, and JSI-backed synchronous calls improve startup and type safety",
      "They remove the need for native code",
      "They run JavaScript in native views",
      "They store data automatically"
    ],
    "correctIndex": 0,
    "explanation": "New Architecture modules avoid bridge serialization, load on demand, and are checked against generated interfaces.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What is the JS thread jank cause when heavy JSON parsing runs on a tap?",
    "options": [
      "JSON parsing always crashes the renderer",
      "Synchronous parsing blocks frames, making interactions feel unresponsive and dropping animations",
      "Parsing triggers a navigation reset",
      "It fills AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Long synchronous JS work starves frame production; chunk, defer, or move heavy work off the interaction path.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What does the Elements or Components inspector in DevTools help you verify?",
    "options": [
      "GPU shader code",
      "Network packet contents",
      "The rendered tree, props, and where a stray Text or layout bug originates",
      "App Store metadata"
    ],
    "correctIndex": 2,
    "explanation": "Inspecting the live tree grounds debugging in actual props and hierarchy instead of guessing.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What does expo-dev-client provide?",
    "options": [
      "Production publishing only",
      "A replacement for Expo Go in all cases",
      "A web-only preview mode",
      "A custom development build shell containing your native modules with Metro live reload"
    ],
    "correctIndex": 3,
    "explanation": "Dev clients combine a native binary built with your dependencies with fast JS reloads from Metro.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Which iOS/Android requirement makes small tap targets problematic?",
    "options": [
      "Platform guidelines recommend roughly 44pt targets; tiny targets fail usability and motor accessibility",
      "The OS enlarges all text below 44pt",
      "Screen readers cannot focus small elements",
      "Pressable enforces 44 automatically"
    ],
    "correctIndex": 0,
    "explanation": "Comfortable targets improve accuracy for everyone and meet platform accessibility guidance; hitSlop can expand effective area.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does collapsable={false} on a View prevent on Android?",
    "options": [
      "Scrolling inside the view",
      "The renderer from flattening or removing the view from the native hierarchy for optimization",
      "Touch events reaching children",
      "Background colour painting"
    ],
    "correctIndex": 1,
    "explanation": "collapsable false opts out of Android view flattening, needed when clipping, shadows, or touch semantics rely on the native view.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "How does Text handle a nested Pressable label inside a sentence?",
    "options": [
      "Pressable inside Text is the standard inline link pattern in RN core",
      "It becomes a hyperlink automatically",
      "Nested touchables inside Text are exceptional; prefer separate Pressable elements styled as buttons",
      "Nested Pressable inherits text styles fully"
    ],
    "correctIndex": 2,
    "explanation": "Inline tappable spans need care; core RN patterns usually place Pressable outside Text or use library link handling.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "tintColor on Image affects what kind of sources?",
    "options": [
      "Recolours photographs accurately",
      "Sets the background behind transparent images",
      "Changes compression colour profiles",
      "It tints monochrome images and template assets toward the colour"
    ],
    "correctIndex": 3,
    "explanation": "tintColor multiplies alpha-mask style images, perfect for icons, while photos would look wrong tinted.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "minWidth and maxHeight on a flex child do what?",
    "options": [
      "Clamp the child's computed size between bounds despite flex distribution",
      "Set absolute screen size limits",
      "Only apply to Text children",
      "Override width and height entirely ignoring flex"
    ],
    "correctIndex": 0,
    "explanation": "Min and max constraints let flexible layouts adapt within sane limits.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Computed dynamic styles: style={[styles.text, {color}]} where color is a prop. Why array form?",
    "options": [
      "color must be registered to be valid",
      "It composes the static registered base with a runtime value cleanly",
      "Inline objects are illegal in RN",
      "Arrays sort styles by specificity"
    ],
    "correctIndex": 1,
    "explanation": "Array composition is the idiomatic way to mix static StyleSheet rules with dynamic values.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What does onEndReachedThreshold={0.5} mean on FlatList?",
    "options": [
      "Loads pages only at exactly 50 percent of items",
      "Threshold for item height clipping",
      "Fires onEndReached when within half a visible length of the content end",
      "Sends the event to the server directly"
    ],
    "correctIndex": 2,
    "explanation": "Threshold units are multiples of visible list length, triggering infinite-scroll fetches slightly before the end.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "CardStyleInterpolator customizes what in stack transitions?",
    "options": [
      "List item colours",
      "Tab bar icons",
      "Deep link paths",
      "How cards animate during push/pop transitions"
    ],
    "correctIndex": 3,
    "explanation": "Custom interpolators control transition animations between stack screens.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "State colocation means keeping state where?",
    "options": [
      "In the component closest to where it is used, lifted only when siblings must share it",
      "In a global singleton always",
      "In AsyncStorage for every field",
      "In navigation params permanently"
    ],
    "correctIndex": 0,
    "explanation": "Colocation minimizes prop drilling and re-render scope while sharing only as high as needed.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "useTransition mainly helps with what in React apps moved to RN?",
    "options": [
      "Converting class components",
      "Marking updates as non-urgent so React can keep the current UI interactive during heavy renders",
      "Fetching data automatically",
      "Persisting state to disk"
    ],
    "correctIndex": 1,
    "explanation": "Transitions prioritize urgent input updates over expensive render work, reducing jank during large updates.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "autoCorrect={false} on a code input prevents what?",
    "options": [
      "Manual editing entirely",
      "The keyboard appearing",
      "Platform autocorrect from mangling codes, emails, or usernames",
      "Spell-check translations in labels"
    ],
    "correctIndex": 2,
    "explanation": "Autocorrect must be disabled for identifiers where dictionary substitutions corrupt values.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "delayPressIn on Pressable exists to handle what conflict?",
    "options": [
      "Network latency on tap",
      "Keyboard dismissal speed",
      "Animation duration matching",
      "Scroll-versus-tap arbitration, giving navigation or parent gestures time to claim the touch"
    ],
    "correctIndex": 3,
    "explanation": "A short delay lets scroll gestures win when movement starts, avoiding accidental button presses.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Easing functions in timing animations affect what?",
    "options": [
      "The acceleration curve of progress over duration rather than constant linear speed",
      "Final target value only",
      "Number of repetitions",
      "Native driver support"
    ],
    "correctIndex": 0,
    "explanation": "Easings shape how interpolated values progress through time, from ease-in-out to custom curves.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "XMLHttpRequest exists in React Native mainly because?",
    "options": [
      "fetch is unavailable on Android",
      "Some libraries and legacy APIs are built on it, though fetch is the modern default",
      "It is faster for JSON in all cases",
      "Native apps require XHR for HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "XHR is provided for compatibility with libraries expecting the web API; new code generally uses fetch.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Why is AsyncStorage unsuitable for large media files?",
    "options": [
      "Media cannot be base64-encoded",
      "iOS caps strings at 1KB",
      "It stores strings in a key-value database not designed for big binary blobs, causing memory and perf issues",
      "It syncs media to iCloud automatically"
    ],
    "correctIndex": 2,
    "explanation": "Large binaries belong in filesystem storage APIs, with AsyncStorage holding small metadata or references.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Importing a .native.js file is for what target set?",
    "options": [
      "iOS only",
      "Android only",
      "Server rendering only",
      "Both iOS and Android, but not web"
    ],
    "correctIndex": 3,
    "explanation": ".native.js is the shared mobile variant when web needs different code.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "What does a Fabric native component spec define?",
    "options": [
      "Props and events for a native view, codegenned into typed native component interfaces",
      "Navigation routes",
      "Flexbox rules",
      "AsyncStorage keys"
    ],
    "correctIndex": 0,
    "explanation": "Fabric specs declare component contracts so generated code exposes type-safe props and events to JS.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Why profile a release build rather than judging jank only in development?",
    "options": [
      "Release builds disable navigation",
      "Development builds include warnings, unminified JS, and DevTools overhead that distort frame times",
      "Dev builds cannot scroll",
      "Profilers only work on emulators in dev"
    ],
    "correctIndex": 1,
    "explanation": "Accurate performance conclusions need production-like builds without debug instrumentation.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What does LogBox.ignoreLogs do with a noisy third-party warning?",
    "options": [
      "Fixes the underlying warning",
      "Logs it to production analytics",
      "Suppresses matching warnings from LogBox display by pattern",
      "Throws instead of warning"
    ],
    "correctIndex": 2,
    "explanation": "Targeted suppression declutters development while the real fix should still be pursued upstream when possible.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Config plugins in Expo solve what?",
    "options": [
      "Replacing Metro bundling",
      "Writing native modules in JS",
      "Managing navigation state",
      "Declaratively modifying generated native projects during prebuild without hand-editing ios/android"
    ],
    "correctIndex": 3,
    "explanation": "Plugins customize manifests, plists, and Gradle or Xcode settings reproducibly from app config.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "aria-label in React Native Web versus accessibilityLabel in native: relationship?",
    "options": [
      "Modern RN aligns accessibility props with ARIA-style naming, accessibilityLabel remains the native label prop",
      "They are unrelated systems",
      "Web ignores all accessibility props",
      "Native requires HTML labels"
    ],
    "correctIndex": 0,
    "explanation": "Newer RN versions adopt aria-* props mapping to platform accessibility, with accessibilityLabel as the classic equivalent.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "overflow: 'hidden' on View is used for what common effect?",
    "options": [
      "Making the view scrollable",
      "Clipping children to the view bounds, e.g. rounded image corners",
      "Hiding the view from screen readers",
      "Enabling shadows on iOS"
    ],
    "correctIndex": 1,
    "explanation": "Hidden overflow clips descendants to the border box, enabling masked corners and contained absolute children.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What does ellipsizeMode='tail' do by default when numberOfLines truncates?",
    "options": [
      "Centres the ellipsis",
      "Removes words from the start only",
      "Places the ellipsis at the end of the last visible line",
      "No ellipsis is shown"
    ],
    "correctIndex": 2,
    "explanation": "Tail is the default truncation mode, appending … at the end of visible text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "loadingIndicatorSource shows what while a remote Image loads?",
    "options": [
      "A spinner component automatically",
      "The image's low-resolution thumbnail from the server",
      "Alt text",
      "A bundled placeholder image behind the remote source during load"
    ],
    "correctIndex": 3,
    "explanation": "It mirrors defaultSource semantics for progressive loading placeholders.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "position: 'relative' is the default and matters because it establishes what?",
    "options": [
      "The containing block for absolutely positioned descendants",
      "A stacking context always on Android",
      "Fixed positioning to the screen",
      "Static text flow"
    ],
    "correctIndex": 0,
    "explanation": "Relative parents anchor absolute children; without an explicit positioned ancestor, absolutes anchor to the nearest such box or screen.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Why can styles defined inside a component body hurt list performance?",
    "options": [
      "Styles become global automatically",
      "StyleSheet.create reruns per render, registering fresh objects and breaking child memo comparisons",
      "Inline creation crashes FlatList",
      "Definitions inside components are illegal"
    ],
    "correctIndex": 1,
    "explanation": "Creating styles per render wastes work for every row; module-scope StyleSheet.create reuses stable references.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "SectionList differs from FlatList by organizing data into what?",
    "options": [
      "Fixed-size pages",
      "Alphabetical server groups only",
      "Ordered sections each with a title and its own data array",
      "Grid columns"
    ],
    "correctIndex": 2,
    "explanation": "SectionList renders section headers among grouped items, such as contacts by initial letter.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Drawer navigation is appropriate for what app pattern?",
    "options": [
      "Replacing all stack transitions",
      "Hosting list virtualization",
      "Storing authentication state",
      "Secondary destinations accessible from a slide-in panel, keeping primary tabs visible"
    ],
    "correctIndex": 3,
    "explanation": "Drawers suit infrequent or secondary sections without consuming permanent tab bar space.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Passing a stable item object vs recreating it in map: performance effect on memoized rows?",
    "options": [
      "Stable references let memo skip unchanged rows; recreated objects force re-renders",
      "Recreated objects are always faster",
      "Memo ignores object identities",
      "FlatList clones data between renders"
    ],
    "correctIndex": 0,
    "explanation": "Reference stability is the currency of shallow comparison optimizations.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Custom hooks must return what to be reuseful across screens?",
    "options": [
      "JSX elements exclusively",
      "State values and handlers encapsulating shared logic, called as ordinary hooks",
      "Native module handles only",
      "Navigation actions only"
    ],
    "correctIndex": 1,
    "explanation": "Custom hooks package stateful logic—subscriptions, forms, fetching—into reusable callable units.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "textContentType on iOS TextInput assists with what?",
    "options": [
      "Keyboard colour themes",
      "Font selection per field",
      "Autofill semantics like one-time codes, email, and passwords from the system credential stores",
      "Secure enclave encryption"
    ],
    "correctIndex": 2,
    "explanation": "textContentType tells iOS what kind of data the field holds so QuickType and autofill can help correctly.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "SafeAreaView wraps content on a notched phone. The top inset is 47. Child top starts at what y?",
    "options": [
      "0, SafeAreaView has no effect on iOS",
      "47px physical pixels regardless of density",
      "Below the home indicator at the bottom only",
      "47pt from the screen top, clearing the notch area"
    ],
    "correctIndex": 3,
    "explanation": "SafeAreaView pads by device insets so content avoids sensor housing and system bars.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "<Text style={{fontSize: 10}}>small <Text style={{fontWeight: 'bold'}}>bold</Text></Text> — which words are bold?",
    "options": [
      "Only 'bold', the nested span, while 'small' stays regular",
      "All text, because weight cascades one way",
      "Neither, nested weight is ignored",
      "An error because nested styles conflict"
    ],
    "correctIndex": 0,
    "explanation": "Nested styles override inherited values locally for that span.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Image has width 200 height 200, source aspect 2:1, resizeMode 'cover'. Visible portion?",
    "options": [
      "Whole image letterboxed with top/bottom bars",
      "The center horizontally cropped to a square portion of the image",
      "Squished whole image into the square",
      "Image enlarged beyond frame without crop"
    ],
    "correctIndex": 1,
    "explanation": "cover fills both dimensions and crops symmetric overflow.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Parent width 300 row, alignItems 'flex-end', child height 40 in a 100 tall parent. Child vertical position?",
    "options": [
      "Top-aligned by default",
      "Centered vertically",
      "Bottom-aligned within the 100 height",
      "Stretched to full 100 height"
    ],
    "correctIndex": 2,
    "explanation": "flex-end on the cross axis pushes the item to the end edge.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "const st = StyleSheet.create({x:{color:'red'}}); use st.x twice in two sibling styles. What is shared?",
    "options": [
      "Separate copies parsed per render",
      "A CSS class name string",
      "Mutable state between components",
      "The same registered style object reference, created once at module scope"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create registers once; referencing st.x reuses it.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "FlatList onEndReached loads next page; user keeps scrolling during fetch. What must your handler guard against?",
    "options": [
      "Duplicate concurrent calls appending the same page twice, so loading flags should guard",
      "Calling onEndReached too late to matter",
      "The footer disappearing",
      "Sorting errors in the data"
    ],
    "correctIndex": 0,
    "explanation": "Infinite-scroll handlers need in-flight and has-more guards to avoid duplicate pages and runaway requests.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "initialRouteName='Login' but user is authenticated via stored token checked at startup. Typical pattern?",
    "options": [
      "Store Home in AsyncStorage as a route",
      "Render a different root stack based on auth state, or navigate/reset to Home after check",
      "Push Home over Login leaving back access to Login",
      "Rename Login to Home in code only"
    ],
    "correctIndex": 1,
    "explanation": "Auth flows usually conditionally render stacks or reset navigation so back cannot return to Login after signing in.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Parent passes stable callback with useCallback to memoized child; parent re-renders with changed unrelated state. Child?",
    "options": [
      "Always re-renders because parent rendered",
      "Remounts and loses local state",
      "Skips re-render if all its props remain shallow-equal, thanks to stable callback and unchanged values",
      "Receives parent's new state automatically"
    ],
    "correctIndex": 2,
    "explanation": "Memoization isolates subtrees whose inputs did not change, even when ancestors re-render.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "useEffect(() => { documentLikeFocus(); }, [field]) pattern in RN equivalent: effect depends on screen focus via navigation. What runs when screen regains focus if using focus events?",
    "options": [
      "useEffect with no deps runs on focus automatically",
      "Render runs on focus only",
      "Navigation state must be in AsyncStorage",
      "A focus subscription callback, cleanup unsubscribes on blur/unmount"
    ],
    "correctIndex": 3,
    "explanation": "Focus effects/listeners are navigation-provided because mounts may persist in tabs and stacks.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Password field: secureTextEntry with value in state, submitted to API over HTTPS. On the device screen an observer sees what?",
    "options": [
      "Masked dots, though the JS string value itself is plain in memory",
      "Encrypted ciphertext in the TextInput value",
      "The raw password because secureTextEntry only affects iOS",
      "Nothing, the field is hidden entirely"
    ],
    "correctIndex": 0,
    "explanation": "Masking is visual; transport security and memory handling are separate concerns.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "A drag should continue tracking even if a parent ScrollView scrolls. PanResponder approach uses what negotiation?",
    "options": [
      "Disabling ScrollView permanently",
      "Claiming responder on move start and requesting termination refusal so the gesture stays with the drag view",
      "Long-press as the only drag trigger",
      "Keyboard events"
    ],
    "correctIndex": 1,
    "explanation": "Responder negotiation lets custom drags win over ancestor scrolling when movement matches the drag direction.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Animated.ValueXY setValue({x: 10, y: 20}) during a pan. Animated.event maps gestureState.dx to x. Mid-drag styles use what?",
    "options": [
      "State updates per move event re-rendering",
      "LayoutAnimation on each move",
      "The ValueXY directly in transform translateX/translateY for finger-tracking visuals",
      "setTimeout interpolation"
    ],
    "correctIndex": 2,
    "explanation": "Value-driven styles update without React renders, keeping pan tracking smooth.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Search-as-you-type fires fetch per keystroke; responses return out of order. Correct screen content strategy?",
    "options": [
      "Always show the last response to arrive regardless of query",
      "Debounce is forbidden in RN",
      "Cache responses in AsyncStorage only",
      "Abort or ignore stale responses using request ids/AbortController and cleanup"
    ],
    "correctIndex": 3,
    "explanation": "Race conditions need sequencing: only the latest query's result should update the UI.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "App must persist a boolean onboarding flag. AsyncStorage value read back is what type?",
    "options": [
      "String 'true' or 'false' unless you serialize, because only strings are stored",
      "Boolean true automatically",
      "Number 1",
      "Null after relaunch"
    ],
    "correctIndex": 0,
    "explanation": "Bool­eans must be stringified or parsed after read to recover types.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Style uses Platform.select({ios:{shadowColor:'#000'}, android:{elevation: 6}}). On Android effective style includes what?",
    "options": [
      "Both shadowColor and elevation merged",
      "elevation: 6, and no shadowColor from the ios branch",
      "shadowColor only, elevation is web-only",
      "An error because select values must be strings"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select returns the matching platform object wholesale.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "TurboModule spec method returns a Promise<number>. JS caller does what?",
    "options": [
      "Receives number synchronously",
      "Needs callback last argument",
      "Awaits the promise; rejection surfaces native errors as JS errors",
      "Must use legacy bridge constants"
    ],
    "correctIndex": 2,
    "explanation": "Async TurboModule methods bridge to JS promises via JSI host objects.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "60fps scroll janks when images decode in FlatList rows. First mitigation?",
    "options": [
      "Increase initialNumToRender to all items",
      "Disable virtualization",
      "Store images in AsyncStorage",
      "Resize/thumbnail images appropriately, set removeClippedSubviews/window tuning, and avoid rendering oversized sources"
    ],
    "correctIndex": 3,
    "explanation": "Oversized decode work on the UI path is a classic jank source; right-sizing and windowing help most.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Redbox fatal error shows 'Element type is invalid'. Editing the import to the correct component and saving does what in dev?",
    "options": [
      "Fast Refresh remounts with fixed code and the fatal box clears",
      "The app must be uninstalled",
      "LogBox caches the error for production",
      "Metro stops the bundler"
    ],
    "correctIndex": 0,
    "explanation": "Fatal errors persist only until code executes successfully again under Fast Refresh or reload.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "After adding a config plugin and running prebuild, native files regenerate. Existing hand edits to ios/ should be what?",
    "options": [
      "Committed as the source of truth in CNG projects",
      "Ported into the plugin/config, because generated folders are overwritten on the next prebuild",
      "Edited directly is the recommended CNG workflow",
      "Copied to AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Continuous native generation means source of truth is config plus plugins, not generated folders.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "VoiceOver announces 'button' but no action for a tappable View with only onPress. Missing piece?",
    "options": [
      "A larger font",
      "testID for automation",
      "accessible/accessibilityRole plus label so focus and activation semantics are exposed",
      "AsyncStorage label"
    ],
    "correctIndex": 2,
    "explanation": "Pressable supplies button semantics; raw View onPress touchables need explicit role and label.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "View with collapsable={false} style overflow hidden containing an image corner radius. Android rendering?",
    "options": [
      "The view is flattened and corners square off",
      "Touch stops working by design",
      "The image becomes circular automatically",
      "The native view is retained so clipping and rounded corners are honoured"
    ],
    "correctIndex": 3,
    "explanation": "Retaining the native view preserves clipping semantics Android flattening would otherwise drop.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "<Text numberOfLines={1}>A very long headline indeed</Text> with tail ellipsis displays how?",
    "options": [
      "First line only ending with … where truncated",
      "Two lines wrapping to fit",
      "Full text scaled down to fit one line",
      "Only middle characters shown"
    ],
    "correctIndex": 0,
    "explanation": "One-line truncation with tail ellipsis is the list-title pattern.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "tintColor '#000' applied to a color photograph. Result?",
    "options": [
      "No effect on photos",
      "A mostly black silhouette, because tint multiplies through alpha",
      "Accurate grayscale conversion",
      "Red channel removed only"
    ],
    "correctIndex": 1,
    "explanation": "Tinting photos destroys colour information; reserve for icon glyphs.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "flexShrink 1 versus default 0 on overflowing row children. What changes?",
    "options": [
      "Children grow to fill free space",
      "Children become absolutely positioned",
      "Children may shrink below intrinsic width to fit instead of overflowing",
      "Text wraps automatically"
    ],
    "correctIndex": 2,
    "explanation": "Shrink permits compression along the main axis when content exceeds container space.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Module-scope styles object created once: rows use it for 1,000 renders. Re-created inside render each time would cause what for memoized rows?",
    "options": [
      "Styles silently stop applying",
      "FlatList unmounts all rows",
      "Navigation resets",
      "New style object identities in props defeat shallow equality and re-render rows"
    ],
    "correctIndex": 3,
    "explanation": "Identity stability is exactly what memoization relies on.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "SectionList data [{title:'A', data:[1,2]}] renders section header A then items 1 and 2. onEndReached behaves how?",
    "options": [
      "It is a FlatList under the hood, so end-of-content callbacks still apply",
      "Sections disable infinite scrolling",
      "Headers count as data items for indices",
      "It loads sections from the network automatically"
    ],
    "correctIndex": 0,
    "explanation": "SectionList extends virtualized list behaviour with grouped headers.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "After login, reset({index: 0, routes: [{name: 'Home'}]}) replaces stack. Back button on Home does what?",
    "options": [
      "Returns to Login",
      "Nothing, Login is no longer in history to pop to",
      "Opens the drawer",
      "Reloads the app"
    ],
    "correctIndex": 1,
    "explanation": "Reset rewrites history, the standard post-auth pattern.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Derived sorted list changes when source order prop changes but local state copy does not update. Correct fix pattern?",
    "options": [
      "Add a timer syncing state every second",
      "Mutate the prop array in place",
      "Compute sorted list during render from the prop instead of copying to state",
      "Store sorted list in AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Derived values belong in render computation, not duplicated state.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "useMemo(() => expensiveFilter(items, q), [items, q]) with q unchanged across renders. Filter behavior?",
    "options": [
      "Recomputes every render anyway",
      "Runs only after mount",
      "Memoizes across different queries by value of items only",
      "Returns cached filtered array without recomputing"
    ],
    "correctIndex": 3,
    "explanation": "Dependency comparison returns the previous result when items and q are unchanged.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Keyboard shows 'search' return key and onSubmitEditing runs query. User taps hardware-less Done elsewhere. Field behavior?",
    "options": [
      "Return behaviour depends on returnKeyType and platform; submitediting is specific to the keyboard action",
      "It always submits the form element like web",
      "Focus moves automatically to next field",
      "The value clears on submit"
    ],
    "correctIndex": 0,
    "explanation": "Native forms are manual: submit logic lives in handlers you wire, not implicit form submission.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "delayLongPress={500} and user lifts at 300ms. Long press event?",
    "options": [
      "Fires on release anyway",
      "Does not fire; the hold did not reach threshold",
      "Fires immediately on touch down",
      "Converts to double tap"
    ],
    "correctIndex": 1,
    "explanation": "Long press is duration-gated, cancelling on early release.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Timing animation from 0 to 1 duration 1000 with easing easeInOut. The value at 500ms is near what?",
    "options": [
      "Exactly 0 due to easing delay",
      "1, easing completes early",
      "Approximately 0.5, with slower progress at both ends than linear",
      "Undefined, easing is CSS-only"
    ],
    "correctIndex": 2,
    "explanation": "Ease-in-out curves are symmetric around the midpoint time.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Response body is 10MB JSON parsed on JS thread during navigation. Likely user effect?",
    "options": [
      "Parser runs natively off thread always",
      "Data streams into state incrementally automatically",
      "JSON parse is instant regardless of size",
      "Navigation animation janks or freezes until parsing completes"
    ],
    "correctIndex": 3,
    "explanation": "Large synchronous parsing blocks the JS thread and frame production.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Multi-set of user prefs then app killed mid-write. AsyncStorage guarantees?",
    "options": [
      "Individual setItem operations are the unit; complex multi-key atomicity is not a transaction guarantee",
      "All multiSet writes are atomic all-or-nothing",
      "Writes roll back automatically",
      "The app must reinstall to recover"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage is not a transactional database; design for partial writes where it matters.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Widget.native.js plus Widget.web.js exist. Bundling for iOS picks which?",
    "options": [
      "Widget.web.js because web fallback includes native",
      "Widget.native.js, iOS is a native target",
      "Neither, explicit import required",
      "Widget.ios.js only if it also exists, otherwise native resolution applies by platform family"
    ],
    "correctIndex": 1,
    "explanation": "Metro resolution order includes platform-specific then native then base.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Fabric component event onChange prop receives nativeEvent.text. Source of that object?",
    "options": [
      "AsyncStorage subscription",
      "Navigation listener",
      "Native-side event emitted through the generated component interface into the JS callback",
      "StyleSheet observer"
    ],
    "correctIndex": 2,
    "explanation": "Fabric events cross via generated host component interfaces carrying typed payloads.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Memoized row still re-renders when parent list state changes but its own item is a new object from a map clone. Effective fix?",
    "options": [
      "Disable FlatList virtualization",
      "Wrap the whole list in memo",
      "Call forceUpdate on rows",
      "Memoize item references in the parent (stable data) or pass primitive props that stay equal"
    ],
    "correctIndex": 3,
    "explanation": "Identity originates in data creation; stabilizing references or primitives restores shallow equality.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "A warning repeats every render from a library. LogBox count grows. Useful inspection is what?",
    "options": [
      "Inspecting the component stack in the warning to find the offending render site",
      "Restarting the phone",
      "Ignoring release builds",
      "Increasing device brightness"
    ],
    "correctIndex": 0,
    "explanation": "Warning stacks identify the component and update source during development.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "prebuild generates android/ for a CNG project, then a teammate hand-edits android/build.gradle. Next prebuild result for that edit?",
    "options": [
      "Hand edits always win over generation",
      "Overwritten/regenerated from config and plugins, so the edit is lost unless encoded as a plugin",
      "Generation merges Gradle files semantically",
      "Git conflict resolves it automatically"
    ],
    "correctIndex": 1,
    "explanation": "Generated projects are reproducible outputs, not hand-maintained sources, in CNG.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Switch Control user lands on an unlabeled icon button. With accessibilityLabel it becomes what?",
    "options": [
      "Automatically enlarged",
      "Removed from scan order",
      "Focusable and announced by purpose, selectable via switch scanning",
      "Converted to text visually"
    ],
    "correctIndex": 2,
    "explanation": "Labels make icon-only controls discoverable and operable by alternative input.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "collapsable={false} exists mainly to prevent which Android optimisation?",
    "options": [
      "ScrollView recycling",
      "Image downsampling",
      "Text layout caching",
      "View flattening that removes intermediate native views when they are visually transparent"
    ],
    "correctIndex": 3,
    "explanation": "Flattening can drop clip/shadow/touch semantics on intermediate views, hence the opt-out.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Nested Text span with fontSize 24 inside 14pt parent: baseline alignment result?",
    "options": [
      "Larger glyphs raise the line height for that line while sharing the text block",
      "Span moves to its own line automatically",
      "Parent font size overrides nested",
      "Span renders outside the text layout"
    ],
    "correctIndex": 0,
    "explanation": "Inline spans flow together; mixed sizes affect line box height.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Image fadeDuration={0} changes load appearance how?",
    "options": [
      "Disables loading entirely",
      "Image appears instantly with no cross-fade once loaded",
      "Removes placeholder behaviour only",
      "Sets GIF frame duration to zero"
    ],
    "correctIndex": 1,
    "explanation": "Zero fade makes the loaded image pop in immediately.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Row wrap container width 100, three 40-wide items height 10. Third item y position?",
    "options": [
      "0, overlapping the first item",
      "100, below the container",
      "10, on the second flex line below the first two",
      "Hidden until scrolling"
    ],
    "correctIndex": 2,
    "explanation": "Wrapping puts overflow items on the next line, offset by line height.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "styles.card defined once, then style={[styles.card, props.selected && styles.selected]}. Unselected renders how?",
    "options": [
      "Invisible, falsy style hides the view",
      "Selected style applied by default",
      "Error for boolean in style array",
      "Base card style only, since false is skipped in the array"
    ],
    "correctIndex": 3,
    "explanation": "Conditional array entries are the standard toggle pattern.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "onEndReachedThreshold 0 triggers when scrolling reaches what point?",
    "options": [
      "The very end of content, potentially too late for seamless loading",
      "Halfway through the list",
      "Start of the list",
      "After a 0ms timer delay"
    ],
    "correctIndex": 0,
    "explanation": "Zero threshold waits until the end is visible, risking a blank pause before the next page arrives.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Nested stack inside a tab: navigating by name from another tab does what with action payload?",
    "options": [
      "Requires global window routing",
      "Navigation bubbles down to the focused child navigator that owns the route",
      "Routes only exist at the root",
      "Params are stored in AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "Navigation actions resolve through the navigator hierarchy to the owner of the target screen.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Two sibling counters each own useState. Requirement changes to show their sum in parent header. Pattern?",
    "options": [
      "Read child state refs from the parent header",
      "Sync with timers",
      "Lift state to the common parent and pass value plus setters/callbacks down",
      "Global mutable counters"
    ],
    "correctIndex": 2,
    "explanation": "Shared derived UI drives state to the common ancestor, the lifting-state-up rule.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "A custom hook useOnlineStatus subscribes in effect and returns boolean. Mounting it in three components does what?",
    "options": [
      "All three share one subscription automatically",
      "It becomes a singleton",
      "Effects run only in the first caller",
      "Each mounts its own subscription and state unless shared via context/store"
    ],
    "correctIndex": 3,
    "explanation": "Hooks are per-component instances; sharing requires lifting or external store beyond the hook itself.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Email field verbose validation: onChangeText sets error text. When does error clear appropriately?",
    "options": [
      "When subsequent input makes the value valid again in the same handler/effect logic",
      "Only on submit forever",
      "On blur regardless of validity",
      "Never while typing"
    ],
    "correctIndex": 0,
    "explanation": "Validation messaging should track the current value as the user corrects it.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What does the horizontal prop on ScrollView change about its scrolling axis?",
    "options": [
      "It makes scrolling follow the row axis and lays children side by side along the main axis",
      "It hides the scroll indicator only",
      "It enables pull-to-refresh at the top",
      "It converts the ScrollView into a FlatList"
    ],
    "correctIndex": 0,
    "explanation": "With horizontal, content scrolls left-right and children are laid out along that axis instead of stacking vertically.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What does pagingEnabled on a horizontal ScrollView do?",
    "options": [
      "It paginates network responses automatically",
      "It snaps scrolling to page-sized stops equal to the ScrollView width",
      "It disables bounce at the ends",
      "It preloads the next page of children"
    ],
    "correctIndex": 1,
    "explanation": "pagingEnabled makes a horizontal ScrollView settle on discrete pages, typically one screen width at a time, like a pager.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Why does TextInput re-render on every keystroke in a controlled component?",
    "options": [
      "The keyboard forces a full app reload",
      "TextInput bypasses React state",
      "Each keystroke updates state, and the new value prop is passed back for display",
      "Keystrokes are stored only in AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "In a controlled input, onChangeText updates state and the value prop reflects it, so the component re-renders with the new text.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What is the purpose of contentContainerStyle on ScrollView?",
    "options": [
      "It styles only the visible viewport",
      "It sets HTTPS headers for remote content",
      "It is applied to scrollable content itself, unlike style on the container",
      "It replaces the need for a FlatList"
    ],
    "correctIndex": 2,
    "explanation": "contentContainerStyle styles the inner content container, while style styles the scrollable viewport itself.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "How does maxFontSizeMultiplier on Text limit accessibility scaling?",
    "options": [
      "It caps how large the text can grow from system font scaling",
      "It prevents the text from shrinking",
      "It sets a minimum font size",
      "It doubles the font size"
    ],
    "correctIndex": 0,
    "explanation": "maxFontSizeMultiplier caps system-driven text growth, so large accessibility settings affect this text less.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does ImageBackground add over a plain Image with absolute positioning?",
    "options": [
      "Automatic network caching",
      "It is only a container for buttons",
      "It removes the need to size the image",
      "It renders an image as a background behind children components"
    ],
    "correctIndex": 3,
    "explanation": "ImageBackground renders an image behind its children, so overlays and labels sit on top without manual absolute positioning.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "When does onScroll on ScrollView fire by default relative to momentum scrolling?",
    "options": [
      "Only once when scrolling stops",
      "Continuously as the content scrolls, subject to scrollEventThrottle",
      "Only on Android",
      "Only when the keyboard opens"
    ],
    "correctIndex": 1,
    "explanation": "onScroll reports scroll position during scrolling; scrollEventThrottle controls how often those events are delivered.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What does scrollEventThrottle={16} on ScrollView control?",
    "options": [
      "The maximum scroll speed",
      "How many items are rendered",
      "The rate at which onScroll events are sent, roughly every 16ms",
      "Network request frequency"
    ],
    "correctIndex": 2,
    "explanation": "scrollEventThrottle limits onScroll frequency; lower values give more frequent updates at higher cost.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Why is elevation used on Android instead of shadow props alone?",
    "options": [
      "It draws the Material shadow on Android, where iOS shadow props do not apply",
      "It replaces AsyncStorage",
      "It enables hardware acceleration for text",
      "It sets the z-order of navigators"
    ],
    "correctIndex": 0,
    "explanation": "Android uses elevation for drop shadows, while iOS shadow props are ignored there.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What do shadowColor, shadowOffset, shadowOpacity and shadowRadius configure on iOS?",
    "options": [
      "Android elevation levels",
      "The blur and offset of an iOS drop shadow",
      "Text shadow inside TextInput",
      "Border radius of images"
    ],
    "correctIndex": 1,
    "explanation": "Those props describe an iOS shadow; Android relies on elevation instead.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does the gap style property do in a flex container?",
    "options": [
      "It adds spacing between items along main and cross axes per the gap/rowGap/columnGap props",
      "It creates margins around the container only",
      "It disables flex wrapping",
      "It sets the scroll padding"
    ],
    "correctIndex": 0,
    "explanation": "gap, rowGap and columnGap insert consistent spacing between flex items without per-item margins.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does aspectRatio in a style guarantee for a View or Image?",
    "options": [
      "Width divided by height stays at the given ratio when one dimension is set",
      "The response aspect ratio of fetch",
      "Screen rotation is locked",
      "Text scales to fit"
    ],
    "correctIndex": 0,
    "explanation": "aspectRatio relates width and height, letting one dimension derive the other while preserving proportions.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "images"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "How does transform: [{translateX: 10}, {scale: 2}] affect a component?",
    "options": [
      "It changes layout size in flex calculations",
      "It applies transforms in order without changing layout bounds",
      "It scrolls the parent ScrollView",
      "It fixes the component to the screen"
    ],
    "correctIndex": 1,
    "explanation": "Transforms are visual, applied in array order, and do not change the element's layout footprint.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What is pointerEvents=\"box-none\" used for on a container?",
    "options": [
      "It disables all touches in the subtree",
      "It makes the container itself not receive touches but its children still can",
      "It blocks scrolling only",
      "It converts touches to mouse events"
    ],
    "correctIndex": 1,
    "explanation": "box-none lets touches pass through the container surface itself while children remain touchable.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Why should a FlatList renderItem not be an inline anonymous function recreated each render for huge lists?",
    "options": [
      "It breaks keyExtractor",
      "It forces an app reload",
      "A new function identity defeats memoization and can cause all rows to re-render",
      "It disables virtualization entirely"
    ],
    "correctIndex": 2,
    "explanation": "Recreated renderItem props change identity each render, undermining React.memo on rows and adding work.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "What does extraData on FlatList trigger when changed?",
    "options": [
      "A re-render of visible rows even if data did not change",
      "A network refetch",
      "A remount of the navigator",
      "Clearing AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "extraData is a manual dependency: changing it forces FlatList to re-render rows, e.g. when selection lives outside data.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does onViewableItemsChanged on FlatList report?",
    "options": [
      "Items entering or leaving the visible viewport",
      "Failed image loads",
      "Keyboard height changes",
      "Navigator state changes"
    ],
    "correctIndex": 0,
    "explanation": "It reports which items became or stopped being viewable, useful for autoplay, analytics, or active-row highlighting.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "When is maintainVisibleContentPosition useful on FlatList?",
    "options": [
      "When new items are prepended and the current scroll position should stay anchored",
      "For image resizing",
      "To disable pull-to-refresh",
      "To cache responses"
    ],
    "correctIndex": 0,
    "explanation": "It keeps the previously visible content stable when data changes above it, such as prepending new messages.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What does a native stack navigator provide over the JS stack navigator?",
    "options": [
      "It uses platform-native screen transitions and gestures via native code",
      "It removes the need for NavigationContainer",
      "It stores routes in AsyncStorage",
      "It only works on web"
    ],
    "correctIndex": 0,
    "explanation": "Native stack delegates transitions and gestures to platform primitives, giving closer-to-native behaviour.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What does navigation.replace(name) do differently from navigate?",
    "options": [
      "It pushes another screen",
      "It pops to the top",
      "It swaps the current screen for the new one without adding it to the back stack the same way",
      "It clears all stored state"
    ],
    "correctIndex": 2,
    "explanation": "replace replaces the current route instead of pushing, so back does not return to the replaced screen.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does useFocusEffect do in React Navigation?",
    "options": [
      "Runs an effect when the screen is focused and cleans up on blur or unmount",
      "Focuses a TextInput automatically",
      "Memoizes a value on focus",
      "Opens the keyboard"
    ],
    "correctIndex": 0,
    "explanation": "useFocusEffect runs its callback while the screen is focused, unlike useEffect which is mount-based.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Why might route params be stale in a screen if they are read only in useState initialiser?",
    "options": [
      "Params are not reactive state the screen re-reads on navigation changes unless subscribed to route updates",
      "Params are stored in AsyncStorage",
      "Navigation blocks re-renders",
      "useState forces a reload"
    ],
    "correctIndex": 0,
    "explanation": "Route params change over the screen's life, so reading them once into state misses later updates.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What must a component that renders children received via props avoid assuming?",
    "options": [
      "That children are always strings",
      "That children identity is stable across renders without memoization care",
      "That props are stored on disk",
      "That children can be mutated freely"
    ],
    "correctIndex": 1,
    "explanation": "Children elements are recreated by parents unless memoized, so identity-based optimisation must account for that.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What is a stale closure in a useEffect callback?",
    "options": [
      "An effect that reads a variable from an older render because it was not in the dependency array",
      "A cache of stale images",
      "A navigation route that expired",
      "A style that was flattened"
    ],
    "correctIndex": 0,
    "explanation": "If a dependency is omitted, the effect closure keeps the value from the render when it was created.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What does useImperativeHandle let a parent do with a child ref?",
    "options": [
      "Expose only chosen imperative methods or values to the parent",
      "Mutate child state directly",
      "Replace useState",
      "Persist child state"
    ],
    "correctIndex": 0,
    "explanation": "useImperativeHandle customises what a ref points to, exposing a narrow API instead of the whole instance.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "core-components"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does forwardRef enable in older React Native component patterns?",
    "options": [
      "Persistent storage for refs",
      "Automatic FlatList virtualization",
      "It was only for class components",
      "Passing a ref from parent to a child function component"
    ],
    "correctIndex": 3,
    "explanation": "forwardRef forwards a ref through a function component, commonly to focus an underlying TextInput.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Why must hooks not be called inside loops or nested functions?",
    "options": [
      "They would run in a different thread",
      "They only run on iOS",
      "It breaks the consistent call order hooks rely on across renders",
      "It disables Hermes"
    ],
    "correctIndex": 2,
    "explanation": "Hooks must run in the same order every render; conditional or loop calls change that order and corrupt state.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What does Context provide that prop drilling does not?",
    "options": [
      "Automatic persistence",
      "Consumers read the nearest provider value without intermediate props",
      "GPU rendering",
      "Native module access"
    ],
    "correctIndex": 1,
    "explanation": "Context lets descendants consume a provider's value directly instead of threading it through every layer.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Why should a Context Provider value object be memoized in a frequently rendering parent?",
    "options": [
      "To prevent a crash on Android",
      "To store it in AsyncStorage",
      "Because a new object identity makes all consumers re-render even if fields are unchanged",
      "Because providers cannot hold objects"
    ],
    "correctIndex": 2,
    "explanation": "Context compares by identity, so recreating the value object each render re-renders every consumer.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What does blurOnSubmit={false} on a multiline TextInput change?",
    "options": [
      "It keeps focus and inserts a newline instead of submitting",
      "It blurs immediately",
      "It disables the keyboard",
      "It clears the text"
    ],
    "correctIndex": 0,
    "explanation": "For multiline inputs, blurOnSubmit false keeps focus so Return inserts a newline rather than ending editing.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What does clearButtonMode on TextInput show?",
    "options": [
      "A clear (x) button inside the field on iOS while editing",
      "A button to clear AsyncStorage",
      "A submit button",
      "A password reveal toggle"
    ],
    "correctIndex": 0,
    "explanation": "clearButtonMode renders a clear button in the field on iOS when there is text and editing conditions allow.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What does enablesReturnKeyAutomatically do on TextInput?",
    "options": [
      "It auto-submits forms",
      "It returns focus to the first field",
      "It automatically capitalizes Return",
      "It disables the return key until there is text to submit"
    ],
    "correctIndex": 3,
    "explanation": "The return key stays disabled until text exists, preventing empty submits from the keyboard.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does textContentType=\"emailAddress\" help iOS do for a TextInput?",
    "options": [
      "Encrypt the value",
      "Offer autofill and the right keyboard/content hints for emails",
      "Validate the domain",
      "Store it securely"
    ],
    "correctIndex": 1,
    "explanation": "textContentType tells iOS the semantic type, enabling autofill suggestions and appropriate keyboard behaviour.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What is android_ripple on Pressable used for?",
    "options": [
      "Water ripple animation behind scrolling lists",
      "The Android ripple pressed-state background effect",
      "A ripple image overlay",
      "It vibrates on press"
    ],
    "correctIndex": 1,
    "explanation": "android_ripple draws the Material ripple foreground/background effect on Android presses.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "What does onLongPress on Pressable fire after?",
    "options": [
      "Immediately on touch down",
      "Only on release",
      "After the delayLongPress duration while still pressed",
      "After scrolling stops"
    ],
    "correctIndex": 2,
    "explanation": "Long press fires once the press has been held for delayLongPress ms without release.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Why is delayPressIn useful when a Pressable is inside a ScrollView?",
    "options": [
      "It waits briefly so a scroll gesture can win before press-in fires",
      "It batches network calls",
      "It delays rendering",
      "It prevents accessibility labels"
    ],
    "correctIndex": 0,
    "explanation": "Delaying press-in lets scroll negotiation cancel taps that are really scrolls.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does Animated.sequence do with multiple animations?",
    "options": [
      "Runs them in parallel",
      "Cancels all but the last",
      "Starts each only after the previous completes",
      "Repeats them forever"
    ],
    "correctIndex": 2,
    "explanation": "sequence chains animations so each starts when the previous finishes.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "How does Animated.parallel differ from sequence?",
    "options": [
      "It runs all given animations at the same time",
      "It reverses direction",
      "It only animates opacity",
      "It requires native driver"
    ],
    "correctIndex": 0,
    "explanation": "parallel starts animations together rather than one after another.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "What does extrapolation: 'clamp' do in an interpolation?",
    "options": [
      "Extends values beyond the output range",
      "Stops the animation",
      "It clamps output to the outputRange ends when input goes beyond inputRange",
      "It wraps around"
    ],
    "correctIndex": 2,
    "explanation": "Clamp pins output at the ends instead of extrapolating linearly beyond them; it is the default.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What does Animated.decay model?",
    "options": [
      "Fading an image out over time",
      "A value that decelerates based on velocity, like a fling",
      "Spring overshoot",
      "Layout animation on mount"
    ],
    "correctIndex": 1,
    "explanation": "decay animates a value with a velocity that naturally slows, mimicking momentum.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Why can useNativeDriver not animate width, height, margin or padding?",
    "options": [
      "Those properties need layout passes on the JS/UI thread coordination; native driver supports transforms and opacity",
      "Native driver is iOS-only",
      "Width is not a numeric value",
      "It requires Hermes"
    ],
    "correctIndex": 0,
    "explanation": "Native driver runs off the JS thread and only supports properties like transform and opacity, not layout-affecting ones.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does LayoutAnimation.configureNext do before a layout change?",
    "options": [
      "It schedules the next layout change to be animated with the given config",
      "It freezes the UI",
      "It navigates to the next screen",
      "It preloads images"
    ],
    "correctIndex": 0,
    "explanation": "configureNext declares how the upcoming layout change should animate; the change follows as a state update.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What does FormData enable fetch to send in React Native?",
    "options": [
      "Only JSON bodies",
      "Multipart form data, including files, for uploads",
      "GraphQL subscriptions",
      "Header-only requests"
    ],
    "correctIndex": 1,
    "explanation": "FormData builds multipart bodies so fetch can upload files along with fields.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Why set the Content-Type header explicitly when sending JSON with fetch?",
    "options": [
      "Fetch would otherwise default to a form content type that servers may misread",
      "React Native strips it",
      "It is required for GET",
      "It enables caching"
    ],
    "correctIndex": 0,
    "explanation": "Sending JSON.stringify without application/json can make servers reject or misparse the body.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "What does AsyncStorage.multiSet do?",
    "options": [
      "Connects multiple storage backends",
      "Writes multiple key-value pairs in one call",
      "Returns all keys",
      "Merges duplicate keys only"
    ],
    "correctIndex": 1,
    "explanation": "multiSet stores several keys at once, reducing round-trips versus individual setItem calls.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does AsyncStorage.getAllKeys() return?",
    "options": [
      "All keys currently stored, as an array of strings",
      "Every value in storage",
      "Only user keys",
      "A promise to clear storage"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys resolves to the list of stored keys, useful for enumeration and cleanup.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Why are AsyncStorage values always strings?",
    "options": [
      "The bridge stores text; objects must be JSON.stringify-ed by the app",
      "AsyncStorage is encrypted",
      "It is a JSON database",
      "Keys are numbers"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage stores string values, so structured data needs serialization before saving and parsing on read.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does useWindowDimensions recompute when the device rotates?",
    "options": [
      "Only the navigation state",
      "It re-renders with updated width/height so layouts can adapt",
      "It reloads the JS bundle",
      "It clears styles"
    ],
    "correctIndex": 1,
    "explanation": "It subscribes to dimension changes and re-renders on rotation or resize, unlike a one-off Dimensions.get call.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does PixelRatio.getFontScale() report?",
    "options": [
      "Screen brightness",
      "Device pixel density for images",
      "The user's font-scale setting as a multiplier",
      "GPU model"
    ],
    "correctIndex": 2,
    "explanation": "getFontScale returns the system font scaling factor, relevant when sizing text manually.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "What does an Error Boundary in React Native catch during rendering?",
    "options": [
      "Network timeouts",
      "AsyncStorage errors",
      "Bugs in native code",
      "Rendering errors in its subtree, allowing fallback UI instead of a blank screen"
    ],
    "correctIndex": 3,
    "explanation": "A class Error Boundary catches render-phase errors below it and can show fallback UI while the app stays alive.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "<ScrollView horizontal pagingEnabled> holds three 360-wide pages. User swipes a little. What happens on release?",
    "options": [
      "It stops mid-page forever",
      "It scrolls back to page one",
      "It loops to the last page",
      "It snaps to the nearest full page boundary"
    ],
    "correctIndex": 3,
    "explanation": "pagingEnabled snaps the resting position to a page boundary derived from the ScrollView width.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "onScroll logs e.nativeEvent.contentOffset.x on a vertical ScrollView. After scrolling down 200pt, the value is?",
    "options": [
      "x is 200",
      "x is unchanged near 0; y is about 200",
      "It throws",
      "x equals page height"
    ],
    "correctIndex": 1,
    "explanation": "Vertical scrolling changes contentOffset.y; x only changes for horizontal scrolling.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "<TextInput value={v} onChangeText={setV} /> starts with v='ab'. User types 'c'. What renders in the field?",
    "options": [
      "'abc', because setV('abc') feeds the value prop",
      "'c' only",
      "Nothing until submit",
      "'ab' because direct edits are ignored"
    ],
    "correctIndex": 0,
    "explanation": "The controlled loop stores 'abc' and passes it back as value, so the field shows the full string.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "contentContainerStyle={{padding: 16}} is set on ScrollView with style={{flex: 1}}. What is padded?",
    "options": [
      "Only the outer viewport",
      "The phone screen bezel",
      "Nothing, it is ignored",
      "The inner scrollable content edges"
    ],
    "correctIndex": 3,
    "explanation": "contentContainerStyle pads inside the scrollable content, so first/last items get inset while scrolling.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "<Text maxFontSizeMultiplier={1.2}>Hi</Text> has fontSize 10 and the user sets system font scale 2. Effective size is about?",
    "options": [
      "20, uncapped",
      "10x2x2 = 40",
      "It becomes unreadable and hides",
      "12, capped at 1.2 times the style size"
    ],
    "correctIndex": 3,
    "explanation": "The multiplier caps growth to 1.2x the base size, overriding the larger system scale.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "<ImageBackground source={img} style={{flex:1}}><Text>Label</Text></ImageBackground> renders what?",
    "options": [
      "Label over the image background",
      "Image only, children ignored",
      "Text behind the image, hidden",
      "A crash because children are unsupported"
    ],
    "correctIndex": 0,
    "explanation": "ImageBackground draws the image behind its children, so the label appears on top.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "scrollEventThrottle={1} on a busy ScrollView with a setState in onScroll. Likely outcome?",
    "options": [
      "Fewer events, smoother scroll",
      "It disables onScroll",
      "Event every frame, so frequent setState can jank scrolling",
      "It debounces automatically"
    ],
    "correctIndex": 2,
    "explanation": "Throttle 1 delivers an event per frame; heavy handlers then run constantly during scroll.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Style has shadowOpacity 0.5 and elevation 0 on Android. What shadow shows on Android?",
    "options": [
      "Full iOS-style shadow",
      "No visible elevation shadow, because Android ignores iOS shadow props and elevation is 0",
      "A red shadow",
      "It crashes the render"
    ],
    "correctIndex": 1,
    "explanation": "Android rendering uses elevation; iOS shadow props have no effect there.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Row container width 320 with gap: 10 and three 100-wide children. Total occupied width is?",
    "options": [
      "300",
      "310",
      "330",
      "320 exactly with no slack"
    ],
    "correctIndex": 3,
    "explanation": "Three 100-wide children plus two 10-wide gaps equal 320; gap adds space between items only.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "A box has width 80 and aspectRatio 2. What height does layout use?",
    "options": [
      "160",
      "80",
      "40, because height = width / ratio",
      "Unset, so it collapses"
    ],
    "correctIndex": 2,
    "explanation": "aspectRatio is width/height, so height derives as 80/2 = 40.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "transform: [{scale: 2}] on a 50x50 box in a row. What changes for sibling layout?",
    "options": [
      "Siblings move 50pt apart",
      "The box visually doubles but layout footprint stays 50x50",
      "Row height doubles",
      "The box is clipped to 100x100 in layout"
    ],
    "correctIndex": 1,
    "explanation": "Transforms are visual only; flex layout keeps the original 50x50 bounds.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "A full-screen View has pointerEvents=\"none\" wrapping a Button. Tapping where the button is does what?",
    "options": [
      "Presses the button",
      "Shows a ripple only",
      "Nothing on the button; the touch passes through the whole subtree to elements below",
      "Crashes on Android"
    ],
    "correctIndex": 2,
    "explanation": "pointerEvents none makes the entire subtree transparent to touches.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "FlatList data adds one item at the end; unchanged rows are memoized. Which rows re-render?",
    "options": [
      "All rows every time",
      "Only the new row (plus any whose props changed)",
      "No rows, FlatList never updates",
      "The first row only"
    ],
    "correctIndex": 1,
    "explanation": "With stable keys and memoized rows, incremental data changes re-render only affected rows.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Parent toggles a selectedId outside FlatList data and sets extraData={selectedId}. Tapping a row then?",
    "options": [
      "Visible rows re-render so selection styling can update",
      "The list remounts and loses scroll",
      "Data is rewritten to disk",
      "keyExtractor is ignored"
    ],
    "correctIndex": 0,
    "explanation": "extraData signals FlatList that external state changed, forcing rows to re-render with the new selection.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "onViewableItemsChanged fires with viewableItems [index 2]. Your handler stores the active index. Result?",
    "options": [
      "Active index becomes 2 for logic like autoplay",
      "It scrolls to index 2 automatically",
      "It deletes other items",
      "It only fires on mount"
    ],
    "correctIndex": 0,
    "explanation": "The callback reports newly viewable indices; acting on them is up to your handler.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "New chat messages are prepended to a FlatList with maintainVisibleContentPosition. Expected UX?",
    "options": [
      "Scroll jumps to the very top",
      "Visible messages stay in place instead of jumping",
      "Messages load from network",
      "Row heights become zero"
    ],
    "correctIndex": 1,
    "explanation": "The list preserves the visible anchor when content is added above it.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "createNativeStackNavigator is imported but NavigationContainer is omitted. What breaks?",
    "options": [
      "Nothing; container is optional",
      "The app compiles but navigation state has no owner, so screens fail to render/navigate correctly",
      "Only deep links break",
      "Images stop loading"
    ],
    "correctIndex": 1,
    "explanation": "NavigationContainer owns navigation state and context; a navigator without it cannot function.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "From screen A, navigation.replace('B') runs. Pressing back afterwards goes where?",
    "options": [
      "Back to A",
      "It reloads the app",
      "To the previous route before A, because B replaced A in the stack",
      "It opens B again"
    ],
    "correctIndex": 2,
    "explanation": "replace swaps the top route, so A is gone from history.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "useFocusEffect(() => { fetchData(); return () => cancel(); }, []) on a tab screen. Tabbing away does what?",
    "options": [
      "Cleanup runs when the screen loses focus",
      "Fetch reruns on every render",
      "Screen unmounts immediately",
      "It navigates to another tab"
    ],
    "correctIndex": 0,
    "explanation": "Focus effects clean up on blur, making them ideal for focus-scoped subscriptions or fetches.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Details screen stores route.params.id in useState once. App navigates Details(id=1) then Details(id=2). Screen shows?",
    "options": [
      "Id 2 automatically",
      "It crashes",
      "Nothing; params are getters",
      "Id 1 until you read route.params on later renders or derive state properly"
    ],
    "correctIndex": 3,
    "explanation": "The initial state captured id 1; later param changes need to be read reactively, not copied once.",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "A parent re-renders and passes the same element children object each time to a memoized child. The child?",
    "options": [
      "Always re-renders because children are new",
      "It is undefined behaviour",
      "Skips re-rendering if all props including children keep identity",
      "Mounts twice"
    ],
    "correctIndex": 2,
    "explanation": "Memo compares props by identity; an identical children element preserves the bail-out.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "useEffect(() => { setInterval(() => setTick(t => t+1), 1000); }, []) with no cleanup, component unmounts. What happens?",
    "options": [
      "Interval keeps firing and updating an unmounted component, leaking work",
      "React auto-clears it",
      "The timer is stored in AsyncStorage",
      "The screen stays mounted"
    ],
    "correctIndex": 0,
    "explanation": "Without returning a cleanup, the subscription outlives the component and keeps firing.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "ref={inputRef} is forwarded with useImperativeHandle to expose focus(). Parent calls ref.current.focus(). What runs?",
    "options": [
      "Child state setter",
      "The exposed focus method on the underlying input",
      "A navigation action",
      "AsyncStorage getItem"
    ],
    "correctIndex": 1,
    "explanation": "The handle exposes only focus(), which the parent invokes through the ref.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "A hook calls useState inside if (ready) and ready is false first, true later. Result on the flipping render?",
    "options": [
      "Works silently",
      "State resets only",
      "React throws because hook order changed between renders",
      "It moves the hook to the top automatically"
    ],
    "correctIndex": 2,
    "explanation": "Conditional hooks change call order, which React detects and errors on.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ThemeContext.Provider value={{dark}} is recreated on every parent render. Consumers experience?",
    "options": [
      "No re-renders ever",
      "Re-render on every provider render because value identity changed",
      "They read stale AsyncStorage",
      "They unmount"
    ],
    "correctIndex": 1,
    "explanation": "Consumers re-render when the value object identity changes, even if dark is unchanged.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Multiline TextInput blurOnSubmit={false}: pressing Return does what?",
    "options": [
      "Submits and blurs",
      "Clears the text",
      "Opens the next screen",
      "Inserts a newline and keeps focus"
    ],
    "correctIndex": 3,
    "explanation": "With blurOnSubmit false, Return inserts a newline in multiline fields instead of ending editing.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "TextInput clearButtonMode=\"while-editing\" with text present on iOS. What appears?",
    "options": [
      "A clear button in the field while editing",
      "A submit arrow",
      "A spinner",
      "Nothing, it is Android-only"
    ],
    "correctIndex": 0,
    "explanation": "While-editing shows the (x) clear button on iOS when the field has content.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "enablesReturnKeyAutomatically on an email field with empty text. The return key is?",
    "options": [
      "Always enabled",
      "Enabled only after typing text",
      "Removed from the keyboard",
      "It submits anyway"
    ],
    "correctIndex": 1,
    "explanation": "The return key is disabled while the field is empty, then enables once there is text.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "textContentType=\"oneTimeCode\" on an SMS code field. iOS offers what?",
    "options": [
      "A password vault",
      "A camera scanner",
      "Autofill of the received code",
      "It encrypts the code"
    ],
    "correctIndex": 2,
    "explanation": "The one-time-code type lets iOS suggest autofilling the SMS code into the field.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Pressable android_ripple={{color:'#ccc'}} is pressed on Android. What is seen?",
    "options": [
      "A blue flash only",
      "A native ripple spreads from the touch point",
      "The screen vibrates",
      "It opens the Dev Menu"
    ],
    "correctIndex": 1,
    "explanation": "The ripple foreground/background effect animates from the press point on Android.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "delayLongPress={600}; user holds 700ms then releases. Which events fire?",
    "options": [
      "onLongPress at 600ms, then press-out/release events",
      "onPress immediately",
      "Only onPress",
      "Nothing, the press cancels"
    ],
    "correctIndex": 0,
    "explanation": "Holding past 600ms triggers long-press before release fires the normal press-out sequence.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "A Pressable row in ScrollView steals taps meant as scrolls. Adding delayPressIn={100} mainly helps by?",
    "options": [
      "Blocking scrolling",
      "Caching the row",
      "Letting the scroll gesture win before press-in commits",
      "Increasing hitSlop"
    ],
    "correctIndex": 2,
    "explanation": "Delaying press-in gives the scroll recognizer time to claim the gesture.",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Animated.sequence([timing(a,500), timing(b,500)]).start() starts b when?",
    "options": [
      "Immediately with a",
      "After a finishes at about 500ms",
      "Never",
      "Only on unmount"
    ],
    "correctIndex": 1,
    "explanation": "Sequence runs each animation only after the previous completes.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Animated.parallel([timing(a), timing(b)]) with 300ms and 600ms durations. When does the group finish?",
    "options": [
      "At 300ms",
      "At 900ms",
      "When the screen unmounts",
      "When the longest finishes, about 600ms"
    ],
    "correctIndex": 3,
    "explanation": "Parallel animations run together, so completion waits for the slowest one.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "interpolate inputRange [0,1] to [0,100] with extrapolate 'clamp'; input is 2. Output is?",
    "options": [
      "200",
      "Error",
      "100, clamped at the outputRange end",
      "50"
    ],
    "correctIndex": 2,
    "explanation": "Clamp pins the output to the range end for inputs beyond inputRange.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Animated.decay(v, {velocity: 0.8, deceleration: 0.99}).start() models a value that?",
    "options": [
      "Springs past its target",
      "Jumps instantly",
      "Loops forever",
      "Glides and gradually slows to a stop"
    ],
    "correctIndex": 3,
    "explanation": "Decay applies velocity with deceleration, like a fling coming to rest.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "useNativeDriver:true animating height from 0 to 100. What happens?",
    "options": [
      "It warns and falls back; height animation needs JS-driven layout",
      "It animates on the native driver smoothly",
      "It crashes the app",
      "It converts height to opacity"
    ],
    "correctIndex": 0,
    "explanation": "Native driver cannot animate layout properties such as height, so it warns/falls back.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut) then setState changes a row height. Result?",
    "options": [
      "Navigation occurs",
      "Height change is ignored",
      "AsyncStorage is cleared",
      "The layout change animates with the preset"
    ],
    "correctIndex": 3,
    "explanation": "The preset configures the next layout change, and the subsequent state update animates accordingly.",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "fetch(url, {method:'POST', body: formData}) where formData has a file part. What goes over the wire?",
    "options": [
      "A JSON string",
      "Multipart form-data with fields and the file",
      "A GET query string",
      "Only headers"
    ],
    "correctIndex": 1,
    "explanation": "FormData serializes as multipart/form-data, carrying both text fields and file parts.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "POST JSON.stringify({a:1}) without Content-Type; server expects application/json and returns 415. Fix is?",
    "options": [
      "Add header 'Content-Type': 'application/json'",
      "Switch to AsyncStorage",
      "Disable fetch",
      "Send it as GET"
    ],
    "correctIndex": 0,
    "explanation": "Declaring the JSON content type lets the server parse the body correctly.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "await AsyncStorage.multiSet([['a','1'],['b','2']]); then getItem('a') returns?",
    "options": [
      "['a','1']",
      "2",
      "undefined",
      "'1'"
    ],
    "correctIndex": 3,
    "explanation": "multiSet writes both pairs; getItem for 'a' resolves to the stored string '1'.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "After setItem('temp','x'), getAllKeys() includes what?",
    "options": [
      "'temp' among the stored keys",
      "Values only",
      "Duplicates of temp",
      "Nothing ever"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys lists stored keys from storage, including the just-written 'temp'.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "setItem('obj', {a:1} as any) without stringifying. Reading it back gives?",
    "options": [
      "The same object",
      "A native crash on every platform",
      "An object via implicit conversion",
      "The string '[object Object]', because values must be strings"
    ],
    "correctIndex": 3,
    "explanation": "AsyncStorage stores strings; passing an object coerces uselessly, so stringify first.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "useWindowDimensions in a landscape phone (800x360). width/height are?",
    "options": [
      "width 800, height 360, updating on rotation",
      "width 360 always",
      "Height equals width",
      "Both zero in release"
    ],
    "correctIndex": 0,
    "explanation": "The hook reports current window dimensions and re-renders when rotation changes them.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "PixelRatio.getFontScale() returns 1.3 under larger system text. Meaning?",
    "options": [
      "Screen is 1.3x brighter",
      "Text at fontSize 10 scales to about 13pt by default",
      "Density is 1.3",
      "Navigation scale is 1.3"
    ],
    "correctIndex": 1,
    "explanation": "Font scale multiplies base font sizes, so 10 becomes roughly 13 with a 1.3 setting.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "A render error in a child screen is caught by an Error Boundary above the navigator. User sees?",
    "options": [
      "Forced app kill",
      "Fallback UI from the boundary instead of a blank/red screen",
      "AsyncStorage contents",
      "The previous screenshot"
    ],
    "correctIndex": 1,
    "explanation": "The boundary swaps in fallback UI for the failed subtree while the rest of the app can continue.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "<Switch value={on} onValueChange={setOn} /> user toggles it. What is true?",
    "options": [
      "The switch flips itself with no state",
      "setOn receives the new boolean and value reflects it",
      "Switch stores to disk",
      "It navigates"
    ],
    "correctIndex": 1,
    "explanation": "onValueChange reports the new boolean; controlled value must be updated to display it.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "<Modal visible={false} transparent><Text>Hi</Text></Modal> renders what on screen?",
    "options": [
      "Hi full-screen",
      "Nothing visible; the modal content is hidden",
      "Hi behind the app",
      "A crash because transparent needs animationType"
    ],
    "correctIndex": 1,
    "explanation": "visible false hides the modal subtree regardless of children.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "<ActivityIndicator animating={false} /> shows?",
    "options": [
      "A spinning indicator",
      "A static size label",
      "It still spins because animating is ignored",
      "Nothing; not animating hides it"
    ],
    "correctIndex": 3,
    "explanation": "animating false stops and hides the indicator.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "networking"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "RefreshControl refreshing={loading} onRefresh={load} during pull-to-refresh. When load finishes and setLoading(false) runs, the spinner?",
    "options": [
      "Stays forever",
      "Dismisses because refreshing became false",
      "Crashes",
      "Triggers another refresh"
    ],
    "correctIndex": 1,
    "explanation": "The spinner is controlled by refreshing; clearing loading after the fetch dismisses it.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "What does a TurboModule spec written in TypeScript or Flow generate?",
    "options": [
      "A StyleSheet",
      "A navigation state",
      "Native interface code and type bindings used at build time",
      "An AsyncStorage schema"
    ],
    "correctIndex": 2,
    "explanation": "Codegen reads the spec and generates native glue so JS calls match the declared types.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Why do TurboModules avoid the legacy bridge's message queue?",
    "options": [
      "They cache data in AsyncStorage",
      "They only run on web",
      "JSI calls native methods directly and synchronously where needed",
      "They remove the need for native code"
    ],
    "correctIndex": 2,
    "explanation": "JSI lets JS invoke native modules directly instead of batched asynchronous bridge messages.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What is lazy loading of a TurboModule in the New Architecture?",
    "options": [
      "Caching in AsyncStorage",
      "Loading images lazily",
      "Deferring navigation",
      "Loading it only when first accessed instead of eagerly at startup"
    ],
    "correctIndex": 3,
    "explanation": "TurboModules can initialize on demand, reducing startup cost versus eager legacy modules.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What does EAS Build do for an Expo project?",
    "options": [
      "Runs unit tests in the browser",
      "Edits StyleSheet files",
      "Compiles native binaries in the cloud for stores/devices",
      "Starts Metro"
    ],
    "correctIndex": 2,
    "explanation": "EAS Build produces Android/iOS binaries remotely so developers need not compile locally.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What does EAS Update deliver to installed apps?",
    "options": [
      "A new native binary",
      "AsyncStorage data",
      "JavaScript/asset updates over the air without an app-store rebuild",
      "A new AndroidManifest only"
    ],
    "correctIndex": 2,
    "explanation": "EAS Update ships JS bundle and asset changes OTA, within native-code limits.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What does app.config.js in an Expo project provide over a static app.json?",
    "options": [
      "Automatic translations",
      "Only icons",
      "Linux build scripts",
      "Dynamic computed configuration in JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "app.config.js is evaluated JavaScript, so values can vary by environment or environment variables.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What is expo-constants used for in an Expo app?",
    "options": [
      "Storing passwords",
      "Compiling native code",
      "Reading Expo config and platform constants such as app manifest values",
      "Routing"
    ],
    "correctIndex": 2,
    "explanation": "expo-constants exposes configuration and runtime constants from the Expo manifest/config.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What does selectable on Text allow users to do on supported platforms?",
    "options": [
      "Submit the text as a form",
      "Resize the font",
      "Select and copy the text",
      "Navigate with it"
    ],
    "correctIndex": 2,
    "explanation": "selectable makes Text selectable/copyable like native text controls.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "What does selectionColor on TextInput control (where supported)?",
    "options": [
      "The keyboard theme",
      "Placeholder colour",
      "The colour of selected text highlight",
      "Cursor blinking rate only"
    ],
    "correctIndex": 2,
    "explanation": "selectionColor tints the highlight shown over selected text in the input.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What does resizeMethod on Image choose between for local resources?",
    "options": [
      "Caching policy",
      "Cropping versus stretching only",
      "Format conversion",
      "'auto' resizing versus 'scale' or 'resize' decoding strategies"
    ],
    "correctIndex": 3,
    "explanation": "resizeMethod selects how the image is resized/decoded (auto, scale, resize), affecting quality and memory.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Why pass headers in an Image source uri object for a protected remote image?",
    "options": [
      "To compress it",
      "To resize it",
      "To send auth headers the image request needs",
      "To store it in AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Source uri objects can carry headers, enabling authenticated remote images to load.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What does defaultSource play while a remote Image loads?",
    "options": [
      "It is the final image",
      "A cached copy in AsyncStorage",
      "A higher-resolution variant",
      "A placeholder shown until the real source loads"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource displays during load so the slot is not blank while the network image arrives.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "What does StyleSheet.hairlineWidth give a border thickness?",
    "options": [
      "Always 2px",
      "A shadow width",
      "One dp exactly everywhere",
      "The thinnest line the screen can draw crisply"
    ],
    "correctIndex": 3,
    "explanation": "hairlineWidth is the platform's thinnest visible line, useful for hairline separators.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "What does StyleSheet.flatten do with an array of styles?",
    "options": [
      "It validates in release",
      "It converts to CSS",
      "It caches to disk",
      "It merges them into one style object with later entries winning"
    ],
    "correctIndex": 3,
    "explanation": "flatten resolves style arrays/registered styles into a single object, later values overriding earlier.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Why keep StyleSheet.create objects at module scope for list rows?",
    "options": [
      "Metro requires it",
      "It enables navigation",
      "It persists to disk",
      "Registered styles are reused and avoid recreating objects each render"
    ],
    "correctIndex": 3,
    "explanation": "Module-scope styles are created once and reused, cutting allocation churn in hot rows.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What does zIndex do for overlapping siblings in React Native?",
    "options": [
      "Changes networking priority",
      "It focuses an element",
      "It sets elevation on iOS only as shadow",
      "It orders rendering of overlapping siblings/absolute elements"
    ],
    "correctIndex": 3,
    "explanation": "zIndex controls paint order for overlapping views, complementing document order.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What does the touch target guidance around 44pt relate to?",
    "options": [
      "Font size minima",
      "Scroll speed",
      "Image DPI",
      "Minimum comfortable tap area for reliable touch"
    ],
    "correctIndex": 3,
    "explanation": "Platform guidance favours roughly 44pt targets so fingers can hit controls reliably.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What does importantForAccessibility do on a View?",
    "options": [
      "Enables touch",
      "Sets accessibilityLabel",
      "Hides from screenshots",
      "Priority for focus order in VoiceOver/TalkBack traversal including auto/yes/no distinctions"
    ],
    "correctIndex": 3,
    "explanation": "It controls whether the element (and children) are important/included for accessibility traversal.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Why test performance on a release build on a low-end device?",
    "options": [
      "Profiling is impossible otherwise",
      "Dev builds are faster",
      "Low-end devices always match dev",
      "Release builds strip development aids and show real Hermes/native costs under constraints"
    ],
    "correctIndex": 3,
    "explanation": "Development builds include warnings, extra layers and no minification, so they misrepresent shipped performance.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What does Hermes improve compared with the older JSC setup in typical RN apps?",
    "options": [
      "It replaces FlatList",
      "It removes the need for native modules",
      "It auto-translates strings",
      "Faster startup and lower memory for JS in production builds"
    ],
    "correctIndex": 3,
    "explanation": "Hermes pre-compiles JS to bytecode, improving startup time and memory in release builds.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What is inline requires (require cycle / lazy requires) used in Metro config for?",
    "options": [
      "Routing",
      "Caching images",
      "Encrypting storage",
      "Deferring module evaluation until first use to speed startup"
    ],
    "correctIndex": 3,
    "explanation": "Lazy/inline requires postpone module execution until needed, trimming cold-start work.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does a source map let a debugger do with a minified bundle error?",
    "options": [
      "Replace the dev server",
      "Store the bundle in AsyncStorage",
      "Sign the app",
      "Map stack frames back to original source locations"
    ],
    "correctIndex": 3,
    "explanation": "Source maps translate minified frames to original files/lines for readable debugging.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What does LogBox.ignoreAllLogs(true) in development risk?",
    "options": [
      "It hides useful warnings you may need during development",
      "It crashes Metro",
      "It clears AsyncStorage",
      "It disables touch"
    ],
    "correctIndex": 0,
    "explanation": "Suppressing all logs also hides real bugs; scope suppression to known noisy messages instead.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Why is blocking the JS thread with a long synchronous loop felt as frozen touches?",
    "options": [
      "Gestures and renders wait for the JS thread to free up",
      "Native code stops",
      "Images fail to decode",
      "Navigation pauses permanently"
    ],
    "correctIndex": 0,
    "explanation": "Touches, state updates and renders are processed on the JS thread; a busy loop delays them all.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "What does the React Native DevTools/Flipper-era element inspector help verify?",
    "options": [
      "Only network headers",
      "Store signing",
      "AsyncStorage contents only",
      "Component tree, props/state and layout bounds of the running app"
    ],
    "correctIndex": 3,
    "explanation": "Inspectors show the live component hierarchy and selected element's props and layout.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What does fetch do with a URL that contains query parameters built by hand?",
    "options": [
      "It encodes spaces automatically and drops the query",
      "It rejects URLs with ? in them",
      "It sends that URL as-is to the server",
      "It stores them in AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "fetch issues the given URL including its query string; encoding dynamic values yourself avoids broken requests.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Why wrap a fetch in a custom hook with cleanup in a screen effect?",
    "options": [
      "To cache images",
      "To enable native driver",
      "To change the HTTP method",
      "To avoid setting state after unmount and cancel stale work"
    ],
    "correctIndex": 3,
    "explanation": "Cleanup cancels or ignores late responses, preventing state updates on unmounted screens.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does a 429 response from an API usually instruct a mobile client to do?",
    "options": [
      "Retry immediately in a tight loop",
      "Clear AsyncStorage",
      "Switch to another navigator",
      "Back off and retry later instead of hammering the API"
    ],
    "correctIndex": 3,
    "explanation": "429 means rate-limited; exponential backoff respects the limit instead of worsening it.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "performance"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Why should an API base URL not be hardcoded per component?",
    "options": [
      "It breaks StyleSheet",
      "It is only for web",
      "Per-component copies drift and cannot switch environments centrally",
      "Fetch forbids constants"
    ],
    "correctIndex": 2,
    "explanation": "A single config module keeps dev/staging/prod URLs consistent across the app.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What is AsyncStorage NOT suited to store despite being persistent?",
    "options": [
      "A small settings flag",
      "A JSON user profile",
      "Large blobs such as videos or many megabytes of data",
      "A session token string"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage suits small key-value data; large media belongs in files or a dedicated store.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does removeItem on AsyncStorage do to other keys?",
    "options": [
      "Clears everything",
      "Merges remaining keys",
      "Deletes keys with the same prefix only",
      "Deletes only that key and leaves the rest"
    ],
    "correctIndex": 3,
    "explanation": "removeItem deletes one key; clear() is the operation that wipes all keys.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Why wrap stored JSON parsing in try/catch on read?",
    "options": [
      "Parsing throws on every read normally",
      "JSON.parse needs network",
      "AsyncStorage returns objects",
      "Stored data may be corrupt or from an older schema, so parse errors must not crash startup"
    ],
    "correctIndex": 3,
    "explanation": "Defensive parsing treats missing/corrupt/legacy payloads as absent data instead of a crash.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "What does I18nManager.isRTL indicate in React Native?",
    "options": [
      "The device locale uses a right-to-left layout direction",
      "The network is mirrored",
      "Images are flipped",
      "The keyboard is RTL"
    ],
    "correctIndex": 0,
    "explanation": "isRTL reflects the current layout direction, letting styles account for RTL interfaces.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What does Dimensions.get('screen') differ from 'window' by?",
    "options": [
      "Nothing on modern phones",
      "Window is for Android only",
      "Screen is rotation-locked",
      "Screen includes areas such as the status bar, window is the app window"
    ],
    "correctIndex": 3,
    "explanation": "Screen dimensions cover the full display area; window covers the app's window, which is usually what layouts need.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Why does StatusBar styling matter on translucent Android bars?",
    "options": [
      "It changes the app icon",
      "It locks rotation",
      "It enables networking",
      "Content draws under the bar, so bar style affects legibility"
    ],
    "correctIndex": 3,
    "explanation": "With translucent bars, content sits under the status area, so bar background style influences contrast.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What does a .native.js extension target when Metro resolves imports?",
    "options": [
      "Only Android",
      "Only iOS",
      "Both iOS and Android native builds, in preference to web or generic fallbacks",
      "Emulators only"
    ],
    "correctIndex": 2,
    "explanation": ".native.js is picked for native platforms (iOS/Android) ahead of generic files, but behind platform-specific ones.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What is a Fabric host component spec responsible for defining?",
    "options": [
      "Props and events the native view exposes to JS, enforced by codegen",
      "The app icon",
      "Navigation routes",
      "Storage keys"
    ],
    "correctIndex": 0,
    "explanation": "The spec declares props/events so codegen can generate the JS-native contract for Fabric components.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Why might TurboModuleRegistry.get return null for an unlinked legacy-era name?",
    "options": [
      "TurboModules must be registered under the new architecture name/spec at startup",
      "It needs AsyncStorage",
      "It needs a NavigationContainer",
      "Registry only works in release"
    ],
    "correctIndex": 0,
    "explanation": "New Architecture modules resolve through TurboModuleRegistry by their registered spec name.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "What does expo-router add to an Expo project conceptually?",
    "options": [
      "File-based routing where files under app/ become routes",
      "A replacement for StyleSheet",
      "AsyncStorage sync",
      "Native module codegen"
    ],
    "correctIndex": 0,
    "explanation": "Expo Router maps the app/ directory structure to navigation routes automatically.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What does expo-doctor check in an Expo project?",
    "options": [
      "Only icon sizes",
      "AsyncStorage values",
      "Screenshot colours",
      "Common misconfigurations and dependency/version issues in the project"
    ],
    "correctIndex": 3,
    "explanation": "expo-doctor diagnoses setup problems such as mismatched SDK packages and invalid config.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Why does a Screen Reader user need accessibilityRole on a custom tappable View?",
    "options": [
      "It colours the view",
      "It sets the font",
      "Without it the element may not be announced as a button/control at all",
      "It enables scrolling"
    ],
    "correctIndex": 2,
    "explanation": "Role conveys control type (button, link, etc.) so assistive tech announces how to interact.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What does accessibilityState checked communicate that a label alone does not?",
    "options": [
      "Colour",
      "Network status",
      "Font size",
      "Toggle/expanded/selected state of a control"
    ],
    "correctIndex": 3,
    "explanation": "State props convey dynamic attributes like checked, disabled or selected to assistive technology.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Why pair colour with text/icon in error feedback for accessibility?",
    "options": [
      "Colour alone fails colour-blind users and grayscale contexts",
      "Text slows the UI",
      "Icons cannot be coloured",
      "Red is reserved by the OS"
    ],
    "correctIndex": 0,
    "explanation": "Meaning must not rely on colour alone; redundant text or icon cues keep errors perceivable.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What does allowing system font scaling (not disabling it) do for low-vision users?",
    "options": [
      "Nothing",
      "It shrinks all text",
      "It locks the layout",
      "It honours their larger-text preference so content stays readable"
    ],
    "correctIndex": 3,
    "explanation": "Respecting font scaling lets users enlarge text; layouts must tolerate it rather than suppressing it.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "What does a percentage width like '50%' resolve against in React Native flex layout?",
    "options": [
      "The screen width",
      "The device DPI",
      "The sibling's width",
      "The parent container's width"
    ],
    "correctIndex": 3,
    "explanation": "Percentage dimensions resolve against the parent's corresponding dimension.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does alignContent do that justifyContent does not, in a wrapped row?",
    "options": [
      "Sets text alignment",
      "Sets item colours",
      "Changes scroll direction",
      "Controls spacing of wrapped lines along the cross axis when there is extra space"
    ],
    "correctIndex": 3,
    "explanation": "alignContent distributes whole wrapped lines; justifyContent distributes items within a line.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What does flexShrink let an item do on overflow?",
    "options": [
      "Grow beyond flex",
      "Become absolutely positioned",
      "Wrap to a new line",
      "Shrink below its content size proportionally when siblings overflow"
    ],
    "correctIndex": 3,
    "explanation": "flexShrink allows items to contract (default 0 in RN for many cases) so the row fits.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "What does minHeight actually prevent on a flex child?",
    "options": [
      "It prevents scrolling",
      "It fixes width",
      "It caps growth",
      "It prevents the child collapsing below that height even under shrink pressure"
    ],
    "correctIndex": 3,
    "explanation": "minHeight floors the size, overriding shrink attempts below the floor.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "How does SectionList render separators between sections differently from FlatList?",
    "options": [
      "It cannot",
      "It disables sticky headers",
      "It merges sections into one array",
      "Section separators/headers are first-class via renderSectionHeader and section data"
    ],
    "correctIndex": 3,
    "explanation": "SectionList models grouped data natively with section headers/footers and separators.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "What does stickySectionHeadersEnabled={false} on SectionList change?",
    "options": [
      "It disables the section headers entirely",
      "Section headers scroll away instead of sticking to the top",
      "It merges all sections",
      "It sorts sections alphabetically"
    ],
    "correctIndex": 1,
    "explanation": "Disabling sticky headers lets them scroll off with content, while true pins the current section header.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "TurboModule spec declares syncNumber(): number. JS calls TurboModules.X.syncNumber(). What returns?",
    "options": [
      "A Promise<number> that resolves later",
      "The number synchronously through JSI",
      "An AsyncStorage string",
      "A navigation action"
    ],
    "correctIndex": 1,
    "explanation": "A synchronous TurboModule method returns its value directly via JSI without a promise hop.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "TurboModuleRegistry.get('Missing') returns null in a New Architecture app. Calling a method on it does what?",
    "options": [
      "Falls back to AsyncStorage",
      "Returns 0 silently",
      "Throws, because there is no module instance to call",
      "Navigates home"
    ],
    "correctIndex": 2,
    "explanation": "Null means no registered module; dereferencing it fails rather than silently defaulting.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "eas build --platform android completes. What artifact do you get?",
    "options": [
      "A JS bundle only",
      "An OTA update",
      "A StyleSheet",
      "An installable Android binary (AAB/APK per profile)"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build compiles and signs a native Android artifact ready for distribution/testing.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "app.config.js exports ({extra}) => ({...}) using process.env.API_URL. Why?",
    "options": [
      "To resize images",
      "To embed secrets safely in JS",
      "To compute config per environment at build/config time",
      "To replace Metro"
    ],
    "correctIndex": 2,
    "explanation": "Dynamic config reads environment variables so dev/staging/prod values differ without editing app.json.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Constants.expoConfig?.extra?.apiUrl is read in an Expo app. Where does extra come from?",
    "options": [
      "AsyncStorage",
      "The expo config's extra field",
      "A native module",
      "FlatList data"
    ],
    "correctIndex": 1,
    "explanation": "expo-constants surfaces config values such as extra.apiUrl defined in app config.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "networking"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "<Text selectable> long paragraph, user long-presses a word on iOS. What becomes possible?",
    "options": [
      "The app navigates",
      "The paragraph is deleted",
      "Selection handles appear so the text can be copied",
      "The font doubles"
    ],
    "correctIndex": 2,
    "explanation": "selectable enables native text selection/copy affordances on the Text.",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "TextInput selectionColor=\"#f00\" on supporting platforms. Selected text shows?",
    "options": [
      "Blue highlight always",
      "Green cursor only",
      "It clears selection",
      "A red-tinted selection highlight"
    ],
    "correctIndex": 3,
    "explanation": "selectionColor tints the selection highlight over the chosen text.",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Image resizeMethod=\"resize\" versus \"scale\" for a large local PNG on Android. Broadly, resize?",
    "options": [
      "Re-decodes at the target size, trading CPU for memory/quality differently than scale",
      "Only affects network",
      "Deletes the file",
      "Changes aspect ratio"
    ],
    "correctIndex": 0,
    "explanation": "resize decodes/resizes the bitmap, while scale draws scaled; modes differ in quality and memory trade-offs.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Remote Image source={{uri, headers:{Authorization:'Bearer t'}}} returns 401 without the header object. With it, the request?",
    "options": [
      "Sends the Authorization header and can succeed",
      "Ignores headers",
      "Stores the image in AsyncStorage",
      "Posts a form instead"
    ],
    "correctIndex": 0,
    "explanation": "Uri source objects carry headers, so authenticated image endpoints receive the token.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "defaultSource is a 1x1 gray pixel; remote image loads slowly. Before load finishes, the slot shows?",
    "options": [
      "A crash",
      "The gray placeholder",
      "The final image at low opacity",
      "Nothing, layout collapses"
    ],
    "correctIndex": 1,
    "explanation": "defaultSource fills the slot until the remote source arrives, avoiding a blank hole.",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "borderBottomWidth: StyleSheet.hairlineWidth on a high-density phone. The separator is?",
    "options": [
      "Always invisible",
      "Always 3dp thick",
      "The thinnest crisp line the display can draw",
      "A shadow"
    ],
    "correctIndex": 2,
    "explanation": "hairlineWidth adapts to density to draw a one-device-pixel hairline.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "StyleSheet.flatten([styles.a, {opacity: 0.2}, styles.b]) where b has no opacity. Resulting opacity?",
    "options": [
      "0.2 from the inline object, since b does not override it",
      "1",
      "It throws",
      "styles.a opacity"
    ],
    "correctIndex": 0,
    "explanation": "Flatten merges in order with later defined properties winning; b omits opacity so 0.2 stands.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Styles created inside render for a 1,000-row list are recreated each render. Compared with module scope, this causes?",
    "options": [
      "Fewer allocations",
      "Automatic persistence",
      "More object churn and style reprocessing per render",
      "Faster scroll"
    ],
    "correctIndex": 2,
    "explanation": "Recreating style objects per render allocates constantly; module-scope registration reuses them.",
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
    "question": "Two absolute siblings overlap; the later one has zIndex 1, earlier has zIndex 5. Which paints on top?",
    "options": [
      "Later always wins",
      "Earlier in JSX always wins",
      "Hit testing decides",
      "The zIndex 5 sibling paints above"
    ],
    "correctIndex": 3,
    "explanation": "Higher zIndex paints above lower values among overlapping siblings.",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "A 20x20 icon-only Pressable has no label and no expanded hit area. Accessibility/usability issue is?",
    "options": [
      "Perfectly fine everywhere",
      "Too small to tap reliably, below platform target guidance",
      "It scrolls the list",
      "It breaks FlatList"
    ],
    "correctIndex": 1,
    "explanation": "Tiny targets fail touch guidance and are hard to hit accurately, especially motor-impaired users.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "View importantForAccessibility=\"no-hide-descendants\" wraps a button. Screen reader traversal?",
    "options": [
      "Button is announced first",
      "The subtree is hidden from accessibility traversal",
      "Button gets focus twice",
      "It becomes a link"
    ],
    "correctIndex": 1,
    "explanation": "no-hide-descendants excludes the view and its descendants from accessibility.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Release build scrolls at 60fps but dev build janks on same device. Most likely explanation?",
    "options": [
      "Hermes is broken",
      "The device changed",
      "Dev warnings/overlays and unminified code add overhead absent in release",
      "Release disables images"
    ],
    "correctIndex": 2,
    "explanation": "Development builds carry diagnostics and non-optimized JS, so judge shipped smoothness on release.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "App startup drops after enabling Hermes in release. Why?",
    "options": [
      "Hermes precompiles JS to bytecode, speeding parse/startup",
      "It removes native modules",
      "It caches in AsyncStorage",
      "It minifies images"
    ],
    "correctIndex": 0,
    "explanation": "Bytecode removes parse time from startup, improving cold-start on production builds.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Metro config enables inline requires and startup improves. What changed?",
    "options": [
      "Modules execute lazily on first require instead of all upfront",
      "Images preload",
      "Styles flatten",
      "Navigation pre-renders"
    ],
    "correctIndex": 0,
    "explanation": "Lazy evaluation defers module initialization until actually needed.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Minified production stack shows bundle line 1 col 99999. With a source map uploaded, the debugger shows?",
    "options": [
      "Only hex dumps",
      "Nothing useful",
      "The original file and line that threw",
      "AsyncStorage keys"
    ],
    "correctIndex": 2,
    "explanation": "Source maps translate generated positions back to original source for diagnosis.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LogBox.ignoreAllLogs(true) is left on in development. A new real warning appears. You?",
    "options": [
      "See it in release only",
      "It prints to stderr loudly",
      "Never see it, because all LogBox warnings are suppressed",
      "It crashes the app"
    ],
    "correctIndex": 2,
    "explanation": "Ignoring all logs hides every warning, including genuine new bugs.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "A 400ms synchronous sort runs in onPress. Taps feel frozen because?",
    "options": [
      "The JS thread is blocked, delaying touch/state/render work",
      "The GPU is disabled",
      "AsyncStorage locked",
      "Navigation is paused forever"
    ],
    "correctIndex": 0,
    "explanation": "Heavy synchronous JS blocks the thread that processes presses and renders, so input feels stuck.",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Element inspector shows a row's bounds wider than its visible card. What do you verify?",
    "options": [
      "Only network timing",
      "Whether overflow/padding makes the touch/layout box larger than the visual card",
      "Image formats",
      "Storage keys"
    ],
    "correctIndex": 1,
    "explanation": "Layout bounds in the inspector reveal mismatch between hit/layout area and drawn visuals.",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "fetch(url + '?q=' + encodeURIComponent(userQuery)) with userQuery 'a b&c'. The query sent is?",
    "options": [
      "Raw 'a b&c' which corrupts params",
      "A form POST body",
      "It throws before sending",
      "Properly encoded so spaces and & do not break the query"
    ],
    "correctIndex": 3,
    "explanation": "encodeURIComponent escapes spaces and ampersands, keeping one query parameter intact.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Cleanup in a data-fetching hook aborts the controller on unmount. A late response arriving afterwards?",
    "options": [
      "Still sets state fully",
      "Navigates away",
      "Is aborted/ignored, so no setState on an unmounted screen",
      "Crashes the fetcher"
    ],
    "correctIndex": 2,
    "explanation": "AbortSignal cancellation stops in-flight work and the guard prevents stale state updates.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "API returns 429 during a retry loop with no delay. Correct client behaviour is?",
    "options": [
      "Retry instantly forever",
      "Clear local storage",
      "Back off with increasing delay before retrying",
      "Switch screen"
    ],
    "correctIndex": 2,
    "explanation": "Backoff respects rate limits; hammering a 429 endpoint only prolongs throttling.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Config module exports API_URL from env; three screens import it. Switching staging->prod requires?",
    "options": [
      "Editing every screen",
      "Rebuilding native code",
      "Nothing, it auto-switches",
      "Changing the single config value/source"
    ],
    "correctIndex": 3,
    "explanation": "Central config means one place changes per environment instead of scattered literals.",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "You store a 40MB video base64 string in AsyncStorage and reads become slow. What went wrong?",
    "options": [
      "Keys were too short",
      "AsyncStorage suits small strings, not large media blobs",
      "JSON.parse is forbidden",
      "The video needed a header"
    ],
    "correctIndex": 1,
    "explanation": "Large blobs belong in the file system or media libraries; AsyncStorage is for small key-value pairs.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "After logout you removeItem('session') but leave 'prefs'. Reading prefs afterwards?",
    "options": [
      "Cleared too",
      "Impossible to know",
      "Still returns the stored prefs string",
      "Returns an object"
    ],
    "correctIndex": 2,
    "explanation": "removeItem deletes only its key; other keys remain readable.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Stored value 'not-json{' is parsed on launch with try/catch fallback to defaults. Outcome?",
    "options": [
      "App crashes at parse",
      "Defaults are used instead of crashing",
      "It repairs the string",
      "It navigates to login always"
    ],
    "correctIndex": 1,
    "explanation": "Catching parse errors and falling back keeps corrupt/legacy data from blocking startup.",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Device is RTL (Arabic locale). I18nManager.isRTL is true, so row layout with flexDirection row?",
    "options": [
      "Rows flip to right-to-left visual order",
      "Rows become vertical",
      "Text disappears",
      "Images invert"
    ],
    "correctIndex": 0,
    "explanation": "RTL flips row direction automatically; designing with flex respects the mirrored layout.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "StatusBar barStyle=\"light-content\" over a dark photo header. Result?",
    "options": [
      "Dark icons on dark photo",
      "Light status icons legible on the dark header",
      "Bar hidden entirely",
      "Clock changes colour"
    ],
    "correctIndex": 1,
    "explanation": "Light-content suits dark backgrounds so system icons stay readable.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "accessibility"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Both Widget.native.js and Widget.js exist; bundling for Android picks?",
    "options": [
      "Widget.js always",
      "Widget.web.js",
      "The .native.js file for native platforms",
      "Neither, it errors"
    ],
    "correctIndex": 2,
    "explanation": "Native resolution prefers .native.js over the generic file for iOS/Android bundles.",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "app/(tabs)/settings.tsx exists in Expo Router. Its route is?",
    "options": [
      "/settings",
      "settings.js route",
      "It is not routable",
      "(tabs) literally in the URL"
    ],
    "correctIndex": 0,
    "explanation": "Parenthesized segments group routes without appearing in the URL path.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "expo-doctor flags a package version mismatch after an SDK upgrade. Next step is?",
    "options": [
      "Ignore it forever",
      "Edit node_modules by hand",
      "Align the package to the SDK version (e.g. via expo install)",
      "Delete app.json"
    ],
    "correctIndex": 2,
    "explanation": "Doctor reports skew; installing the SDK-compatible version resolves it properly.",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Custom toggle View has onPress but no accessibilityRole. VoiceOver announces it as?",
    "options": [
      "Button automatically because it is tappable",
      "Text only, without button semantics",
      "A link",
      "A slider"
    ],
    "correctIndex": 1,
    "explanation": "Without a role, assistive tech does not know it is an interactive button-like control.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Switch gets accessibilityState={{checked:true}}. Screen reader conveys?",
    "options": [
      "Checked/on state",
      "Font size",
      "Colour",
      "Expanded state only"
    ],
    "correctIndex": 0,
    "explanation": "checked state is announced for toggle controls.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Error text is red-only with no message change. Colour-blind users get?",
    "options": [
      "Full error meaning",
      "Nothing",
      "Only a vibration",
      "A larger font automatically"
    ],
    "correctIndex": 1,
    "explanation": "Colour alone does not convey the error; text/icon redundancy is required.",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "User sets system font scale 1.6; your Text has no maxFontSizeMultiplier and layout wraps badly. Cause?",
    "options": [
      "Hermes bug",
      "AsyncStorage corruption",
      "Text scaled up, overflowing fixed containers",
      "Navigation state"
    ],
    "correctIndex": 2,
    "explanation": "Uncapped scaling enlarges text by design; flexible layouts must accommodate it.",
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
    "question": "Parent width 200, child width '50%'. Child layout width is?",
    "options": [
      "50",
      "200",
      "100, half of the parent",
      "Unset"
    ],
    "correctIndex": 2,
    "explanation": "Percentages resolve against the parent dimension, so 50% of 200 is 100.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Wrapped row: alignContent 'space-between' with extra cross space. What spreads apart?",
    "options": [
      "Items within each line only",
      "The wrapped lines themselves",
      "Columns only",
      "Scroll indicators"
    ],
    "correctIndex": 1,
    "explanation": "alignContent distributes lines along the cross axis when wrapping leaves free space.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Row children overflow; one has flexShrink 1, others 0 (RN default). What happens?",
    "options": [
      "All shrink equally",
      "The shrinkable child contracts while others keep size",
      "Row wraps",
      "Children disappear"
    ],
    "correctIndex": 1,
    "explanation": "Only shrink-enabled items give up space under overflow pressure.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Child with minHeight 60 is squeezed by flex siblings. Its height stays at least?",
    "options": [
      "0",
      "60",
      "Sibling height",
      "100"
    ],
    "correctIndex": 1,
    "explanation": "minHeight floors the height regardless of shrink pressure.",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "SectionList data has sections A(2 items) and B(1). renderSectionHeader for B shows when?",
    "options": [
      "Always at top",
      "Never",
      "When scrolling reaches section B's location (sticky if enabled)",
      "Only on Android"
    ],
    "correctIndex": 2,
    "explanation": "Section headers render at their section boundary and stick while that section scrolls.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "stickySectionHeadersEnabled={false} on SectionList: scrolling past section A header does what?",
    "options": [
      "Header sticks forever",
      "Header scrolls off with content",
      "Next section merges",
      "List stops scrolling"
    ],
    "correctIndex": 1,
    "explanation": "Non-sticky headers move away with the list instead of pinning.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Fabric spec adds a new onCopy event prop. Codegen regenerates what for JS/native?",
    "options": [
      "Only app icons",
      "The typed prop/event plumbing between JS and native view",
      "Navigation routes",
      "Storage migrations"
    ],
    "correctIndex": 1,
    "explanation": "Codegen updates generated interfaces so the new event flows between layers safely.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "A JS call to a TurboModule method returns before native work finishes (async spec). Caller uses?",
    "options": [
      "Immediate return value",
      "await on the returned promise",
      "A callback argument never",
      "AsyncStorage polling"
    ],
    "correctIndex": 1,
    "explanation": "Async TurboModule methods return promises that resolve with the native result.",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "networking"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "KeyBoardAvoidingView behavior=\"padding\" on iOS with keyboard open. Content does what?",
    "options": [
      "Zoom in flashes",
      "It adds bottom padding equal to keyboard height so inputs stay visible",
      "It navigates back",
      "It hides the tab bar permanently"
    ],
    "correctIndex": 1,
    "explanation": "Padding behavior lifts content by the keyboard height, keeping focused inputs visible.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Modal animationType=\"slide\" visible flips true. What animates?",
    "options": [
      "The underlying list only",
      "Nothing, modals never animate",
      "The modal slides in over the app",
      "AsyncStorage writes"
    ],
    "correctIndex": 2,
    "explanation": "animationType controls how the modal enters/exits; slide moves it vertically.",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "animations"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "SectionList onEndReachedThreshold={0} fires too late for slow networks to preload. Raising it to 0.5?",
    "options": [
      "Disables pagination",
      "Fires when within half a viewport of the end, earlier",
      "Clears sections",
      "Sorts sections"
    ],
    "correctIndex": 1,
    "explanation": "Threshold is in viewport lengths from the end; larger values trigger loading earlier.",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  }
];

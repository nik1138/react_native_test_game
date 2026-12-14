// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "View 组件在 React Native 应用中起什么作用？",
    "options": [
      "它直接将原始文本渲染到屏幕上",
      "它是一个使用 Flexbox 布局子组件的容器，还可以处理触摸和样式",
      "它获取远程数据并缓存响应",
      "它自行在不同屏幕之间导航"
    ],
    "correctIndex": 1,
    "explanation": "View 是布局的基本构建块：子元素使用 Flexbox 定位，并支持 style、触摸处理以及无障碍属性。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "为什么 React Native 中的原始字符串必须用 Text 组件包裹？",
    "options": [
      "Text 会自动将字符串转换为大写",
      "裸字符串允许使用，但默认以斜体渲染",
      "React Native 只通过 Text 渲染文本，Text 之外的裸字符串会引发运行时错误",
      "Text 只在列表内部才需要"
    ],
    "correctIndex": 2,
    "explanation": "原生层期望得到文本节点；直接放在 View 内的字符串会抛出不变量错误（invariant error），所以所有文案都应放在 <Text> 中。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Image 上的 resizeMode 属性控制什么？",
    "options": [
      "网络图片的压缩质量",
      "图片是否缓存到磁盘",
      "动画 GIF 的播放速度",
      "图片如何调整尺寸以适配其容器，例如 cover、contain 或 stretch"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode 决定图片内容在其边界内如何缩放：cover 会裁剪填充，contain 会完整适配，stretch 会拉伸填充。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "React Native 中默认的 flexDirection 是什么？",
    "options": [
      "column，自上而下堆叠子元素",
      "row，自左向右堆叠子元素",
      "row-reverse",
      "column-reverse"
    ],
    "correctIndex": 0,
    "explanation": "React Native 默认使用 flexDirection: 'column'，与网页 CSS 默认的 row 不同，所以除非更改，否则子元素会竖向堆叠。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "为什么要使用 StyleSheet.create，而不是只用内联样式对象？",
    "options": [
      "它会将样式编译为样式表文件中的 CSS 类",
      "它会提前注册样式、捕获拼写错误，并避免每次渲染都重新创建对象",
      "它会自动使样式响应屏幕尺寸",
      "它使 Flexbox 布局不再需要"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create 会校验属性名并创建稳定的样式对象，比每次渲染都构建新的内联对象更廉价、也更安全。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "FlatList 能做到而普通 ScrollView 加 map 做不到的是什么？",
    "options": [
      "它会自动按字母顺序对数据排序",
      "它在远程服务器上渲染条目",
      "它对渲染进行虚拟化，只挂载可见窗口附近的条目",
      "它会自动将列表转换为原生表格视图"
    ],
    "correctIndex": 2,
    "explanation": "FlatList 会回收和窗口化行，一次只渲染一个子集，因此长列表无需同时挂载每一行也能流畅滚动。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "栈导航器（stack navigator）最适合用于什么场景？",
    "options": [
      "在标签页中并排展示多个目的地",
      "在抽屉内渲染列表",
      "在不同屏幕之间切换主题",
      "在一个屏幕序列中前进和后退，例如压入和弹出页面"
    ],
    "correctIndex": 3,
    "explanation": "栈导航器管理屏幕历史：导航会压入新屏幕，返回会弹出它，符合常见的层层深入流程。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "React Native 组件树中数据通常如何流动？",
    "options": [
      "通过 props 从父组件自上而下流向子组件，而状态由本地拥有",
      "仅向上流动，通过全局变量从子组件状态流向父组件",
      "通过文件系统横向流动",
      "通过直接修改双向流动"
    ],
    "correctIndex": 0,
    "explanation": "React 的数据流是单向的：父组件向下传递 props，子组件通过调用父组件提供的回调来请求更改。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "在 React Native 中调用 useState 的 setter 会发生什么？",
    "options": [
      "应用会重启 JavaScript 运行时",
      "组件会使用新的状态值重新渲染",
      "该值会自动写入存储",
      "只有下一个屏幕能看到变化"
    ],
    "correctIndex": 1,
    "explanation": "调用状态 setter 会安排组件（及受影响的子组件）使用更新后的值重新渲染。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "什么使 TextInput 成为受控组件？",
    "options": [
      "它被放在表单元素内",
      "它使用 ref 在提交时读取其值",
      "它的值来自状态，并通过 onChangeText 在每次击键时更新该状态",
      "它将 keyboardType 设置为 default"
    ],
    "correctIndex": 2,
    "explanation": "受控输入将 value={state} 与 onChangeText 配对，使 React 状态成为文本的唯一真相来源。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Pressable 与较旧的 Touchable 组件有何不同？",
    "options": [
      "它只能在 Android 上使用",
      "基本点按需要手势处理库",
      "它无法接受自定义样式",
      "它暴露了按压状态，并与现代 responder 系统配合工作，是推荐的 API"
    ],
    "correctIndex": 3,
    "explanation": "Pressable 是当前推荐的触摸组件：它提供接收 pressed、hover 和聚焦信息的样式函数。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "React Native 中的 Animated API 提供什么？",
    "options": [
      "一个用于描述基于时间的动画的库，由 Animated.Value 等值驱动",
      "不同导航器之间自动的屏幕过渡",
      "与网页完全相同的 CSS 关键帧支持",
      "状态管理的替代方案"
    ],
    "correctIndex": 0,
    "explanation": "Animated 允许你用计时或弹簧物理随时间插值数值，并将它们绑定到 opacity 或 transform 等样式上。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "React Native 网络代码中 fetch 返回什么？",
    "options": [
      "直接返回解析后的 JSON 主体",
      "一个解析为 Response 的 Promise，然后你用 .json() 等方法转换它",
      "发送到服务器的请求数组",
      "显示响应的原生视图"
    ],
    "correctIndex": 1,
    "explanation": "与网页一样，fetch 解析为一个 Response 对象；主体必须异步读取，例如使用 response.json()。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "AsyncStorage 是什么类型的存储？",
    "options": [
      "同步关系型数据库",
      "用于存放密码和令牌的加密保险库",
      "用于字符串的异步、未加密、持久化键值存储",
      "每次冷启动都会清除的缓存"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 在设备上异步持久化字符串键值对；它方便但未加密，不适合存放机密。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "如何在运行时根据操作系统分支 UI 代码？",
    "options": [
      "检查 window.location.platform",
      "读取应用包中的 process.platform",
      "仅根据设备型号名称",
      "检查 Platform.OS，它是 'ios' 或 'android'"
    ],
    "correctIndex": 3,
    "explanation": "Platform.OS 允许单个文件渲染适合当前平台的值，还可以用平台扩展名拆分出更具体的文件。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "旧式桥接（legacy bridge）在 JavaScript 与原生代码之间做了什么？",
    "options": [
      "它通过 JS 运行时与原生模块之间的桥接异步序列化调用和结果",
      "它直接在原生视图内运行 JavaScript",
      "它将 JavaScript 编译为原生机器代码",
      "它将所有状态存放在原生侧"
    ],
    "correctIndex": 0,
    "explanation": "在旧架构中，JS 与原生通过异步桥接通信，调用和回调都跨桥序列化传输。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "为什么不必要的重新渲染会损害 React Native 界面的性能？",
    "options": [
      "重新渲染总是从网络重新加载图片",
      "即使 props 没有变化，子组件仍会重新执行渲染逻辑并进行协调工作",
      "重新渲染会清除组件状态",
      "重新渲染会重启动画时钟"
    ],
    "correctIndex": 1,
    "explanation": "每次重新渲染都会再次运行渲染函数并进行 diff，避免对未变化的子树这样做可保持滚动和交互流畅。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "开发期间，在 React Native 中什么会在屏幕上显示 JavaScript 错误和警告？",
    "options": [
      "App Store 控制台",
      "Flashlight 覆盖层",
      "LogBox",
      "生产环境的错误页面"
    ],
    "correctIndex": 2,
    "explanation": "LogBox 在开发时将致命错误、控制台错误和警告显示在应用内，点击即可查看详情。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "从概念层面看，Expo 托管工作流（managed workflow）是什么？",
    "options": [
      "每次更改都必须手动编辑 Xcode 和 Gradle 文件",
      "完全无法使用任何原生模块",
      "应用只能在网页浏览器中运行",
      "你编写 JavaScript/TypeScript 和应用配置，而 Expo 负责管理和生成原生项目"
    ],
    "correctIndex": 3,
    "explanation": "Expo 托管项目在应用配置和 prebuild 中定义原生配置，因此团队很少直接编辑 ios/ 和 android/ 目录。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "accessibilityLabel 在可触摸元素上有什么作用？",
    "options": [
      "为没有可见文本的元素提供屏幕阅读器朗读的标签",
      "设置 Button 内显示的文本",
      "自动增大概触摸目标",
      "为了调试而重命名组件"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityLabel 为辅助技术提供元素的有意义名称，当图标或图片没有文本时这至关重要。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "SafeAreaView 用于什么？",
    "options": [
      "使视图可滚动",
      "为内容增加内边距，避免其被刘海、状态栏或主屏幕指示器遮挡",
      "使内容在屏幕上居中",
      "安全存储用户凭据"
    ],
    "correctIndex": 1,
    "explanation": "SafeAreaView 应用内边距，使可交互内容避开刘海和状态栏等系统 UI 区域。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "哪种 Text 行为是嵌套文本样式特有的？",
    "options": [
      "React Native 中嵌套 Text 会抛出错误",
      "每个屏幕只能出现一个 Text",
      "内部的 Text 组件会继承外层 Text 的许多样式，并可为片段设置内联样式",
      "嵌套 Text 会自动变成可触摸元素"
    ],
    "correctIndex": 2,
    "explanation": "Text 内的 Text 就像一个带样式的片段：字体样式会从父文本元素级联下来。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "本地图片何时应使用 require 而非 uri 源？",
    "options": [
      "仅用于从 CDN 加载的图片",
      "require 只适用于远程视频",
      "uri 源无法在 iOS 上使用",
      "用于随应用打包的资源，用 require('./image.png') 引用"
    ],
    "correctIndex": 3,
    "explanation": "打包资源用 require 导入，以便打包器将它们包含进来；uri 源用于远程或运行时文件路径。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "在 column 容器中，子元素的 flex: 1 是什么意思？",
    "options": [
      "子元素会沿主轴扩展，填满所有可用空间",
      "子元素以 0.1 的不透明度渲染",
      "子元素高度变为一像素",
      "子元素从布局中移除"
    ],
    "correctIndex": 0,
    "explanation": "flex 值为 1 会使该项变得灵活：它会增长或收缩以共享空闲空间；如果它是唯一的灵活子元素，就会填满容器。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "样式数组中同一属性出现两次时如何解析？",
    "options": [
      "第一个条目总是胜出",
      "数组中后面的条目会覆盖该属性先前的条目",
      "冲突的属性通过数值相加合并",
      "运行时会抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "样式数组从左到右展开，所以 {opacity: 0.5} 后跟 {opacity: 1} 的结果是 opacity 1。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "何时用 ScrollView 代替 FlatList 是可以接受的？",
    "options": [
      "用于包含数千条目的无限滚动信息流",
      "用于任何超过三条的列表",
      "用于内容较短、基本静态且子元素数量已知较少的情况",
      "ScrollView 总是列表的首选"
    ],
    "correctIndex": 2,
    "explanation": "ScrollView 会一次性渲染所有子元素，这对简短静态页面没问题，但对长动态列表则浪费且缓慢。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "栈导航器中的路由参数（route params）是什么？",
    "options": [
      "自动存入 AsyncStorage 的设置",
      "所有已注册导航器的名称",
      "屏幕颜色的 CSS 变量",
      "从一个屏幕传递到下一个屏幕、并从 route 对象读取的值"
    ],
    "correctIndex": 3,
    "explanation": "参数随导航状态一起传递，例如 navigate('Profile', { userId: 42 })，目标屏幕从其 route 中读取它们。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "“提升状态”（lifting state up）是什么意思？",
    "options": [
      "将状态移动到最近的共同祖先，使兄弟组件能通过 props 共享它",
      "在屏幕上物理抬高 UI",
      "从叶子组件中删除状态",
      "将状态复制到每个子组件"
    ],
    "correctIndex": 0,
    "explanation": "当两个组件需要相同数据时，状态会移到它们的共同父组件，父组件向下传值、向上接回调。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "关于条件调用 hooks 有什么规则？",
    "options": [
      "当标志为 false 时可以跳过 hooks",
      "hooks 必须在顶层无条件调用，并且每次渲染顺序相同",
      "只要数量稳定，允许在循环内调用 hooks",
      "hooks 必须在类组件的 render 方法内调用"
    ],
    "correctIndex": 1,
    "explanation": "React 依赖每个组件中一致的 hook 顺序，因此 hooks 属于顶层，绝不能放在条件或循环内。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "TextInput 的 keyboardType 控制什么？",
    "options": [
      "连接到设备的物理键盘",
      "输入是否接受点按",
      "显示哪种键盘变体，例如 number-pad、email-address 或 decimal-pad",
      "硬件键盘的颜色"
    ],
    "correctIndex": 2,
    "explanation": "keyboardType 提示平台显示用途专门的键盘，还可能影响输入过滤行为。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "可触摸元素上的 hitSlop 用于什么？",
    "options": [
      "延迟 onPress 回调",
      "使元素在按下时半透明",
      "增大文本字号",
      "扩大超出元素边界的可触摸区域，使小目标更容易点按"
    ],
    "correctIndex": 3,
    "explanation": "hitSlop 扩展响应触摸的区域，对那些仍需要舒适点按面积的小图标很有帮助。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Animated API 中弹簧动画与计时动画有何不同？",
    "options": [
      "弹簧模拟带有张力和摩擦的物理运动，产生自然的过冲运动",
      "弹簧只能由用户手势驱动",
      "计时动画无法改变不透明度",
      "弹簧只能在 Android 上工作"
    ],
    "correctIndex": 0,
    "explanation": "计时动画在设定时长内带缓动插值，而弹簧用物理参数进行动画，并可能过冲后稳定。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "为什么在 React Native 中 fetch 之后要检查 response.ok？",
    "options": [
      "因为 fetch 在每个非 200 响应上都会 reject",
      "因为即使是 404 或 500 等 HTTP 错误状态，fetch 也会 resolve",
      "因为错误响应的 JSON 解析会失败",
      "因为服务器在请求中要求这样做"
    ],
    "correctIndex": 1,
    "explanation": "fetch 只在网络失败时 reject；HTTP 错误状态仍会 resolve，因此必须在信任主体前检查 ok。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "为什么不应将密码存入 AsyncStorage？",
    "options": [
      "密码太长，无法存入存储值",
      "AsyncStorage 每小时删除值",
      "AsyncStorage 未加密，任何能访问设备或备份的人都能读取这些值",
      "iOS 禁止在其中存储字符串"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 以明文持久化字符串且不加密；凭据应存放在平台钥匙串或密钥库等安全存储中。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "打包器如何使用名为 Widget.ios.js 的文件？",
    "options": [
      "开发者必须在 iOS 上按完整路径手动导入它",
      "它只是一种命名约定，对构建没有影响",
      "它会被编译为单独的屏幕",
      "Metro 会解析平台专属扩展名，并在 iOS 上选择 Widget.ios.js"
    ],
    "correctIndex": 3,
    "explanation": "Metro 会自动解析 .ios.js 和 .android.js 变体，所以导入 './Widget' 会按平台加载正确的实现。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "新架构中的 TurboModule 是什么？",
    "options": [
      "由 JavaScript 规范定义的类型化原生模块，代码生成原生接口",
      "仅 JavaScript 的动画辅助工具",
      "FlatList 的替代方案",
      "用于打包资源的工具"
    ],
    "correctIndex": 0,
    "explanation": "TurboModules 用 TypeScript 或 Flow 描述 JS 到原生的接口，以便代码生成类型安全的原生代码并支持懒加载。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "React.memo 对函数组件有什么作用？",
    "options": [
      "将组件输出缓存到磁盘",
      "当其 props 与上次渲染浅相等时跳过重新渲染",
      "自动虚拟化列表",
      "将组件转换为类组件"
    ],
    "correctIndex": 1,
    "explanation": "memo 会对渲染进行备忘：如果 props 自上次渲染后未变化，React 会重用先前的输出，而不是重新运行函数。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "React DevTools 能为正在运行的 React Native 应用显示什么？",
    "options": [
      "仅原生堆转储",
      "App Store 审核状态",
      "组件树，以及被检视组件的 props、state 和 hooks 值",
      "Gradle 构建日志"
    ],
    "correctIndex": 2,
    "explanation": "React DevTools 连接到应用，可检视组件树，并在调试时查看 props 和 state。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "在 Expo Go 中运行应用的常见限制是什么？",
    "options": [
      "Expo Go 无法在 Android 设备上运行",
      "Expo Go 中禁用了 JavaScript 重载",
      "Expo Go 不支持 TypeScript 文件",
      "未包含在 Expo Go 中的自定义原生模块无法在其中运行；需要开发构建"
    ],
    "correctIndex": 3,
    "explanation": "Expo Go 包含固定集合的原生模块，因此需要自定义原生代码的应用应使用带 prebuild 的开发构建。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "accessibilityRole 在可触摸元素上传达什么？",
    "options": [
      "语义角色，例如 button、link 或 header，由辅助技术宣布",
      "元素的颜色主题",
      "它打开的屏幕名称",
      "该元素是否为列表项"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityRole 告诉屏幕阅读器如何呈现和交互该元素，提升开关控制和语音控制用户可操作性。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "除了作为容器外，View 还能做些什么？",
    "options": [
      "它可以导航到其他屏幕",
      "它可以通过 responder 属性直接响应触摸，并可标记为对无障碍重要",
      "它可以获取并解析 JSON",
      "它取代了对 Text 组件的需要"
    ],
    "correctIndex": 1,
    "explanation": "View 支持 responder 系统和无障碍属性，因此在需要时，普通布局区域也可处理触摸。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Text 组件上的 numberOfLines={1} 有什么作用？",
    "options": [
      "将组件限制为单个字符",
      "只显示第一个单词",
      "将文本截断为一行，通常加省略号",
      "仅当文本能容纳时才强制其显示在一行屏幕行上"
    ],
    "correctIndex": 2,
    "explanation": "numberOfLines 会限制行数并对溢出部分加省略号，配合 ellipsizeMode 控制省略号位置。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "React Native 中 Image 的 defaultSource 有什么作用？",
    "options": [
      "在打包时为缺失的本地文件设置后备",
      "选择默认屏幕主题",
      "设置所有图片共同使用的图片",
      "在远程源加载或失败期间显示占位图片"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource 在远程图片后方显示打包的占位图，避免用户在加载期间看到空白区域。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "justifyContent 与 alignItems 有何区别？",
    "options": [
      "justifyContent 沿主轴分布元素，alignItems 沿交叉轴分布",
      "两者都控制元素周围的外边距",
      "justifyContent 只适用于 row 布局",
      "alignItems 在 column 布局中控制主轴"
    ],
    "correctIndex": 0,
    "explanation": "在主轴上 justifyContent 定位元素；在垂直的交叉轴上 alignItems 对齐元素。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "内联对象样式为什么可能轻微损害性能？",
    "options": [
      "内联样式在 iOS 上不受支持",
      "每次渲染都创建新的对象身份，破坏了备忘子组件的浅比较",
      "它们需要网络调用才能解析",
      "对象不能用作样式值"
    ],
    "correctIndex": 1,
    "explanation": "每次渲染新建字面量对象可能触发 memo 包裹的子组件额外重新渲染，而 StyleSheet.create 返回稳定的引用。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "即使条目起初看起来正常，为什么 keyExtractor 仍很重要？",
    "options": [
      "键决定每行的文本颜色",
      "FlatList 会按键自动对行排序",
      "稳定的键使 FlatList 在条目插入、移除或重排时能正确回收行",
      "键会取代 data 属性"
    ],
    "correctIndex": 2,
    "explanation": "稳定的键可在更新时保持行身份，防止数据变更时出现错误内容、丢失滚动状态和闪烁。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "默认情况下，切换到另一个标签页再切回来时，标签页屏幕会发生什么？",
    "options": [
      "它总会被卸载并重置",
      "它被存入 AsyncStorage",
      "它会自动从网络重新加载",
      "其组件状态通常会保留，因为标签页屏幕保持挂载"
    ],
    "correctIndex": 3,
    "explanation": "标签导航器默认保持已访问屏幕挂载，因此滚动位置等本地状态在标签切换后仍在。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "useEffect 应返回什么来进行自我清理？",
    "options": [
      "一个在副作用重新运行或组件卸载前执行的清理函数",
      "新的状态值",
      "解析为副作用结果的 Promise",
      "不允许返回任何东西"
    ],
    "correctIndex": 0,
    "explanation": "副作用可以返回清理函数，在依赖变化或卸载时取消订阅监听器、取消计时器或中止请求。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Pressable 样式函数中的 pressed 状态告诉你什么？",
    "options": [
      "onPress 处理函数是否已完成",
      "手指当前是否正按压该元素，以便样式在按下期间做出反应",
      "设备电池是否电量低",
      "该元素是否获得了键盘焦点"
    ],
    "correctIndex": 1,
    "explanation": "样式回调接收 {pressed, hovered, focused}，让你在触摸期间精确改变不透明度或背景。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "新架构中的 Fabric 是什么？",
    "options": [
      "JavaScript 打包器插件",
      "StyleSheet 的替代方案",
      "管理原生视图并同步高效更新它们的新渲染器",
      "导航容器"
    ],
    "correctIndex": 2,
    "explanation": "Fabric 是新架构中用于原生组件的 React Native 渲染器，与旧渲染器相比提供更细粒度、同步的更新。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "这段代码渲染出什么？\n\n```\n<Text>{'Hello'}</Text>\n<View><Text>World</Text></View>\n```",
    "options": [
      "Hello 出现在 View 内部，World 是它的兄弟元素",
      "因为表达式花括号而出现运行时错误",
      "只显示 World，因为 Text 不能包含表达式",
      "单词 Hello，然后下一行在 View 内显示 World"
    ],
    "correctIndex": 3,
    "explanation": "Text 接受表达式和字符串，View 按普通 column 流将子元素布局在第一段文本下方。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "渲染这个的结果是什么？\n\n```\n<View>\n  <Text>Count: {42}</Text>\n</View>\n```",
    "options": [
      "显示一行 'Count: 42'",
      "数字单独在 Text 之外渲染并发出警告",
      "Text 内部的数字 42 被忽略",
      "因为数字不能作为子元素而报错"
    ],
    "correctIndex": 0,
    "explanation": "数字和字符串都是有效的 Text 子元素，会在 Text 元素内拼接起来。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "在这段代码中，什么填充了这个框？\n\n```\n<Image source={{uri: 'https://x/a.png'}} style={{width: 100, height: 100}} resizeMode=\"contain\" />\n```",
    "options": [
      "图片被裁剪填充，溢出这个框",
      "整张图片缩放到 100x100 以内，可能留有空白",
      "图片不顾长宽比被拉伸到恰好 100x100",
      "1x1 像素，因为 uri 图片需要 resizeMode cover"
    ],
    "correctIndex": 1,
    "explanation": "contain 将图片均匀缩放，直到它完全放入边界内；长宽比不同时会有上下留白。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "一个 column 容器没有明确高度，某子元素 flex: 1。会发生什么？",
    "options": [
      "子元素总是变为全屏高度",
      "子元素塌陷为零高度",
      "子元素占据容器从父级获得的空间；没有限定高度时，它按内容尺寸调整",
      "flex 在 row 容器之外被忽略"
    ],
    "correctIndex": 2,
    "explanation": "flex 沿主轴分配空闲空间；如果容器高度由内容决定，就没有额外空间可分配。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "在这个样式数组中哪种颜色胜出？\n\n```\nstyle={[{backgroundColor: 'red'}, {backgroundColor: 'blue'}]}\n```",
    "options": [
      "red，因为第一个条目胜出",
      "red 与 blue 的紫色混合",
      "因为属性重复而报错",
      "blue，因为后面的条目覆盖了先前的条目"
    ],
    "correctIndex": 3,
    "explanation": "样式数组从左到右展开，所以某给定属性的最后一个值生效。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "这个 FlatList 设置会发生什么？\n\n```\n<FlatList data={items} renderItem={({item}) => <Row title={item.title} />} />\n```",
    "options": [
      "每个条目滚动进入视图时，都会以其标题渲染一个 Row",
      "所有行像 ScrollView 一样立即渲染",
      "条目渲染前先按标题排序",
      "只有第一项渲染，直到被点按"
    ],
    "correctIndex": 0,
    "explanation": "行进入窗口时逐项调用 renderItem；data 数组决定列表内容。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "调用 navigation.navigate('Details', {id: 7}) 后，Details 屏幕如何读取 id？",
    "options": [
      "从 AsyncStorage 键 'id'",
      "从屏幕 props 中的 route.params.id",
      "从全局 window.id",
      "仅从 navigation prop 的 state"
    ],
    "correctIndex": 1,
    "explanation": "传给 navigate 的参数成为 route 的一部分，在目标屏幕中可通过 route.params 读取。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "点按按钮一次后会打印出什么？\n\n```\nconst [n, setN] = useState(0);\n<Pressable onPress={() => setN(n + 1)}><Text>{n}</Text></Pressable>\n```",
    "options": [
      "文本一直保持 0，直到组件重新挂载",
      "因为 setN 总需要更新函数形式而报错",
      "按下时文本从 0 变为 1",
      "整个应用以 n = 1 重新加载"
    ],
    "correctIndex": 2,
    "explanation": "用新值调用 setter 会安排一次重新渲染，显示更新后的状态。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "这个组件每次渲染时发生什么？\n\n```\nuseEffect(() => { console.log('ran'); });\n```",
    "options": [
      "仅在挂载时运行一次",
      "它在函数组件中从不运行",
      "像 useMemo 一样在渲染前运行",
      "因为没有依赖数组，所以每次渲染后副作用都会运行"
    ],
    "correctIndex": 3,
    "explanation": "没有依赖数组时，useEffect 会在每次提交的渲染后触发。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "用户在这个输入框中键入 'a'。哪个说法正确？\n\n```\n<TextInput value={text} onChangeText={setText} placeholder=\"Name\" />\n```",
    "options": [
      "text 状态变为 'a'，输入框重新渲染并显示它",
      "placeholder 变为该值",
      "该值仅在提交时更新",
      "除非设置了 defaultValue，否则什么都不会变"
    ],
    "correctIndex": 0,
    "explanation": "受控模式将 value 与 onChangeText 连接起来，所以每次击键都会更新状态并重新渲染该字段。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Pressable 上的 style={({pressed}) => ({opacity: pressed ? 0.5 : 1})} 有什么作用？",
    "options": [
      "将不透明度永久设为 0.5",
      "仅在被按下期间将元素淡化为 50% 不透明度",
      "点按一次使元素不可见",
      "在一秒内自动对不透明度做动画"
    ],
    "correctIndex": 1,
    "explanation": "样式函数接收当前交互状态，因此按压样式仅在按下期间应用。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "在 Animated.timing(value, {toValue: 1, duration: 300}).start() 中，1 是什么？",
    "options": [
      "动画重复的次数",
      "从 1 开始的动画 ID",
      "动画值在 300 ms 内移动到的目标值",
      "要进行动画的视图索引"
    ],
    "correctIndex": 2,
    "explanation": "toValue 是 Animated.Value 最终到达的位置；duration 是计时插值到达那里所需的时长。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "fetch 成功解析，但这里打印 'error 404'。为什么？\n\n```\nconst res = await fetch(url);\nif (!res.ok) console.log('error', res.status);\n```",
    "options": [
      "URL 格式错误",
      "fetch 只适用于 POST 请求",
      "res.ok 在 React Native 中总是 false",
      "fetch 不会对 HTTP 错误 reject；404 时 res.ok 为 false，所以该分支运行"
    ],
    "correctIndex": 3,
    "explanation": "fetch 只在网络失败时 reject；HTTP 状态会正常 resolve，这就是要显式检查 ok 和 status 的原因。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "在 await AsyncStorage.setItem('k', 'v') 之后，await AsyncStorage.getItem('k') 返回什么？",
    "options": [
      "字符串 'v'",
      "自动解析的数字 v",
      "null，因为 setItem 是即发即弃的",
      "对象 {k: 'v'}"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 按键存字符串，getItem 解析为已存字符串，不存在时为 null。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "在 Android 上，Platform.select({ios: 'a', android: 'b', default: 'c'}) 返回什么？",
    "options": [
      "'a'，因为 ios 列在最前",
      "'b'，即 android 值",
      "'c'，因为 default 适用于所有平台",
      "undefined，因为 select 需要同时具备两个键"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select 选择与当前操作系统匹配的条目，没有匹配时回退到 default。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "一个旧式原生模块方法签名为 (a, b, callback)。在 JS 中你用一个函数参数调用它。成功时哪个回调运行？",
    "options": [
      "没有回调运行",
      "失败回调",
      "成功回调，即最后一个函数参数",
      "两个回调按顺序运行"
    ],
    "correctIndex": 2,
    "explanation": "旧桥接约定将最后一个函数参数视为 successCallback，若存在则将倒数第二个视为 failureCallback。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "尽管用了 React.memo，一个备忘的 Row 每次仍重新渲染。父组件内联传递 onPress={() => select(id)}。为什么？",
    "options": [
      "React.memo 只适用于类组件",
      "Memo 在 FlatList 中被禁用",
      "id prop 的类型变了",
      "每次渲染新的函数身份使 props 浅不相等，抵消了 memo"
    ],
    "correctIndex": 3,
    "explanation": "内联箭头函数每次渲染都重新创建，所以 memo 认为 props 变了；用 useCallback 可稳定处理函数。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "语法错误后出现了红色的 LogBox 界面。修复文件时会发生什么？",
    "options": [
      "Fast Refresh 重新加载打包文件，致命错误框会自动消失",
      "你必须从应用商店重新安装应用",
      "LogBox 会一直保留到设备重启",
      "该错误会被发送到生产崩溃报告"
    ],
    "correctIndex": 0,
    "explanation": "致命错误只会阻塞执行直到代码修复；Fast Refresh 随后会自动关闭那个无法手动关闭的 LogBox。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "你在托管项目中运行 npx expo prebuild。会创建什么？",
    "options": [
      "上传到应用商店的生产二进制文件",
      "由应用配置和插件生成的 ios/ 与 android/ 原生项目文件夹",
      "仅 JavaScript 打包文件，没有原生文件夹",
      "node_modules 的备份副本"
    ],
    "correctIndex": 1,
    "explanation": "Prebuild 根据配置生成原生目录，可供检视或提交，以采用类似裸工作流的方式。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "一个仅图标的 Pressable 设置了 accessibilityLabel=\"Close\" 和 accessibilityRole=\"button\"。屏幕阅读器会宣布什么？",
    "options": [
      "图标文件名",
      "什么都不宣布，因为图标没有文本",
      "一个标记为 Close 的关门操作，呈现为按钮",
      "父 View 的标签"
    ],
    "correctIndex": 2,
    "explanation": "标签和角色组合成有意义的宣布，既告知用户用途，也表明它像按钮一样起作用。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "一个 View 的 style={{flexDirection: 'row'}} 有两个子元素。它们出现在哪里？",
    "options": [
      "像通常那样竖向堆叠",
      "第二个子元素在第一个上方",
      "只有第一个子元素可见",
      "并排显示，第一个在左，第二个在右"
    ],
    "correctIndex": 3,
    "explanation": "row 方向沿主轴横向放置子元素。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "这里单词 'big' 应用哪些样式？\n\n```\n<Text style={{fontSize: 20}}>a <Text style={{fontSize: 30}}>big</Text> word</Text>\n```",
    "options": [
      "'big' 以 30pt 渲染，周围文本是 20pt",
      "所有文本都变为 30pt",
      "因为嵌套 Text 需要自己的颜色而报错",
      "嵌套 Text 被忽略，不予渲染"
    ],
    "correctIndex": 0,
    "explanation": "嵌套 Text 继承外层样式，但其自身属性覆盖该片段的样式。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "打包的 logo 使用 source={require('./logo.png')}。构建时文件缺失。会发生什么？",
    "options": [
      "Image 静默渲染为空白",
      "打包器以模块未找到错误使构建失败，指出该资源",
      "改为发出网络请求",
      "显示先前缓存的图片"
    ],
    "correctIndex": 1,
    "explanation": "require 缺失资源属于打包错误，与只在运行时失败的远程 uri 不同。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "在 justifyContent: 'space-between' 的 row 容器中，有两个固定宽度的子元素。它们位于何处？",
    "options": [
      "两者一起在中间居中",
      "一个在上一个在下，靠在边缘",
      "一个紧贴左侧一个紧贴右侧，中间有空闲空间",
      "紧靠左侧，第二个后面留有空间"
    ],
    "correctIndex": 2,
    "explanation": "space-between 将主轴空闲空间分配到元素之间，把第一个和最后一个钉在两端。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "当 isActive 为 false 时，style={[styles.box, isActive && styles.active]} 的有效样式是什么？",
    "options": [
      "报错，因为 false 不是样式对象",
      "styles.box 与 opacity 0 合并",
      "没有任何样式，视图变不可见",
      "只有 styles.box，因为样式数组中为 false 的条目会被忽略"
    ],
    "correctIndex": 3,
    "explanation": "样式数组中的假值条目会被跳过，可实现常见的条件样式模式。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "没有 keyExtractor 时，FlatList 用什么作为行身份的后备？",
    "options": [
      "条目的 key 属性（如果有），否则其索引的字符串形式",
      "每次渲染生成随机键",
      "条目对象的身份",
      "没有键，所以行无法更新"
    ],
    "correctIndex": 0,
    "explanation": "FlatList 默认使用 item.key ?? String(index)，因此动态数据应显式提供稳定的键。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "在栈的第一个屏幕上调用 goBack()。会发生什么？",
    "options": [
      "应用关闭",
      "什么都不发生，因为没有前一个屏幕可弹出返回",
      "它导航到初始路由参数",
      "抛出错误并打开 LogBox"
    ],
    "correctIndex": 1,
    "explanation": "在栈导航中弹出根屏幕是空操作；栈始终至少保留其初始屏幕。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "子组件调用 props.onSave('x')，父组件设置状态。谁会重新渲染？",
    "options": [
      "只有子组件，因为是它发起的调用",
      "整个应用重启",
      "父组件以新状态重新渲染，接收到变化 props 的子组件也重新渲染",
      "没人重新渲染，直到发生导航"
    ],
    "correctIndex": 2,
    "explanation": "状态位于父组件，所以更新它会重新渲染依赖新值的父组件子树。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "useEffect(() => { subscribe(); return unsubscribe; }, [userId]) 运行。userId 变更。会发生什么？",
    "options": [
      "两个订阅永远同时有效",
      "组件自动卸载",
      "副作用被跳过，因为依赖变了",
      "先运行之前的清理函数，然后副作用以新的 userId 再次运行"
    ],
    "correctIndex": 3,
    "explanation": "依赖变化时 React 先运行先前的清理，再运行新的副作用，保持订阅同步。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "TextInput 的 keyboardType=\"numeric\"，用户按软件键盘上的字母键。会发生什么？",
    "options": [
      "数字键盘上不提供字母键",
      "字母被插入，但样式不同",
      "输入框清空其值",
      "记录一条错误"
    ],
    "correctIndex": 0,
    "explanation": "keyboardType 选择用途专门的键盘；数字键盘根本不呈现字母供输入。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Pressable 上放置了 onPressIn 和 onPressOut。onPressOut 相对 onPress 何时触发？",
    "options": [
      "在 onPressIn 之前",
      "手指释放后，在 onPressIn 之后，通常紧接着 onPress",
      "仅按压被取消时",
      "从不触发，因为 Pressable 合并了事件"
    ],
    "correctIndex": 1,
    "explanation": "按压生命周期事件依次触发：触下时 pressIn，在边界内释放时 onPress，然后 pressOut。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Animated.Value 为 0，将 outputRange 从 [0, 1] 插值到 [0, 100]。值为 0.5 时派生值是多少？",
    "options": [
      "0.5，插值不改变它",
      "100，即范围的末端",
      "50，即输出范围的中点",
      "报错，因为范围长度必须相等"
    ],
    "correctIndex": 2,
    "explanation": "interpolate 将输入比例线性映射到输出范围，所以输入一半得到输出一半。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "await (await fetch(url)).json() 抛出 'JSON Parse error'。服务器返回了 500 HTML 页面。为什么？",
    "options": [
      "fetch 在 React Native 中无法返回 JSON",
      "URL 必须以 .json 结尾",
      "没有检查 res.ok，导致了这次解析",
      "主体是 HTML 而非 JSON，尽管 fetch 已 resolve，解析仍失败"
    ],
    "correctIndex": 3,
    "explanation": "fetch 以错误状态的 HTML 主体 resolve；在主体不是 JSON 时盲目调用 .json() 会抛出错误。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "存储 JSON.stringify({a: 1}) 后，读取时进行 JSON.parse。调用方得到什么？",
    "options": [
      "从已存字符串重构的对象 {a: 1}",
      "原对象引用",
      "带额外引号的字符串",
      "报错，因为对象无法存储"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 只存字符串；用 JSON.stringify 序列化、读取时解析，可对普通对象完成往返转换。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "测试中导入 {Platform} 且 Platform.OS === 'web'。Platform.select({ios: 1, android: 2, default: 3}) 返回什么？",
    "options": [
      "1，即列出的第一个值",
      "3，即默认值，因为 ios 和 android 都不匹配",
      "undefined，因为 web 不受支持",
      "2，因为 android 是后备"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select 对任何未列出的操作系统都回退到 default。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "TurboModule 规范声明 getNumber(): number。Codegen 对该声明做了什么？",
    "options": [
      "只将规范编译进 JS 打包文件",
      "为该值创建数据库表",
      "从 JavaScript 规范为 Android 和 iOS 生成类型化的原生接口",
      "取代任何原生实现的需要"
    ],
    "correctIndex": 2,
    "explanation": "Codegen 读取 Flow 或 TypeScript 规范，生成原生实现需遵循的平台接口。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "useCallback(() => doThing(id), [id]) 被传给备忘子组件。id 在三次渲染中保持 2。会发生什么？",
    "options": [
      "子组件重新渲染，因为 hooks 总是失效",
      "回调无论如何每次渲染都会重新创建",
      "Memo 完全忽略函数 props",
      "回调身份保持稳定，所以备忘子组件可以跳过 props 相等的重新渲染"
    ],
    "correctIndex": 3,
    "explanation": "useCallback 在依赖变化前备忘函数，为备忘子组件保持 props 相等。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "在开发菜单中按 'Reload'。什么被重新加载？",
    "options": [
      "重新获取 JavaScript 打包文件，并从根组件重新执行应用 JS",
      "重新编译原生二进制文件",
      "只刷新图片",
      "设备重启"
    ],
    "correctIndex": 0,
    "explanation": "Reload 无需重建原生代码就重新运行 JS 打包文件，这是开发时快速迭代的循环。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "一个 Expo Go 应用导入了包含 Expo Go 之外自定义原生代码的库。标准解决方案是什么？",
    "options": [
      "将库导入切换为 .web.js 文件",
      "创建包含该原生模块的开发构建（expo-dev-client / prebuild + run）",
      "用 --reset-cache 重启 Metro 以注入原生代码",
      "只把该模块加入 app.json 的 plugins"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go 有固定的原生模块集；用你的依赖构建的自定义开发客户端包含额外的原生代码。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "按钮上设置了 accessibilityState={{disabled: true}}。对辅助技术用户有什么变化？",
    "options": [
      "该元素从屏幕上隐藏",
      "标签在视觉上被替换为 'disabled' 文本",
      "该元素被宣布为变暗/禁用，组件可能会阻止激活",
      "焦点顺序把它移到屏幕末尾"
    ],
    "correctIndex": 2,
    "explanation": "accessibilityState 传达禁用语义；好的组件在禁用时还会阻止动作。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "style={{flexDirection: 'row', gap: 8}} 有三个子元素。得到什么间距？",
    "options": [
      "每个子元素内部 8 单位内边距",
      "子元素重叠 8 单位",
      "gap 在 React Native 布局中被忽略",
      "沿 row 方向相邻子元素之间 8 单位空间"
    ],
    "correctIndex": 3,
    "explanation": "gap 在 flex 项之间插入固定空间，取代兄弟元素间手动外边距。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "<Text numberOfLines={2} ellipsizeMode=\"middle\">LongTitleHere</Text> 超过两行。会出现什么？",
    "options": [
      "剩余内容中间带省略号的截断文本",
      "文本换行到无限多行",
      "只有第一行，没有省略号",
      "中间字符被完全删除"
    ],
    "correctIndex": 0,
    "explanation": "ellipsizeMode middle 在截断时把省略号放在中间，保留字符串的首尾。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Image 的远程 uri 返回 404。没有 defaultSource 时用户看到什么？",
    "options": [
      "像网页浏览器那样的碎图（broken-image）图标",
      "带有已设尺寸的空框，可能记录网络错误",
      "应用因致命错误崩溃",
      "自动来自打包文件的占位图"
    ],
    "correctIndex": 1,
    "explanation": "失败的远程图片在其框内渲染为空白；用 defaultSource 显示打包的占位图。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "column 容器中 alignItems: 'center' 沿哪条轴居中子元素？",
    "options": [
      "竖向主轴",
      "沿屏幕对角线",
      "横向交叉轴，使子元素左右居中",
      "同时沿两条轴"
    ],
    "correctIndex": 2,
    "explanation": "在 column 布局中交叉轴是横向的，所以 alignItems center 使子元素水平居中。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "const s = StyleSheet.create({a: {opacity: 0.5}}); 之后 s.a.opacity = 1。对 s.a 会发生什么？",
    "options": [
      "所有使用 s.a 的组件更新为 opacity 1",
      "该样式从样式表中注销",
      "自动创建一个新样式表",
      "该赋值在开发时会因已创建样式是冻结/注册、视为不可变对象而被拒绝"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create 返回已注册、冻结的样式对象；应改为修改副本，例如展开到新对象中。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "FlatList 数据用稳定键从 [a, b] 变为 [b, a]。FlatList 做什么？",
    "options": [
      "不重建地重排已有行组件以匹配新顺序",
      "从头重新挂载每一行",
      "把新顺序追加到末尾",
      "排序回原顺序"
    ],
    "correctIndex": 0,
    "explanation": "稳定键让 React 重用行实例并移动它们，在重排时保持每行状态。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "栈屏幕设置 options={{title: 'Home'}}。该标题用在哪里？",
    "options": [
      "作为应用包的显示名称",
      "在该屏幕的栈头部栏中显示（如果显示头部）",
      "在 AsyncStorage 中键 title 处",
      "作为路由的键"
    ],
    "correctIndex": 1,
    "explanation": "屏幕选项按屏幕配置头部外观，如标题、可见性和颜色。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "const [a, setA] = useState(0); setA(a + 1); setA(a + 1); 在一个处理函数中。最终 a 是多少？",
    "options": [
      "2，因为更新总是累加",
      "调用两次 setter 报错",
      "1，因为两次调用都读取当前渲染中同一陈旧 a",
      "0，因为第二次调用抵消了第一次"
    ],
    "correctIndex": 2,
    "explanation": "两次更新都基于渲染值 a 计算，因此设置同一结果；函数式更新 setA(prev => prev + 1) 会得到 2。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "某组件在 if (ready) 块内调用 useState。ready 在渲染间翻转。会发生什么？",
    "options": [
      "只要 ready 是布尔值就能正常工作",
      "只有缺失的 hook 被安全跳过",
      "if 块成为组件本体",
      "React 抛出 hooks 顺序错误，因为 hook 数量在渲染间变了"
    ],
    "correctIndex": 3,
    "explanation": "条件调用 hooks 破坏 React 依赖的 hook 序列，引发不变量错误。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "24px 图标按钮上 hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}。有效触摸高度大约是多少？",
    "options": [
      "64px，24px 图标加上上下各扩 20px",
      "24px，hitSlop 只影响样式",
      "总高度 20px",
      "系统严格强制至少 44px"
    ],
    "correctIndex": 0,
    "explanation": "hitSlop 在每个方向将可点区域扩大到视觉边界之外，这里竖向增加 40px。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "关于 View 与 div，哪种说法最准确？",
    "options": [
      "View 在 webview 中渲染为 HTML div",
      "View 是原生布局容器，但它在原生侧没有对应渲染形式，本身也不渲染任何可见外观",
      "View 只用于触摸处理，不用于布局",
      "div 与 View 在 React Native 导入中可互换"
    ],
    "correctIndex": 1,
    "explanation": "View 是平台中立的容器，映射到原生布局视图；与网页 div 不同，除非设样式否则不绘制任何内容。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "为什么 Text 支持嵌套 Text 而 View 不接受原始文本子元素？",
    "options": [
      "View 禁止字符串只是出于性能考虑",
      "嵌套 Text 在构建时被拍平进父级",
      "Text 定义了可组合样式片段的原生文本布局，而 View 子元素必须是组件或元素",
      "只是解析器规则规定 Text 子元素必须是字符串、View 子元素必须是组件"
    ],
    "correctIndex": 2,
    "explanation": "原生文本系统处理片段样式和基线；View 布局期望元素子元素，因此裸字符串会触发不变量错误。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Image 上的 fadeDuration 属性控制什么？",
    "options": [
      "应用图标在启动时的淡化时长",
      "GIF 动画循环时长",
      "远程视频的自动播放时长",
      "图片加载完成后交叉淡入的时长，以毫秒为单位"
    ],
    "correctIndex": 3,
    "explanation": "fadeDuration 在图片加载完成时将不透明度从透明动画到可见，柔化突然弹出。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "alignSelf 对单个 flex 子元素有什么作用？",
    "options": [
      "仅为该子元素在交叉轴上覆盖父级的 alignItems",
      "忽略父级将子元素对齐到屏幕边缘",
      "改变子元素的 flex 方向",
      "使子元素填满主轴"
    ],
    "correctIndex": 0,
    "explanation": "alignSelf 允许一个元素偏离容器对齐方式，例如独立拉伸或居中。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "StyleSheet.flatten 有什么作用？",
    "options": [
      "移除组件的所有样式",
      "将样式数组合并为单个计算出的样式对象",
      "将样式转换为 CSS 文本",
      "按字母顺序对样式排序"
    ],
    "correctIndex": 1,
    "explanation": "flatten 将样式数组和已注册样式解析为一个普通对象，便于查看有效值。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "FlatList 的 ListHeaderComponent 渲染什么？",
    "options": [
      "来自原生导航栏的粘性头部",
      "被假定为头部的第一项",
      "固定在条目上方并随列表滚动的内容",
      "最后一项之后的页脚内容"
    ],
    "correctIndex": 2,
    "explanation": "ListHeaderComponent 渲染在可滚动内容顶端，常用于行上方的标题或搜索栏。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "在 React Navigation 中，导航器的 state 是什么？",
    "options": [
      "应用的 JavaScript 堆快照",
      "仅原生 Activity 栈的 Intent",
      "AsyncStorage 的内容",
      "路由与参数的可序列化描述，可持久化或以编程方式驱动"
    ],
    "correctIndex": 3,
    "explanation": "导航状态将当前路由树建模为数据，支持深度链接、持久化和测试，与临时屏幕全局变量不同。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "为什么在子组件内应把 props 视为只读？",
    "options": [
      "修改它们会破坏单向流和父组件的单一真相来源",
      "props 对象总是被运行时冻结",
      "子组件收到的是副本，所以所有情况修改都会丢失",
      "React 用编译错误禁止这样做"
    ],
    "correctIndex": 0,
    "explanation": "props 是父组件拥有的输入；变更应由父组件通过回调和状态更新完成。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "useRef 在各次渲染中返回什么值？",
    "options": [
      "每次渲染的新对象",
      "组件挂载期间同一可变对象 {current}",
      "直接渲染的 DOM 节点",
      "setter 加值的组合"
    ],
    "correctIndex": 1,
    "explanation": "useRef 创建一个稳定的盒子，其 current 可修改而不会触发重新渲染，这与 state 不同。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "TextInput 的 returnKeyType 影响什么？",
    "options": [
      "Enter 是否自动提交表单",
      "仅硬件 Enter 键映射",
      "键盘返回键上的标签，例如 done、go 或 search",
      "密码可见性切换"
    ],
    "correctIndex": 2,
    "explanation": "returnKeyType 选择返回键标题，并可提示预期行为，如搜索或发送。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "React Native 触摸处理中的 responder 系统是什么？",
    "options": [
      "决定由谁获胜点击的远程服务器",
      "Android Activity 生命周期",
      "CSS pointer-events 的实现",
      "一种协商机制：最深的可触摸元素认领手势，父视图可捕获或释放它"
    ],
    "correctIndex": 3,
    "explanation": "可触摸元素通过 onStartShouldSetResponder 及捕获/冒泡回调协商 responder 身份，决定由谁处理手势。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Animated.timing 调用中 useNativeDriver: true 有什么作用？",
    "options": [
      "在原生 UI 线程运行动画以获得更流畅帧，但仅限 transform 和 opacity",
      "动画期间启用 JavaScript 调试器",
      "将动画编译为原生机器代码",
      "在 Android 上禁用该动画"
    ],
    "correctIndex": 0,
    "explanation": "原生驱动动画避免每帧走 JS 桥，但只有 transform 和 opacity 等非布局属性符合条件。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "AbortController 在 fetch 调用中有什么帮助？",
    "options": [
      "自动重试失败请求",
      "取消进行中的请求，例如组件卸载或新搜索开始时",
      "将响应缓存到磁盘",
      "解析 XML 响应"
    ],
    "correctIndex": 1,
    "explanation": "向 fetch 传入 signal 可中止待处理请求，防止陈旧结果和卸载后继续工作。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "实际中何时用 multiRemove 或 clear 清除 AsyncStorage？",
    "options": [
      "multiRemove 删除一个键，clear 删除应用二进制",
      "它们只影响内存缓存",
      "两者都从设备持久化中移除已存键；clear 移除应用的所有键",
      "它们在 Android 上需要 root 权限"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 提供批量辅助：multiRemove 删除给定键，clear 清空整个存储。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Platform.Version 返回什么？",
    "options": [
      "总是 React Native 版本",
      "设备电池电量百分比",
      "所有情况都是字符串形式的操作系统构建号",
      "在 iOS 上是如 17.2 的版本字符串，在 Android 上是 API 级别数字"
    ],
    "correctIndex": 3,
    "explanation": "Platform.Version 因操作系统而异：iOS 暴露 OS 版本字符串，Android 暴露 SDK API 整数。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Codegen 为 TurboModule 规范生成什么？",
    "options": [
      "原生接口代码与注册，使用 JS 调用针对原生实现进行类型检查",
      "仅 Gradle 构建脚本",
      "原生视图的 CSS",
      "JavaScript 打包入口文件"
    ],
    "correctIndex": 0,
    "explanation": "Codegen 将类型化规范转换为 iOS 与 Android 的平台专用胶水代码。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "为什么避免列表行中的内联函数是常见优化？",
    "options": [
      "内联函数无法访问条目数据",
      "每次渲染的新闭包会改变备忘行的 props，导致滚动时额外行重新渲染",
      "它们在 FlatList renderItem 中不受支持",
      "它们强制同步布局"
    ],
    "correctIndex": 1,
    "explanation": "通过 useCallback 稳定回调可保持行 props 相等，使备忘真正跳过工作。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "开发时摇晃设备或按开发菜单快捷键会打开什么？",
    "options": [
      "应用设置界面",
      "操作系统无障碍菜单",
      "应用内开发者菜单，包含 Reload、DevTools 与 Perf Monitor 等选项",
      "付款调试面板"
    ],
    "correctIndex": 2,
    "explanation": "开发菜单是开发时重载、检查器与性能工具的中心。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Expo 生态中的 EAS 是什么？",
    "options": [
      "JavaScript 打包器的替代方案",
      "仅 Android 模拟器",
      "仅 Expo 设备农场测试运行器",
      "Expo Application Services：用于原生二进制的云构建、更新与提交工具"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build 及相关服务无需本地 Xcode 或 Gradle 环境即可编译和分发原生应用。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "哪个属性可把装饰元素对屏幕阅读器隐藏？",
    "options": [
      "元素上的 importantForAccessibility=\"no-hide-descendants\" 或 accessible={false}",
      "visibility=\"hidden\" 将其从布局中移除",
      "opacity={0} 对辅助技术隐藏它",
      "这些控制属性只在列表中有效"
    ],
    "correctIndex": 0,
    "explanation": "无障碍属性独立于视觉不透明度控制聚焦和宣布；importantForAccessibility no-hide-descendants 可排除一棵子树。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "View 如何知道要变成可滚动的？",
    "options": [
      "子元素溢出时 View 自动滚动",
      "它不会；滚动需要 ScrollView、FlatList 或类似可滚动容器包裹内容",
      "设置 overflow: 'scroll' 可启用滚动",
      "flex 子元素超出边界时视图滚动"
    ],
    "correctIndex": 1,
    "explanation": "普通 View 布局固定内容，溢出被裁剪，所以滚动容器必须是显式组件。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "嵌套 Text 关于 fontFamily 应用哪种样式继承？",
    "options": [
      "嵌套 Text 把所有样式重置为平台默认值",
      "外层 Text 样式从不级联到子元素",
      "除非覆盖，嵌套 Text 从外层 Text 继承字体属性",
      "只有颜色继承，字体不继承"
    ],
    "correctIndex": 2,
    "explanation": "Text 样式是级联的：字体族、默认字号、颜色和字重会流入嵌套片段，除非被替换。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Image 样式设置宽 100 高 50 且 resizeMode stretch 时，长宽比会怎样？",
    "options": [
      "图片保持比例并留白",
      "仅遵循宽度，高度自动调整",
      "图片从中心被裁剪",
      "图片被扭曲以恰好填满 100x50"
    ],
    "correctIndex": 3,
    "explanation": "stretch 忽略长宽比填满画框，与 contain 或 cover 不同。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "row 容器上 flexWrap: 'wrap' 在元素溢出时做什么？",
    "options": [
      "多余元素移动到新一行下方，而不是溢出",
      "元素按比例收缩以保持一行",
      "元素被裁剪且不可达",
      "容器水平滚动"
    ],
    "correctIndex": 0,
    "explanation": "wrap 会打断 flex 行，把溢出元素堆叠到后续行，行间间距由 alignContent 控制。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "为什么开发时在创建时校验 StyleSheet 对象键？",
    "options": [
      "校验能更快生成原生影子节点",
      "拼写错误的属性会尽早被报告，而不是在运行时被静默忽略",
      "它强制字母顺序",
      "CSS 不允许未知属性"
    ],
    "correctIndex": 1,
    "explanation": "StyleSheet.create 对照已知 React Native 样式校验属性名，尽早捕获如 colour 与 color 之类的拼写错误。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "FlatList 的 initialNumToRender 控制什么？",
    "options": [
      "列表允许的总条目数",
      "网格中每行的条目数",
      "在增量渲染批量加入更多条目前，第一窗口渲染多少条",
      "每个屏幕可存在多少个列表"
    ],
    "correctIndex": 2,
    "explanation": "initialNumToRender 在长列表的首屏完整性与启动成本之间取得平衡。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "React Navigation 的深度链接依赖哪种映射？",
    "options": [
      "每个用户的 AsyncStorage 条目",
      "仅 Android 原生意图过滤器，iOS 从不使用",
      "每个屏幕组件内手动解析",
      "将 URL 前缀和路径映射到屏幕与参数的 linking 配置"
    ],
    "correctIndex": 3,
    "explanation": "linking 配置将传入 URL 与导航状态相互翻译。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "派生数据如 filteredItems 通常应放在哪里？",
    "options": [
      "渲染期间从 props 和 state 计算，不复制到单独状态",
      "复制到 useState 并用副作用保持同步",
      "存入 ref 并命令式修改",
      "每次击键持久化到存储"
    ],
    "correctIndex": 0,
    "explanation": "渲染时派生避免陈旧的重复状态；state 应存放源输入，而非其变换结果。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "useMemo 何时重新计算其值？",
    "options": [
      "每次渲染都重新计算，与依赖无关",
      "某个依赖变化时，否则返回缓存值",
      "仅挂载时",
      "组件收到任何新 props 时"
    ],
    "correctIndex": 1,
    "explanation": "useMemo 按依赖比较缓存，仅当依赖与上次渲染不同时重新计算。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "TextInput 的 secureTextEntry 有什么作用？",
    "options": [
      "在存入 state 前加密该值",
      "阻止键盘出现",
      "用项目符号或圆点掩码所键入的字符",
      "全局禁用复制和粘贴"
    ],
    "correctIndex": 2,
    "explanation": "secureTextEntry 只改变显示掩码；state 中底层字符串仍是明文。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "核心 React Native 中 PanResponder 常用于什么？",
    "options": [
      "取代所有按钮的 onPress 处理函数",
      "处理键盘输入",
      "为列表滚动物理做动画",
      "通过认领 responder 身份并跟踪触摸移动来构建自定义拖拽和平移手势"
    ],
    "correctIndex": 3,
    "explanation": "PanResponder 实现 responder 回调来跟踪触摸，支持拖拽、滑动和自定义手势逻辑。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Animated.spring 与带缓动的 Animated.timing 有何不同？",
    "options": [
      "它融合了速度物理，所以能自然地过冲并稳定在目标处",
      "它需要重复循环才能移动",
      "它总恰好在 300 ms 完成",
      "它无法对不透明度做动画"
    ],
    "correctIndex": 0,
    "explanation": "弹簧动画模拟张力、摩擦和速度，产生有机运动而非固定时长插值。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "为什么很多应用用带 useEffect 清理的自定义 hook 包裹 fetch？",
    "options": [
      "使 fetch 同步化",
      "在依赖变化或组件卸载时中止或忽略陈旧响应",
      "在原生绕过 CORS",
      "自动把响应缓存到 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "清理可防止卸载后设置状态，也防止较早的慢请求覆盖较新的结果。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "AsyncStorage.multiGet(keys) 返回什么？",
    "options": [
      "仅现有键的值拼接",
      "键到值的普通对象映射",
      "[key, value] 对数组，不替你过滤 null",
      "任一键缺失时报错"
    ],
    "correctIndex": 2,
    "explanation": "multiGet 解析为键值元组，缺失键的值为 null，与批量读取一致。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "哪种导入会按平台以不同方式解析同一模块名？",
    "options": [
      "应用中的 Node package.json main 字段",
      "CSS 媒体查询",
      "AndroidManifest 条目",
      "Metro 平台扩展名，如 Button.ios.js 与 Button.android.js"
    ],
    "correctIndex": 3,
    "explanation": "Metro 解析器优先选用带平台后缀的文件，在同一导入背后实现按平台区分的模块实现。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "新架构中的 JSI 是什么？",
    "options": [
      "JavaScript Interface：直接的 C++ 绑定，让 JS 无需序列化桥同步调用原生代码",
      "JSON 序列化格式",
      "JavaScript 包管理器",
      "原生视图渲染器组件"
    ],
    "correctIndex": 0,
    "explanation": "JSI 为 JS 运行时提供类型化、直接访问原生对象的能力，使 TurboModules 与 Fabric 避免桥接开销。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "为什么滚动处理中先测量再设置状态可能造成布局抖动（layout thrash）？",
    "options": [
      "滚动处理总在原生线程运行",
      "交替测量与修改迫使同步布局和重新渲染循环，丢帧",
      "滚动期间禁用状态更新",
      "测量会触发网络请求"
    ],
    "correctIndex": 1,
    "explanation": "紧循环中反复进行布局读与写是卡顿的经典来源；请批处理或改用原生驱动值。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "React Native 开发中的 Fast Refresh 是什么？",
    "options": [
      "更快地编译原生代码",
      "只刷新图片",
      "更新变更文件时保留组件状态，状态会损坏时回退到完整重载",
      "将代码同步到生产服务器"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh 热替换已编辑模块并尽量保留状态，比完整重载快得多。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Expo 项目中的 app.json 主要配置什么？",
    "options": [
      "JavaScript 打包的 tree-shaking",
      "直接的 Gradle 依赖版本",
      "原生模块规范文件",
      "应用元数据和构建设置，如名称、图标、启动屏与插件配置"
    ],
    "correctIndex": 3,
    "explanation": "app.json 是声明式配置，prebuild 与 EAS 消费它来生成和构建原生项目。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "父组件 accessible={false} 对其子元素在屏幕阅读器角度有什么影响？",
    "options": [
      "将子元素分组为单个可访问元素，或在某些配置下移除单独聚焦",
      "使子元素在屏幕上不可见",
      "把子元素从树中删除",
      "强制子元素成为按钮"
    ],
    "correctIndex": 0,
    "explanation": "accessible 控制聚焦分组：accessible 为 true 的 View 成为组合后代标签的一个可聚焦单元。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "哪种组件应包裹屏幕内容，以实现输入框的避键盘行为？",
    "options": [
      "普通 View 从不需要调整",
      "KeyboardAvoidingView，或考虑键盘的平台滚动容器",
      "只有 Modal 处理键盘",
      "仅 TextInput 就能收起键盘"
    ],
    "correctIndex": 1,
    "explanation": "KeyboardAvoidingView 平移或为内容留白，使输入框不被软件键盘遮挡。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Text 上 selectable={true} 启用什么？",
    "options": [
      "嵌套按钮的触摸处理",
      "文本自动翻译",
      "用户长按选择并复制文本",
      "默认拼写检查"
    ],
    "correctIndex": 2,
    "explanation": "selectable 让用户可选择复制文本，对验证码和消息很方便，代价是也会捕获部分触摸。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "网页上的 objectFit 与原生 Image 的 resizeMode：resizeMode 类似于什么？",
    "options": [
      "仅 CSS background-size",
      "视频播放适配",
      "默认不同的 SVG preserveAspectRatio（用于矢量路径）",
      "CSS 的 object-fit（针对图片时）"
    ],
    "correctIndex": 3,
    "explanation": "resizeMode 涵盖 cover、contain、stretch、repeat 与 center，与 object-fit 类似，是原生 Image 的对应物。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "alignContent 仅在 flexWrap 为 wrap 时重要，因为它控制什么？",
    "options": [
      "交叉轴上换行行之间的额外空间分布",
      "每行内元素的顺序",
      "元素内的文本对齐",
      "是否启用换行"
    ],
    "correctIndex": 0,
    "explanation": "换行产生多行时，alignContent 在 flex 行之间分配剩余交叉轴空间。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "同时传已注册样式与内联覆盖：style={[styles.card, {marginTop: 8}]}。哪种 margin 胜出？",
    "options": [
      "StyleSheet 值，因为已注册样式优先于内联",
      "内联对象的 8，因为后面的条目覆盖先前的条目",
      "两个 margin 相加",
      "混合样式来源报错"
    ],
    "correctIndex": 1,
    "explanation": "展平顺序决定：排在已注册样式后的内联条目在每个属性上优先。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Android 列表上的 removeClippedSubviews 有什么作用？",
    "options": [
      "把列表头部裁剪到屏幕",
      "移除数据为 null 的条目",
      "卸载屏外行视图以节省内存，代价是可能有空白闪烁风险",
      "禁用列表边界之外滚动"
    ],
    "correctIndex": 2,
    "explanation": "在 Android 上分离被裁剪子视图可减少长列表内存，但快速滚动时可能短暂空白。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "React Navigation 的 NavigationContainer 必需是因为它做了什么？",
    "options": [
      "渲染状态栏",
      "自动把路由存入 AsyncStorage",
      "提供 JavaScript 打包入口",
      "托管导航状态、主题与 linking，使导航器能渲染并响应动作"
    ],
    "correctIndex": 3,
    "explanation": "NavigationContainer 是根，拥有其中一切的导航上下文与状态。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "深层 prop drilling 问题不断加深。不用库的惯用 React 解法是什么？",
    "options": [
      "用 Context 沿树向下提供共享值",
      "从叶子组件修改全局变量",
      "把一切都存入 AsyncStorage",
      "仅通过导航参数传递 props"
    ],
    "correctIndex": 0,
    "explanation": "Context 让祖先提供值，远处后代可直接消费而无需中间层层转发 props。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "哪类状态逻辑比多个 useState 调用更适合 useReducer？",
    "options": [
      "仅单个布尔切换",
      "下一状态依赖 action 类型与载荷的复杂转换",
      "存储 DOM refs",
      "完全取代 props"
    ],
    "correctIndex": 1,
    "explanation": "Reducer 将基于 dispatch 的转换集中化，使多字段更新在一处可预测。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "邮箱 TextInput 上 autoCapitalize=\"none\" 阻止什么？",
    "options": [
      "所有自动校正行为",
      "键盘打开",
      "首字母及句点后自动大写",
      "密码管理器填充该字段"
    ],
    "correctIndex": 2,
    "explanation": "autoCapitalize 控制句子式大写的提示，对邮箱、验证码和用户名很重要。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "以下代码会可见地渲染出什么？\n\n```\n<View style={{backgroundColor: 'yellow', width: 50, height: 50}} />\n```",
    "options": [
      "什么都不显示，因为 View 没有子元素",
      "一个白色矩形，因为背景需要 Text",
      "默认显示一个黄色圆形",
      "一个 50x50 的黄色方块，因为 View 会绘制其背景"
    ],
    "correctIndex": 3,
    "explanation": "即使没有子元素，View 也会绘制其样式框，包括 backgroundColor。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "外层 Text 设置了 style={{fontWeight: 'bold'}}，内层 span 没有设置字重。会渲染成什么样？",
    "options": [
      "内层 span 从外层 Text 继承了粗体",
      "内层 span 默认渲染为细体",
      "只有外层的普通部分是粗体",
      "会报错，因为字重不能级联传递"
    ],
    "correctIndex": 0,
    "explanation": "在嵌套的 Text 中，字重是会继承的文本样式之一。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "在一张方形相框中，宽照片设置了 resizeMode=\"cover\"。照片会如何显示？",
    "options": [
      "上下出现黑边条",
      "填满方形区域，并裁剪掉左右边缘",
      "照片被拉伸变形为方形",
      "照片缩小到原始尺寸并居中显示"
    ],
    "correctIndex": 1,
    "explanation": "cover 会缩放图片直到两个维度都被覆盖，多出的部分会被裁剪。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "行容器中，子元素宽度分别为 50 和 50，justifyContent 为 'center'。容器宽度为 200。第一个子元素位于哪里？",
    "options": [
      "位于 x=0，紧贴左侧",
      "位于 x=150，紧贴右侧",
      "从 x=50 开始，因为总宽度 100 被居中，两侧各有 50 的空余空间",
      "位于下方的第二行"
    ],
    "correctIndex": 2,
    "explanation": "居中会把主轴上的空余空间平均分配到两端。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "styles = {box: {padding: 10}}; style={[styles.box, {padding: 4}]}。有效 padding 是多少？",
    "options": [
      "10，已注册的样式总是优先",
      "14，两个值相加",
      "因为 padding 键重复而报错",
      "4，后面的内联值覆盖了样式表中的值"
    ],
    "correctIndex": 3,
    "explanation": "数组展平规则是每个属性后者胜出。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "FlatList 有 10,000 个项目，且 windowSize 较小。快速滚动时，行可能短暂出现空白。为什么？",
    "options": [
      "窗口外的行被卸载，会在接近可见区域时重新渲染；快速移动时渲染速度跟不上",
      "数据已从内存中被删除",
      "图片永久阻塞了 JS 线程",
      "FlatList 故意每十项显示一次空白"
    ],
    "correctIndex": 0,
    "explanation": "虚拟化以牺牲远处行的即时可用性换取内存节省；调优 windowSize 和 initialNumToRender 可以减少空白。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "当前已经在 Details 页面时调用 navigation.push('Details')。会发生什么？",
    "options": [
      "什么都不发生，因为该路由已经存在",
      "一个新的 Details 界面被压入栈中，并带有全新的参数/状态",
      "它会弹回到第一个 Details",
      "它会切换到名为 Details 的标签页"
    ],
    "correctIndex": 1,
    "explanation": "push 总是添加一个新实例，而 navigate 在界面已存在于栈中时会弹回去。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "父组件状态 count=5，通过 value={count} 传给 Child。Child 渲染 props.value 且从不修改它。父组件将 count 设为 6。Child 会显示什么？",
    "options": [
      "永远显示 5，因为 props 是挂载时的快照",
      "会报错，因为 props 发生了变化",
      "下次渲染时显示 6，因为 props 会随父组件状态更新",
      "显示 Child 自己状态副本中存储的值，忽略 props"
    ],
    "correctIndex": 2,
    "explanation": "Props 会在每次渲染时向下传递；除非子组件将其复制到自身状态中，否则它会反映新的 prop。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "useEffect(() => { const id = setTimeout(tick, 1000); return () => clearTimeout(id); }, [])。在 500ms 时卸载，tick 会怎么样？",
    "options": [
      "它在卸载时立即触发",
      "它在卸载后又触发一次",
      "定时器无法在 effect 中清理",
      "它永远不会触发，因为清理函数清除了待触发的超时"
    ],
    "correctIndex": 3,
    "explanation": "清理函数在卸载时运行，会在定时器触发前取消它。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "用户在 <TextInput value={name} onChangeText={setName} /> 中输入后又删光所有文字。placeholder 'Name' 何时会再次显示？",
    "options": [
      "每当 name 为空字符串时，因为受控值是 ''",
      "只有提交后才会显示",
      "永不显示，placeholder 只在首次挂载时显示",
      "当输入框失去焦点时显示，与值无关"
    ],
    "correctIndex": 0,
    "explanation": "当受控值为空时显示 placeholder，输入和删除通过状态控制是否为空。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "在 ScrollView 里面有一个 Pressable：点它时列表滚动而不是触发按压。最可能的原因是什么？",
    "options": [
      "Pressable 在 ScrollView 中无法工作",
      "滚动手势在响应者协商中胜出；该可按压元素需要正确的触摸处理或调整 delayPressIn",
      "ScrollView 禁用了所有子可触摸元素",
      "样式缺少 flex: 1"
    ],
    "correctIndex": 1,
    "explanation": "垂直滚动手势可能会捕获触摸；当手势被判定为点击时 Pressable 仍能收到点击，但长拖动会变成滚动。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "用 Animated.timing(v, {toValue: 10, duration: 1000, useNativeDriver: true}) 动画化布局高度 height。会出现什么问题？",
    "options": [
      "动画运行速度快两倍",
      "需要改用 spring",
      "原生驱动不支持布局属性，因此会警告/失败；应改用 transform 或 opacity",
      "原生驱动会忽略 duration"
    ],
    "correctIndex": 2,
    "explanation": "只有 transform 和 opacity 能由原生驱动；布局属性需要 JS 驱动更新或其它方案。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "const r = await fetch(url, {headers: {'Accept': 'application/json'}}); 服务器返回 401。fetch 的行为是什么？",
    "options": [
      "自动抛出异常并拒绝",
      "用凭据重试一次",
      "返回 undefined",
      "解析成功且 r.ok 为 false、r.status 为 401；响应体仍需读取"
    ],
    "correctIndex": 3,
    "explanation": "HTTP 错误状态会正常解析；通过检查 ok/status 处理 401 属于应用逻辑。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "执行 await AsyncStorage.setItem('user', JSON.stringify({id: 3})); 后，getItem 返回的是什么类型？",
    "options": [
      "类似 '{\"id\":3}' 的字符串，必须用 JSON.parse 解析",
      "自动返回对象 {id: 3}",
      "数字 3",
      "在应用重启之前一直返回 null"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 只存储字符串；结构化值通过 stringify 和 parse 进行往返转换。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Platform.OS 为 'android'，样式为 marginTop: Platform.OS === 'ios' ? 20 : 8。有效的 marginTop 是多少？",
    "options": [
      "20，因为先检查 iOS",
      "8，三元表达式中 Android 分支的值",
      "0，平台样式被忽略",
      "报错，因为 Platform 的导入方式不对"
    ],
    "correctIndex": 1,
    "explanation": "三元表达式对当前操作系统值求值，在 Android 上选择 8。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "在新架构中，启动时 TurboModuleRegistry.get('Storage') 返回 undefined。最可能的原因是什么？",
    "options": [
      "TurboModules 从不懒加载",
      "get 总是返回 spec 文件",
      "该模块在首次请求时懒加载但未注册，或者 spec 名称/包链接缺失",
      "返回 undefined 意味着 JS bundle 解析失败"
    ],
    "correctIndex": 2,
    "explanation": "TurboModules 通过注册表按名称懒加载；未注册或未链接的名称会得到 null/undefined 并发出链接警告。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "一个列表行组件收到的 item 对象每次渲染都被重建为 {...item}。即使做了 memo，行仍会重新渲染。为什么？",
    "options": [
      "Memo 比较深相等并忽略引用身份",
      "FlatList 会自动克隆项目",
      "行无法被 memo 化",
      "每次渲染都是新的对象引用，无法通过浅比较 props"
    ],
    "correctIndex": 3,
    "explanation": "React.memo 使用浅比较；每次渲染都展开生成新对象会使 memo 失效，除非父组件对 item 引用做了 memo 化。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "console.warn('x') 以黄色横幅出现在 LogBox 中。点它会做什么？",
    "options": [
      "在 LogBox 中展开完整的警告详情栈",
      "故意让应用崩溃",
      "永久关闭所有未来的警告",
      "打开系统设置"
    ],
    "correctIndex": 0,
    "explanation": "LogBox 会将警告按计数分组，并展开详情以便开发期间查看。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "expo start 启动了开发服务器。手机上的 Expo Go 显示一个二维码 URL。扫码后连接到什么？",
    "options": [
      "已编译的原生二进制下载",
      "Metro 打包器通过网络向 Expo Go 提供你的 JS bundle",
      "应用商店的详情页",
      "远程桌面会话"
    ],
    "correctIndex": 1,
    "explanation": "Expo Go 从 Metro 加载 JS；原生代码是固定的 Expo Go 二进制，这就是自定义原生模块需要 dev build 的原因。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "一个 Touchable 没有可访问标签，只包裹了一张 accessibilityLabel='Settings gear' 的 Image。屏幕阅读器会播报什么？",
    "options": [
      "什么都不播报，因为触摸元素需要自己的标签",
      "图片的文件路径",
      "图片的标签 'Settings gear'，通过触摸元素的子树继承而来",
      "总是播报 'button, unlabeled'"
    ],
    "correctIndex": 2,
    "explanation": "可访问标签可以来自后代元素（包括图片），不过在触摸元素上显式标注标签更清晰。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "在相对定位的父元素内，View style={{position: 'absolute', right: 0, top: 0}}。它会位于哪里？",
    "options": [
      "父元素的中心",
      "父元素内容下方",
      "固定在设备屏幕上，与父元素无关",
      "固定在父元素的右上角，脱离正常文档流"
    ],
    "correctIndex": 3,
    "explanation": "绝对定位会使元素脱离文档流，并以最近的定位祖先的内边距框为锚点。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "<Text>{\"Line1\"} {\"Line2\"}</Text> 会渲染成什么？",
    "options": [
      "在同一流式文本布局中显示为 'Line1 Line2'",
      "两个独立的 View 纵向堆叠",
      "因多个表达式而报错",
      "只显示 Line2，因为最后一个表达式胜出"
    ],
    "correctIndex": 0,
    "explanation": "所有子元素会在单个 Text 布局内拼接起来。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Image 的源是一个 data URI 字符串。与 require 相比，data URI 主要适用于？",
    "options": [
      "用于性能的大照片",
      "无需打包资源文件的小型内嵌/生成的图片",
      "必须按文件路径复用系统图片缓存的图片",
      "避免任何网络或解码开销"
    ],
    "correctIndex": 1,
    "explanation": "Data URI 把字节嵌入 JS，对极小的或生成的资源很方便，但对大照片是浪费。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "列容器高度为 300，子元素高度分别为 50、50 以及 flex: 1。第三个子元素的高度是多少？",
    "options": [
      "50，flex 在列中只影响宽度",
      "300，它填满整个容器",
      "200，它吸收了剩余的主轴空间",
      "只取决于 alignItems"
    ],
    "correctIndex": 2,
    "explanation": "空余空间为 300-100=200，分配给唯一的弹性子元素。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "style={[cond && styles.on, styles.base]} 且 cond 为 true。有效的样式是什么？",
    "options": [
      "只有 base，因为数组只保留一项",
      "混用条件样式会报错",
      "样式通过数值相加合并",
      "base 在 on 之后应用，冲突时 base 胜出，无冲突的 prop 两者都存在"
    ],
    "correctIndex": 3,
    "explanation": "当 cond 为 true 时，展平会按顺序包含两项。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "keyExtractor 返回 index.toString()，并且在头部新加入一项。现有各行的本地状态现在附着到什么上？",
    "options": [
      "状态粘在位置上，因此头部插入后行状态会出现在错误的项目上",
      "状态会自动正确地跟随每个项目",
      "所有行状态都会安全重置",
      "FlatList 内部会按 id 重新生成 key"
    ],
    "correctIndex": 0,
    "explanation": "索引 key 把身份绑定到位置；头部插入会让项目移入错误的行实例及其状态。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "在已被压入的 Details 界面上调用 navigate('Home')。Details 会发生什么？",
    "options": [
      "在 Details 之上再压入一个新的 Home",
      "导航退回到已有的 Home 界面，并丢弃其上方的 Details",
      "Details 仍可见，位于透明 Home 下方",
      "因为 Home 已存在而报错"
    ],
    "correctIndex": 1,
    "explanation": "navigate 会通过弹回栈中的已有路由来复用它，这与 push 不同。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "子组件只把 props.value 复制到 useState(props.value) 中一次。父组件之后改了 value。子组件显示什么？",
    "options": [
      "立即显示新的 prop",
      "因为把 props 复制到 state 而报错",
      "显示过期的初始值，因为 useState 的初始值只在挂载时运行",
      "每次渲染交替显示两个值"
    ],
    "correctIndex": 2,
    "explanation": "useState 只捕获初始 prop；后续同步需要 effect 或 key 重置，通常应通过派生值而非同步。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "带有 [count] 依赖的 useEffect 记录 count。在同一次批处理中两次调用 setCount，先为 1 再为 2。effect 记录的行数？",
    "options": [
      "运行两次，每次 setter 调用运行一次",
      "不运行，因为更新被批处理消除了",
      "在提交前渲染期间运行",
      "批处理渲染后只运行一次，count 为 2"
    ],
    "correctIndex": 3,
    "explanation": "React 在事件中批处理更新，只提交一次，因此 effect 观察到的是最终提交的值。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "TextInput 的 onSubmitEditing 在何时触发？",
    "options": [
      "输入框获得焦点时按下键盘回车键",
      "每次击键时",
      "输入框失去焦点时",
      "只有 returnKeyType 为 done 时"
    ],
    "correctIndex": 0,
    "explanation": "提交编辑与回车键动作挂钩，适用于推进焦点或提交搜索。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Pressable 设置了 disabled={true} 但仍定义了 onPress。点它会怎样？",
    "options": [
      "onPress 会触发，只是没有样式变化",
      "什么都不发生；disabled 会抑制响应和交互，通常还伴随弱化的样式",
      "触摸总是改为由父元素接收",
      "会显示加载指示器"
    ],
    "correctIndex": 1,
    "explanation": "禁用会阻止按压处理器，并向无障碍系统表明该元素不可交互。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "v 初始为 0，执行 Animated.loop(Animated.timing(v, {toValue: 1, duration: 500})).start()。结束后 v 会怎样？",
    "options": [
      "永久停留在 1",
      "跳到 duration 的值",
      "重置为 0 并不断重复，直到停止",
      "因为 loop 需要 spring 而报错"
    ],
    "correctIndex": 2,
    "explanation": "除非另有配置，loop 会无限重启被包裹的动画，每轮迭代都重置动画值。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "在 React Native 中用 fetch(url, {method: 'POST', body: JSON.stringify({a: 1})}) 且未设置 Content-Type。现代 fetch 对字符串请求体默认设置什么？",
    "options": [
      "对任何字符串请求体都自动设置为 application/json",
      "不发送任何头部，由服务器推断 JSON",
      "multipart/form-data",
      "默认设置为 text/plain;charset=UTF-8，一些 API 会拒绝它，因此应显式设置 application/json"
    ],
    "correctIndex": 3,
    "explanation": "React Native 的 fetch 默认将字符串请求体设为 text/plain；JSON API 通常需要显式的 Content-Type 头。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "在任何 getItem 之前先 setItem('k','v1')，再 setItem('k','v2')。getItem('k') 返回什么？",
    "options": [
      "'v2'，对该键最后一次写入胜出",
      "'v1'，第一次写入胜出",
      "拼接后的 'v1v2'",
      "因为并发写入冲突返回 null"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 是键值映射；对某个键最后完成的那次写入决定读取结果。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "存在 Widget.ios.js 和 Widget.android.js 时，从 './Widget' 导入 Widget。在 Android 上 Metro 加载哪一个？",
    "options": [
      "Widget.ios.js，因为 iOS 是默认",
      "Widget.android.js，即 Android 版本解析",
      "运行时合并两个文件",
      "歧义错误，需要显式路径"
    ],
    "correctIndex": 1,
    "explanation": "平台扩展会按目标平台确定性地解析，不会出错。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "一个 Fabric 组件从 JS 接收 prop 更新。在此场景下，Fabric 相对旧渲染器的优势是什么？",
    "options": [
      "Props 存储在 AsyncStorage 中",
      "它消除了原生 View 代码的需要",
      "它可以在原生端同步应用更新，无需每次更新都经过异步桥往返",
      "更新会完全绕过 React 状态"
    ],
    "correctIndex": 2,
    "explanation": "Fabric 通过 JSI 与 C++ 层集成，实现了更细粒度的同步原生更新。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "给 FlatList 提供了 getItemLayout。它的作用是什么？",
    "options": [
      "提高图片加载速度",
      "改进 key 的生成",
      "改善网络缓存",
      "对固定高度的行无需测量即可计算 scroll-to-index"
    ],
    "correctIndex": 3,
    "explanation": "getItemLayout 让 FlatList 能对等高行立即计算偏移量，而不必逐一测量。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "在运行 Metro 的终端中按 j，在现代 React Native 中会打开什么？",
    "options": [
      "React Native DevTools，即内置调试 UI",
      "Android Studio profiler",
      "Xcode instruments",
      "系统文件管理器"
    ],
    "correctIndex": 0,
    "explanation": "j 快捷键会启动连接到应用运行时的 DevTools。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "eas build --platform ios 会生成什么？",
    "options": [
      "仅一个 JS bundle",
      "在 Expo 云基础设施上构建的已编译原生 iOS 二进制",
      "用于 iOS 平台的 Android APK",
      "一次 web 部署"
    ],
    "correctIndex": 1,
    "explanation": "EAS Build 使用你的应用配置和凭据在云端编译原生二进制。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "标签为 'Gear' 且 accessibilityHint='Opens settings'。屏幕阅读器会传达什么？",
    "options": [
      "悬停时视觉上显示的提示气泡",
      "元素的 testID",
      "控件用途以及激活它后的行为",
      "视频的字幕文本"
    ],
    "correctIndex": 2,
    "explanation": "Hint 会在标签和角色之后追加关于动作结果的说明。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "View 中只包含一个没有尺寸的绝对定位子元素。父元素的高度是多少？",
    "options": [
      "自动等于子元素高度",
      "为整个屏幕高度",
      "由 alignItems stretch 决定",
      "该子元素使父元素高度为零，因为绝对定位子元素不参与父元素的尺寸计算"
    ],
    "correctIndex": 3,
    "explanation": "脱离文档流的子元素不影响父元素的内在尺寸。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Text 上的 allowFontScaling={false} 对系统字体大小变化有什么作用？",
    "options": [
      "阻止文本随用户的无障碍字体大小设置而缩放",
      "禁用文本的捏合缩放",
      "锁定文本的旋转",
      "强制最小字体大小"
    ],
    "correctIndex": 0,
    "explanation": "allowFontScaling 让该文本退出动态字体缩放，这是为固定布局作出的有意权衡。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Image 样式设置了宽高，但源尚未加载完成时，布局行为如何？",
    "options": [
      "框架会在加载完成前塌陷",
      "已设置的框架会立即占位，避免图片到达时的布局跳动",
      "父元素无限增长",
      "自动用指示器替代布局"
    ],
    "correctIndex": 1,
    "explanation": "显式尺寸会预留空间，防止远程图片解析完成时内容跳动。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "flexDirection 为 'row-reverse'，子元素依次为 A 然后 B。从左到右的视觉顺序如何？",
    "options": [
      "仍是 A 然后 B，不变",
      "A 在 B 之上",
      "B 然后 A，沿主轴反转",
      "子元素纵向堆叠并反转"
    ],
    "correctIndex": 2,
    "explanation": "反向方向从末端边缘排布项目，翻转视觉顺序，但 DOM 顺序不变。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "把 {...styles.base, opacity: 0.5} 展开到内联样式中。为什么这样用？",
    "options": [
      "在运行时注册一个新的样式表",
      "它把样式转换为 CSS",
      "StyleSheet.create 必须使用展开",
      "在保留已注册样式其余部分的同时覆盖其中一个属性"
    ],
    "correctIndex": 3,
    "explanation": "展开会把已注册的值复制到新对象中，从而调整一个属性，不过通常数组语法更简单。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "ListFooterComponent 在最后一个项目之后渲染。滚动到最底部时，它何时显示？",
    "options": [
      "在可滚动内容底部、最后一行之后",
      "始终固定在屏幕底部",
      "仅当列表为空时",
      "仅在 overscroll 时在页眉之前显示"
    ],
    "correctIndex": 0,
    "explanation": "页脚组件是内容流末尾的一部分，不是固定外壳。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "在某个界面上调用 setOptions({headerShown: false}) 会做什么？",
    "options": [
      "将该界面从导航器中注销",
      "隐藏该界面的导航标题栏",
      "全局隐藏状态栏",
      "把该界面从历史记录中移除"
    ],
    "correctIndex": 1,
    "explanation": "单界面的 options 只控制该路由标题栏的可见性。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "const [list, setList] = useState([]); 在同一处理器中快速两次调用 setList([...list, x])。结果如何？",
    "options": [
      "保证有两个 x 条目",
      "得到被修改的原数组",
      "实际只追加一个 x，因为两次展开都读取了同一份过期的 list",
      "因为展开状态而报错"
    ],
    "correctIndex": 2,
    "explanation": "又是过期闭包值问题：两次都基于渲染时的 list 计算；使用函数式更新 setList(prev => [...prev, x]) 则能追加两次。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "渲染期间执行 useRef(0).current += 1，然后在同一次渲染中读取它。这样写惯用吗？",
    "options": [
      "这是推荐的计数器模式",
      "Ref 会自动更新状态",
      "React 禁止在渲染期间读取 current",
      "这在渲染期间修改，可能在 StrictMode 双重渲染中重复应用；应在处理器/effect 中更新 ref"
    ],
    "correctIndex": 3,
    "explanation": "不建议在渲染期间修改 ref，因为渲染可能被丢弃或重复；应在事件或 effect 中修改。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "多个 TextInput 应在按回车后依次转移焦点。通常的机制是什么？",
    "options": [
      "在 onSubmitEditing 中调用 ref 的 focus() 移到下一个字段",
      "像 web 表单一样的 tabIndex 属性",
      "每次击键传递导航参数",
      "AsyncStorage 的焦点键"
    ],
    "correctIndex": 0,
    "explanation": "命令式的 ref focus 在回车时在字段间移动，这是没有 web tab 顺序时的原生模式。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "对于图片轮播，为什么 FlatList 比在 ScrollView 中 map 更合适？",
    "options": [
      "它会自动并行下载图片",
      "它对屏幕外的幻灯片做窗口化，而不是一次性挂载每张图片",
      "ScrollView 不能水平滚动",
      "它把图片存储在 AsyncStorage 中"
    ],
    "correctIndex": 1,
    "explanation": "虚拟化对重型行（如图片）最重要，因为一次性挂载全部图片代价很高。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "为什么 React Native 会对 JSX 中 View 内游离的文本空白发出警告？",
    "options": [
      "空白在所有情况下都会被原样渲染",
      "JSX 空白会自动变成不可见的 Text",
      "纯空白的文本节点仍可能成为 Text 之外的字符串，在某些布局中触发不变式错误",
      "它只影响 web 构建"
    ],
    "correctIndex": 2,
    "explanation": "裸字符串（包括某些配置下格式化产生的空白）为了安全应放在 Text 内部。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "React Native Image 上的 blurRadius 有什么作用？",
    "options": [
      "设置相机拍摄的对焦",
      "减小图片文件大小",
      "模糊图片背后的其它 UI",
      "按给定半径模糊已渲染的图片"
    ],
    "correctIndex": 3,
    "explanation": "blurRadius 在渲染时对图片本身应用模糊滤镜。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "React Native 中大多数布局样式使用什么单位？",
    "options": [
      "与设备无关的点或类 dp 的单位，不是物理像素",
      "与设备屏幕 DPI 1:1 对应的 CSS 像素",
      "英寸",
      "仅屏幕的百分比"
    ],
    "correctIndex": 0,
    "explanation": "布局数字使用与密度无关的单位，由平台缩放，因此 44 表示舒适的 44pt 触摸目标。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "对于频繁渲染的列表行，为什么更倾向于使用 StyleSheet.create？",
    "options": [
      "它把样式写入 CSS 文件",
      "稳定的已注册样式引用避免了新的对象标识，并使原生端样式复用成为可能",
      "它禁用了 Flexbox",
      "它会自动 memo 化组件"
    ],
    "correctIndex": 1,
    "explanation": "已注册样式只创建一次，使行 props 保持浅相等，并实现高效复用。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "FlatList 的 inverted 有什么作用？",
    "options": [
      "按字母降序排序数据",
      "反转项目颜色",
      "从底部开始以反向视觉顺序渲染项目，常见于聊天",
      "水平翻转列表"
    ],
    "correctIndex": 2,
    "explanation": "inverted 会反转呈现顺序和初始滚动位置，非常适合底部锚定的消息列表。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "在更大的应用中，为什么要把根导航器拆分为 stack 和 tab 导航器？",
    "options": [
      "这样就不需要 NavigationContainer",
      "Tabs 取代了状态管理",
      "Stacks 不能包含列表",
      "Tabs 处理顶层分区，stacks 管理每个 tab 内部的钻取流程"
    ],
    "correctIndex": 3,
    "explanation": "组合导航器符合应用的信息架构：常驻的 tabs 加上每个分区的 stacks。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "与提升状态相比，Context 在什么时候不合适？",
    "options": [
      "当值高频变化且许多消费者会一起重新渲染时",
      "用于被广泛消费的主题 token 时",
      "用于当前用户会话数据时",
      "用于语言设置时"
    ],
    "correctIndex": 0,
    "explanation": "Context 在值变化时会重新渲染所有消费者；高频数据通常应更接近使用处，或放在外部 store 中。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "useCallback 的依赖数组有什么作用？",
    "options": [
      "列出可能调用该回调的组件",
      "声明那些变化时要求重建回调的值",
      "它阻止回调永远发生变化",
      "它只是给读者看的可选文档"
    ],
    "correctIndex": 1,
    "explanation": "依赖决定引用稳定性：依赖相同意味着跨渲染保持同一函数引用。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "TextInput 的 maxLength 强制限制了什么？",
    "options": [
      "密码强度的最低规则",
      "允许的最长单词",
      "输入框接受的最大字符数",
      "值的存储配额"
    ],
    "correctIndex": 2,
    "explanation": "maxLength 在字段层面封顶输入长度，是验证前的第一道防线。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "对于双指捏合或同时手势，为什么要用手势库而不是核心触摸组件？",
    "options": [
      "核心触摸组件无法检测点击",
      "这类库取代所有布局组件",
      "任何触摸事件都无法实现捏合",
      "多点触控识别、仲裁和原生驱动跟踪这类工作用核心响应者处理会变得复杂"
    ],
    "correctIndex": 3,
    "explanation": "高级的双手势同时识别以及平台手势识别器更适合由专门的手势系统处理。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "LayoutAnimation 动画化的是哪类变化？",
    "options": [
      "在预设配置内，视图被添加、移除或布局属性改变时的自动过渡",
      "仅颜色变化",
      "网络图片加载",
      "导航状态持久化"
    ],
    "correctIndex": 0,
    "explanation": "LayoutAnimation 动画化渲染导致的位置和尺寸变化，无需手动插值。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "React Native fetch 的 POST 请求，其 JSON 请求体需要什么？",
    "options": [
      "直接传入原始的 JavaScript 对象",
      "对象的 JSON.stringify 再加 Content-Type: application/json 请求头",
      "只能用 FormData",
      "仅用 URL 查询参数"
    ],
    "correctIndex": 1,
    "explanation": "Fetch 请求体是字符串或 FormData；对象必须手动序列化并设置请求头。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "AsyncStorage 与内存状态（在应用被杀后保持数据）有何区别？",
    "options": [
      "它比 state 更快",
      "它会自动同步到服务器",
      "在设备存储上的持久化能熬过进程死亡和重新启动",
      "默认在已安装的应用之间共享"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 写入持久的设备存储，与应用进程死亡后重置的 useState 不同。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Platform.select 主要适用于哪些值？",
    "options": [
      "完全替代导航",
      "存储平台凭据",
      "编译原生代码",
      "无需复制文件即可处理阴影、内边距或标签等每平台小差异"
    ],
    "correctIndex": 3,
    "explanation": "Select 优雅地处理细微差异，而完整的平台文件更适合结构完全不同的实现。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "对于新库，为什么更倾向 TurboModules 而非旧模块？",
    "options": [
      "类型化的 spec、懒加载和 JSI 支持的同步调用改善了启动速度和类型安全",
      "它们消除了原生代码的需要",
      "它们在原生视图中运行 JavaScript",
      "它们自动存储数据"
    ],
    "correctIndex": 0,
    "explanation": "新架构模块避免了桥序列化，按需加载，并按生成的接口进行检查。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "点击时执行繁重的 JSON 解析导致 JS 线程卡顿的原因是什么？",
    "options": [
      "JSON 解析总会让渲染进程崩溃",
      "同步解析会阻塞帧，使交互显得不响应并丢弃动画",
      "解析会触发导航重置",
      "它填满了 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "长时间的同步 JS 工作会饿死帧的生成；应分块、延迟或把繁重工作移出交互路径。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "DevTools 中的元素或组件检查器帮助你验证什么？",
    "options": [
      "GPU 着色器代码",
      "网络数据包内容",
      "渲染树、props，以及游离 Text 或布局 bug 的来源何处",
      "App Store 元数据"
    ],
    "correctIndex": 2,
    "explanation": "检查实时树能让调试基于真实的 props 和层级而不是猜测。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "expo-dev-client 提供什么？",
    "options": [
      "仅生产发布",
      "在所有情况下替代 Expo Go",
      "仅 web 的预览模式",
      "包含你的原生模块的自定义开发构建外壳，并支持 Metro 即时重载"
    ],
    "correctIndex": 3,
    "explanation": "开发客户端把你依赖构建出的原生二进制与来自 Metro 的快速 JS 重载结合起来。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "哪一项 iOS/Android 要求使得过小的点击目标成为问题？",
    "options": [
      "平台指南推荐大约 44pt 的目标尺寸；过小的目标不利于可用性和运动无障碍",
      "系统会放大所有小于 44pt 的文字",
      "屏幕阅读器无法聚焦小元素",
      "Pressable 自动强制保证 44"
    ],
    "correctIndex": 0,
    "explanation": "舒适的目标尺寸提高了所有人的准确率并满足平台无障碍指南；hitSlop 可以扩大有效区域。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "View 上的 collapsable={false} 在 Android 上阻止了什么？",
    "options": [
      "视图内部滚动",
      "渲染器为了优化把视图扁平化或从原生层级中移除",
      "触摸事件到达子元素",
      "背景色绘制"
    ],
    "correctIndex": 1,
    "explanation": "collapsable 为 false 会退出 Android 的视图扁平化优化，当裁剪、阴影或触摸语义依赖原生视图时需要它。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Text 如何处理句子中嵌套的 Pressable 标签？",
    "options": [
      "Text 内部的 Pressable 是 RN 核心中标准的内联链接模式",
      "它会自动变成超链接",
      "Text 内嵌套触摸元素是特殊情况；更应使用样式化为按钮的独立 Pressable 元素",
      "嵌套的 Pressable 会完整继承文本样式"
    ],
    "correctIndex": 2,
    "explanation": "内联可点击片段需要小心；核心 RN 模式通常把 Pressable 放在 Text 外，或使用库的链接处理。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Image 的 tintColor 对哪类图片源有效？",
    "options": [
      "精确地为照片重新着色",
      "设置透明图片背后的背景",
      "改变压缩的颜色配置",
      "把单色图片和模板资源着向指定颜色"
    ],
    "correctIndex": 3,
    "explanation": "tintColor 会给 alpha 掩码风格的图片着色，非常适合图标，而照片着色后会显得不对。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "flex 子元素的 minWidth 和 maxHeight 有什么作用？",
    "options": [
      "在 flex 分配下仍把子元素计算尺寸限制在上下界之间",
      "设置绝对屏幕尺寸上限",
      "只适用于 Text 子元素",
      "完全忽略 flex 并覆盖 width 与 height"
    ],
    "correctIndex": 0,
    "explanation": "min/max 约束让弹性布局能在合理限度内自适应。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "计算的动态样式：style={[styles.text, {color}]}，其中 color 是 prop。为什么使用数组形式？",
    "options": [
      "color 必须被注册才有效",
      "它干净地把静态已注册基础与运行时值组合起来",
      "RN 中内联对象不合法",
      "数组按特异性对样式排序"
    ],
    "correctIndex": 1,
    "explanation": "数组组合是混用静态 StyleSheet 规则与动态值的惯用方式。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "FlatList 上 onEndReachedThreshold={0.5} 是什么意思？",
    "options": [
      "仅在恰好 50% 的项目处加载分页",
      "项目高度裁剪的阈值",
      "距内容结尾在一个可见长度的一半之内时触发 onEndReached",
      "直接把事件发送到服务器"
    ],
    "correctIndex": 2,
    "explanation": "阈值单位是可见列表长度的倍数，在接近结尾前触发无限滚动加载。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "CardStyleInterpolator 在 stack 过渡中自定义什么？",
    "options": [
      "列表项颜色",
      "标签栏图标",
      "深链接路径",
      "卡片在 push/pop 过渡期间如何动画"
    ],
    "correctIndex": 3,
    "explanation": "自定义插值器控制 stack 界面之间的过渡动画。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "状态共置意味着把状态放在哪里？",
    "options": [
      "放在最接近使用它的组件中，仅在兄弟组件必须共享时才提升",
      "始终放在全局单例中",
      "每个字段都放在 AsyncStorage 中",
      "永久放在导航参数中"
    ],
    "correctIndex": 0,
    "explanation": "共置可最小化 props 钻取和重新渲染范围，只提升到需要的层级即可共享。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "在从 React 应用迁到 RN 的场景下，useTransition 主要帮助什么？",
    "options": [
      "转换 class 组件",
      "把更新标记为非紧急，使 React 在繁重渲染期间保持当前 UI 可交互",
      "自动获取数据",
      "把状态持久化到磁盘"
    ],
    "correctIndex": 1,
    "explanation": "过渡让紧急的输入更新优先于昂贵的渲染工作，减少大更新期间的卡顿。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "代码输入框上 autoCorrect={false} 可防止什么？",
    "options": [
      "完全手动编辑",
      "键盘弹出",
      "平台自动纠错把代码、邮箱或用户名改得面目全非",
      "标签中的拼写检查翻译"
    ],
    "correctIndex": 2,
    "explanation": "对于标识符类输入，必须关闭自动纠错，因为词典替换会损坏值。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Pressable 的 delayPressIn 是为处理什么冲突而存在的？",
    "options": [
      "点击时的网络延迟",
      "键盘收起速度",
      "动画时长匹配",
      "滚动与点击的仲裁，给导航或父手势时间来认领这次触摸"
    ],
    "correctIndex": 3,
    "explanation": "短延迟让滚动手势在开始移动时胜出，避免误触按钮。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "timing 动画中的缓动函数影响什么？",
    "options": [
      "进度随时间的加速曲线，而非恒定线性速度",
      "仅最终目标值",
      "重复次数",
      "原生驱动的支持情况"
    ],
    "correctIndex": 0,
    "explanation": "缓动塑造插值随时间推进的方式，从 ease-in-out 到自定义曲线都有。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "React Native 中存在 XMLHttpRequest 主要是因为？",
    "options": [
      "Android 上 fetch 不可用",
      "一些库和遗留 API 构建在其之上，不过 fetch 才是现代默认",
      "在所有情况下它对 JSON 都更快",
      "原生应用的 HTTPS 需要 XHR"
    ],
    "correctIndex": 1,
    "explanation": "提供 XHR 是为了兼容期望 web API 的库；新代码一般使用 fetch。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "为什么 AsyncStorage 不适合存放大媒体文件？",
    "options": [
      "媒体无法 base64 编码",
      "iOS 把字符串限制在 1KB",
      "它在键值数据库中存储字符串，这不是为大二进制 blob 设计的，会造成内存和性能问题",
      "它会自动把媒体同步到 iCloud"
    ],
    "correctIndex": 2,
    "explanation": "大二进制应放在文件系统存储 API 中，AsyncStorage 存放小元数据或引用。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "导入 .native.js 文件针对的是哪个目标集合？",
    "options": [
      "仅 iOS",
      "仅 Android",
      "仅服务器渲染",
      "iOS 和 Android 两者，但不是 web"
    ],
    "correctIndex": 3,
    "explanation": ".native.js 是当 web 需要不同代码时的共享移动端变体。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Fabric 的原生组件 spec 定义了什么？",
    "options": [
      "原生视图的 props 与事件，通过代码生成得到类型化的原生组件接口",
      "导航路由",
      "Flexbox 规则",
      "AsyncStorage 的键"
    ],
    "correctIndex": 0,
    "explanation": "Fabric spec 声明组件契约，使生成的代码向 JS 暴露类型安全的 props 和事件。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "为什么要分析 release 构建，而不只是看开发环境中的卡顿？",
    "options": [
      "release 构建禁用导航",
      "开发构建包含警告、未压缩的 JS 和 DevTools 开销，会扭曲帧时间",
      "开发构建无法滚动",
      "剖析工具在 dev 中只能用在模拟器上"
    ],
    "correctIndex": 1,
    "explanation": "准确的性能结论需要没有调试埋点的、接近生产的构建。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "LogBox.ignoreLogs 对爱吵闹的第三方警告做了什么？",
    "options": [
      "修复底层警告",
      "把它记入生产分析",
      "按模式在 LogBox 显示中抑制匹配的警告",
      "改为抛出异常而非警告"
    ],
    "correctIndex": 2,
    "explanation": "针对性抑制能净化开发环境，但可能时仍应从上游修复这个真正的警告。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Expo 的配置插件解决什么问题？",
    "options": [
      "替代 Metro 打包",
      "用 JS 编写原生模块",
      "管理导航状态",
      "在 prebuild 时声明式地修改生成的原生项目，无需手改 ios/android"
    ],
    "correctIndex": 3,
    "explanation": "插件从应用配置可复现地定制 manifest、plist 和 Gradle 或 Xcode 设置。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "React Native Web 中的 aria-label 与原生中的 accessibilityLabel 是什么关系？",
    "options": [
      "现代 RN 把无障碍 props 与 ARIA 风格命名对齐，accessibilityLabel 仍是原生标签 prop",
      "它们是无关的两个系统",
      "Web 忽略所有无障碍 props",
      "原生需要 HTML 标签"
    ],
    "correctIndex": 0,
    "explanation": "新版 RN 采用映射到平台无障碍的 aria-* props，accessibilityLabel 是其经典等价物。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "View 上的 overflow: 'hidden' 常用于实现什么效果？",
    "options": [
      "让视图可滚动",
      "把子元素裁剪到视图边界内，例如圆角图片",
      "向屏幕阅读器隐藏视图",
      "在 iOS 上启用阴影"
    ],
    "correctIndex": 1,
    "explanation": "隐藏溢出会把后代裁剪到边框盒内，实现遮罩圆角和收纳绝对定位子元素。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "numberOfLines 对文本截断时，ellipsizeMode='tail' 默认做什么？",
    "options": [
      "把省略号居中",
      "仅从开头删除单词",
      "把省略号放在最后一行可见文本的末尾",
      "不显示省略号"
    ],
    "correctIndex": 2,
    "explanation": "tail 是默认的截断模式，在可见文本末尾追加 …。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "远程 Image 加载期间，loadingIndicatorSource 显示什么？",
    "options": [
      "自动出现的指示器组件",
      "图片在服务器上的低分辨率缩略图",
      "替代文本",
      "加载期间位于远程源背后的内置占位图片"
    ],
    "correctIndex": 3,
    "explanation": "它对应 defaultSource 在渐进式加载占位中的语义。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "position: 'relative' 是默认值，它重要因为它建立了什么？",
    "options": [
      "绝对定位后代的包含块",
      "在 Android 上总是形成堆叠上下文",
      "固定到屏幕的定位",
      "静态文本流"
    ],
    "correctIndex": 0,
    "explanation": "相对定位的父元素锚定绝对定位子元素；没有显式定位祖先时，绝对元素会以最近的这种框或屏幕为锚点。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "为什么在组件函数体内定义的样式会损害列表性能？",
    "options": [
      "样式会自动变成全局",
      "StyleSheet.create 每次渲染都重跑，注册新对象并破坏子组件 memo 比较",
      "内联创建会让 FlatList 崩溃",
      "组件内定义是非法的"
    ],
    "correctIndex": 1,
    "explanation": "每次渲染都创建样式会让每一行白白做工；模块作用域的 StyleSheet.create 能复用稳定引用。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "SectionList 与 FlatList 的区别是把数据组织成什么？",
    "options": [
      "固定大小的分页",
      "仅按字母的服务器分组",
      "有序的分区，每个分区有标题和自己的数据数组",
      "网格列"
    ],
    "correctIndex": 2,
    "explanation": "SectionList 在分组项之间渲染分段标题，例如按首字母的联系人。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "抽屉导航适合什么样的应用模式？",
    "options": [
      "替代所有 stack 过渡",
      "承载列表虚拟化",
      "存储登录状态",
      "通过滑入面板访问的次级目的地，同时主要 tabs 仍然可见"
    ],
    "correctIndex": 3,
    "explanation": "抽屉适合不常用或次级的分区，不占用永久的标签栏空间。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "传入稳定的 item 对象与在 map 中重建它相比：对 memo 化的行性能有什么影响？",
    "options": [
      "稳定引用让 memo 跳过未变化的行；重建的对象会强制重新渲染",
      "重建的对象总是更快",
      "Memo 忽略对象身份",
      "FlatList 在渲染之间克隆数据"
    ],
    "correctIndex": 0,
    "explanation": "引用稳定性就是浅比较优化的流通货币。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "自定义 hook 必须返回什么才能在各界面间复用？",
    "options": [
      "仅 JSX 元素",
      "封装共享逻辑的状态值和处理器，以普通 hook 方式调用",
      "仅原生模块句柄",
      "仅导航动作"
    ],
    "correctIndex": 1,
    "explanation": "自定义 hook 把订阅、表单、获取等有状态逻辑打包成可复用的可调用单元。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "iOS TextInput 的 textContentType 帮助了什么？",
    "options": [
      "键盘配色主题",
      "每个字段的字体选择",
      "从系统凭据库自动填充一次性验证码、邮箱和密码等语义",
      "安全隔区加密"
    ],
    "correctIndex": 2,
    "explanation": "textContentType 告诉 iOS 该字段持有何种数据，以便 QuickType 和自动填充正确提供帮助。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "SafeAreaView 包裹了刘海屏手机上的内容。顶部安全区为 47。子元素顶部从哪个 y 开始？",
    "options": [
      "0，SafeAreaView 在 iOS 上没有效果",
      "47 个物理像素，与密度无关",
      "仅在底部的主页指示条下方",
      "距屏幕顶部 47pt，避开了刘海区域"
    ],
    "correctIndex": 3,
    "explanation": "SafeAreaView 按设备安全区添加内边距，使内容避开传感器外壳和系统栏。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "<Text style={{fontSize: 10}}>small <Text style={{fontWeight: 'bold'}}>bold</Text></Text> —— 哪些词是粗体？",
    "options": [
      "只有 'bold'，即嵌套的 span，而 'small' 保持常规字重",
      "全部文本，因为字重单向级联",
      "都不是，嵌套字重被忽略",
      "因为嵌套样式冲突而报错"
    ],
    "correctIndex": 0,
    "explanation": "嵌套样式只在该 span 内局部覆盖继承的值。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Image 宽 200 高 200，源宽高比为 2:1，resizeMode 为 'cover'。可见部分是什么？",
    "options": [
      "整张图片带上下黑边显示",
      "图片被横向裁剪为中间的方形部分",
      "整张图片被压扁塞进方形",
      "图片放大超出框架且不裁剪"
    ],
    "correctIndex": 1,
    "explanation": "cover 会填满两个维度并对称裁剪溢出部分。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "父元素宽 300 的行容器，alignItems 为 'flex-end'，高 100 的父元素中子元素高 40。子元素的垂直位置？",
    "options": [
      "默认顶部对齐",
      "垂直居中",
      "在 100 高度内底部对齐",
      "拉伸到整个 100 高度"
    ],
    "correctIndex": 2,
    "explanation": "交叉轴上的 flex-end 会把项目推到末端边缘。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "const st = StyleSheet.create({x:{color:'red'}}); 在两个兄弟样式中都使用 st.x。什么被共享了？",
    "options": [
      "每次渲染都重新解析的单独副本",
      "CSS 类名字符串",
      "组件间共享的可变状态",
      "同一个已注册样式对象引用，在模块作用域只创建一次"
    ],
    "correctIndex": 3,
    "explanation": "StyleSheet.create 只注册一次；引用 st.x 会复用它。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "FlatList 的 onEndReached 加载下一页；获取期间用户继续滚动。你的处理器应防备什么？",
    "options": [
      "并发调用把同一页重复追加两次，因此应用加载标志来守卫",
      "onEndReached 触发太晚而失效",
      "页脚消失",
      "数据排序错误"
    ],
    "correctIndex": 0,
    "explanation": "无限滚动处理器需要进行中和“是否还有更多”的守卫，避免重复页和失控请求。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "initialRouteName='Login'，但启动时检查存储的 token 表明用户已登录。常见模式是什么？",
    "options": [
      "把 Home 作为路由存进 AsyncStorage",
      "根据登录状态渲染不同的根 stack，或在检查后导航/重置到 Home",
      "把 Home 压在 Login 之上，保留返回 Login 的路径",
      "仅在代码中把 Login 改名为 Home"
    ],
    "correctIndex": 1,
    "explanation": "登录流程通常条件渲染 stacks 或重置导航，使登录后无法返回 Login。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "父组件用 useCallback 传给 memo 子组件一个稳定回调；父组件因某个无关状态改变而重新渲染。子组件如何？",
    "options": [
      "因为父组件渲染了，所以总是重新渲染",
      "重新挂载并丢失本地状态",
      "若其所有 props 仍浅相等，则跳过重新渲染，多亏了稳定回调和不变的值",
      "自动接收父组件的新状态"
    ],
    "correctIndex": 2,
    "explanation": "即使祖先重新渲染，memo 化也会隔离输入未变化的子树。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "与 RN 等价的 useEffect(() => { documentLikeFocus(); }, [field]) 模式：effect 依赖于通过导航获得的屏幕焦点。若使用焦点事件，屏幕重新获得焦点时会运行什么？",
    "options": [
      "无依赖的 useEffect 会在聚焦时自动运行",
      "仅渲染会在聚焦时运行",
      "导航状态必须放在 AsyncStorage 中",
      "焦点订阅回调，清理函数在失焦/卸载时取消订阅"
    ],
    "correctIndex": 3,
    "explanation": "焦点 effect/监听器由导航提供，因为挂载可能在 tabs 和 stacks 中持续存在。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "密码框：secureTextEntry 且值存放在状态中，通过 HTTPS 提交到 API。设备屏幕上的观察者会看到什么？",
    "options": [
      "遮蔽的圆点，不过 JS 字符串值本身在内存中仍是明文",
      "TextInput 值中的加密密文",
      "原始密码，因为 secureTextEntry 只影响 iOS",
      "什么都看不到，该字段被完全隐藏"
    ],
    "correctIndex": 0,
    "explanation": "遮蔽只是视觉上的；传输安全和内存处理是独立问题。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "即使父 ScrollView 滚动，拖动也应继续跟踪。PanResponder 方案使用什么协商方式？",
    "options": [
      "永久禁用 ScrollView",
      "在移动开始时认领响应者并请求拒绝终止，使手势停留在拖动视图上",
      "仅用长按作为拖动触发",
      "键盘事件"
    ],
    "correctIndex": 1,
    "explanation": "响应者协商允许当移动方向与拖动方向一致时，自定义拖动胜过祖先滚动。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "拖动期间 Animated.ValueXY setValue({x: 10, y: 20})。Animated.event 把 gestureState.dx 映射到 x。拖动中样式使用什么？",
    "options": [
      "每次移动事件更新状态并重新渲染",
      "每次移动都用 LayoutAnimation",
      "直接把 ValueXY 用在 transform translateX/translateY 中实现跟随手指的视觉",
      "setTimeout 插值"
    ],
    "correctIndex": 2,
    "explanation": "值驱动的样式更新无需 React 渲染，使拖动跟踪保持流畅。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "边输入边搜索每次击键都触发 fetch；响应乱序返回。界面内容的正确策略是什么？",
    "options": [
      "总是显示最晚到达的响应，与查询无关",
      "RN 中禁止防抖",
      "仅把响应缓存到 AsyncStorage",
      "用请求 id/AbortController 和清理来中止或忽略过期响应"
    ],
    "correctIndex": 3,
    "explanation": "竞态条件需要排序：只有最新查询的结果才应更新 UI。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "应用必须持久化一个布尔型的引导完成标志。AsyncStorage 读回的是什么类型？",
    "options": [
      "除非你序列化，否则是字符串 'true' 或 'false'，因为只存储字符串",
      "自动的布尔值 true",
      "数字 1",
      "重启后为 null"
    ],
    "correctIndex": 0,
    "explanation": "布尔值必须字符串化，或读取后解析，才能恢复类型。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "样式使用 Platform.select({ios:{shadowColor:'#000'}, android:{elevation: 6}})。在 Android 上有效样式包含什么？",
    "options": [
      "shadowColor 与 elevation 合并后的两者",
      "elevation: 6，不包含 ios 分支的 shadowColor",
      "仅 shadowColor，elevation 只用于 web",
      "因为 select 值必须是字符串而报错"
    ],
    "correctIndex": 1,
    "explanation": "Platform.select 整体返回匹配平台的对象。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "TurboModule spec 方法返回 Promise<number>。JS 调用方怎么做？",
    "options": [
      "同步接收 number",
      "需要在最后一个参数传回调",
      "await 该 promise；拒绝会把原生错误以 JS 错误形式暴露出来",
      "必须使用旧桥的常量"
    ],
    "correctIndex": 2,
    "explanation": "异步 TurboModule 方法通过 JSI 主机对象桥接到 JS promise。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "FlatList 行里图片解码导致 60fps 滚动卡顿。首要缓解措施是什么？",
    "options": [
      "把 initialNumToRender 增加到全部项目",
      "禁用虚拟化",
      "把图片存储到 AsyncStorage",
      "适当地调整/缩略图片，设置 removeClippedSubviews/窗口调优，避免渲染过大源"
    ],
    "correctIndex": 3,
    "explanation": "UI 路径上过大的解码工作是经典卡顿源；合适尺寸加窗口化最有效。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Redbox 致命错误显示 'Element type is invalid'。把 import 改成正确的组件并保存，在 dev 中会发生什么？",
    "options": [
      "Fast Refresh 以修正后的代码重新挂载，致命错误框清除",
      "必须卸载应用",
      "LogBox 为生产环境缓存该错误",
      "Metro 停止打包器"
    ],
    "correctIndex": 0,
    "explanation": "致命错误只会持续到代码在 Fast Refresh 或重载下再次成功执行为止。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "添加配置插件并运行 prebuild 后，原生文件重新生成。对 ios/ 已有的手改应怎么办？",
    "options": [
      "在 CNG 项目中作为事实来源提交",
      "移植到插件/配置中，因为生成的目录会在下一次 prebuild 时被覆盖",
      "直接编辑就是推荐的 CNG 工作流",
      "复制到 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "持续生成原生代码意味着事实来源是配置加插件，而不是生成目录。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "VoiceOver 播报 'button' 但对只带 onPress 的可点 View 不播报动作。缺少什么？",
    "options": [
      "更大的字体",
      "用于自动化的 testID",
      "accessible/accessibilityRole 加标签，以暴露焦点和激活语义",
      "AsyncStorage 标签"
    ],
    "correctIndex": 2,
    "explanation": "Pressable 自带按钮语义；裸 View 的 onPress 触摸元素需要显式角色和标签。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "View 设置了 collapsable={false}、overflow hidden，并包含图片圆角。Android 渲染如何？",
    "options": [
      "视图被扁平化，圆角变方角",
      "触摸按设计失效",
      "图片自动变圆形",
      "原生视图被保留，裁剪和圆角都得到遵守"
    ],
    "correctIndex": 3,
    "explanation": "保留原生视图可以保住 Android 扁平化否则会丢弃的裁剪语义。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "<Text numberOfLines={1}>A very long headline indeed</Text> 使用 tail 省略号如何显示？",
    "options": [
      "只显示第一行，截断处以 … 结尾",
      "换行成两行以装下",
      "全文缩小以塞进一行",
      "只显示中间字符"
    ],
    "correctIndex": 0,
    "explanation": "单行截断加 tail 省略号是列表标题的常见模式。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "给彩色照片应用 tintColor '#000'。结果如何？",
    "options": [
      "对照片没有效果",
      "近乎黑色的剪影，因为 tint 通过 alpha 相乘",
      "精确的灰度转换",
      "仅去掉红色通道"
    ],
    "correctIndex": 1,
    "explanation": "给照片着色会毁掉颜色信息；只应用于图标字形。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "溢出时 flexShrink 1 与默认 0 对行子元素有何区别？",
    "options": [
      "子元素会长大填满空余空间",
      "子元素变成绝对定位",
      "子元素可以缩到固有宽度以下以塞进容器，而不溢出",
      "Text 自动换行"
    ],
    "correctIndex": 2,
    "explanation": "当内容超过容器空间时，收缩允许沿主轴压缩。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "模块作用域只创建一次的样式对象：各行在 1,000 次渲染中使用它。若每次渲染都在内部重建，对 memo 化的行会造成什么？",
    "options": [
      "样式悄悄停止应用",
      "FlatList 卸载所有行",
      "导航重置",
      "props 中新的样式对象身份破坏浅相等并导致行重新渲染"
    ],
    "correctIndex": 3,
    "explanation": "身份稳定性正是 memo 化依赖的东西。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "SectionList 数据 [{title:'A', data:[1,2]}] 先渲染分区标题 A，然后是 1 和 2。onEndReached 如何表现？",
    "options": [
      "它底层是 FlatList，因此内容结束的回调仍然适用",
      "分区会禁用无限滚动",
      "标题会被当作数据项计入索引",
      "它会从网络自动加载分区"
    ],
    "correctIndex": 0,
    "explanation": "SectionList 在虚拟化列表行为之上增加了分组标题。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "登录后，reset({index: 0, routes: [{name: 'Home'}]}) 替换了 stack。Home 上的返回按钮会做什么？",
    "options": [
      "返回 Login",
      "什么也不发生，Login 已不在历史中可供弹出",
      "打开抽屉",
      "重新加载应用"
    ],
    "correctIndex": 1,
    "explanation": "Reset 重写历史记录，这是标准的登录后模式。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "源顺序 prop 改变时派生的排序列表需要更新，但本地状态副本不会更新。正确的修复模式是什么？",
    "options": [
      "加一个定时器每秒同步状态",
      "就地修改 prop 数组",
      "在渲染时直接从 prop 计算排序列表，而不是复制到状态中",
      "把排序列表存进 AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "派生值应属于渲染计算，而不是复制的状态。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "useMemo(() => expensiveFilter(items, q), [items, q]) 且 q 在多次渲染中不变。过滤行为如何？",
    "options": [
      "无论如何每次渲染都重算",
      "仅在挂载后运行",
      "仅按 items 的值对不同查询做 memo 化",
      "返回缓存的过滤数组，不再重算"
    ],
    "correctIndex": 3,
    "explanation": "当 items 和 q 未变化时，依赖比较会返回上一次的结果。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "键盘显示 'search' 回车键且 onSubmitEditing 运行查询。用户在别处点了无硬件的 Done。字段行为如何？",
    "options": [
      "回车行为取决于 returnKeyType 和平台；提交编辑是键盘动作专属的",
      "它总是像 web 一样提交表单元素",
      "焦点自动移到下一个字段",
      "提交时值被清除"
    ],
    "correctIndex": 0,
    "explanation": "原生表单是手动的：提交逻辑位于你接线的处理器中，不是隐式表单提交。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "delayLongPress={500} 而用户在 300ms 时抬手。长按事件如何？",
    "options": [
      "在释放时无论如何都会触发",
      "不会触发；按住时长未达到阈值",
      "触摸按下时立即触发",
      "转换为双击"
    ],
    "correctIndex": 1,
    "explanation": "长按受时长门控，早期释放会取消它。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "从 0 到 1、时长 1000、使用 easeInOut 的 timing 动画。500ms 时的值接近什么？",
    "options": [
      "因缓动延迟恰好为 0",
      "1，缓动提前完成",
      "大约 0.5，两端进展都比线性更慢",
      "未定义，缓动只用于 CSS"
    ],
    "correctIndex": 2,
    "explanation": "ease-in-out 曲线在中间时刻点对称。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "导航期间在 JS 线程解析 10MB JSON 响应体。用户可能感受到什么效果？",
    "options": [
      "解析总是在线程外原生运行",
      "数据会自动增量流入状态",
      "JSON 解析与大小无关，都瞬间完成",
      "导航动画卡顿或冻结，直到解析完成"
    ],
    "correctIndex": 3,
    "explanation": "大块的同步解析会阻塞 JS 线程和帧生成。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "多项写入用户偏好时应用在写入中途被杀。AsyncStorage 保证什么？",
    "options": [
      "单个 setItem 操作才是基本单位；复杂多键的原子性不是事务保证",
      "所有 multiSet 写入都是全有或全无的原子写入",
      "写入会自动回滚",
      "必须重装应用才能恢复"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 不是事务型数据库；重要场景要为部分写入做好设计。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "存在 Widget.native.js 和 Widget.web.js。为 iOS 打包时会选哪一个？",
    "options": [
      "Widget.web.js，因为 web 回退包含原生",
      "Widget.native.js，iOS 是原生目标",
      "都不选，需要显式导入",
      "只有 Widget.ios.js 也存在时才选它，否则按平台家族用 native 解析"
    ],
    "correctIndex": 1,
    "explanation": "Metro 的解析顺序包括平台专属、然后 native、最后基础名。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Fabric 组件事件 onChange prop 接收 nativeEvent.text。那个对象来自哪里？",
    "options": [
      "AsyncStorage 订阅",
      "导航监听器",
      "原生端通过生成的组件接口发到 JS 回调中的事件",
      "StyleSheet 观察器"
    ],
    "correctIndex": 2,
    "explanation": "Fabric 事件通过携带类型化载荷的生成主机组件接口跨层传递。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "当父列表状态变化而该行自身 item 是 map 克隆出的新对象时，memo 化的行仍重渲染。有效的修复是什么？",
    "options": [
      "禁用 FlatList 虚拟化",
      "把整个列表用 memo 包起来",
      "对行调用 forceUpdate",
      "在父组件中 memo 化 item 引用（稳定数据），或传保持相等的基本类型 props"
    ],
    "correctIndex": 3,
    "explanation": "身份源自数据创建处；稳定引用或基本类型可恢复浅相等。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "一个警告每次渲染都从某库重复出现。LogBox 计数增长。有用的检查是什么？",
    "options": [
      "查看警告中的组件栈，找到出问题的渲染位置",
      "重启手机",
      "忽略 release 构建",
      "调高设备亮度"
    ],
    "correctIndex": 0,
    "explanation": "警告栈能在开发期定位组件和更新来源。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "prebuild 为 CNG 项目生成 android/ 后，队友手改了 android/build.gradle。下次 prebuild 时那次编辑结果如何？",
    "options": [
      "手改总是胜过生成",
      "被配置和插件重新生成所覆盖，除非编码为插件，否则编辑丢失",
      "生成会对 Gradle 文件做语义合并",
      "Git 冲突会自动解决它"
    ],
    "correctIndex": 1,
    "explanation": "在 CNG 中，生成项目是可复现的输出，不是手维护的源代码。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "开关控制用户停留在未标注的图标按钮上。加上 accessibilityLabel 后它变成什么？",
    "options": [
      "自动放大",
      "从扫描顺序移除",
      "变为可聚焦并按用途播报，可通过开关扫描选中",
      "视觉上变成文字"
    ],
    "correctIndex": 2,
    "explanation": "标签使仅图标的控件可被发现，并能通过替代输入操作。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "collapsable={false} 主要为了阻止哪项 Android 优化？",
    "options": [
      "ScrollView 的回收",
      "图片下采样",
      "文本布局缓存",
      "在中间视图视觉透明时移除它们的 View 扁平化"
    ],
    "correctIndex": 3,
    "explanation": "扁平化会丢弃中间视图上的裁剪/阴影/触摸语义，因此需要退出该优化。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "14pt 父元素内有 24 的嵌套 Text span：基线对齐结果如何？",
    "options": [
      "更大的字形会抬高该行的行高，同时共享同一个文本块",
      "span 自动移到自己的一行",
      "父字体大小覆盖嵌套值",
      "span 渲染在文本布局之外"
    ],
    "correctIndex": 0,
    "explanation": "内联 span 一起流动；混合的尺寸影响行框高度。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Image fadeDuration={0} 如何改变加载外观？",
    "options": [
      "完全禁用加载",
      "加载完成后图片立即出现，没有交叉淡入",
      "仅去掉占位行为",
      "把 GIF 帧时长设为零"
    ],
    "correctIndex": 1,
    "explanation": "零淡入会让加载完成的图片立即弹出显示。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "换行容器宽 100，三个宽 40、高 10 的项目。第三个项目的 y 位置？",
    "options": [
      "0，与第一个项目重叠",
      "100，容器下方",
      "10，在前两项下方的第二条 flex 行上",
      "在滚动前隐藏"
    ],
    "correctIndex": 2,
    "explanation": "换行会把溢出项目放在下一行，并按行高偏移。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "styles.card 定义一次，然后 style={[styles.card, props.selected && styles.selected]}。未选中时如何渲染？",
    "options": [
      "不可见，假值样式隐藏视图",
      "默认应用选中样式",
      "样式数组里有布尔值会报错",
      "仅基础卡片样式，因为数组中的 false 被跳过"
    ],
    "correctIndex": 3,
    "explanation": "条件数组项是标准的切换模式。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "onEndReachedThreshold 为 0 在滚动达到何处时触发？",
    "options": [
      "内容最末尾，可能来不及无缝加载",
      "列表中途",
      "列表开头",
      "在 0ms 定时延迟后"
    ],
    "correctIndex": 0,
    "explanation": "零阈值要等到结尾可见才触发，下一页到来前可能有一段空白停顿。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "tab 里嵌了 stack：从另一个 tab 按名称导航，对动作载荷做了什么？",
    "options": [
      "需要全局 window 路由",
      "导航动作冒泡到拥有该路由的当前聚焦子导航器",
      "路由只存在于根",
      "参数存进 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "导航动作通过导航器层级解析，最终到达目标界面的归属导航器。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "两个各自拥有 useState 的兄弟计数器。需求变为在父组件头部显示它们的和。模式是什么？",
    "options": [
      "从父页眉读取子组件状态 ref",
      "用定时器同步",
      "把状态提升到共同父组件，并向下传值及 setter/回调",
      "全局可变计数器"
    ],
    "correctIndex": 2,
    "explanation": "共享的派生 UI 促使状态提升到共同祖先，这是状态提升规则。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "自定义 hook useOnlineStatus 在 effect 中订阅并返回布尔值。在三个组件中挂载它会怎样？",
    "options": [
      "三者自动共享一个订阅",
      "它变成单例",
      "effect 只在第一个调用方运行",
      "除非经由 context/store 共享，每处各有自己的订阅和状态"
    ],
    "correctIndex": 3,
    "explanation": "Hook 是每个组件的实例；共享需要在 hook 本身之外提升状态或用外部 store。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "邮箱字段的详细验证：onChangeText 设置错误文本。错误何时适当地清除？",
    "options": [
      "当后续输入在同一处理器/effect 逻辑中让值重新有效时",
      "永远只在提交时",
      "失焦时，与是否有效无关",
      "输入时永不清除"
    ],
    "correctIndex": 0,
    "explanation": "校验信息应随着用户改正而跟当前值保持一致。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "ScrollView 上的 horizontal 属性如何改变其滚动轴？",
    "options": [
      "它使滚动沿行轴进行，并让子元素沿主轴并排排列",
      "它仅隐藏滚动指示器",
      "它在顶部启用下拉刷新",
      "它将 ScrollView 转换为 FlatList"
    ],
    "correctIndex": 0,
    "explanation": "使用 horizontal 时，内容左右滚动，子元素沿该轴排列，而不是竖向堆叠。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "横向 ScrollView 上的 pagingEnabled 有什么作用？",
    "options": [
      "它自动对网络响应进行分页",
      "它使滚动吸附到与 ScrollView 宽度相等的页面大小的停靠点",
      "它禁用两端的回弹",
      "它预加载子元素的下一页"
    ],
    "correctIndex": 1,
    "explanation": "pagingEnabled 使横向 ScrollView 停在离散的页面上，通常一次移动一个屏幕宽度，就像分页器一样。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "为什么受控组件中的 TextInput 在每次击键时都会重新渲染？",
    "options": [
      "键盘会强制整个应用重新加载",
      "TextInput 会绕过 React state",
      "每次击键都会更新 state，然后将新的 value 属性传回以供显示",
      "击键只存储在 AsyncStorage 中"
    ],
    "correctIndex": 2,
    "explanation": "在受控输入框中，onChangeText 会更新 state，value 属性会反映该值，因此组件会用新文本重新渲染。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "ScrollView 上的 contentContainerStyle 有什么用途？",
    "options": [
      "它只设置可见视口的样式",
      "它为远程内容设置 HTTPS 请求头",
      "它应用于可滚动内容本身，而 style 应用于容器",
      "它可以替代 FlatList 的需求"
    ],
    "correctIndex": 2,
    "explanation": "contentContainerStyle 设置内部内容容器的样式，而 style 设置可滚动视口本身的样式。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Text 上的 maxFontSizeMultiplier 如何限制无障碍缩放？",
    "options": [
      "它限制文本因系统字体缩放而能放大的程度",
      "它防止文本缩小",
      "它设置最小字号",
      "它将字号加倍"
    ],
    "correctIndex": 0,
    "explanation": "maxFontSizeMultiplier 限制由系统驱动的文本放大，因此较大的无障碍设置对该文本的影响较小。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "与使用绝对定位的普通 Image 相比，ImageBackground 增加了什么？",
    "options": [
      "自动网络缓存",
      "它仅是一个按钮容器",
      "它免除了为图片设置尺寸的需要",
      "它将图片渲染为子组件背后的背景"
    ],
    "correctIndex": 3,
    "explanation": "ImageBackground 将图片渲染在子元素背后，因此覆盖层和标签可以位于其上方，无需手动使用绝对定位。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "默认情况下，ScrollView 的 onScroll 相对于惯性滚动何时触发？",
    "options": [
      "仅在滚动停止时触发一次",
      "在内容滚动时持续触发，但受 scrollEventThrottle 限制",
      "仅在 Android 上触发",
      "仅在键盘打开时触发"
    ],
    "correctIndex": 1,
    "explanation": "onScroll 在滚动期间报告滚动位置；scrollEventThrottle 控制这些事件的发送频率。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "ScrollView 上的 scrollEventThrottle={16} 控制什么？",
    "options": [
      "最大滚动速度",
      "渲染的条目数量",
      "onScroll 事件的发送速率，大约每 16ms 一次",
      "网络请求频率"
    ],
    "correctIndex": 2,
    "explanation": "scrollEventThrottle 限制 onScroll 的频率；值越低，更新越频繁，但开销也越高。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "为什么在 Android 上使用 elevation 而不仅仅使用阴影属性？",
    "options": [
      "它在 Android 上绘制 Material 阴影，而 iOS 的阴影属性在 Android 上不适用",
      "它替代 AsyncStorage",
      "它为文本启用硬件加速",
      "它设置导航器的 z 顺序"
    ],
    "correctIndex": 0,
    "explanation": "Android 使用 elevation 实现投影，而 iOS 的阴影属性在 Android 上会被忽略。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "iOS 上的 shadowColor、shadowOffset、shadowOpacity 和 shadowRadius 配置什么？",
    "options": [
      "Android 的 elevation 级别",
      "iOS 投影的模糊和偏移",
      "TextInput 内文本的阴影",
      "图片的边框半径"
    ],
    "correctIndex": 1,
    "explanation": "这些属性描述 iOS 阴影；Android 改用 elevation。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "flex 容器中的 gap 样式属性有什么作用？",
    "options": [
      "它根据 gap/rowGap/columnGap 属性沿主轴和交叉轴在条目之间添加间距",
      "它仅在容器周围创建外边距",
      "它禁用 flex 换行",
      "它设置滚动内边距"
    ],
    "correctIndex": 0,
    "explanation": "gap、rowGap 和 columnGap 无需为每个条目设置外边距，就能在 flex 条目之间插入一致的间距。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "样式中的 aspectRatio 对 View 或 Image 保证什么？",
    "options": [
      "当设置了一个维度时，宽度除以高度保持给定的比率",
      "fetch 响应的宽高比",
      "锁定屏幕旋转",
      "文本缩放以适应"
    ],
    "correctIndex": 0,
    "explanation": "aspectRatio 将宽度与高度关联起来，使一个维度可以推导出另一个维度，同时保持比例。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "images"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "transform: [{translateX: 10}, {scale: 2}] 如何影响组件？",
    "options": [
      "它改变 flex 计算中的布局尺寸",
      "它按顺序应用变换，不改变布局边界",
      "它滚动父级 ScrollView",
      "它将组件固定在屏幕上"
    ],
    "correctIndex": 1,
    "explanation": "变换是视觉效果，按数组顺序应用，且不会改变元素的布局占位。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "容器上的 pointerEvents=\"box-none\" 用于什么？",
    "options": [
      "它禁用子树中的所有触摸",
      "它使容器本身不接收触摸，但其子元素仍可接收",
      "它仅阻止滚动",
      "它将触摸转换为鼠标事件"
    ],
    "correctIndex": 1,
    "explanation": "box-none 使触摸穿过容器表面本身，而子元素仍可触摸。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "对于超大列表，为什么 FlatList 的 renderItem 不应是每次渲染都重新创建的内联匿名函数？",
    "options": [
      "它会破坏 keyExtractor",
      "它会强制应用重新加载",
      "新的函数标识会破坏 memoization，并可能导致所有行重新渲染",
      "它会完全禁用虚拟化"
    ],
    "correctIndex": 2,
    "explanation": "重新创建的 renderItem 属性在每次渲染时都会改变标识，削弱行上的 React.memo，并增加工作量。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "FlatList 的 extraData 改变时会触发什么？",
    "options": [
      "即使 data 未变，也会重新渲染可见行",
      "网络重新请求",
      "导航器重新挂载",
      "清空 AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "extraData 是一个手动依赖：改变它会强制 FlatList 重新渲染行，例如当选中状态位于 data 之外时。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "FlatList 的 onViewableItemsChanged 报告什么？",
    "options": [
      "进入或离开可见视口的条目",
      "失败的图片加载",
      "键盘高度变化",
      "导航器状态变化"
    ],
    "correctIndex": 0,
    "explanation": "它报告哪些条目变得可见或不再可见，适用于自动播放、分析或高亮当前行。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "FlatList 上的 maintainVisibleContentPosition 何时有用？",
    "options": [
      "当前方新增条目且应保持当前滚动位置锚定时",
      "用于图片缩放",
      "禁用下拉刷新",
      "缓存响应"
    ],
    "correctIndex": 0,
    "explanation": "当其上方的数据变化（例如在前方添加新消息）时，它能保持先前可见内容稳定。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "原生栈导航器与 JS 栈导航器相比提供了什么？",
    "options": [
      "它通过原生代码使用平台原生的屏幕切换和手势",
      "它免除了 NavigationContainer 的需要",
      "它将路由存储在 AsyncStorage 中",
      "它仅在 Web 上可用"
    ],
    "correctIndex": 0,
    "explanation": "原生栈将切换和手势委派给平台原语，从而提供更接近原生的行为。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "navigation.replace(name) 与 navigate 有何不同？",
    "options": [
      "它会压入另一个屏幕",
      "它会弹回顶部",
      "它用新屏幕替换当前屏幕，不会像 navigate 那样将其加入返回栈",
      "它会清除所有已存储状态"
    ],
    "correctIndex": 2,
    "explanation": "replace 会替换当前路由而不是压入新路由，因此返回不会回到被替换的屏幕。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "React Navigation 中的 useFocusEffect 做什么？",
    "options": [
      "当屏幕获得焦点时运行 effect，并在失焦或卸载时清理",
      "自动聚焦 TextInput",
      "在获得焦点时 memoize 一个值",
      "打开键盘"
    ],
    "correctIndex": 0,
    "explanation": "useFocusEffect 在屏幕聚焦时运行其回调，与基于挂载的 useEffect 不同。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "如果仅在 useState 初始化器中读取路由参数，为什么它们在屏幕中可能过期？",
    "options": [
      "除非订阅路由更新，否则参数不是屏幕在导航变化时会重新读取的响应式 state",
      "参数存储在 AsyncStorage 中",
      "导航会阻止重新渲染",
      "useState 会强制重新加载"
    ],
    "correctIndex": 0,
    "explanation": "路由参数会在屏幕生命周期内变化，因此只读取一次存入 state 会错过后续更新。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "通过 props 接收子元素的组件不应假设什么？",
    "options": [
      "子元素总是字符串",
      "若不注意 memoization，子元素的标识在各次渲染间保持稳定",
      "props 存储在磁盘上",
      "子元素可以随意修改"
    ],
    "correctIndex": 1,
    "explanation": "除非经过 memoize，子元素会由父级重新创建，因此基于标识的优化必须考虑这一点。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "useEffect 回调中的过期闭包（stale closure）是什么？",
    "options": [
      "effect 读取了旧一次渲染的变量，因为该变量不在依赖数组中",
      "过期图片的缓存",
      "已过期的导航路由",
      "已展平的样式"
    ],
    "correctIndex": 0,
    "explanation": "如果省略某个依赖，effect 闭包会保留创建时那次渲染的值。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "useImperativeHandle 让父级能对子组件 ref 做什么？",
    "options": [
      "仅向父级暴露所选的命令式方法或值",
      "直接修改子组件 state",
      "替代 useState",
      "持久化子组件 state"
    ],
    "correctIndex": 0,
    "explanation": "useImperativeHandle 自定义 ref 所指向的内容，暴露一个窄接口而非整个实例。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "core-components"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "在较老的 React Native 组件模式中，forwardRef 启用了什么？",
    "options": [
      "ref 的持久存储",
      "自动 FlatList 虚拟化",
      "它仅用于类组件",
      "将 ref 从父级传给子函数组件"
    ],
    "correctIndex": 3,
    "explanation": "forwardRef 将 ref 穿过函数组件传递，通常用于聚焦底层的 TextInput。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "为什么 hooks 不能在循环或嵌套函数内调用？",
    "options": [
      "它们会在不同线程运行",
      "它们仅在 iOS 上运行",
      "它破坏了 hooks 依赖的、跨渲染一致的调用顺序",
      "它会禁用 Hermes"
    ],
    "correctIndex": 2,
    "explanation": "hooks 必须在每次渲染时以相同顺序运行；有条件或循环调用会改变顺序并损坏 state。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Context 提供了而 prop drilling 不能提供的是什么？",
    "options": [
      "自动持久化",
      "消费者读取最近的 Provider 值，无需中间 props",
      "GPU 渲染",
      "原生模块访问"
    ],
    "correctIndex": 1,
    "explanation": "Context 让后代直接消费 Provider 的值，而不是逐层传递。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "为什么在频繁渲染的父组件中应 memoize Context Provider 的值对象？",
    "options": [
      "防止 Android 上崩溃",
      "将其存入 AsyncStorage",
      "因为新的对象标识会让所有消费者重新渲染，即使字段未变",
      "因为 Provider 不能保存对象"
    ],
    "correctIndex": 2,
    "explanation": "Context 按标识比较，因此每次渲染重新创建值对象会让每个消费者都重新渲染。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "多行 TextInput 上的 blurOnSubmit={false} 改变了什么？",
    "options": [
      "它保持焦点并插入换行，而不是提交",
      "它立即失焦",
      "它禁用键盘",
      "它清除文本"
    ],
    "correctIndex": 0,
    "explanation": "对于多行输入，blurOnSubmit 为 false 会保持焦点，使回车插入换行而不是结束编辑。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "TextInput 上的 clearButtonMode 显示什么？",
    "options": [
      "编辑时在 iOS 字段内显示清除（x）按钮",
      "清除 AsyncStorage 的按钮",
      "提交按钮",
      "密码可见性切换按钮"
    ],
    "correctIndex": 0,
    "explanation": "当有文本且满足编辑条件时，clearButtonMode 会在 iOS 的字段中渲染清除按钮。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "TextInput 上的 enablesReturnKeyAutomatically 做什么？",
    "options": [
      "它自动提交表单",
      "它将焦点返回到第一个字段",
      "它自动将回车大写",
      "它在没有可提交文本时禁用回车键"
    ],
    "correctIndex": 3,
    "explanation": "回车键在有文本之前保持禁用，防止从键盘提交空内容。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "TextInput 上的 textContentType=\"emailAddress\" 对 iOS 有什么帮助？",
    "options": [
      "加密值",
      "为电子邮件提供自动填充以及合适的键盘/内容提示",
      "验证域名",
      "安全存储"
    ],
    "correctIndex": 1,
    "explanation": "textContentType 向 iOS 说明语义类型，从而启用自动填充建议和合适的键盘行为。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Pressable 上的 android_ripple 用于什么？",
    "options": [
      "滚动列表背后的水波纹动画",
      "Android 的 ripple 按下状态背景效果",
      "涟漪图片覆盖层",
      "按下时振动"
    ],
    "correctIndex": 1,
    "explanation": "android_ripple 在 Android 按下时绘制 Material 的涟漪前景/背景效果。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pressable 的 onLongPress 在什么之后触发？",
    "options": [
      "触摸按下时立即触发",
      "仅释放时触发",
      "在仍按压时经过 delayLongPress 时长后触发",
      "滚动停止后触发"
    ],
    "correctIndex": 2,
    "explanation": "长按在按压保持达到 delayLongPress 毫秒且未释放时触发。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "当 Pressable 位于 ScrollView 内时，为什么 delayPressIn 有用？",
    "options": [
      "它短暂等待，让滚动手势在 press-in 触发前获胜",
      "它批量处理网络调用",
      "它延迟渲染",
      "它防止无障碍标签"
    ],
    "correctIndex": 0,
    "explanation": "延迟 press-in 可以让滚动协商取消那些其实是滚动的点击。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Animated.sequence 对多个动画做什么？",
    "options": [
      "并行运行它们",
      "取消除最后一个外的所有动画",
      "每个动画仅在前一个完成后才开始",
      "无限重复它们"
    ],
    "correctIndex": 2,
    "explanation": "sequence 串联动画，使每个动画在前一个完成后才开始。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Animated.parallel 与 sequence 有何不同？",
    "options": [
      "它同时运行所有给定动画",
      "它反转方向",
      "它仅动画不透明度",
      "它需要原生驱动"
    ],
    "correctIndex": 0,
    "explanation": "parallel 让动画一起开始，而不是一个接一个。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "插值中的 extrapolation: 'clamp' 做什么？",
    "options": [
      "将值扩展到输出范围之外",
      "停止动画",
      "当输入超出 inputRange 时，将输出钳制到 outputRange 的端点",
      "它会回绕"
    ],
    "correctIndex": 2,
    "explanation": "clamp 将输出固定在端点，而不是在端点之外线性外推；它是默认值。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Animated.decay 模拟什么？",
    "options": [
      "随时间淡出图片",
      "基于速度减速的值，就像一次甩动",
      "弹簧过冲",
      "挂载时的布局动画"
    ],
    "correctIndex": 1,
    "explanation": "decay 以自然减速的速度为值做动画，模拟动量。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "为什么 useNativeDriver 不能动画 width、height、margin 或 padding？",
    "options": [
      "这些属性需要在 JS/UI 线程间协调进行布局传递；原生驱动支持 transforms 和 opacity",
      "原生驱动仅限 iOS",
      "width 不是数值",
      "它需要 Hermes"
    ],
    "correctIndex": 0,
    "explanation": "原生驱动在 JS 线程之外运行，仅支持 transform 和 opacity 等属性，不支持影响布局的属性。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "LayoutAnimation.configureNext 在布局变化之前做什么？",
    "options": [
      "它调度下一次布局变化，使其按给定配置动画",
      "它冻结 UI",
      "它导航到下一个屏幕",
      "它预加载图片"
    ],
    "correctIndex": 0,
    "explanation": "configureNext 声明即将发生的布局变化应如何动画；随后通过状态更新触发该变化。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "FormData 使 fetch 在 React Native 中能发送什么？",
    "options": [
      "仅 JSON 请求体",
      "包括文件在内的多部分表单数据，用于上传",
      "GraphQL 订阅",
      "仅请求头"
    ],
    "correctIndex": 1,
    "explanation": "FormData 构建多部分请求体，使 fetch 可以连同字段一起上传文件。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "使用 fetch 发送 JSON 时为什么要显式设置 Content-Type 请求头？",
    "options": [
      "否则 fetch 默认使用表单内容类型，服务器可能误读",
      "React Native 会将其剥离",
      "GET 请求需要它",
      "它启用缓存"
    ],
    "correctIndex": 0,
    "explanation": "不加 application/json 发送 JSON.stringify 的结果可能使服务器拒绝或误解析请求体。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "AsyncStorage.multiSet 做什么？",
    "options": [
      "连接多个存储后端",
      "在一个调用中写入多个键值对",
      "返回所有键",
      "仅合并重复键"
    ],
    "correctIndex": 1,
    "explanation": "multiSet 一次存储多个键，与逐个调用 setItem 相比减少了往返次数。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "AsyncStorage.getAllKeys() 返回什么？",
    "options": [
      "当前存储的所有键，字符串数组",
      "存储中的每个值",
      "仅用户键",
      "清除存储的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys 解析为已存储键的列表，适用于枚举和清理。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "为什么 AsyncStorage 的值总是字符串？",
    "options": [
      "桥接层存储文本；对象必须由应用 JSON.stringify",
      "AsyncStorage 已加密",
      "它是一个 JSON 数据库",
      "键是数字"
    ],
    "correctIndex": 0,
    "explanation": "AsyncStorage 存储字符串值，因此结构化数据保存前需要序列化，读取时需要解析。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "设备旋转时 useWindowDimensions 会重新计算什么？",
    "options": [
      "仅导航状态",
      "它用更新的宽/高重新渲染，使布局可以适配",
      "它重新加载 JS 包",
      "它清除样式"
    ],
    "correctIndex": 1,
    "explanation": "它订阅尺寸变化并在旋转或调整大小时重新渲染，与一次性的 Dimensions.get 调用不同。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "PixelRatio.getFontScale() 报告什么？",
    "options": [
      "屏幕亮度",
      "图片的设备像素密度",
      "用户的字体缩放设置（倍数）",
      "GPU 型号"
    ],
    "correctIndex": 2,
    "explanation": "getFontScale 返回系统字体缩放因子，在手动设置文本大小时相关。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "React Native 中的 Error Boundary 在渲染期间捕获什么？",
    "options": [
      "网络超时",
      "AsyncStorage 错误",
      "原生代码中的 bug",
      "其子树中的渲染错误，从而显示后备 UI 而不是白屏"
    ],
    "correctIndex": 3,
    "explanation": "类 Error Boundary 捕获其下方的渲染阶段错误，并可显示后备 UI，应用保持存活。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "<ScrollView horizontal pagingEnabled> 包含三个宽 360 的页面。用户轻扫后，松手时发生什么？",
    "options": [
      "它永远停在页面中间",
      "它滚回第一页",
      "它循环到最后一页",
      "它吸附到最近的完整页面边界"
    ],
    "correctIndex": 3,
    "explanation": "pagingEnabled 将静止位置吸附到由 ScrollView 宽度导出的页面边界。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "core-components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "在纵向 ScrollView 上，onScroll 记录 e.nativeEvent.contentOffset.x。向下滚动 200pt 后，该值是多少？",
    "options": [
      "x 为 200",
      "x 保持不变接近 0；y 约为 200",
      "它会抛错",
      "x 等于页面高度"
    ],
    "correctIndex": 1,
    "explanation": "纵向滚动改变 contentOffset.y；x 仅在横向滚动时变化。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "<TextInput value={v} onChangeText={setV} /> 以 v='ab' 开始。用户输入 'c'。字段中渲染什么？",
    "options": [
      "'abc'，因为 setV('abc') 会反馈到 value 属性",
      "仅 'c'",
      "提交前不显示任何内容",
      "'ab'，因为直接编辑被忽略"
    ],
    "correctIndex": 0,
    "explanation": "受控循环存储 'abc' 并将其作为 value 传回，因此字段显示完整字符串。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "在 style={{flex: 1}} 的 ScrollView 上设置 contentContainerStyle={{padding: 16}}。什么会被填充？",
    "options": [
      "仅外部视口",
      "手机屏幕边框",
      "什么都不填充，它被忽略",
      "内部可滚动内容的边缘"
    ],
    "correctIndex": 3,
    "explanation": "contentContainerStyle 在可滚动内容内部填充，使首尾条目在滚动时有内边距。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "<Text maxFontSizeMultiplier={1.2}>Hi</Text> 的 fontSize 为 10，用户将系统字体缩放设为 2。有效大小约为多少？",
    "options": [
      "20，未封顶",
      "10x2x2 = 40",
      "变得难以阅读并隐藏",
      "12，封顶为样式大小的 1.2 倍"
    ],
    "correctIndex": 3,
    "explanation": "该倍数将增长限制在基础大小的 1.2 倍，覆盖了更大的系统缩放。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "<ImageBackground source={img} style={{flex:1}}><Text>Label</Text></ImageBackground> 渲染什么？",
    "options": [
      "图片背景上的 Label",
      "仅图片，子元素被忽略",
      "文本在图片背后，被隐藏",
      "因不支持子元素而崩溃"
    ],
    "correctIndex": 0,
    "explanation": "ImageBackground 将图片绘制在子元素背后，因此标签出现在上方。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "core-components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "在繁忙的 ScrollView 上 scrollEventThrottle={1}，且 onScroll 中有 setState。可能的结果是？",
    "options": [
      "事件更少，滚动更流畅",
      "它禁用 onScroll",
      "每帧一个事件，因此频繁的 setState 可能使滚动卡顿",
      "它会自动防抖"
    ],
    "correctIndex": 2,
    "explanation": "throttle 为 1 时每帧发送一个事件；繁重的处理器在滚动期间会持续运行。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "样式在 Android 上 shadowOpacity 0.5 且 elevation 0。Android 上会显示什么阴影？",
    "options": [
      "完整的 iOS 风格阴影",
      "没有可见的 elevation 阴影，因为 Android 忽略 iOS 阴影属性且 elevation 为 0",
      "红色阴影",
      "渲染崩溃"
    ],
    "correctIndex": 1,
    "explanation": "Android 渲染使用 elevation；iOS 阴影属性在 Android 上无效。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "行容器宽 320，gap: 10，三个宽 100 的子元素。占用的总宽度是多少？",
    "options": [
      "300",
      "310",
      "330",
      "正好 320，没有余量"
    ],
    "correctIndex": 3,
    "explanation": "三个宽 100 的子元素加两个宽 10 的间隙等于 320；gap 仅在条目之间添加空间。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "一个框宽 80，aspectRatio 2。布局使用的高度是多少？",
    "options": [
      "160",
      "80",
      "40，因为高度 = 宽度 / 比率",
      "未设置，因此它会塌陷"
    ],
    "correctIndex": 2,
    "explanation": "aspectRatio 是宽/高，因此高度推导出 80/2 = 40。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "一行中的 50x50 框上有 transform: [{scale: 2}]。兄弟元素布局有什么变化？",
    "options": [
      "兄弟元素相距 50pt",
      "框视觉上变大两倍，但布局占位仍为 50x50",
      "行高加倍",
      "框在布局中被裁剪为 100x100"
    ],
    "correctIndex": 1,
    "explanation": "变换仅是视觉效果；flex 布局保持原有的 50x50 边界。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "animations"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "一个全屏 View 设置 pointerEvents=\"none\" 并包裹一个 Button。点击按钮所在处会怎样？",
    "options": [
      "按下按钮",
      "仅显示涟漪",
      "按钮上无反应；触摸穿过整个子树到达下方元素",
      "在 Android 上崩溃"
    ],
    "correctIndex": 2,
    "explanation": "pointerEvents 为 none 使整个子树对触摸透明。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "FlatList 数据末尾新增一个条目，未变的行已 memoize。哪些行会重新渲染？",
    "options": [
      "所有行每次都重新渲染",
      "仅新行（以及 props 变化的行）",
      "没有行重新渲染，FlatList 从不更新",
      "仅第一行"
    ],
    "correctIndex": 1,
    "explanation": "使用稳定的 key 和 memoize 的行时，增量数据变化仅重新渲染受影响的行。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "父组件在 FlatList data 之外切换 selectedId，并设置 extraData={selectedId}。然后点击一行会怎样？",
    "options": [
      "可见行重新渲染，以便更新选中样式",
      "列表重新挂载并丢失滚动位置",
      "数据被写入磁盘",
      "keyExtractor 被忽略"
    ],
    "correctIndex": 0,
    "explanation": "extraData 向 FlatList 表明外部状态已变化，强制行以新选中状态重新渲染。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "onViewableItemsChanged 以 viewableItems [index 2] 触发。你的处理器存储当前索引。结果是？",
    "options": [
      "当前索引变为 2，供自动播放等逻辑使用",
      "它自动滚动到索引 2",
      "它删除其他条目",
      "它仅在挂载时触发"
    ],
    "correctIndex": 0,
    "explanation": "该回调报告新变得可见的索引；如何处理取决于你的处理器。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "带 maintainVisibleContentPosition 的 FlatList 在前方添加新聊天消息。预期的体验是？",
    "options": [
      "滚动跳到最顶部",
      "可见消息保持位置不跳动",
      "消息从网络加载",
      "行高变为零"
    ],
    "correctIndex": 1,
    "explanation": "当内容在其上方添加时，列表保持可见的锚点。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "导入了 createNativeStackNavigator 但省略了 NavigationContainer。什么会坏？",
    "options": [
      "什么都不坏；容器是可选的",
      "应用能编译，但导航状态没有归属，屏幕无法正确渲染/导航",
      "仅深链接损坏",
      "图片停止加载"
    ],
    "correctIndex": 1,
    "explanation": "NavigationContainer 持有导航状态和上下文；没有它的导航器无法工作。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "在屏幕 A 上执行 navigation.replace('B')。之后返回会去哪里？",
    "options": [
      "返回 A",
      "应用重新加载",
      "返回 A 之前的路由，因为 B 在栈中替换了 A",
      "再次打开 B"
    ],
    "correctIndex": 2,
    "explanation": "replace 替换栈顶路由，因此 A 已不在历史中。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "标签屏幕上 useFocusEffect(() => { fetchData(); return () => cancel(); }, [])。切走标签时会怎样？",
    "options": [
      "屏幕失焦时运行清理函数",
      "每次渲染都重新请求",
      "屏幕立即卸载",
      "它导航到另一个标签"
    ],
    "correctIndex": 0,
    "explanation": "焦点 effect 在失焦时清理，因此非常适合聚焦范围内的订阅或请求。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "详情屏幕将 route.params.id 一次存入 useState。应用导航到 Details(id=1) 然后 Details(id=2)。屏幕显示什么？",
    "options": [
      "自动显示 id 2",
      "崩溃",
      "什么都不显示；参数是 getter",
      "id 1，直到你在后续渲染中读取 route.params 或正确派生 state"
    ],
    "correctIndex": 3,
    "explanation": "初始 state 捕获了 id 1；后续参数变化需要响应式读取，而不是只复制一次。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "父组件重新渲染时，每次向已 memoize 的子组件传递相同的元素 children 对象。该子组件会怎样？",
    "options": [
      "因为 children 是新的，所以总是重新渲染",
      "行为未定义",
      "如果包括 children 在内所有 props 保持标识，则跳过重新渲染",
      "挂载两次"
    ],
    "correctIndex": 2,
    "explanation": "Memo 按标识比较 props；相同的 children 元素保持了跳过渲染的优化。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "useEffect(() => { setInterval(() => setTick(t => t+1), 1000); }, []) 没有清理函数，组件卸载。会发生什么？",
    "options": [
      "定时器持续触发并更新已卸载的组件，泄漏工作",
      "React 会自动清除它",
      "定时器存储在 AsyncStorage 中",
      "屏幕保持挂载"
    ],
    "correctIndex": 0,
    "explanation": "不返回清理函数时，订阅会比组件活得久并持续触发。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "ref={inputRef} 通过 useImperativeHandle 转发以暴露 focus()。父级调用 ref.current.focus()。什么会运行？",
    "options": [
      "子组件 state setter",
      "底层输入框上暴露的 focus 方法",
      "一次导航动作",
      "AsyncStorage getItem"
    ],
    "correctIndex": 1,
    "explanation": "句柄仅暴露 focus()，父级通过 ref 调用它。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "inputs-and-forms"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "某 hook 在 if (ready) 内调用 useState，ready 先为 false 后为 true。翻转的那次渲染结果如何？",
    "options": [
      "静默工作",
      "仅 state 重置",
      "React 抛错，因为两次渲染间 hook 顺序变了",
      "它会自动将 hook 移到顶部"
    ],
    "correctIndex": 2,
    "explanation": "有条件使用 hooks 会改变调用顺序，React 会检测到并报错。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ThemeContext.Provider value={{dark}} 在每次父级渲染时重新创建。消费者会经历什么？",
    "options": [
      "从不重新渲染",
      "每次 Provider 渲染都重新渲染，因为值标识变了",
      "读取过期的 AsyncStorage",
      "卸载"
    ],
    "correctIndex": 1,
    "explanation": "当值对象的标识变化时，消费者会重新渲染，即使 dark 未变。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "多行 TextInput blurOnSubmit={false}：按回车会怎样？",
    "options": [
      "提交并失焦",
      "清除文本",
      "打开下一个屏幕",
      "插入换行并保持焦点"
    ],
    "correctIndex": 3,
    "explanation": "blurOnSubmit 为 false 时，多行字段的回车插入换行而不是结束编辑。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "iOS 上有文本的 TextInput clearButtonMode=\"while-editing\"。出现什么？",
    "options": [
      "编辑时字段内出现清除按钮",
      "提交箭头",
      "加载指示器",
      "什么都不出现，它仅限 Android"
    ],
    "correctIndex": 0,
    "explanation": "while-editing 在字段有内容时，在 iOS 上显示 (x) 清除按钮。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "空文本的电子邮件字段上启用 enablesReturnKeyAutomatically。回车键状态是？",
    "options": [
      "始终启用",
      "输入文本后才启用",
      "从键盘移除",
      "无论如何都会提交"
    ],
    "correctIndex": 1,
    "explanation": "字段为空时禁用回车键，有文本后启用。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "SMS 验证码字段上 textContentType=\"oneTimeCode\"。iOS 提供什么？",
    "options": [
      "密码库",
      "相机扫描器",
      "自动填充收到的验证码",
      "它会加密验证码"
    ],
    "correctIndex": 2,
    "explanation": "one-time-code 类型让 iOS 可以建议将短信验证码自动填充到字段中。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "在 Android 上按下 Pressable android_ripple={{color:'#ccc'}}。看到什么？",
    "options": [
      "仅蓝色闪烁",
      "原生涟漪从触摸点扩散",
      "屏幕振动",
      "打开开发菜单"
    ],
    "correctIndex": 1,
    "explanation": "涟漪前景/背景效果在 Android 上从按压点动画扩散。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "platform-specific"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "delayLongPress={600}；用户按住 700ms 后释放。哪些事件触发？",
    "options": [
      "600ms 时 onLongPress，然后 press-out/release 事件",
      "立即 onPress",
      "仅 onPress",
      "什么都不触发，按压取消"
    ],
    "correctIndex": 0,
    "explanation": "按住超过 600ms 会在释放触发正常的 press-out 序列之前触发长按。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "ScrollView 中的一行 Pressable 抢走了本应是滚动的点击。添加 delayPressIn={100} 主要通过什么改善？",
    "options": [
      "阻止滚动",
      "缓存该行",
      "在 press-in 提交前让滚动手势获胜",
      "增大 hitSlop"
    ],
    "correctIndex": 2,
    "explanation": "延迟 press-in 给滚动识别器时间来认领该手势。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Animated.sequence([timing(a,500), timing(b,500)]).start() 中，b 何时开始？",
    "options": [
      "立即与 a 一起开始",
      "a 在约 500ms 完成后开始",
      "从不开始",
      "仅卸载时开始"
    ],
    "correctIndex": 1,
    "explanation": "sequence 让每个动画仅在前一个完成后运行。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "时长分别为 300ms 和 600ms 的 Animated.parallel([timing(a), timing(b)])。该组何时结束？",
    "options": [
      "300ms 时",
      "900ms 时",
      "屏幕卸载时",
      "最长的动画完成时，约 600ms"
    ],
    "correctIndex": 3,
    "explanation": "并行动画一起运行，因此完成需等最慢的一个。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "以 extrapolate 'clamp' 将 inputRange [0,1] 插值到 [0,100]；输入为 2。输出是多少？",
    "options": [
      "200",
      "错误",
      "100，在 outputRange 端点处被钳制",
      "50"
    ],
    "correctIndex": 2,
    "explanation": "clamp 将超出 inputRange 的输入的输出固定在范围端点。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Animated.decay(v, {velocity: 0.8, deceleration: 0.99}).start() 模拟了什么样的值？",
    "options": [
      "越过目标的弹簧运动",
      "瞬间跳变",
      "无限循环",
      "滑动并逐渐减速至停止"
    ],
    "correctIndex": 3,
    "explanation": "decay 以减速应用速度，就像一次甩动逐渐静止。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "useNativeDriver:true 动画 height 从 0 到 100。会发生什么？",
    "options": [
      "它发出警告并回退；height 动画需要 JS 驱动的布局",
      "它在原生驱动上流畅动画",
      "应用崩溃",
      "它将 height 转换为 opacity"
    ],
    "correctIndex": 0,
    "explanation": "原生驱动不能动画 height 等布局属性，因此会警告/回退。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut) 后 setState 改变了行高。结果是？",
    "options": [
      "发生导航",
      "高度变化被忽略",
      "AsyncStorage 被清除",
      "布局变化按该预设动画"
    ],
    "correctIndex": 3,
    "explanation": "该预设配置下一次布局变化，随后的状态更新会相应地动画。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "fetch(url, {method:'POST', body: formData})，其中 formData 含一个文件部分。线上发送的是什么？",
    "options": [
      "JSON 字符串",
      "含字段和文件的多部分表单数据",
      "GET 查询字符串",
      "仅请求头"
    ],
    "correctIndex": 1,
    "explanation": "FormData 序列化为 multipart/form-data，同时携带文本字段和文件部分。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "不带 Content-Type POST JSON.stringify({a:1})；服务器期望 application/json 并返回 415。修复方法是？",
    "options": [
      "添加请求头 'Content-Type': 'application/json'",
      "改用 AsyncStorage",
      "禁用 fetch",
      "以 GET 发送"
    ],
    "correctIndex": 0,
    "explanation": "声明 JSON 内容类型使服务器能正确解析请求体。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "await AsyncStorage.multiSet([['a','1'],['b','2']])；随后 getItem('a') 返回什么？",
    "options": [
      "['a','1']",
      "2",
      "undefined",
      "'1'"
    ],
    "correctIndex": 3,
    "explanation": "multiSet 写入两组键值；getItem('a') 解析为已存储的字符串 '1'。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "setItem('temp','x') 后，getAllKeys() 包含什么？",
    "options": [
      "已存储键中的 'temp'",
      "仅值",
      "temp 的重复项",
      "永远什么都不包含"
    ],
    "correctIndex": 0,
    "explanation": "getAllKeys 列出存储中的键，包括刚写入的 'temp'。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "不序列化直接 setItem('obj', {a:1} as any)。读回会得到什么？",
    "options": [
      "相同的对象",
      "每个平台上都原生崩溃",
      "通过隐式转换得到对象",
      "字符串 '[object Object]'，因为值必须是字符串"
    ],
    "correctIndex": 3,
    "explanation": "AsyncStorage 存储字符串；传入对象会得到无用的强制转换，因此应先 stringify。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "横屏手机（800x360）中的 useWindowDimensions。width/height 是多少？",
    "options": [
      "width 800，height 360，旋转时更新",
      "width 始终为 360",
      "height 等于 width",
      "发布版本中两者为零"
    ],
    "correctIndex": 0,
    "explanation": "该 hook 报告当前窗口尺寸，并在旋转改变尺寸时重新渲染。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "较大系统文本下 PixelRatio.getFontScale() 返回 1.3。含义是？",
    "options": [
      "屏幕亮 1.3 倍",
      "默认情况下 fontSize 10 的文本缩放至约 13pt",
      "密度为 1.3",
      "导航缩放为 1.3"
    ],
    "correctIndex": 1,
    "explanation": "字体缩放乘以基础字号，因此设置为 1.3 时 10 约变为 13。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "子屏幕中的渲染错误被导航器上方的 Error Boundary 捕获。用户看到什么？",
    "options": [
      "被强制杀掉应用",
      "Error Boundary 的后备 UI，而不是白屏/红屏",
      "AsyncStorage 内容",
      "之前的截图"
    ],
    "correctIndex": 1,
    "explanation": "Boundary 为失败的子树换上后备 UI，应用其余部分可继续运行。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "core-components"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "用户切换 <Switch value={on} onValueChange={setOn} />。正确的是什么？",
    "options": [
      "开关自行翻转，无需 state",
      "setOn 收到新的布尔值，value 反映它",
      "Switch 写入磁盘",
      "它会导航"
    ],
    "correctIndex": 1,
    "explanation": "onValueChange 报告新的布尔值；必须更新受控的 value 才能显示它。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "<Modal visible={false} transparent><Text>Hi</Text></Modal> 在屏幕上渲染什么？",
    "options": [
      "全屏 Hi",
      "什么都不显示；模态内容被隐藏",
      "应用背后的 Hi",
      "因 transparent 需要 animationType 而崩溃"
    ],
    "correctIndex": 1,
    "explanation": "visible 为 false 时，无论子元素如何都隐藏模态子树。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "<ActivityIndicator animating={false} /> 显示什么？",
    "options": [
      "旋转的指示器",
      "静态尺寸标签",
      "仍会旋转，因为 animating 被忽略",
      "什么都不显示；非动画状态将其隐藏"
    ],
    "correctIndex": 3,
    "explanation": "animating 为 false 会停止并隐藏该指示器。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "networking"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "下拉刷新期间 RefreshControl refreshing={loading} onRefresh={load}。load 完成后 setLoading(false) 运行，加载指示器会怎样？",
    "options": [
      "永远停留",
      "因 refreshing 变为 false 而消失",
      "崩溃",
      "触发另一次刷新"
    ],
    "correctIndex": 1,
    "explanation": "指示器由 refreshing 控制；请求后清除 loading 会使其消失。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "用 TypeScript 或 Flow 编写的 TurboModule 规格生成什么？",
    "options": [
      "StyleSheet",
      "导航状态",
      "构建时使用的原生接口代码和类型绑定",
      "AsyncStorage 模式"
    ],
    "correctIndex": 2,
    "explanation": "代码生成读取规格并生成原生胶水代码，使 JS 调用与声明的类型匹配。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "为什么 TurboModule 避开了旧桥的消息队列？",
    "options": [
      "它们在 AsyncStorage 中缓存数据",
      "它们仅在 Web 上运行",
      "JSI 直接且在需要时同步调用原生方法",
      "它们免除了原生代码的需要"
    ],
    "correctIndex": 2,
    "explanation": "JSI 让 JS 直接调用原生模块，而不是批量异步的桥消息。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "新架构中 TurboModule 的懒加载是什么？",
    "options": [
      "在 AsyncStorage 中缓存",
      "懒加载图片",
      "延迟导航",
      "仅在首次访问时加载，而不是启动时急切加载"
    ],
    "correctIndex": 3,
    "explanation": "TurboModule 可以按需初始化，与急切加载的旧模块相比降低启动成本。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "EAS Build 对 Expo 项目做什么？",
    "options": [
      "在浏览器中运行单元测试",
      "编辑 StyleSheet 文件",
      "在云端为商店/设备编译原生二进制文件",
      "启动 Metro"
    ],
    "correctIndex": 2,
    "explanation": "EAS Build 远程生成 Android/iOS 二进制文件，使开发者无需在本地编译。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "EAS Update 向已安装的应用交付什么？",
    "options": [
      "新的原生二进制文件",
      "AsyncStorage 数据",
      "无需应用商店重新构建即可通过空中下发的 JavaScript/资源更新",
      "仅新的 AndroidManifest"
    ],
    "correctIndex": 2,
    "explanation": "EAS Update 以 OTA 方式下发 JS 包和资源变更，受原生代码限制约束。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Expo 项目中的 app.config.js 相比静态 app.json 提供了什么？",
    "options": [
      "自动翻译",
      "仅图标",
      "Linux 构建脚本",
      "JavaScript 中动态计算的配置"
    ],
    "correctIndex": 3,
    "explanation": "app.config.js 是被执行的 JavaScript，因此值可随环境或环境变量变化。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "expo-constants 在 Expo 应用中用于什么？",
    "options": [
      "存储密码",
      "编译原生代码",
      "读取 Expo 配置和平台常量，例如应用清单值",
      "路由"
    ],
    "correctIndex": 2,
    "explanation": "expo-constants 暴露来自 Expo 清单/配置的配置和运行时常量。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Text 上的 selectable 在支持的平台上允许用户做什么？",
    "options": [
      "将文本作为表单提交",
      "调整字号",
      "选择并复制文本",
      "用它导航"
    ],
    "correctIndex": 2,
    "explanation": "selectable 使 Text 像原生文本控件一样可选择/可复制。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "TextInput 上的 selectionColor（在支持处）控制什么？",
    "options": [
      "键盘主题",
      "占位符颜色",
      "选中文本高亮的颜色",
      "仅光标闪烁速率"
    ],
    "correctIndex": 2,
    "explanation": "selectionColor 为输入框中选中文本上方的高亮着色。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Image 上的 resizeMethod 对本地资源在什么之间进行选择？",
    "options": [
      "缓存策略",
      "仅裁剪与拉伸",
      "格式转换",
      "'auto' 缩放与 'scale' 或 'resize' 解码策略"
    ],
    "correctIndex": 3,
    "explanation": "resizeMethod 选择图片的缩放/解码方式（auto、scale、resize），影响质量和内存。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "为什么对受保护的远程图片，在 Image 的 source uri 对象中传递 headers？",
    "options": [
      "压缩它",
      "缩放它",
      "发送图片请求所需的鉴权请求头",
      "将其存入 AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "source uri 对象可携带请求头，使需要鉴权的远程图片能够加载。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "远程 Image 加载时 defaultSource 起什么作用？",
    "options": [
      "它是最终图片",
      "AsyncStorage 中的缓存副本",
      "更高分辨率的变体",
      "真实资源加载前显示的占位图"
    ],
    "correctIndex": 3,
    "explanation": "defaultSource 在加载期间显示，使该位置在网络图片到达时不为空白。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "StyleSheet.hairlineWidth 为边框粗细提供什么？",
    "options": [
      "始终 2px",
      "阴影宽度",
      "处处正好 1dp",
      "屏幕能清晰绘制的最细线条"
    ],
    "correctIndex": 3,
    "explanation": "hairlineWidth 是平台最细的可见线条，适用于发丝分隔线。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "StyleSheet.flatten 对样式数组做什么？",
    "options": [
      "它在发布版本中校验",
      "它转换为 CSS",
      "它缓存到磁盘",
      "它将它们合并为一个样式对象，后面的条目覆盖前面的"
    ],
    "correctIndex": 3,
    "explanation": "flatten 将样式数组/已注册样式解析为单个对象，后面的值覆盖前面的。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "为什么列表行的 StyleSheet.create 对象应保持在模块作用域？",
    "options": [
      "Metro 要求如此",
      "它启用导航",
      "它持久化到磁盘",
      "已注册样式可复用，避免每次渲染重新创建对象"
    ],
    "correctIndex": 3,
    "explanation": "模块作用域样式只创建一次并复用，减少热点行的分配抖动。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "zIndex 对 React Native 中重叠的兄弟元素做什么？",
    "options": [
      "改变网络优先级",
      "聚焦元素",
      "仅在 iOS 上将其设为带阴影的 elevation",
      "对重叠的兄弟/绝对定位元素排序渲染"
    ],
    "correctIndex": 3,
    "explanation": "zIndex 控制重叠视图的绘制顺序，与文档顺序互补。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "约 44pt 的触摸目标指导与什么相关？",
    "options": [
      "字号下限",
      "滚动速度",
      "图片 DPI",
      "可靠触摸的最小舒适点击区域"
    ],
    "correctIndex": 3,
    "explanation": "平台指导青睐约 44pt 的目标，使手指能可靠点中控件。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "View 上的 importantForAccessibility 做什么？",
    "options": [
      "启用触摸",
      "设置 accessibilityLabel",
      "从截图中隐藏",
      "在 VoiceOver/TalkBack 遍历的焦点顺序中的优先级，包括 auto/yes/no 区分"
    ],
    "correctIndex": 3,
    "explanation": "它控制该元素（及子元素）在无障碍遍历中是否重要/被包含。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "为什么要在低端设备上用发布构建测试性能？",
    "options": [
      "否则无法分析性能",
      "开发构建更快",
      "低端设备总是与开发环境一致",
      "发布构建剥离开发辅助功能，并在受限条件下显示真实的 Hermes/原生开销"
    ],
    "correctIndex": 3,
    "explanation": "开发构建包含警告、额外层且无压缩，因此会误代表已发布性能。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "与典型 RN 应用中较旧的 JSC 设置相比，Hermes 改进了什么？",
    "options": [
      "它替代 FlatList",
      "它免除了原生模块的需要",
      "它自动翻译字符串",
      "发布构建中 JS 启动更快、内存更低"
    ],
    "correctIndex": 3,
    "explanation": "Hermes 将 JS 预编译为字节码，改进发布构建的启动时间和内存。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Metro 配置中的内联 require（require cycle / lazy requires）用于什么？",
    "options": [
      "路由",
      "缓存图片",
      "加密存储",
      "延迟模块求值到首次使用，以加快启动"
    ],
    "correctIndex": 3,
    "explanation": "懒加载/内联 require 将模块执行推迟到需要时，减少冷启动工作。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "source map 让调试器能对压缩包错误做什么？",
    "options": [
      "替代开发服务器",
      "将包存入 AsyncStorage",
      "签署应用",
      "将栈帧映射回原始源码位置"
    ],
    "correctIndex": 3,
    "explanation": "source map 将已压缩的栈帧翻译为原始文件/行，便于阅读调试。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "开发中 LogBox.ignoreAllLogs(true) 有什么风险？",
    "options": [
      "它隐藏了开发中可能需要的有用警告",
      "它使 Metro 崩溃",
      "它清除 AsyncStorage",
      "它禁用触摸"
    ],
    "correctIndex": 0,
    "explanation": "抑制所有日志也会隐藏真实 bug；应只抑制已知的噪声消息。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "为什么用长时间同步循环阻塞 JS 线程会被感觉为触摸冻结？",
    "options": [
      "手势和渲染需等待 JS 线程空闲",
      "原生代码停止",
      "图片解码失败",
      "导航永久暂停"
    ],
    "correctIndex": 0,
    "explanation": "触摸、状态更新和渲染都在 JS 线程上处理；忙循环会延迟所有这些。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "React Native DevTools/Flipper 时代的元素检视器有助于验证什么？",
    "options": [
      "仅网络请求头",
      "商店签名",
      "仅 AsyncStorage 内容",
      "运行中应用的组件树、props/state 和布局边界"
    ],
    "correctIndex": 3,
    "explanation": "检视器显示实时的组件层级及所选元素的 props 与布局。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "fetch 对手动构建的含查询参数的 URL 做什么？",
    "options": [
      "它自动编码空格并丢弃查询",
      "它拒绝含 ? 的 URL",
      "它将该 URL 原样发送到服务器",
      "它将它们存入 AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "fetch 会发出给定的 URL（包括其查询字符串）；自行编码动态值可避免请求损坏。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "为什么在屏幕 effect 中用自定义 hook 并带清理地包装 fetch？",
    "options": [
      "缓存图片",
      "启用原生驱动",
      "改变 HTTP 方法",
      "避免卸载后 setState 并取消过期工作"
    ],
    "correctIndex": 3,
    "explanation": "清理会取消或忽略迟到的响应，防止对已卸载屏幕更新 state。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "API 返回 429 通常指示移动客户端做什么？",
    "options": [
      "在紧循环中立即重试",
      "清除 AsyncStorage",
      "切换到另一个导航器",
      "退避并稍后重试，而不是猛击 API"
    ],
    "correctIndex": 3,
    "explanation": "429 表示被限流；指数退避尊重该限制，而不是使其恶化。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "performance"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "为什么 API 基础 URL 不应按组件硬编码？",
    "options": [
      "它会破坏 StyleSheet",
      "它仅适用于 Web",
      "各组件的副本会漂移且无法集中切换环境",
      "fetch 禁止常量"
    ],
    "correctIndex": 2,
    "explanation": "单一配置模块使整个应用的 dev/staging/prod URL 保持一致。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "尽管 AsyncStorage 是持久化的，它不适合存储什么？",
    "options": [
      "小的设置标志",
      "JSON 用户资料",
      "视频或数 MB 数据等大块内容",
      "会话令牌字符串"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 适合小型键值数据；大媒体应放在文件或专用存储中。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "AsyncStorage 的 removeItem 对其他键做什么？",
    "options": [
      "清除所有内容",
      "合并剩余键",
      "仅删除同前缀的键",
      "仅删除该键，其余保留"
    ],
    "correctIndex": 3,
    "explanation": "removeItem 删除一个键；clear() 才是清除所有键的操作。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "为什么在读取时应将已存储 JSON 的解析包装在 try/catch 中？",
    "options": [
      "解析在每次正常读取时都会抛错",
      "JSON.parse 需要网络",
      "AsyncStorage 返回对象",
      "已存储数据可能损坏或来自旧模式，因此解析错误不应使启动崩溃"
    ],
    "correctIndex": 3,
    "explanation": "防御式解析将缺失/损坏/旧版载荷视为无数据，而不是崩溃。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "React Native 中的 I18nManager.isRTL 表示什么？",
    "options": [
      "设备语言环境使用从右到左的布局方向",
      "网络被镜像",
      "图片被翻转",
      "键盘为 RTL"
    ],
    "correctIndex": 0,
    "explanation": "isRTL 反映当前布局方向，使样式能适配 RTL 界面。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "text"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Dimensions.get('screen') 与 'window' 有何不同？",
    "options": [
      "在现代手机上无区别",
      "window 仅用于 Android",
      "screen 锁定旋转",
      "screen 包括状态栏等区域，window 是应用窗口"
    ],
    "correctIndex": 3,
    "explanation": "screen 尺寸覆盖整个显示区域；window 覆盖应用窗口，通常布局需要的是后者。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "为什么在半透明 Android 状态栏上 StatusBar 样式重要？",
    "options": [
      "它改变应用图标",
      "它锁定旋转",
      "它启用网络",
      "内容绘制在状态栏之下，因此状态栏样式影响可读性"
    ],
    "correctIndex": 3,
    "explanation": "半透明状态栏下内容位于状态区之下，因此状态栏背景样式影响对比度。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Metro 解析导入时，.native.js 扩展名针对什么？",
    "options": [
      "仅 Android",
      "仅 iOS",
      "iOS 和 Android 原生构建，优先于 Web 或通用回退",
      "仅模拟器"
    ],
    "correctIndex": 2,
    "explanation": ".native.js 会被原生平台（iOS/Android）优先于通用文件选取，但排在平台专属文件之后。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Fabric 主机组件规格负责定义什么？",
    "options": [
      "原生视图向 JS 暴露的 props 和事件，由代码生成强制",
      "应用图标",
      "导航路由",
      "存储键"
    ],
    "correctIndex": 0,
    "explanation": "该规格声明 props/事件，使代码生成能为 Fabric 组件生成 JS-原生契约。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "为什么 TurboModuleRegistry.get 可能对未链接的旧时代名称返回 null？",
    "options": [
      "TurboModule 必须在启动时按新架构名称/规格注册",
      "它需要 AsyncStorage",
      "它需要 NavigationContainer",
      "注册表仅在发布版本中工作"
    ],
    "correctIndex": 0,
    "explanation": "新架构模块通过 TurboModuleRegistry 按其注册的规格名称解析。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "概念上 expo-router 为 Expo 项目增加了什么？",
    "options": [
      "文件路由，app/ 下的文件成为路由",
      "StyleSheet 的替代品",
      "AsyncStorage 同步",
      "原生模块代码生成"
    ],
    "correctIndex": 0,
    "explanation": "Expo Router 将 app/ 目录结构自动映射为导航路由。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "expo-doctor 检查 Expo 项目中的什么？",
    "options": [
      "仅图标尺寸",
      "AsyncStorage 值",
      "截图颜色",
      "项目中常见的错误配置和依赖/版本问题"
    ],
    "correctIndex": 3,
    "explanation": "expo-doctor 诊断配置问题，例如 SDK 包不匹配和无效配置。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "为什么自定义可点击 View 需要 accessibilityRole 供屏幕阅读器用户使用？",
    "options": [
      "它为视图着色",
      "它设置字号",
      "没有它，该元素可能根本不会被读作按钮/控件",
      "它启用滚动"
    ],
    "correctIndex": 2,
    "explanation": "角色传达控件类型（按钮、链接等），使辅助技术能提示如何交互。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "accessibilityState checked 传达了标签本身不能传达的是什么？",
    "options": [
      "颜色",
      "网络状态",
      "字号",
      "控件的切换/展开/选中状态"
    ],
    "correctIndex": 3,
    "explanation": "状态属性向辅助技术传达 checked、disabled 或 selected 等动态属性。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "为什么无障碍错误反馈应将颜色与文本/图标配合使用？",
    "options": [
      "仅颜色对色盲用户和灰度环境失效",
      "文本会拖慢 UI",
      "图标无法着色",
      "红色被操作系统保留"
    ],
    "correctIndex": 0,
    "explanation": "含义不能仅依赖颜色；冗余的文本或图标提示使错误可感知。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "允许（而非禁用）系统字体缩放对低视力用户有什么作用？",
    "options": [
      "什么都不做",
      "它缩小所有文本",
      "它锁定布局",
      "它尊重其大文本偏好，使内容保持可读"
    ],
    "correctIndex": 3,
    "explanation": "尊重字体缩放让用户能放大文本；布局必须容忍它而不是抑制它。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "React Native flex 布局中 '50%' 之类的百分比宽度相对于什么解析？",
    "options": [
      "屏幕宽度",
      "设备 DPI",
      "兄弟元素的宽度",
      "父容器的宽度"
    ],
    "correctIndex": 3,
    "explanation": "百分比尺寸相对于父容器的对应维度解析。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "在换行的行中，alignContent 做而 justifyContent 不做的事是什么？",
    "options": [
      "设置文本对齐",
      "设置条目的颜色",
      "改变滚动方向",
      "在有多余空间时控制换行行沿交叉轴的间距"
    ],
    "correctIndex": 3,
    "explanation": "alignContent 分发整行换行的线；justifyContent 在一行内部分发条目。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "flexShrink 允许条目在溢出时做什么？",
    "options": [
      "超过 flex 增长",
      "变为绝对定位",
      "换到新行",
      "兄弟溢出时按比例缩小到内容尺寸以下"
    ],
    "correctIndex": 3,
    "explanation": "flexShrink 允许条目收缩（在 RN 多数情况下默认为 0），使行能适配。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "minHeight 实际上阻止了 flex 子元素出现什么？",
    "options": [
      "它阻止滚动",
      "它固定宽度",
      "它限制增长",
      "即使在收缩压力下，它也阻止子元素塌缩到该高度以下"
    ],
    "correctIndex": 3,
    "explanation": "minHeight 为尺寸设下限，覆盖低于下限的收缩尝试。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "SectionList 如何与 FlatList 不同地在分节间渲染分隔符？",
    "options": [
      "它无法做到",
      "它禁用粘性表头",
      "它将分节合并为一个数组",
      "通过 renderSectionHeader 和分节数据，分节分隔符/表头是一等公民"
    ],
    "correctIndex": 3,
    "explanation": "SectionList 原生对分组数据建模，带有分节表头/页脚和分隔符。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "SectionList 上的 stickySectionHeadersEnabled={false} 改变了什么？",
    "options": [
      "它完全禁用分节表头",
      "分节表头随内容滚走，而不是粘在顶部",
      "它合并所有分节",
      "它按字母顺序对分节排序"
    ],
    "correctIndex": 1,
    "explanation": "禁用粘性表头使表头随内容滚走，为 true 则固定当前分节表头。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "TurboModule 规格声明 syncNumber(): number。JS 调用 TurboModules.X.syncNumber()。返回什么？",
    "options": [
      "稍后解析的 Promise<number>",
      "通过 JSI 同步返回的数字",
      "AsyncStorage 字符串",
      "导航动作"
    ],
    "correctIndex": 1,
    "explanation": "同步 TurboModule 方法通过 JSI 直接返回其值，无需 Promise 跳转。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "在新架构应用中 TurboModuleRegistry.get('Missing') 返回 null。对其调用方法会怎样？",
    "options": [
      "回退到 AsyncStorage",
      "静默返回 0",
      "抛错，因为没有可调用的模块实例",
      "导航回主页"
    ],
    "correctIndex": 2,
    "explanation": "null 表示没有已注册模块；解引用它会失败，而不是静默取默认值。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "eas build --platform android 完成。你得到什么产物？",
    "options": [
      "仅 JS 包",
      "OTA 更新",
      "StyleSheet",
      "可安装的 Android 二进制文件（按配置的 AAB/APK）"
    ],
    "correctIndex": 3,
    "explanation": "EAS Build 编译并签名原生 Android 产物，可用于分发/测试。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "app.config.js 导出 ({extra}) => ({...}) 并使用 process.env.API_URL。为什么？",
    "options": [
      "缩放图片",
      "在 JS 中安全嵌入密钥",
      "在构建/配置时按环境计算配置",
      "替代 Metro"
    ],
    "correctIndex": 2,
    "explanation": "动态配置读取环境变量，使 dev/staging/prod 的值不同，无需编辑 app.json。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "在 Expo 应用中读取 Constants.expoConfig?.extra?.apiUrl。extra 来自哪里？",
    "options": [
      "AsyncStorage",
      "expo 配置的 extra 字段",
      "原生模块",
      "FlatList 数据"
    ],
    "correctIndex": 1,
    "explanation": "expo-constants 暴露应用配置中定义的 extra.apiUrl 等配置值。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "networking"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "<Text selectable> 长段落，用户在 iOS 上长按某个单词。什么变为可能？",
    "options": [
      "应用导航",
      "段落被删除",
      "出现选区手柄，可复制文本",
      "字号加倍"
    ],
    "correctIndex": 2,
    "explanation": "selectable 在 Text 上启用原生文本选择/复制功能。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "在支持的平台上 TextInput selectionColor=\"#f00\"。选中文本显示什么？",
    "options": [
      "始终蓝色高亮",
      "仅绿色光标",
      "它会清除选区",
      "红色色调的选区高亮"
    ],
    "correctIndex": 3,
    "explanation": "selectionColor 为所选文本上方的选区高亮着色。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "text"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Android 上大型本地 PNG 的 Image resizeMethod=\"resize\" 与 \"scale\" 相比。大体上，resize 会怎样？",
    "options": [
      "按目标尺寸重新解码，以不同的 CPU 与内存/质量权衡替代 scale",
      "仅影响网络",
      "删除文件",
      "改变宽高比"
    ],
    "correctIndex": 0,
    "explanation": "resize 解码/缩放位图，而 scale 绘制缩放后的图像；两种模式在质量和内存权衡上不同。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "远程 Image source={{uri, headers:{Authorization:'Bearer t'}}} 不带该请求头对象时返回 401。带上后，请求会怎样？",
    "options": [
      "发送 Authorization 请求头并可能成功",
      "忽略请求头",
      "将图片存入 AsyncStorage",
      "改为 POST 表单"
    ],
    "correctIndex": 0,
    "explanation": "Uri source 对象携带请求头，因此需鉴权的图片端点能收到令牌。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "networking"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "defaultSource 是 1x1 灰色像素；远程图片加载缓慢。加载完成前，该位置显示什么？",
    "options": [
      "崩溃",
      "灰色占位图",
      "低透明度的最终图片",
      "什么都不显示，布局塌陷"
    ],
    "correctIndex": 1,
    "explanation": "defaultSource 在远程资源到达前填充该位置，避免空白空洞。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "高密度手机上 borderBottomWidth: StyleSheet.hairlineWidth。分隔线是？",
    "options": [
      "始终不可见",
      "始终粗 3dp",
      "显示器能绘制的最细清晰线条",
      "阴影"
    ],
    "correctIndex": 2,
    "explanation": "hairlineWidth 按密度调整，以绘制一设备像素宽的发丝线。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "StyleSheet.flatten([styles.a, {opacity: 0.2}, styles.b])，其中 b 没有 opacity。结果 opacity 是？",
    "options": [
      "内联对象的 0.2，因为 b 未覆盖它",
      "1",
      "抛错",
      "styles.a 的 opacity"
    ],
    "correctIndex": 0,
    "explanation": "flatten 按顺序合并，后定义的属性胜出；b 省略 opacity，因此 0.2 保留。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "为 1,000 行列表在 render 内创建的样式每次渲染都重新创建。与模块作用域相比，这导致？",
    "options": [
      "更少分配",
      "自动持久化",
      "每次渲染对象抖动和样式再处理增加",
      "滚动更快"
    ],
    "correctIndex": 2,
    "explanation": "每次渲染重新创建样式对象会持续分配；模块作用域注册则复用它们。",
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
    "question": "两个绝对定位的兄弟元素重叠；后者 zIndex 1，前者 zIndex 5。哪个绘制在上方？",
    "options": [
      "后者总是胜出",
      "JSX 中靠前者总是胜出",
      "由命中测试决定",
      "zIndex 5 的兄弟绘制在上方"
    ],
    "correctIndex": 3,
    "explanation": "在重叠兄弟中，较高的 zIndex 绘制在较低值上方。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "styling-and-flexbox",
      "stylesheet"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "一个 20x20 的纯图标 Pressable 无标签且点击区域未扩展。无障碍/可用性问题是？",
    "options": [
      "处处都没问题",
      "太小难以可靠点击，低于平台目标指导",
      "它会滚动列表",
      "它会破坏 FlatList"
    ],
    "correctIndex": 1,
    "explanation": "微小目标不满足触摸指导且难以准确点中，尤其对运动障碍用户。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "View importantForAccessibility=\"no-hide-descendants\" 包裹一个按钮。屏幕阅读器遍历如何？",
    "options": [
      "按钮最先被读出",
      "子树从无障碍遍历中被隐藏",
      "按钮获得两次焦点",
      "它变成链接"
    ],
    "correctIndex": 1,
    "explanation": "no-hide-descendants 将该视图及其后代从无障碍中排除。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "同一设备上发布构建以 60fps 滚动，但开发构建卡顿。最可能的原因是？",
    "options": [
      "Hermes 损坏",
      "设备变了",
      "开发警告/覆盖层和未压缩代码增加了发布版本中不存在的开销",
      "发布版本禁用图片"
    ],
    "correctIndex": 2,
    "explanation": "开发构建带诊断信息和未优化的 JS，因此应以发布版本判断已发布流畅度。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "发布版本启用 Hermes 后启动变快。为什么？",
    "options": [
      "Hermes 将 JS 预编译为字节码，加快解析/启动",
      "它移除原生模块",
      "它在 AsyncStorage 中缓存",
      "它压缩图片"
    ],
    "correctIndex": 0,
    "explanation": "字节码从启动中移除了解析时间，改进生产构建的冷启动。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Metro 配置启用内联 require 后启动改善。什么变了？",
    "options": [
      "模块在首次 require 时懒执行，而不是全部预先执行",
      "图片预加载",
      "样式展平",
      "导航预渲染"
    ],
    "correctIndex": 0,
    "explanation": "懒求值将模块初始化推迟到真正需要时。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "已压缩的生产栈显示包第 1 行第 99999 列。上传 source map 后，调试器显示什么？",
    "options": [
      "仅十六进制转储",
      "有用的信息",
      "抛错的原始文件和行",
      "AsyncStorage 键"
    ],
    "correctIndex": 2,
    "explanation": "source map 将生成位置翻译回原始源码以便诊断。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "开发中开启了 LogBox.ignoreAllLogs(true)。出现一个新的真实警告。你会？",
    "options": [
      "仅在发布版本看到它",
      "它大声打印到 stderr",
      "永远看不到，因为所有 LogBox 警告都被抑制",
      "应用崩溃"
    ],
    "correctIndex": 2,
    "explanation": "忽略所有日志会隐藏每个警告，包括真实的新 bug。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "onPress 中运行 400ms 的同步排序。点击感觉冻结，因为？",
    "options": [
      "JS 线程被阻塞，延迟了触摸/state/渲染工作",
      "GPU 被禁用",
      "AsyncStorage 锁定",
      "导航永久暂停"
    ],
    "correctIndex": 0,
    "explanation": "繁重的同步 JS 阻塞了处理按压和渲染的线程，因此输入感觉卡住。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "gestures-and-touch"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "元素检视器显示某行的边界比其可见卡片宽。你要验证什么？",
    "options": [
      "仅网络时序",
      "overflow/padding 是否使触摸/布局框大于视觉卡片",
      "图片格式",
      "存储键"
    ],
    "correctIndex": 1,
    "explanation": "检视器中的布局边界揭示了命中/布局区域与绘制视觉之间的不匹配。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "fetch(url + '?q=' + encodeURIComponent(userQuery))，userQuery 为 'a b&c'。发送的查询是什么？",
    "options": [
      "原始的 'a b&c'，会损坏参数",
      "表单 POST 请求体",
      "发送前抛错",
      "正确编码，空格和 & 不会破坏查询"
    ],
    "correctIndex": 3,
    "explanation": "encodeURIComponent 转义空格和与号，使一个查询参数保持完整。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "数据获取 hook 中的清理在卸载时中止控制器。此后迟到的响应会怎样？",
    "options": [
      "仍完整 setState",
      "导航离开",
      "被中止/忽略，因此不会对已卸载屏幕 setState",
      "使获取器崩溃"
    ],
    "correctIndex": 2,
    "explanation": "AbortSignal 取消停止进行中的工作，守卫防止过时的 state 更新。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "hooks"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "无延迟重试循环期间 API 返回 429。正确的客户端行为是？",
    "options": [
      "无限立即重试",
      "清除本地存储",
      "以递增延迟退避后再重试",
      "切换屏幕"
    ],
    "correctIndex": 2,
    "explanation": "退避尊重限流；猛击 429 端点只会延长限流。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "配置模块从环境导出 API_URL；三个屏幕导入它。从 staging 切换到 prod 需要？",
    "options": [
      "编辑每个屏幕",
      "重新构建原生代码",
      "无需操作，它自动切换",
      "修改单一的配置值/来源"
    ],
    "correctIndex": 3,
    "explanation": "集中配置意味着每个环境只改一处，而不是分散的字面量。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "expo-and-tooling"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "你将 40MB 视频的 base64 字符串存入 AsyncStorage，读取变慢。出了什么问题？",
    "options": [
      "键太短",
      "AsyncStorage 适合小字符串，不适合大媒体块",
      "禁止使用 JSON.parse",
      "视频需要请求头"
    ],
    "correctIndex": 1,
    "explanation": "大块内容应放在文件系统或媒体库中；AsyncStorage 用于小型键值对。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "退出登录后 removeItem('session') 但保留 'prefs'。之后读取 prefs 会怎样？",
    "options": [
      "也被清除",
      "无法得知",
      "仍返回已存储的 prefs 字符串",
      "返回对象"
    ],
    "correctIndex": 2,
    "explanation": "removeItem 仅删除其键；其他键仍可读。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "启动时用 try/catch 回退到默认值解析已存储值 'not-json{'。结果是？",
    "options": [
      "应用在解析时崩溃",
      "使用默认值而不是崩溃",
      "它修复该字符串",
      "它总是导航到登录"
    ],
    "correctIndex": 1,
    "explanation": "捕获解析错误并回退可防止损坏/旧数据阻塞启动。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "设备为 RTL（阿拉伯语环境）。I18nManager.isRTL 为 true，flexDirection row 的行布局会怎样？",
    "options": [
      "行翻转为从右到左的视觉顺序",
      "行变为纵向",
      "文本消失",
      "图片反转"
    ],
    "correctIndex": 0,
    "explanation": "RTL 会自动翻转行的方向；使用 flex 设计能尊重镜像布局。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "深色照片页眉上方 StatusBar barStyle=\"light-content\"。结果是？",
    "options": [
      "深色图标在深色照片上",
      "浅色状态图标在深色页眉上易读",
      "状态栏完全隐藏",
      "时钟变色"
    ],
    "correctIndex": 1,
    "explanation": "light-content 适合深色背景，使系统图标保持可读。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "accessibility"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "同时存在 Widget.native.js 和 Widget.js；为 Android 打包时会选取？",
    "options": [
      "始终 Widget.js",
      "Widget.web.js",
      "原生平台的 .native.js 文件",
      "都不选，它会报错"
    ],
    "correctIndex": 2,
    "explanation": "原生解析在 iOS/Android 包中优先于通用文件选取 .native.js。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Expo Router 中存在 app/(tabs)/settings.tsx。其路由是？",
    "options": [
      "/settings",
      "settings.js 路由",
      "它不可路由",
      "URL 中字面包含 (tabs)"
    ],
    "correctIndex": 0,
    "explanation": "括号段将路由分组，不会出现在 URL 路径中。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "navigation"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "SDK 升级后 expo-doctor 标记包版本不匹配。下一步是？",
    "options": [
      "永远忽略它",
      "手动编辑 node_modules",
      "将包对齐到 SDK 版本（例如通过 expo install）",
      "删除 app.json"
    ],
    "correctIndex": 2,
    "explanation": "Doctor 报告版本偏差；安装与 SDK 兼容的版本可正确解决。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "自定义切换 View 有 onPress 但无 accessibilityRole。VoiceOver 将其读作什么？",
    "options": [
      "因可点击而自动读作按钮",
      "仅文本，无按钮语义",
      "链接",
      "滑块"
    ],
    "correctIndex": 1,
    "explanation": "没有角色，辅助技术不知道它是一个可交互的按钮类控件。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Switch 得到 accessibilityState={{checked:true}}。屏幕阅读器传达什么？",
    "options": [
      "选中/开启状态",
      "字号",
      "颜色",
      "仅展开状态"
    ],
    "correctIndex": 0,
    "explanation": "切换控件会读出 checked 状态。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "错误文本仅是红色且文案无变化。色盲用户得到什么？",
    "options": [
      "完整的错误含义",
      "什么都没有",
      "仅振动",
      "自动更大的字号"
    ],
    "correctIndex": 1,
    "explanation": "仅颜色不能传达错误；需要文本/图标冗余。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "用户将系统字体缩放设为 1.6；你的 Text 没有 maxFontSizeMultiplier 且布局换行糟糕。原因是？",
    "options": [
      "Hermes bug",
      "AsyncStorage 损坏",
      "文本放大，溢出固定容器",
      "导航状态"
    ],
    "correctIndex": 2,
    "explanation": "无上限缩放按设计放大文本；灵活布局必须适配它。",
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
    "question": "父容器宽 200，子元素宽 '50%'。子元素布局宽度是多少？",
    "options": [
      "50",
      "200",
      "100，父容器的一半",
      "未设置"
    ],
    "correctIndex": 2,
    "explanation": "百分比相对于父维度解析，因此 200 的 50% 是 100。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "换行的行：alignContent 为 'space-between' 且交叉轴有多余空间。什么被拉开？",
    "options": [
      "仅每行内的条目",
      "换行本身的各行",
      "仅列",
      "滚动指示器"
    ],
    "correctIndex": 1,
    "explanation": "换行留出空闲空间时，alignContent 沿交叉轴分发各行。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "行子元素溢出；一个 flexShrink 1，其他为 0（RN 默认）。会发生什么？",
    "options": [
      "所有元素等比例缩小",
      "可收缩的子元素收缩，其余保持尺寸",
      "行换行",
      "子元素消失"
    ],
    "correctIndex": 1,
    "explanation": "仅启用收缩的条目在溢出压力下让出空间。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "minHeight 60 的子元素被 flex 兄弟挤压。其高度至少保持多少？",
    "options": [
      "0",
      "60",
      "兄弟元素的高度",
      "100"
    ],
    "correctIndex": 1,
    "explanation": "无论收缩压力如何，minHeight 都为高度设下限。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "SectionList 数据有分节 A（2 项）和 B（1 项）。B 的 renderSectionHeader 何时显示？",
    "options": [
      "始终在顶部",
      "从不显示",
      "滚动到达分节 B 位置时（启用时粘性）",
      "仅 Android 上"
    ],
    "correctIndex": 2,
    "explanation": "分节表头在其分节边界渲染，并在该分节滚动期间吸附。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "SectionList stickySectionHeadersEnabled={false}：滚动越过分节 A 表头会怎样？",
    "options": [
      "表头永远吸附",
      "表头随内容滚走",
      "下一个分节合并",
      "列表停止滚动"
    ],
    "correctIndex": 1,
    "explanation": "非粘性表头随列表移走，而不是固定。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Fabric 规格新增一个 onCopy 事件 prop。代码生成为 JS/原生重新生成什么？",
    "options": [
      "仅应用图标",
      "JS 与原生视图之间带类型的 prop/事件管道",
      "导航路由",
      "存储迁移"
    ],
    "correctIndex": 1,
    "explanation": "代码生成更新生成的接口，使新事件在各层之间安全流动。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "对 TurboModule 方法的 JS 调用在原生工作完成前返回（异步规格）。调用方使用什么？",
    "options": [
      "立即返回值",
      "对返回的 Promise 使用 await",
      "从不使用的回调参数",
      "AsyncStorage 轮询"
    ],
    "correctIndex": 1,
    "explanation": "异步 TurboModule 方法返回 Promise，原生结果解析出来后完成。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "networking"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "iOS 上键盘打开时 KeyboardAvoidingView behavior=\"padding\"。内容会怎样？",
    "options": [
      "瞬间缩放闪烁",
      "添加等于键盘高度的底部内边距，使输入框保持可见",
      "返回导航",
      "永久隐藏标签栏"
    ],
    "correctIndex": 1,
    "explanation": "padding 行为按键盘高度抬升内容，使聚焦的输入框保持可见。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "inputs-and-forms"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Modal animationType=\"slide\" 的 visible 翻转为 true。什么在动画？",
    "options": [
      "仅底层列表",
      "什么都不动画，模态从不动画",
      "模态滑入覆盖应用",
      "AsyncStorage 写入"
    ],
    "correctIndex": 2,
    "explanation": "animationType 控制模态的进入/退出方式；slide 使其竖向移动。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "animations"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "SectionList onEndReachedThreshold={0} 对慢网络预加载来说触发太晚。将其提高到 0.5 会怎样？",
    "options": [
      "禁用分页",
      "在距末尾半个视口时触发，更早",
      "清除分节",
      "对分节排序"
    ],
    "correctIndex": 1,
    "explanation": "阈值以视口长度计量距末尾的距离；值越大加载触发越早。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "View 的 onLayout 回调在什么时候触发？",
    "options": [
      "布局测量并定位之后，包括尺寸或位置变化时",
      "仅在组件挂载时触发一次",
      "每次 JavaScript 渲染之前同步触发",
      "仅当子元素被点击时"
    ],
    "correctIndex": 0,
    "explanation": "onLayout 是原生层发出的布局通知，因此它在定位后报告最终确定的 measuredX、measuredY、width 和 height，而不是在渲染期间预测这些值。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "View 上的 testID 是用来做什么的？",
    "options": [
      "用作自动化 UI 测试的稳定标识符",
      "用作屏幕阅读器标签",
      "用作样式库的 CSS 类",
      "用作布局使用的原生视图标签"
    ],
    "correctIndex": 0,
    "explanation": "testID 是仅供测试使用的钩子，使自动化工具能可靠地找到该元素；它不会被辅助技术播报，这一点与 accessibilityLabel 不同。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "React Native View 上的 nativeID 有什么作用？",
    "options": [
      "设置原生无障碍遍历和平台视图查找所用的 id",
      "替代列表的 keyExtractor",
      "将组件存入 AsyncStorage",
      "使 View 可以通过键盘聚焦"
    ],
    "correctIndex": 0,
    "explanation": "nativeID 会传播到底层原生视图，平台和自动化工具可以用它来识别那个特定的原生实例。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "为什么在 View 的样式中设置 color 或 fontSize 不会改变嵌套 Text 的样式？",
    "options": [
      "Text 的 color 和 fontSize 必须设置在 Text 本身上；View 不是用于样式继承的文本容器",
      "View 样式会在运行时被拒绝",
      "这些值会被布局引擎取整",
      "只有 StyleSheet.create 才能设置文本属性"
    ],
    "correctIndex": 0,
    "explanation": "文本样式属于 Text 元素。View 按类网页的盒子模型树布局子元素，但不会像被继承的 CSS 文本样式那样把字体和颜色传递给 Text。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "text"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "React Native 中 View 默认的 overflow 行为是什么？",
    "options": [
      "子元素会自动裁剪到父元素边界内",
      "'scroll'，使内容可以在内部滚动",
      "溢出部分会完全从布局中移除",
      "除非将 overflow 设置为 'hidden'，否则子元素可以可见地溢出"
    ],
    "correctIndex": 3,
    "explanation": "RN 的 View 默认溢出可见；只有父元素设置了 overflow: 'hidden' 时才会裁剪，这正是徽标和阴影可以溢出父元素的原因。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "一个空的 View 没有尺寸样式、没有 flex、也没有子元素。它的布局尺寸是多少？",
    "options": [
      "它会展开以填满父元素",
      "它默认为 44 by 44 点",
      "它在列流中收缩为零高度和零宽度",
      "它取最近 Text 兄弟元素的尺寸"
    ],
    "correctIndex": 2,
    "explanation": "没有内容、没有 flex、也没有显式尺寸时，就没有任何东西决定这个盒子的大小，因此 Yoga 会把它布局为零宽度和零高度。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "View 上的 display: 'none' 与 opacity: 0 有何不同？",
    "options": [
      "opacity 会移除布局空间；display 会保留布局空间",
      "两者都会将元素及其子元素从树中移除",
      "display 会移除布局空间；opacity 会保留该空间但隐藏绘制结果",
      "display 只能用于 Text，opacity 只能用于 View"
    ],
    "correctIndex": 2,
    "explanation": "display: 'none' 会把这个盒子移出布局，使兄弟元素上移，而 opacity 不改变几何形状，只是让已渲染的像素变为透明。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "overflow: 'scroll' 是普通 View 合法的 overflow 值吗？",
    "options": [
      "是，它使 View 像 ScrollView 一样可滚动",
      "是，但仅限 Android",
      "不是，RN View 的 overflow 只接受 'visible' 和 'hidden'；滚动需要使用 ScrollView",
      "不是，overflow 本身就不支持用于 View"
    ],
    "correctIndex": 2,
    "explanation": "View 的 overflow 只有用于裁剪的 visible 或 hidden；可滚动行为由 ScrollView 或列表提供，而不是由某种 overflow 模式提供。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "容器 View 上的 pointerEvents='box-only' 有什么作用？",
    "options": [
      "视图本身及其子元素都不接收触摸",
      "子元素接收触摸，但视图本身不接收",
      "视图本身可以接收触摸，但它的子元素不能",
      "触摸会穿透整个子树，传递给下方的元素"
    ],
    "correctIndex": 2,
    "explanation": "box-only 与 box-none 相反：容器参与响应者系统，而其子树被跳过；这适用于一种可点击且会阻挡其内容的背景。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "为什么 React Native 中两个重叠的兄弟 View 不能依赖类 DOM 的层叠上下文？",
    "options": [
      "View 根本没有绘制顺序",
      "后面的兄弟元素总是位于前一个的后面",
      "只有原生模块才能重叠 View",
      "绘制顺序遵循兄弟顺序和 zIndex，而不是 CSS 层叠上下文规则中由 transform 创建图层的规则"
    ],
    "correctIndex": 3,
    "explanation": "RN 按树顺序绘制，并由 zIndex/elevation 调整，没有完整的 CSS 层叠上下文模型，因此重叠的徽标必须刻意安排顺序，而不能想当然。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "为什么窄的自动宽度 Text 上的 textAlign: 'center' 看起来毫无作用？",
    "options": [
      "对齐作用于 Text 盒内部，因此必须给盒子宽度或使用 flex 对齐才能在其中居中",
      "RN 不支持文本对齐",
      "center 只能与 numberOfLines={1} 一起使用",
      "父级 View 必须是 ScrollView"
    ],
    "correctIndex": 0,
    "explanation": "textAlign 在布局后的 Text 盒内部定位字形；如果盒子紧贴文本，就没有可供对齐的余量，因此必须先设置 width、alignSelf: 'stretch' 或由父级居中。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "React Native 中 textAlign: 'justify' 对多行 Text 做什么？",
    "options": [
      "它拉伸除最后一行外的每一行，使两端对齐",
      "它使每一行都两端对齐，包括最后一行",
      "它像 RTL 文本一样将所有行右对齐",
      "它会被静默处理为 'left'"
    ],
    "correctIndex": 0,
    "explanation": "两端对齐的文本会分配单词间距，使各行两端对齐，而最后一行保持左对齐，与平常的排版一致。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "iOS 可选文本上的 suppressHighlighting={true} 控制什么？",
    "options": [
      "文本是否可以被复制",
      "选中时显示的灰色选取高亮",
      "文本内的链接是否可点击",
      "行溢出时的文本截断"
    ],
    "correctIndex": 1,
    "explanation": "在 iOS 上，suppressHighlighting 会在选取长按期间隐藏默认的高亮背景，而 selectable 仍然允许复制。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "accessibility"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "嵌套的 Text 片段可以用 onPress 属性处理自己的点击吗？",
    "options": [
      "不能，只有 Pressable 能响应点击",
      "只有当外层 Text 也是 Pressable 时才可以",
      "可以，Text 支持 onPress，用于内联链接之类的片段",
      "只能在 Android 上"
    ],
    "correctIndex": 2,
    "explanation": "Text 本身就是可按压的，所以嵌套片段可以用自己的 onPress 作为内联链接，而无需把整句话包进一个按钮。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "gestures-and-touch"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "为什么较小的 lineHeight 可能会裁剪下行部分，或使不同字号的嵌套 Text 重叠？",
    "options": [
      "lineHeight 会将 fontSize 乘以 PixelRatio",
      "嵌套 Text 完全忽略 lineHeight",
      "各行在高度为 lineHeight 的盒子中布局，因此过紧的值会裁剪超出盒子的字形",
      "lineHeight 只作用于第一行"
    ],
    "correctIndex": 2,
    "explanation": "每行行盒的高度都是 lineHeight；当它小于字形高度时（尤其是更大的嵌套片段），上行和下行（ascenders 和 descenders）会溢出或碰撞。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "letterSpacing 给 Text 样式增加了什么？",
    "options": [
      "行之间的间距",
      "字符之间的额外字距，使文本变宽",
      "仅在网页上第一个字符前的间距",
      "字体定义的字距调整字对"
    ],
    "correctIndex": 1,
    "explanation": "letterSpacing 在字形后插入均匀的字距，使测量得到的文本变宽，并可能让它更早换行。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "React Native Text 的 fontVariant 用来做什么？",
    "options": [
      "选择一个回退字体家族列表",
      "启用等宽数字之类的 OpenType 特性",
      "在粗体和斜体合成之间切换",
      "设置字体缩放乘数"
    ],
    "correctIndex": 1,
    "explanation": "fontVariant 选择底字体必须真正提供的 OpenType 数字和样式特性（例如 tabular-nums）。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "iOS Text 上的 dataDetectorType='link' 启用了什么？",
    "options": [
      "将 data URI 作为图片加载",
      "对文本内容进行拼写检查",
      "自动检测，使 URL 和电话号码在文本中可点击",
      "链接的 VoiceOver 转子操作"
    ],
    "correctIndex": 2,
    "explanation": "iOS 数据检测器会扫描纯 Text 中的链接、电话号码及类似模式，使它们无需显式的嵌套片段即可交互。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "字号不同的嵌套 Text 片段如何影响父行高度？",
    "options": [
      "最大的片段决定行盒，因此混合字号会抬高或拉伸该行",
      "父级高度只由外层 fontSize 固定决定",
      "布局时忽略嵌套的 fontSize",
      "每个片段都会自动获得自己的独立行"
    ],
    "correctIndex": 0,
    "explanation": "内联布局使用该行最高字形的高度作为行盒高度，这正是为什么一个大的嵌套单词会使整行变高。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "为什么较长的面向用户的字符串不应依赖没有 numberOfLines 的自动文本截断？",
    "options": [
      "默认总是在两行后截断",
      "增长受父级限制，与内容无关",
      "没有 numberOfLines 时文本从不截断，因此布局可能无限增长",
      "iOS 和 Android 默认截断方式相同"
    ],
    "correctIndex": 2,
    "explanation": "没有 numberOfLines 时，Text 只是换行并变大，因此长标题会把兄弟元素推出屏幕，而不是以省略号截断。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "对于一个 require，Metro 如何在 logo.png、logo@2x.png 和 logo@3x.png 之间选择？",
    "options": [
      "它总是按字母顺序选择第一个文件",
      "开发者必须用 Platform.OS 进行分支处理",
      "它选择最接近设备 PixelRatio 的资源缩放版本",
      "它将三者合并为一张位图"
    ],
    "correctIndex": 2,
    "explanation": "Metro 按设备缩放解析 @2x/@3x 变体，使 3x 手机无需改代码就能得到更清晰的资源。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "platform-specific"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Image 上的 onLoadStart、onLoad 和 onError 分别报告什么？",
    "options": [
      "动画图片的帧率",
      "父列表的滚动位置",
      "每个打包资源的解码进度",
      "某个特定源的加载生命周期"
    ],
    "correctIndex": 3,
    "explanation": "这些回调包围着一次源加载：start 表示开始，load 表示成功并给出尺寸，error 表示该源加载失败。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Image 的 onLoadEnd 在什么时候触发？",
    "options": [
      "仅在加载成功之后",
      "当图片从树中移除时",
      "加载完成时，无论成功还是失败",
      "在 onLoadStart 之前"
    ],
    "correctIndex": 2,
    "explanation": "onLoadEnd 是对称的完成信号，因此与 start 绑定的加载指示器应在此时清除，以覆盖成功和错误两条路径。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "resizeMode='repeat' 做了 'cover' 和 'contain' 做不到的事是什么？",
    "options": [
      "它以自然尺寸平铺图片以填满盒子",
      "它非均匀地拉伸图片",
      "它裁剪图片中央部分",
      "它水平镜像图片"
    ],
    "correctIndex": 0,
    "explanation": "repeat 会在边界内以固有尺寸平铺位图，适合图案，但对照片会产生接缝。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "为什么远程 Image 通常需要在样式中显式设置 width 和 height？",
    "options": [
      "TypeScript 要求 uri 源必须设置样式尺寸",
      "只有尺寸固定时才能发送请求头",
      "没有它们图片会被当作 GIF",
      "远程图片在下载和解码之前没有固有尺寸"
    ],
    "correctIndex": 3,
    "explanation": "布局引擎在远程位图加载前无法预知其宽高比，因此显式尺寸可以预留空间，防止它到达时发生跳动。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Image 上的 priority 属性影响什么（在支持的平台上）？",
    "options": [
      "相对于其他图片，它被获取/解码的积极程度",
      "重叠图片之间的 z 序",
      "应用哪种 resizeMode",
      "缓存淘汰顺序"
    ],
    "correctIndex": 0,
    "explanation": "priority 提示首图应尽早加载，低优先级缩略图可以推迟，从而减少慢网络上的争用。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "一张 Image 只是带标签按钮旁的纯装饰元素。什么是好的做法？",
    "options": [
      "给它与按钮相同的标签",
      "将 resizeMode='contain' 作为无障碍修复",
      "把它包进一个没有标签的 Pressable",
      "根据情况用 accessibilityElementsHidden/importantForAccessibility 将它对无障碍隐藏"
    ],
    "correctIndex": 3,
    "explanation": "装饰图片不应给屏幕阅读器的遍历增加噪声；在按平台适当方式隐藏它的同时让控件保留标签，可以避免重复播报。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "accessibility"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "如果已挂载的 Image 的 source 从一个 uri 改为另一个 uri，会发生什么？",
    "options": [
      "旧位图一直保留，直到组件重新挂载",
      "会抛错，因为 source 是不可变的",
      "只应用新源的请求头",
      "新源开始加载，就绪时替换显示的图片"
    ],
    "correctIndex": 3,
    "explanation": "Image 会响应 source 属性变化，加载新的 uri，并在其可用时替换已渲染的位图。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "state-and-props"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "为什么在远程 source 对象中提供 width 和 height 可能有助于布局？",
    "options": [
      "这样就完全不需要样式了",
      "它强制服务器返回该尺寸",
      "它提前告知宽高比，使空间可以预留",
      "它禁用了该图片的缓存"
    ],
    "correctIndex": 2,
    "explanation": "已知的固有尺寸能让布局立即预留正确的宽高比盒子，减少字节到达时的滚动跳动（不过显示尺寸仍由样式决定）。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "支持的平台上 Image 的 onProgress 用来做什么？",
    "options": [
      "报告 GIF 的动画进度",
      "报告远程图片加载时已下载的字节数",
      "报告列表滚动进度",
      "报告以 POST 提交图片的上传进度"
    ],
    "correctIndex": 1,
    "explanation": "onProgress 为大型远程图片流式报告部分下载事件，以便显示确定性进度指示器；其支持因平台而异，因此不能是唯一的反馈方式。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "flexBasis 在 flex 子元素上设置了什么？",
    "options": [
      "它的交叉轴尺寸",
      "在 grow/shrink 分配之前的其主轴基准尺寸",
      "它到父边缘的 margin",
      "它永远不能收缩的最小尺寸"
    ],
    "correctIndex": 1,
    "explanation": "flexBasis 是起始主轴尺寸，flexGrow 和 flexShrink 之后再据此调整；设置它时它就替代了 auto/内容尺寸。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "React Native（Yoga）中 flex 简写 flex: 1 展开为什么？",
    "options": [
      "flexGrow: 1, flexShrink: 0, flexBasis: auto",
      "flexGrow: 1, flexShrink: 1, flexBasis: 0",
      "flexGrow: 0, flexShrink: 1, flexBasis: auto",
      "只有 flexGrow: 1，没有收缩行为"
    ],
    "correctIndex": 1,
    "explanation": "flex: 1 表示从基准 0 开始，在有空闲空间时增长、过满时收缩，这正是各 flex:1 兄弟元素均分空间的原因。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "order 样式改变了 flex 子元素的什么？",
    "options": [
      "绘制/无障碍顺序和视觉顺序在各处都合法地重排",
      "沿轴的视觉放置顺序，不改变树顺序",
      "屏幕阅读器优先获得焦点的子元素",
      "该子元素的 zIndex"
    ],
    "correctIndex": 1,
    "explanation": "order 在视觉上重排盒子以便布局，但组件树顺序（因而典型的无障碍遍历顺序）不变，因此不能用它来修复阅读顺序。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "accessibility"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "没有交叉轴尺寸的 flex 子元素，默认的 alignItems 行为是什么？",
    "options": [
      "'flex-start'，使其保持固有尺寸",
      "在每个容器中都是 'center'",
      "'stretch'，使其填满容器交叉轴",
      "默认是 'baseline'"
    ],
    "correctIndex": 2,
    "explanation": "Yoga 默认 alignItems 为 stretch；没有显式交叉尺寸的子元素会被拉伸，而显式尺寸则退出拉伸。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "alignSelf: 'auto' 与其他 alignSelf 值有何不同？",
    "options": [
      "它服从父级的 alignItems 值",
      "它使子元素居中",
      "它无视父级设置始终拉伸",
      "它将子元素移出文档流"
    ],
    "correctIndex": 0,
    "explanation": "auto 表示该子元素继承容器的 alignItems；显式值只覆盖该单个元素。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "为什么 margin: 'auto' 在 React Native 中不是可靠的居中技术？",
    "options": [
      "margin 不能为负数",
      "自动 margin 只在 ScrollView 内有效",
      "Yoga 不像 CSS 网页布局那样分配自动 margin 来居中",
      "它们需要 StyleSheet.create"
    ],
    "correctIndex": 2,
    "explanation": "在 RN 中空闲空间的分配靠 justifyContent/alignItems 和 flex 完成；自动 margin 并不能提供开发者可能期望的网页 CSS 居中行为。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "rowGap 和 columnGap 在 gap 简写之外增加了什么？",
    "options": [
      "仅换行行之间的间隙，而不是行内间隙",
      "每个子元素内部的内边距",
      "在换行布局中为行轴和列轴提供独立间距",
      "绝对定位偏移"
    ],
    "correctIndex": 2,
    "explanation": "gap 一次设置两个轴；rowGap/columnGap 分别微调行间距和元素间距，这在换行网格中很重要。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "省略 top/left 时，绝对定位的 flex 子元素如何放置？",
    "options": [
      "总是在父级的左上角",
      "在 justifyContent/alignItems 对齐所决定的静态位置处",
      "自动在父级中居中",
      "没有偏移就无法放置，会塌陷"
    ],
    "correctIndex": 1,
    "explanation": "绝对定位子元素通过其静态位置参与对齐，因此 alignItems/justifyContent 无需显式偏移就能定位徽标。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "当相对定位子元素设置 top: 10 时，文档流中的兄弟元素会怎样？",
    "options": [
      "该子元素绘制位置下移 10，但兄弟元素的布局位置不变",
      "兄弟元素也下移 10",
      "父级变高 10",
      "该子元素像 absolute 一样离开文档流"
    ],
    "correctIndex": 0,
    "explanation": "相对偏移只移动绘制后的盒子；Yoga 为原来的文档流空间预留，因此邻居不会重新流动。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "一行 Text 子元素中，alignItems: 'baseline' 对齐了什么？",
    "options": [
      "盒子的下边缘",
      "它们的文本基线，使字形在排版上对齐",
      "盒子的中心",
      "与字号无关的顶边缘"
    ],
    "correctIndex": 1,
    "explanation": "基线对齐把不同字号字体中不可见的文本基线对齐到一起，这是盒子边缘对齐做不到的。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "text"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "在开发构建中，StyleSheet.create 为每个命名样式返回什么？",
    "options": [
      "一个可以任意修改的普通对象",
      "一个 CSS 类名字符串",
      "一个原生 View 实例",
      "一个已经注册的、针对已知属性校验过的样式引用"
    ],
    "correctIndex": 3,
    "explanation": "create 在开发时校验键并注册样式，使渲染器可以解析一个稳定引用，而不是在每次渲染时重新发送对象内容。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "为什么修改 StyleSheet.create 的结果对象（styles.card.opacity = 1）不可靠？",
    "options": [
      "注册样式是按引用冻结/解析的，因此修改可能不会生效，也不会报警",
      "平台规则禁止创建后设置不透明度",
      "修改仅在 TypeScript 中有效",
      "它需要一个新的 NavigationContainer"
    ],
    "correctIndex": 0,
    "explanation": "一旦注册，渲染器解析的是原始定义；之后再编辑 JS 对象并不能可靠地更新已注册的样式，因此应新建一个样式，或用数组覆盖。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "开发时传给 StyleSheet.create 的未知样式属性名会怎样？",
    "options": [
      "会被静默转发给原生层",
      "会变成无障碍属性",
      "会警告/报错，因为 create 会针对受支持的属性校验",
      "会被转换为百分比"
    ],
    "correctIndex": 2,
    "explanation": "开发校验能尽早发现 margnTop 之类的拼写错误；生产环境中未知键要难发现得多，这也是在模块作用域使用 create 比临时对象更安全的原因。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "StyleSheet.flatten 如何处理嵌套数组和假值条目？",
    "options": [
      "只保留第一个条目",
      "递归展平数组，忽略 false/undefined/null，后面的属性优先",
      "遇到假值条目抛错",
      "数值属性的值会拼接起来"
    ],
    "correctIndex": 1,
    "explanation": "flatten 是把样式数组（包括条件性的 false 条目）解析为一个对象的工具，后面的条目覆盖前面的。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "为什么对大量完全相同的列表行更偏好共享的 styles 对象，而不是构建等价的内联对象？",
    "options": [
      "内联样式不能用于列表",
      "共享的已注册引用在多次渲染间保持一致，有助于已记忆化的行跳过工作",
      "FlatList 的 renderItem 中内联对象不合法",
      "共享样式会自动添加 key"
    ],
    "correctIndex": 1,
    "explanation": "稳定的样式引用保持引用相等，使 React.memo 的行不会因每次渲染新建的样式对象而失效。",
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
    "question": "Android 的 elevation 与 iOS 的 shadow 属性在语义上有什么区别？",
    "options": [
      "它们是 StyleSheet.create 设置的别名",
      "elevation 用于 iOS，阴影用于 Android",
      "两者在新架构中都被忽略",
      "elevation 驱动 Android 的阴影/高度顺序；iOS 使用 shadowColor/Offset/Opacity/Radius"
    ],
    "correctIndex": 3,
    "explanation": "Android 没有 iOS 的阴影模型，因此 elevation 合成阴影并影响重叠顺序；iOS 需要四个 shadow 属性，并忽略 elevation。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "为什么把 StyleSheet 对象展开到内联样式里（{...styles.card}）会抵消它的好处？",
    "options": [
      "样式属性不支持展开语法",
      "它把颜色转换为百分比",
      "它将样式去注册为每次渲染的新普通对象，失去稳定标识和校验",
      "它强制整个应用重新渲染"
    ],
    "correctIndex": 2,
    "explanation": "展开会把值复制到每次渲染新建的对象上，放弃了注册和引用稳定性，而已记忆化的后代依赖这种稳定性。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "StyleSheet.absoluteFillObject 提供了什么？",
    "options": [
      "只填满屏幕宽度的样式",
      "把子元素钉在父级所有边缘的样式（position absolute 与 0 偏移）",
      "名为 absoluteFill 的已注册样式",
      "Flex: 1 的简写"
    ],
    "correctIndex": 1,
    "explanation": "absoluteFillObject 是 absoluteFill 的普通对象形式，方便组合进数组，适用于必须覆盖父级的遮罩层。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "为什么应把动态颜色覆盖放在数组末尾条目，而不是修改基础样式？",
    "options": [
      "基础样式不能共享",
      "修改基础样式会改变每一行",
      "后面的数组条目优先，因此 {[styles.base, {color}]} 可把逐实例覆盖叠加在稳定的基础之上",
      "尾部对象只在原生层处理"
    ],
    "correctIndex": 2,
    "explanation": "数组解析顺序使动态的尾部对象只覆盖 color，而已注册的 base 在各行之间保持共享与稳定。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "state-and-props"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "StyleSheet.hairlineWidth 解析为什么值，为什么要用它作分隔线？",
    "options": [
      "在每台设备上严格为 1dp",
      "最细字体的笔画宽度",
      "设备能画出的最细线条，可以避免在高密度屏上出现模糊的 1px 分隔线",
      "随字号缩放的宽度"
    ],
    "correctIndex": 2,
    "explanation": "hairlineWidth 会适应 PixelRatio，使分隔线在视网膜级显示屏上保持清晰，而不是渲染成褪色或加倍的线。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "FlatList 的 windowSize 控制什么？",
    "options": [
      "可见区域周围保留渲染的元素（以视口为单位）数量",
      "手机窗口的 dp 尺寸",
      "惯性滚动的速度",
      "网格的列数"
    ],
    "correctIndex": 0,
    "explanation": "windowSize 以视口长度为界限限定已渲染窗口，使远离的行被卸载；这以快速滑动时小幅空白的风险换取内存有界。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "FlatList 的 maxToRenderPerBatch 限制了什么？",
    "options": [
      "初始渲染之后每个增量批次渲染的元素数量",
      "每个网络请求获取的元素数量",
      "numColumns 模式下每行的列数",
      "一次手势列表可滚动的距离"
    ],
    "correctIndex": 0,
    "explanation": "限制每批渲染量把挂载工作分摊到各帧，使初始大列表不会在一次遍历中阻塞 JS 线程。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "为什么 getItemLayout 需要固定行高才能正确工作？",
    "options": [
      "它只是一种提示，任何高度都可以",
      "FlatList 用它无需测量即可计算偏移，因此高度错误会错位滚动目标",
      "它自己会设置行高",
      "它仅适用于 SectionList"
    ],
    "correctIndex": 1,
    "explanation": "有了 getItemLayout，列表可以立即 scrollToIndex 并确定内容尺寸而无需测量单元格；长度不准会破坏这种计算。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "FlatList 上的 numColumns={3} 对布局和键有什么影响？",
    "options": [
      "它并排渲染三个列表",
      "它禁用虚拟化",
      "它需要 SectionList 的数据",
      "它将元素每三个一行换行成网格，每项仍需唯一键"
    ],
    "correctIndex": 3,
    "explanation": "numColumns 通过同一个虚拟化渲染器将元素布置成网格；换行在内部处理，而 keyExtractor 仍负责标识元素。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "ListEmptyComponent 渲染什么，什么时候渲染？",
    "options": [
      "从网络加载数据时",
      "在最后一项之后作为页脚",
      "仅在 onEndReached 触发时",
      "数据长度为零时，替代元素区域渲染"
    ],
    "correctIndex": 3,
    "explanation": "ListEmptyComponent 是零数据的占位（如提示加行动按钮），与在内容四周渲染一次的页眉/页脚槽位不同。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "为什么 onEndReached 处理器必须防范并发获取？",
    "options": [
      "FlatList 在每次应用会话只触发一次",
      "它只在惯性结束时触发",
      "防范并发获取只适用于 SectionList",
      "在获取期间内容仍位于阈值内时它可能重复触发，导致重复的分页请求"
    ],
    "correctIndex": 3,
    "explanation": "基于阈值的触发不是按页边沿触发的，因此需要一个进行中标志（或检查 hasNextPage）来避免同一页被获取两次。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "没有提供 getItemLayout 时，scrollToIndex 需要什么？",
    "options": [
      "什么都不需要，它总是立即生效",
      "列表必须反转",
      "改用 SectionList",
      "FlatList 必须已经渲染/测量到该索引，否则失败并通过 onScrollToIndexFailed 告知"
    ],
    "correctIndex": 3,
    "explanation": "没有已知偏移时，列表无法跳转到未渲染的索引；失败回调让应用在渲染后重试，或者用 getItemLayout 消除这个问题。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "debugging"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "horizontal={true} 在方向之外还改变 FlatList 的什么？",
    "options": [
      "它交换滚动轴并反转元素布局预期",
      "它禁用 windowSize",
      "它使列表成为 SectionList",
      "它免除了对键的需求"
    ],
    "correctIndex": 0,
    "explanation": "横向模式横向滚动并把元素排成一行，因此宽度和 getItemLayout 长度指的是横轴。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "为什么 FlatList 很少需要 CellComponent？",
    "options": [
      "它已被完全弃用",
      "它替代 data 属性",
      "它可包裹每个单元格（如用于测量或手势），但键/布局逻辑通常属于 renderItem 的行",
      "它只在网页端有效"
    ],
    "correctIndex": 2,
    "explanation": "CellComponent 自定义虚拟化单元格外壳；大多数行行为在 renderItem 内部更简单，因此 CellComponent 留给测量或逐单元格的原生需求。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "较新版本 FlatList 中（存在时）legacyInvertedDefault 做什么？",
    "options": [
      "为聊天式列表默认启用反转渲染",
      "自动将数据降序排序",
      "它改变 inverted 的历史默认值，因此假设聊天方向前应先确认版本默认值",
      "它禁用 maintainVisibleContentPosition"
    ],
    "correctIndex": 2,
    "explanation": "这个属性存在是因为 inverted 的历史默认值在各版本间变过；不确认默认值就依赖聊天翻转会导致列表颠倒。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "在栈式导航器中，到达已有屏幕的 navigate 与 push 有什么区别？",
    "options": [
      "push 会弹回已存在的屏幕",
      "navigate 在栈中已有该屏幕时前往那里（合并 params）或将其入栈；push 总是新增一个实例",
      "navigate 只用于标签页",
      "push 只用于模态"
    ],
    "correctIndex": 1,
    "explanation": "navigate 按屏幕名称去重并把 params 合并进现有的路由，而 push 故意再压入一份副本（例如详情页到详情页）。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "为什么导航状态必须放在 NavigationContainer 里，而不是组件的 useState 中？",
    "options": [
      "容器管理其内部所有导航器的 linking、深链接处理和状态恢复集成",
      "useState 不能保存屏幕",
      "它提高 FlatList 的性能",
      "这只在 TypeScript 中才需要"
    ],
    "correctIndex": 0,
    "explanation": "容器是 linking 配置、持久化状态和主题的单一集成点；在各个屏幕复制这些逻辑会破坏深链接和恢复。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "React Navigation 的 linking 配置映射了什么？",
    "options": [
      "URL 路径到导航状态/屏幕名称，用于深链接",
      "StyleSheet 名称到路由",
      "API 端点到 fetch 调用",
      "标签图标到标签文本"
    ],
    "correctIndex": 0,
    "explanation": "linking 配置把传入的 URL（以及生成的路径）翻译为屏幕和参数，使外部链接和通知能打开正确的路由。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "route.key 唯一标识了一个屏幕实例的什么？",
    "options": [
      "那个特定的已挂载路由实例，即使在同一屏幕的多个副本之间也唯一",
      "它的屏幕名称",
      "它的标签索引",
      "它的深链接前缀"
    ],
    "correctIndex": 0,
    "explanation": "栈中两个 Details 副本名称相同但 key 不同，这正是逐实例状态和聚焦效果的正确身份。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "为什么应优先为小型可序列化屏幕参数使用 params，而不是不可序列化地传入整个对象？",
    "options": [
      "Params 会自动存入 AsyncStorage",
      "对象根本不能传递",
      "导航状态应保持可序列化，以利于持久化、恢复和深链接",
      "Params 是加密的"
    ],
    "correctIndex": 2,
    "explanation": "可序列化参数能经得起状态水合，并能编码进深链接；params 中的函数或类实例会破坏恢复。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "storage"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "（移动端标签）默认切换标签时，标签导航器保留了什么？",
    "options": [
      "什么都没有，屏幕卸载且丢失滚动/状态",
      "只有第一个标签保留状态",
      "已挂载的屏幕在活动标签切换时保留状态/滚动",
      "它重置每个标签的栈"
    ],
    "correctIndex": 2,
    "explanation": "标签屏幕保持挂载（除去懒挂载情形外），因此切回来能恢复滚动和本地状态，这与会卸载屏幕的栈弹出不同。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "大型 React Navigation 应用中根（父）导航器的作用是什么？",
    "options": [
      "它自己渲染所有屏幕，不用子导航器",
      "它替代 NavigationContainer",
      "它把数据存入 AsyncStorage",
      "它组合各功能栈/标签，并把关 auth 与主应用等流程"
    ],
    "correctIndex": 3,
    "explanation": "根导航器根据状态条件挂载 auth 栈或主应用，使各功能导航器嵌套且各自独立组织。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "为什么 navigation.setParams 是合并路由参数而不是替换？",
    "options": [
      "为了避免重新渲染",
      "因为参数是不可变的",
      "只有网页支持合并",
      "使单个屏幕只需更新一个参数（如当前筛选），而无须重发或丢失其他参数"
    ],
    "correctIndex": 3,
    "explanation": "合并使屏幕可以增量地修补自己的参数；替换则迫使每个写入者知道完整的参数集。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "原生栈在 Android 上 detachInactiveScreens 做什么？",
    "options": [
      "卸载不活动的的屏幕",
      "在保留导航状态的同时把不活动的原生屏幕从窗口分离，以节省内存",
      "把它们从栈历史移除",
      "只适用于 iOS"
    ],
    "correctIndex": 1,
    "explanation": "分离会释放被覆盖屏幕的原生视图资源，又不销毁 JS 导航状态，从而减轻低端 Android 设备的内存压力。",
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
    "question": "为什么依赖路由参数的屏幕选项应通过屏幕内的 navigation.setOptions 设置？",
    "options": [
      "静态选项根本不能用",
      "动态标题之类逐路由的值只能从屏幕内的 params/状态得知",
      "页眉配置必须放在 AsyncStorage 中",
      "它避免了 NavigationContainer"
    ],
    "correctIndex": 1,
    "explanation": "静态导航器选项看不到某个特定路由的参数，因此屏幕用 setOptions（常在布局副作用中）来设置由自身数据得出的标题。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "React Native 叶组件中的受控 props 契约是什么？",
    "options": [
      "子组件拥有状态并忽略 props",
      "父级拥有该值，子组件渲染它并通过回调报告变化",
      "Props 只在挂载时读取一次",
      "Context 完全替代回调"
    ],
    "correctIndex": 1,
    "explanation": "受控意味着父级是真实来源：子组件显示 props.value 并在变化时回调，这样两个来源永远不会分歧。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "什么时候把 prop 复制进 state 是合法的、而不是反模式？",
    "options": [
      "只要 prop 以后可能变化",
      "永远不合法，复制总是错误的",
      "当副本是按设计一次性种入的可编辑草稿时（并在身份变化时重置）",
      "只对数字合法，不对对象"
    ],
    "correctIndex": 2,
    "explanation": "如果组件有意让用户编辑一份从 props 种入的本地草稿，并定义何时重新种入（key 变化或显式重置），那本地草稿状态是没问题的。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "为什么列表状态应不可变更新（新数组/新对象），而不是变更原对象？",
    "options": [
      "变更原对象在 Hermes 上更慢",
      "变更检测和记忆化依赖新引用；变更会让变化对 React 不可见",
      "RN 在运行时禁止 push/splice",
      "不可变更新仅是线程安全的"
    ],
    "correctIndex": 1,
    "explanation": "React 比较的是引用，所以原地变更会产生相同的引用，已记忆化的子组件/状态会跳过这次更新。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "以 props 的方式渲染子组件（如 renderItem 风格回调）移动了什么？",
    "options": [
      "把状态移入 AsyncStorage",
      "把布局/渲染决策上移到父级，而数据/状态留在该在的地方",
      "把导航移入 props",
      "把样式移入原生代码"
    ],
    "correctIndex": 1,
    "explanation": "渲染回调让定义方组件控制呈现方式，却不拥有子组件的数据，把“谁渲染”和“谁持有状态”分开。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "为什么派生状态（由列表重算计数）胜过在状态中同时存列表和计数？",
    "options": [
      "计数不能存储",
      "派生状态在 AsyncStorage 中有缓存",
      "它避免了状态上移",
      "派生值在渲染时计算，永远不会与来源不同步"
    ],
    "correctIndex": 3,
    "explanation": "在渲染时由 props/状态计算能保证计数始终与列表一致；而存下的副本需要在每个变更点手动同步。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "在 React 中改变组件的 key 保证了什么？",
    "options": [
      "它用新 props 重新渲染，但保留本地状态",
      "它只改变动画",
      "它重新挂载组件，把本地状态重置为初始值",
      "它把状态移到父级"
    ],
    "correctIndex": 2,
    "explanation": "不同的 key 就是不同的身份，因此 React 卸载旧实例并挂载新实例；这是重置种入草稿状态的常用方法。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "什么时候应把状态提升到共同祖先，什么时候保持本地？",
    "options": [
      "一切状态都始终全局提升",
      "永不提升，改用 Context",
      "只有当兄弟（或父级）必须读写同一值时才提升；否则保持就近",
      "当某个值超过 100 个字符时提升"
    ],
    "correctIndex": 2,
    "explanation": "就近放置能减少重新渲染和耦合；提升的正当理由只有共享所有权，而不是习惯。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "把整个 store 对象作为 prop 传给许多叶组件有什么风险？",
    "options": [
      "叶组件无法读取它",
      "Props 必须可序列化到原生层",
      "只要 store 一变，所有接收该对象的叶组件都会重新渲染，即使它的切片未变",
      "它会破坏 NavigationContainer"
    ],
    "correctIndex": 2,
    "explanation": "过宽的 props 扩大了重新渲染的波及范围；传入窄切片（或记忆化选择器）能避免无关更新传播。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "对已记忆化的子组件，为什么稳定的函数式回调优于内联箭头函数？",
    "options": [
      "稳定的 useCallback 身份使 memo 在其他 props 不变时跳过重新渲染",
      "内联箭头无法闭包取值",
      "内联箭头运行在原生线程上",
      "回调必须存入状态"
    ],
    "correctIndex": 0,
    "explanation": "记忆化对 props 也基于引用判断，所以每次渲染新造的箭头函数看起来就像变了，即使行为完全相同。",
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
    "question": "在并发/StrictMode 渲染中，把 props 视为只读保护了什么？",
    "options": [
      "它避免了 TypeScript 错误",
      "它使 props 可序列化",
      "它保持渲染纯粹且可重复，因此双重渲染或被弃的渲染不会破坏数据",
      "它阻止导航"
    ],
    "correctIndex": 2,
    "explanation": "Props 是父级拥有的输入；变更它们会使渲染不纯，并在双重调用、批处理和被弃的并发工作下出错。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "在 React Native 时序上，useLayoutEffect 与 useEffect 有何不同？",
    "options": [
      "它按网页语义在绘制/布局前运行，在 DOM（原生视图）变更后、下一帧前同步运行",
      "它只在挂载时运行",
      "它免除了清理的需要",
      "它运行在原生线程上"
    ],
    "correctIndex": 0,
    "explanation": "布局副作用在视图变更之后、浏览器绘制之前运行（类似地，在下一帧呈现之前），因此在其中读取测量值可以避免可见闪烁；普通副作用在绘制后运行。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "为什么副作用依赖必须包含副作用内部读取的值？",
    "options": [
      "React 为了性能要求完整的依赖列表",
      "依赖只是 lint 建议，对运行时没有影响",
      "包含依赖会导致重复订阅",
      "缺失的依赖会捕获过期值，使副作用可能基于旧数据行动"
    ],
    "correctIndex": 3,
    "explanation": "闭包捕获的是渲染时的值；依赖不全意味着副作用会继续用捕获的过期副本运行，直到某个已列出的依赖改变。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "函数式更新形式 setCount(c => c + 1) 相比 setCount(count + 1) 保证了什么？",
    "options": [
      "即使在 React 之外也自动批处理",
      "它写入 AsyncStorage",
      "它跳过重新渲染",
      "它收到最新的排队状态，单个处理器内多次更新时安全"
    ],
    "correctIndex": 3,
    "explanation": "函数式更新基于最新的待处理值链式计算，而 count+1 快照的是渲染时的值，在同一批处理中可能丢失增量。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "变更 ref.current 什么时候是比状态更合适的工具？",
    "options": [
      "对必须触发重新渲染的值",
      "对屏幕上显示的表单字段值",
      "对不应触发重新渲染的快速变化值（定时器、滚动位置、动画值）",
      "对导航参数"
    ],
    "correctIndex": 2,
    "explanation": "Ref 保存着对渲染不可见的可变值，适合句柄/定时器/位置这类值，此类值用状态更新会引发多余或卡顿的重新渲染。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "useCallback 解决了什么问题，而只对函数用 useMemo 不能完全解决？",
    "options": [
      "它记忆化回调身份，使已记忆化的子组件在各次渲染间看到稳定的 prop",
      "它使函数在原生层运行",
      "它防抖调用",
      "它持久化回调"
    ],
    "correctIndex": 0,
    "explanation": "useCallback 记忆化的是身份（取决于依赖），正是 React.memo 比较的东西；普通内联箭头函数每次渲染都是新引用。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "组件上方没有 Provider 时，useContext 做什么？",
    "options": [
      "它返回上下文的默认值",
      "它立即抛错",
      "它总是返回 undefined",
      "它创建一个隐式的 Provider"
    ],
    "correctIndex": 0,
    "explanation": "没有提供者时，这个钩子回退到 createContext(defaultValue)，这正是默认值应是安全占位、而不是假设一定有提供者的原因。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "为什么带 action 对象的 reducer 比许多布尔 useState 标志扩展性更好？",
    "options": [
      "Reducer 运行在原生线程上",
      "标志不能有三个或更多",
      "Action 存入 AsyncStorage",
      "转换是集中在一个纯函数中的、类似状态机的显式规则，减少了不可能的标志组合"
    ],
    "correctIndex": 3,
    "explanation": "Reducer 把允许的转换集中起来，使无效组合（如由游离标志同时造成的加载与错误）无法表示。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "每次按键都做一次重过滤时，useDeferredValue 有什么帮助？",
    "options": [
      "它持久化存储查询",
      "它免除了记忆化的需求",
      "它把过滤移到原生代码",
      "它让紧急输入立即渲染，而昂贵的列表滞后于延迟值"
    ],
    "correctIndex": 3,
    "explanation": "延迟副本在紧急路径之外更新，使 TextInput 保持响应，而 React 在追上时再重新渲染列表。",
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
    "question": "自定义钩子要成为钩子（而非普通函数），必须遵守什么契约？",
    "options": [
      "它必须返回 JSX",
      "它必须接受 props",
      "它必须使用 useState",
      "它必须在顶层无条件只调用钩子，并且命名为 useX"
    ],
    "correctIndex": 3,
    "explanation": "自定义钩子之所以是钩子，是因为它遵循 Hooks 规则和命名；lint 和 React 的分发器强制无条件顶层调用模式。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "为什么渲染期间读取 ref.current 即使它持有值也可能出错？",
    "options": [
      "RN 渲染期间 ref 是空的",
      "Ref 只持有 DOM 节点",
      "TypeScript 法则要求用副作用读取 ref",
      "渲染可能被并发丢弃/重复，渲染期间的 ref 写入依赖顺序"
    ],
    "correctIndex": 3,
    "explanation": "并发渲染可能丢弃渲染，因此渲染期间带副作用的 ref 变更/读取会让输出依赖可能永远不会提交的工作。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "（支持的地方）TextInput 的 inputMode 在 keyboardType 之外增加了什么？",
    "options": [
      "它设置占位符颜色",
      "它禁用自动更正",
      "它向平台键盘/自动填充提示语义输入类型，而不只是原始按键布局",
      "它提交表单"
    ],
    "correctIndex": 2,
    "explanation": "keyboardType 选按键；inputMode/textContentType 一起给出平台意图（邮箱、数字、搜索），还会驱动自动填充和附件操作提示。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "为什么除了 onChangeText 之外还要在提交时校验表单字段？",
    "options": [
      "onChangeText 从不触发校验",
      "提交校验替代受控状态",
      "RN 不支持 onChangeText 校验",
      "变更时检查可能过早（输入中途）且可被绕过；提交是使用数据前的权威关卡"
    ],
    "correctIndex": 3,
    "explanation": "实时提示改善体验，但只有提交时校验能看到完整值，并一致覆盖编程式/粘贴输入路径。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "（支持的地方）TextInput 的 contextMenuHidden / menuItems 类属性控制什么？",
    "options": [
      "长按剪切/复制/选择菜单是否出现，以及其包含哪些项",
      "键盘高度",
      "占位文本",
      "返回键标签"
    ],
    "correctIndex": 0,
    "explanation": "平台编辑菜单可以按字段隐藏或自定义，例如在代码字段移除粘贴，而不影响值处理。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "为什么非受控 TextInput（有 defaultValue、没有 onChangeText 同步）会使多字段提交复杂化？",
    "options": [
      "它无法提交",
      "非受控输入会失去焦点",
      "父级必须通过 ref/onSubmitEditing 读取值，而非状态，使真实来源分散",
      "它们忽略 keyboardType"
    ],
    "correctIndex": 2,
    "explanation": "没有受控状态时，值只存在于原生字段中，因此收集/校验许多字段需要 ref 接线，而不是一个状态对象搞定。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "hooks"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "表单中的 TextInput onFocus/onBlur 能实现什么？",
    "options": [
      "追踪已触摸字段，只在交互后显示/隐藏错误",
      "自动提交表单",
      "滚动收起键盘",
      "否则无法逐字段动态设置 keyboardType"
    ],
    "correctIndex": 0,
    "explanation": "聚焦/失焦追踪实现已触摸状态体验（用户还没离开字段时不跳出来报错），还有进度指示。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "为什么一次性验证码字段要传 autoComplete/textContentType？",
    "options": [
      "为了给数字加样式",
      "使 iOS/Android 提供 SMS 验证码自动填充到该字段",
      "为了启用 secureTextEntry",
      "为了禁用自动更正"
    ],
    "correctIndex": 1,
    "explanation": "声明一次性验证码意图后，操作系统会把收到的验证码作为建议弹出，免去手动抄写的错误。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "placeholderTextColor 控制了 placeholder 没有控制的什么？",
    "options": [
      "提示字符串内容",
      "输入后文本的颜色",
      "选中时的颜色",
      "仅字段为空时提示文本的颜色"
    ],
    "correctIndex": 3,
    "explanation": "placeholder 提供字符串；placeholderTextColor 独立于已输入文本颜色，为空状态提示着色。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "为什么把每次按键的整个表单都存入 AsyncStorage 通常是错的？",
    "options": [
      "AsyncStorage 不能存字符串",
      "它是每击键一次异步磁盘 I/O，还会泄漏用户从未提交的草稿；应改为失焦/提交时持久化",
      "状态不能保存表单数据",
      "键盘会自动写入那里"
    ],
    "correctIndex": 1,
    "explanation": "每击键持久化浪费 I/O，还保存了被放弃/不好的草稿；应防抖，或在有意义的边界持久化。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "storage"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "文本超出高度时，多行 TextInput 内部滚动需要什么？",
    "options": [
      "当高度有界时，它在其边界内滚动（暂不考虑 scrollEnabled）",
      "它从不滚动，而是把屏幕撑大",
      "必须提供 onScroll",
      "它总是需要 ScrollView 父级"
    ],
    "correctIndex": 0,
    "explanation": "高度有界的多行字段会在内部滚动内容；无限增长发生在父级在外层滚动器中允许它按内容定尺寸时。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "为什么在表单请求进行中要禁用提交按钮？",
    "options": [
      "防止异步调用完成期间双击造成重复提交",
      "防止样式闪烁",
      "因为 onSubmitEditing 不可能触发两次",
      "为了满足 TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "移动端点按很便宜而网络很慢；没有进行中保护，同一订单/付款可能被发送两次。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "networking"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Pressable 的 onPressRetainOffset 做什么？",
    "options": [
      "在布局后保留元素的偏移",
      "当手指在偏移内滑出命中边界时保留按压的视觉状态，使 onPress 保持有效",
      "阻止长按",
      "按固定时长延迟 onPress"
    ],
    "correctIndex": 1,
    "explanation": "小幅位置容忍使手指略微漂移出边界时按压仍有效，与原生按钮的宽容一致。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "为什么父级 View 上的 onResponderGrant 默认仍让子组件收到触摸？",
    "options": [
      "捕获/冒泡协商决定：默认情况下子组件在冒泡阶段先得到机会，除非捕获声明",
      "响应者事件广播给所有组件",
      "子组件总是在仅限 Android 上获胜",
      "Grant 只用于 PanResponder"
    ],
    "correctIndex": 0,
    "explanation": "响应者系统协商捕获（根到叶）再到目标/冒泡；父级的 grant 不会自动阻止声明该触摸的子组件。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "onStartShouldSetResponderCapture 拦截了什么？",
    "options": [
      "在捕获阶段向下传到子组件之前拦截触摸",
      "在滚动事件到达子组件前拦截它们",
      "只拦截长按",
      "键盘事件"
    ],
    "correctIndex": 0,
    "explanation": "捕获阶段钩子先从祖先运行，使容器能在子组件看到触摸之前认领该手势（例如抽屉边缘）。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "即使图标很小，为什么 Pressable 也需要最小触控目标？",
    "options": [
      "RN 运行时强制 44pt，否则抛错",
      "运动精度和平台指导下，小于约 44pt 的目标易误触；hitSlop 或内边距扩大可点区域",
      "小目标会破坏 FlatList 的回收",
      "Pressable 会自动放大小图标"
    ],
    "correctIndex": 1,
    "explanation": "视觉尺寸和命中尺寸可分离：内边距/hitSlop 在不放大字形的情况下把触控区域增大为可用目标。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "PanResponder 中的 gestureState.numberActiveTouches 报告什么？",
    "options": [
      "此手势当前活动的触摸数（用于捏合/多点逻辑）",
      "应用中的手势总数",
      "滚动速度",
      "该视图的子组件数"
    ],
    "correctIndex": 0,
    "explanation": "活动触摸数区分单指平移与双指捏合的开始，不过健壮的多点触控通常需要手势库。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "没有显式处理时，为什么同时发生的手势（滚动列表的同时按下某行）会冲突？",
    "options": [
      "行按压和列表滚动争夺响应者；delayPressIn/协商决定谁胜出",
      "RN 每个屏幕永远只允许一个手势",
      "ScrollView 会取消所有子触摸",
      "Pressable 在挂载期间禁用滚动"
    ],
    "correctIndex": 0,
    "explanation": "一次触摸只能有一种响应结果；刻意延迟或请求响应者终止可解决按压与滚动的争用。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "子组件的 onResponderTerminationRequest 沟通了什么？",
    "options": [
      "它终止了应用",
      "它与 onRelease 相同",
      "它只在鼠标事件上触发",
      "请求由父级终止（例如 ScrollView 接管），允许时返回 false 拒绝"
    ],
    "correctIndex": 3,
    "explanation": "祖先可以要求当前响应者让出触摸（滚动接管拖动）；响应者可以拒绝，从而塑造嵌套手势行为。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Pressable 的 delayPressOut 扮演什么角色？",
    "options": [
      "延迟滚动事件",
      "延迟按压视觉释放回调，给反馈留出在导航前的时间",
      "阻止 onLongPress",
      "随时间增加 hitSlop"
    ],
    "correctIndex": 1,
    "explanation": "delayPressOut 会短暂保持按压状态/回调，使快速点按在屏幕切换前仍能闪一下反馈。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "为什么不透明的覆盖层 View 即使没有处理器也会阻挡下方元素的触摸？",
    "options": [
      "它们总是在窗口顺序最上面",
      "当 pointerEvents 为 auto 时它们参与命中测试并认领触摸",
      "RN 全局阻止所有被覆盖的元素",
      "只有 Modal 阻挡触摸"
    ],
    "correctIndex": 1,
    "explanation": "命中测试从最顶层的 auto 视图开始；覆盖容器即使没有 onPress 也会认领触摸，起盾牌作用。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "手势层面上，accessibilityRole='button' 对自定义 Pressable 提出了什么要求？",
    "options": [
      "对触控尺寸没有要求",
      "它禁用 hitSlop",
      "它强制 android_ripple",
      "它播报按钮语义，因此它必须真的像按钮一样可通过触摸/辅助激活操作"
    ],
    "correctIndex": 3,
    "explanation": "角色是对辅助技术的承诺；标着按钮却无法激活（或太小）的视图会误导开关/语音用户。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Animated.event 通常从手势处理器提取什么？",
    "options": [
      "导航参数",
      "网络响应",
      "gestureState.dx/dy 之类值，映射到 Animated 值上",
      "StyleSheet 定义"
    ],
    "correctIndex": 2,
    "explanation": "Animated.event(touchHandler, {useNativeDriver}) 把原生手势字段直接绑到 Animated.ValueXY，使拖动无需在每次移动时 setState。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "为什么滑动抽屉更偏好动画 transform: translateX 而非 left？",
    "options": [
      "transform 可运行在原生驱动/合成器上，而布局属性每帧强制重新测量和重排",
      "left 不受支持",
      "translateX 可序列化",
      "left 会触发导航"
    ],
    "correctIndex": 0,
    "explanation": "布局属性每帧使 Yoga 布局失效；transform 只移动已渲染图层，更廉价且不卡顿，尤其配合 useNativeDriver 时。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Animated.spring 中的弹性和张力（bounciness/tension）控制什么？",
    "options": [
      "决定过冲和稳定速度的弹簧刚度/阻尼手感",
      "以毫秒计的直接时长",
      "插值的输出范围",
      "循环次数"
    ],
    "correctIndex": 0,
    "explanation": "弹簧物理参数决定过冲和稳定过程；时长由它们自然产生，与 timing 的显式时长不同。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "动画进行中 Animated.Value.stopAnimation() 做什么？",
    "options": [
      "它跳转到 toValue",
      "它把值冻结在当前位置并停止正在运行的动画",
      "它从零重新开始",
      "它自动移除所有监听器"
    ],
    "correctIndex": 1,
    "explanation": "停止使进度停在当前值处，使可中断手势能从当前视觉位置接管。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "inputRange [0, 0.5, 1] 到 [0, 100, 50] 的内插在 0.75 处如何表现？",
    "options": [
      "它钳制到 50",
      "它在 100 与 50 之间分段内插，得到 75",
      "多停点范围会抛错",
      "它总是返回输出的平均值"
    ],
    "correctIndex": 1,
    "explanation": "多停点内插在相邻停点之间是分段线性的，因此 0.75 位于 0.5 与 1.0 输出的正中间。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "移除 Animated 监听器（removeListener/removeAllListeners）防止了什么？",
    "options": [
      "导航更新",
      "布局",
      "卸载后或重新赋值后仍触发的过期回调（泄漏/双重更新）",
      "样式解析"
    ],
    "correctIndex": 2,
    "explanation": "监听器会在值变化时持续触发；不移除会造成泄漏，并可能对已卸载组件 setState，因此要在副作用中清理。",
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
    "question": "在旧式设置中，为什么要在 Android 上启用 LayoutAnimation（UIManager.setLayoutAnimationEnabledExperimental）？",
    "options": [
      "它是一个无操作标志",
      "Android 需要实验性选择加入，布局动画才能运行",
      "它启用弹簧",
      "useNativeDriver 需要它"
    ],
    "correctIndex": 1,
    "explanation": "历史上 Android 用实验性 UIManager 标志门控 LayoutAnimation；没有它，configureNext 在那里静默无事。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "platform-specific"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "reduceMotion / 无障碍减少动态处理要求动画做到什么？",
    "options": [
      "什么都不需要，RN 忽略系统设置",
      "禁用所有状态变化",
      "尊重减少动态偏好，缩短或禁用非必要的运动",
      "只影响网页"
    ],
    "correctIndex": 2,
    "explanation": "对前庭敏感用户，需要保留必要过渡但减少大幅滑动/视差；检查平台减少动态状态可避免晕动症。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Animated.divide 和派生值（add/multiply）相比手动监听器有什么好处？",
    "options": [
      "线程优先级",
      "原生模块调用",
      "声明式的派生 Animated 节点无需 setState 搅动即可更新",
      "AsyncStorage 持久化"
    ],
    "correctIndex": 2,
    "explanation": "派生节点在动画图中组合值，使依赖的 transform 以动画速度更新，无需 JS 重新渲染。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "为什么列表滚动繁忙时，JS 驱动（非原生驱动）动画会卡顿？",
    "options": [
      "Animated 值只存在原生层",
      "弹簧需要 JS",
      "每帧都要经桥回到 JS 线程，与滚动/渲染工作争夺",
      "原生驱动不能动画不透明度"
    ],
    "correctIndex": 2,
    "explanation": "没有 useNativeDriver 时，每帧都在 JS 计算并经桥传送，与列表工作争用并丢帧。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "为什么 React Native 中 fetch 对 HTTP 404 响应是 resolve 而非 reject？",
    "options": [
      "RN fetch 把 404 当作成功",
      "404 会被平台转换成 200",
      "填充代码吞掉了错误",
      "fetch 只在网络失败时 reject；HTTP 状态必须通过 response.ok/status 检查"
    ],
    "correctIndex": 3,
    "explanation": "Fetch 语义把传输失败（reject）与 HTTP 失败（已 resolve 的响应，ok=false）分开，因此状态处理是必须的。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "如果响应正文为空（如 204 No Content），response.json() 做什么？",
    "options": [
      "返回 null",
      "因为没有 JSON 文本可解析而 reject/抛解析错误",
      "自动返回空对象",
      "无限等待更多字节"
    ],
    "correctIndex": 1,
    "explanation": "204 响应没有正文，因此 json() 解析会失败；代码必须在解析前按状态/内容长度分支。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "为什么除了 AbortController 信号接线外还需要超时？",
    "options": [
      "AbortController 不能取消 fetch",
      "信号只在调用方中止时才中止；仍需定时器来设定截止",
      "超时可加速 DNS",
      "RN 中 fetch 没有默认超时，挂起的请求会阻塞 UI 流程"
    ],
    "correctIndex": 3,
    "explanation": "这是两个不同的修复：信号给出取消能力，定时器（AbortSignal.timeout 或手动 setTimeout+abort）给出何时放弃的策略。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "React Native fetch 中的 credentials/include 或 cookie 处理取决于什么？",
    "options": [
      "Metro 打包器设置",
      "StyleSheet",
      "平台 cookie 存储和显式的 credentials 模式；RN 不自动共享浏览器 cookie 行为",
      "NavigationContainer"
    ],
    "correctIndex": 2,
    "explanation": "移动端 fetch 的 cookie 行为是平台特定的，需通过 credentials 选择加入；假设网页会话 cookie 自动生效会导致神秘的 401。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "platform-specific"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "为什么查询字符串应该用 URLSearchParams/encodeURIComponent 构建，而不是拼接？",
    "options": [
      "拼接不受支持",
      "服务器拒绝加号",
      "RN fetch 会剥掉查询字符串",
      "包含 &, = 或空格的用户值未经编码会破坏参数边界"
    ],
    "correctIndex": 3,
    "explanation": "编码保证每个值对应一个逻辑参数；生拼接会让 'a& administered=true' 之类值拆分或伪造参数。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "服务器后来拒绝了变更时，乐观更新有什么风险？",
    "options": [
      "无风险，UI 已经正确了",
      "它禁用 fetch",
      "它需要 WebSocket",
      "客户端展示未确认数据，失败时必须回滚/协调，包括依赖缓存"
    ],
    "correctIndex": 3,
    "explanation": "乐观更新以协调复杂度换取延迟：失败必须撤销本地变更及其派生的所有记录。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "为什么自动重试只应针对幂等请求（GET/PUT/DELETE 语义）？",
    "options": [
      "POST 技术上无法重试",
      "在模糊失败后重试非幂等 POST 可能产生重复扣款/订单",
      "服务器阻止重试",
      "RN fetch 禁止 POST 重试"
    ],
    "correctIndex": 1,
    "explanation": "如果第一个 POST 其实落地了只是响应丢了，盲重试会创建第二条记录；幂等操作可安全重复。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Authorization: Bearer 请求头要求客户端保护什么？",
    "options": [
      "只保护请求头名称",
      "令牌本身：安全存储（不是 AsyncStorage/明文日志），且永不提交",
      "服务器 URL",
      "Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "Bearer 令牌就是凭证；明文存储或记录会泄漏账户访问，因此需要安全存储和脱敏日志。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "为什么优先用中央 API 客户端，而不是每个屏幕都写 fetch 样板代码？",
    "options": [
      "逐屏幕 fetch 被禁止",
      "它增加了导航",
      "它免除了状态检查",
      "集中管理请求头、基准 URL、重试、超时和错误映射，使各屏幕行为一致"
    ],
    "correctIndex": 3,
    "explanation": "单个客户端统一强制鉴权注入、401 刷新、日志策略和错误结构，而不是每个屏幕各自漂移。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "带 refresh-token 流程的 401 要求客户端在重试前做什么？",
    "options": [
      "什么都不做，立即无限重试",
      "清空 AsyncStorage",
      "用刷新令牌交换一次（去重）、更新已存的访问令牌，再将原请求重试一次",
      "重启应用"
    ],
    "correctIndex": 2,
    "explanation": "协调的单飞刷新避免了许多请求同时 401 时刷新调用的踩踏和无限重试循环。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "AsyncStorage.flush()（在可用/遗留处）历史上与什么相关？",
    "options": [
      "把 RAM 缓存刷新到状态",
      "清除导航状态",
      "清空 JS 包",
      "确保排队的写入在继续之前已持久化到磁盘"
    ],
    "correctIndex": 3,
    "explanation": "写入曾通过原生批次排队；flush 强制定序保证持久；这提醒人们应把 setItem 的 promise 当作现代完成信号，而不是假设瞬间落盘。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "为什么要给 AsyncStorage 键加命名空间（如 'user:prefs:theme'）？",
    "options": [
      "键有全局长度限制，需要前缀",
      "原生代码要求冒号",
      "它对键进行加密",
      "命名空间可防止共享同一平面存储的功能/库之间冲突，并支持按范围清除"
    ],
    "correctIndex": 3,
    "explanation": "AsyncStorage 是整个应用（及库）共用的一个平面字符串映射；前缀可避免库的 'session' 与你的冲突，并让退出登录能清除一个子树。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "应用卸载/重装时 AsyncStorage 数据怎样？",
    "options": [
      "它随应用沙盒一起在卸载时删除",
      "它迁移到新安装",
      "它上传到服务器",
      "只有 iOS 删除它"
    ],
    "correctIndex": 0,
    "explanation": "本地存储存在于应用沙盒中，因此卸载即删；必须活过重装的东西需要服务器账户，而不是设备存储。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "platform-specific"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "为什么键数非常多时 AsyncStorage 读取可能缓慢？",
    "options": [
      "它复制到云端",
      "键会哈希到磁盘扇区",
      "getAllKeys/multiGet 会加载并桥接大型字符串映射；它是为小型键值数据设计的，不是数据库",
      "JS 字符串压缩很差"
    ],
    "correctIndex": 2,
    "explanation": "平面字符串存储按整键读取，量大时就退化；结构化、可查询的持久化应使用数据库（如 SQLite/Watermelon 风格）。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "AsyncStorage 在多个键之间不提供什么事务保障？",
    "options": [
      "单个 setItem 在其 promise resolve 后的持久性",
      "字符串返回值类型",
      "跨重启持久化",
      "如果应用在 multiSet 组写入中途退出，原子性的全有全无提交"
    ],
    "correctIndex": 3,
    "explanation": "multiSet 减少调用次数但不是事务；批次中途崩溃会留下新旧值的混合，因此多键不变量需要版本化或真正的数据库。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "为什么要在持久化的 JSON 块中存模式/版本字段？",
    "options": [
      "为了加密",
      "为了压缩",
      "为了让 getAllKeys 能工作",
      "使读取时能在应用更新后把旧结构向前迁移，而不是因意外结构崩溃"
    ],
    "correctIndex": 3,
    "explanation": "持久化数据活得比代码版本更长；版本字段让启动代码能安全地升级/迁移旧结构或抛弃它。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "removeItem 与把键留为 null/'null' 有什么区别？",
    "options": [
      "没有区别",
      "removeItem 删除该键使 getItem 解析为 null 表示缺失；存入的 'null' 字符串读回为那四个字符",
      "removeItem 清除所有键",
      "存入的 'null' 会自动解析回 null"
    ],
    "correctIndex": 1,
    "explanation": "缺失和字面字符串在键迭代和解析上不同；使用 removeItem 能让 getAllKeys 和存在性检查诚实。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "为什么敏感令牌必须用安全存储（Keychain/Keystore），而不是 AsyncStorage？",
    "options": [
      "AsyncStorage 的秘密上限是 1MB",
      "AsyncStorage 在设备上可被任何人读取，且明文备份",
      "安全存储更快",
      "AsyncStorage 不能存超过 64 字符的令牌"
    ],
    "correctIndex": 1,
    "explanation": "AsyncStorage 内容是应用沙盒中的明文文件（还可能进入备份/调试转储）；平台密钥库用系统保护加密静态秘密。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "更新后已存 JSON 能解析但结构错误时应该怎么做？",
    "options": [
      "在生产环境崩溃以暴露该缺陷",
      "校验结构，回退到默认值/迁移，并覆盖坏值",
      "重新字符串化后继续",
      "把它发到服务器"
    ],
    "correctIndex": 1,
    "explanation": "在存储边界校验结构把损坏/版本偏差限制在默认值回退里，而不是让 undefined 字段传入渲染。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "为什么相关写入应用 multiSet 批处理，而不是循环中顺序 await setItem？",
    "options": [
      "setItem 禁止循环",
      "它压缩值",
      "它使键排序",
      "一次批处理原生调用减少桥往返，也减小崩溃留下半更新组的窗口"
    ],
    "correctIndex": 3,
    "explanation": "批处理减少每键的异步开销，并缩小（但不消除）退出/登录时持久化首选项组的部分写入窗口。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "特定系统键和 default 都不存在时，Platform.select 返回什么？",
    "options": [
      "对象中定义的第一个值",
      "undefined",
      "一个空的 View",
      "它仅在开发中抛错"
    ],
    "correctIndex": 1,
    "explanation": "select 依次尝试系统键、然后 native/default，否则返回 undefined；消费结果的代码必须处理缺失或提供默认值。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "在 Metro 网页解析下，'.web.js' 扩展名针对什么？",
    "options": [
      "仅 iOS Safari",
      "仅 Android WebView",
      "网页打包，网页目标下先于通用/原生回退被选中",
      "什么都不针对，它被忽略"
    ],
    "correctIndex": 2,
    "explanation": "Metro 的平台扩展（ios/android/web/native）使一次 import 按目标解析；网页构建优先 .web.js 变体。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "为什么样式值更偏好 Platform.select，而不是到处写 Platform.OS 三元？",
    "options": [
      "三元不能用于样式",
      "select 在原生层运行",
      "三元会破坏 StyleSheet.create",
      "select 把按系统取值集中在一个带类型的映射里，减少重复分支和拼写错误"
    ],
    "correctIndex": 3,
    "explanation": "单个 select 映射把所有平台值一起声明，缺失的平台和默认值一眼可审计。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "在 Android 上，Dimensions.get('window') 相比 'screen' 排除了什么？",
    "options": [
      "什么都没排除，各处都一样",
      "window 只排除刘海",
      "window 是应用可用区域；screen 包含状态栏/导航栏等系统栏",
      "screen 是物理像素"
    ],
    "correctIndex": 2,
    "explanation": "在 Android 上 'screen' 是整个显示器，'window' 是应用窗口区域；按 screen 给覆盖层定尺寸可能溢出到系统栏之下。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "PixelRatio.roundToNearestPixel 做什么？",
    "options": [
      "乘以 scale 把 dp 换为 px",
      "吸附滚动位置",
      "把 dp 值取整到物理像素边界，使细线清晰",
      "把字号取整为整数"
    ],
    "correctIndex": 2,
    "explanation": "把尺寸（尤其细线/边框）吸附到物理像素可避免在高密度显示器上出现半像素模糊渲染。",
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
    "question": "为什么 I18nManager.allowRTL/forceRTL 需要重启应用才生效？",
    "options": [
      "它是 Metro 设置",
      "RTL 只在启动时加载的阿拉伯语区域设置中适用",
      "布局方向在启动时已烤入原生视图层级；翻转需重新启动以重建",
      "它在下一次渲染时自动更新"
    ],
    "correctIndex": 2,
    "explanation": "原生布局方向在层级创建时确定，因此运行时切换 RTL 在重启前不会镜像已有视图。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Android 上 StatusBar.setHidden / translucent 属性互相作用控制了什么？",
    "options": [
      "内容是否绘制在半透明状态栏下，以及其内边距处理",
      "应用图标的可见性",
      "键盘类型",
      "省电模式"
    ],
    "correctIndex": 0,
    "explanation": "半透明栏让内容延伸到其后方，把顶部内边距的责任（SafeAreaView）转给了应用。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "为什么逻辑看起来相同时也要在两个系统上测试平台特定文件？",
    "options": [
      "Metro 只在文件名大小写上不同",
      "TypeScript 要求测两个",
      "跨平台不存在缺陷",
      "默认回退、手势仲裁和原生渲染有细微差异，只测 iOS 会漏掉 Android 行为"
    ],
    "correctIndex": 3,
    "explanation": "扩展名解析、阴影与 elevation、触控常量都按系统有所差异；共享 JS 隐藏了不同的原生结果，直到被实际运行。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "debugging"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "useColorScheme 返回什么，为什么要订阅而不是读一次？",
    "options": [
      "安装时固定的字符串",
      "当前的浅色/深色方案，系统设置改变时更新，前提是组件据此重新渲染",
      "Android 上只能是 'dark'",
      "app.json 里选择的应用主题"
    ],
    "correctIndex": 1,
    "explanation": "该钩子订阅 Appearance 变化，因此颜色由此派生时，主题样式无需重启就跟随系统切换。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": ".native.js 是 Metro 解析的哪一级回退？",
    "options": [
      "没有系统特定文件时供 iOS 和 Android 共用，排在普通 .js 回退链之前（按解析器规则）",
      "仅供网页",
      "供桌面 Electron",
      "仅供电视平台"
    ],
    "correctIndex": 0,
    "explanation": ".native.js 是手机/平板共享的原生代码；Metro 先试平台特定文件，再试 .native.js，然后是普通 .js。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Fabric 组件的 props 规范（codegen）定义了什么？",
    "options": [
      "原生组件接受的带类型 props/事件，在两侧生成胶水代码",
      "JS 导航路由",
      "AsyncStorage 键",
      "Metro 解析器规则"
    ],
    "correctIndex": 0,
    "explanation": "规范是 codegen 编译为 JS 与原生（C++/平台）接口的契约，因此 props 类型无法在两层之间漂移。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "为什么 JSI 消除了把每个 TurboModule 调用都经桥队列序列化的必要？",
    "options": [
      "它压缩 JSON",
      "它把调用存入 AsyncStorage",
      "它使用 WebSocket",
      "JSI 的值/宿主对象让 JS 与 C++ 共享引用并在进程内直接调用"
    ],
    "correctIndex": 3,
    "explanation": "进程内直接调用避免了复制/序列化/入队开销，而这些开销使遗留桥调用变成异步且受延迟限制。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "构建时 codegen 校验在 TurboModule 规范中能发现什么？",
    "options": [
      "慢网络",
      "缺失图片",
      "样式拼写错误",
      "声明的规范与原生实现签名之间的类型不匹配"
    ],
    "correctIndex": 3,
    "explanation": "因为两侧都由同一规范生成，原生方法签名错误时编译会失败，而不是在运行时静默失败。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "同步 TurboModule 方法可以做到异步桥模块做不到的是什么？",
    "options": [
      "在 JS 线程写文件",
      "导航屏幕",
      "按引用返回对象，并短暂阻塞 JS 来完成真正廉价的工作",
      "替代 StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "同步 JSI 调用立即返回值，只适合快速操作；重工作仍必须异步，以避免冻结 JS 线程。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "迁移期间 Fabric 组件为什么要与遗留视图管理器互操作？",
    "options": [
      "为了避免 codegen",
      "在树的部分仍是旧架构时提供向后兼容的渲染",
      "为了启用 JSON 解析",
      "为了使用 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "互操作层让新 Fabric 屏幕可以嵌入/承载遗留组件（反之亦然），使应用增量迁移而不是一次性大改。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "TurboModuleRegistry.getEnforcing 比 get 的不同之处在哪里？",
    "options": [
      "模块未注册时抛不变量错误，在启动时快速失败",
      "它在缺失时创建该模块",
      "它返回缓存的 null",
      "它从 AsyncStorage 加载"
    ],
    "correctIndex": 0,
    "explanation": "enforcing 变体把静默 undefined 变为带清晰消息的早期崩溃，开发时对链接错误的模块更可取。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "为什么原生模块事件订阅必须在 JS 侧移除（addListener/removeListeners）？",
    "options": [
      "没移除的监听器会泄漏并向已卸载屏幕触发，和其他副作用清理一样",
      "订阅 API 存在不用时原生模块就不会发事件了",
      "只有 TypeScript 要求",
      "监听器会在导航时自动移除"
    ],
    "correctIndex": 0,
    "explanation": "原生发射器持有 JS 回调；不移除它们会积累并向已死组件投递事件，因此清理与 useEffect 拆卸一样。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "hooks"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Fabric 事件的 nativeEvent 载荷包含什么？",
    "options": [
      "整个导航状态",
      "AsyncStorage 内容",
      "一个 Promise",
      "该事件在规范中声明的平台事件细节（如文本、坐标）"
    ],
    "correctIndex": 3,
    "explanation": "事件携带规范定义的、镜像原生事件数据的载荷，并带有类型，使处理器读取文本/位置时无需猜测转换。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "为什么为一个琐碎的同步计算写 TurboModule 往往是个坏味道？",
    "options": [
      "桥/JSI 跨界成本和线程顾虑通常超过在 JS 做廉价工作；原生用于平台能力",
      "TurboModule 不能做数学",
      "数学必须留在 StyleSheet 里",
      "同步模块被禁止"
    ],
    "correctIndex": 0,
    "explanation": "原生模块的价值在于硬件/系统 API 和重原生工作；JS 可算的琐碎逻辑只增加了链接和线程风险，无收益。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "在应用层启用新架构对库作者改变了什么？",
    "options": [
      "库永远不需要 codegen 了",
      "只需改 app.json",
      "JSX 语法改变了",
      "库必须提供符合规范/codegen 的实现或互操作垫片，才能在 Fabric/TurboModules 下工作"
    ],
    "correctIndex": 3,
    "explanation": "新渲染器/模块系统期望规范驱动的实现；仅遗留的库需要互操作或更新，这正是启用后链接失败浮现的原因。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "expo-and-tooling"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "为什么在低端设备 release 构建上的性能剖析比开发数字更重要？",
    "options": [
      "开发构建更快，所以低估问题",
      "release 构建不会卡顿",
      "开发开销（红盒子、Fast Refresh、未压缩 JS）扭曲时序；弱硬件上的发货构建才是真正的预算",
      "低端设备跳过 Hermes"
    ],
    "correctIndex": 2,
    "explanation": "开发工具增加可观开销并改变优化，因此只有在代表性硬件上做 release 剖析才能预测用户感知的帧时。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "卡顿滚动中，JS 线程承担什么责任份额？",
    "options": [
      "只承担网络获取",
      "存储图片",
      "系统调度",
      "渲染列表、处理事件并运行非原生驱动的动画，一起争夺帧预算"
    ],
    "correctIndex": 3,
    "explanation": "帧是协作产生的：JS 工作超支时，即使原生侧空闲，动画和与滚动关联的更新也会丢帧。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "为什么渲染前下采样过大的图片有助于滚动性能？",
    "options": [
      "把 4000px 位图解码成 100dp 行在滑动时每单元格浪费 CPU/内存带宽",
      "它改变色深",
      "小图片跳过缓存",
      "列表无法处理大图片"
    ],
    "correctIndex": 0,
    "explanation": "解码和缩放成本随源像素增长；接近显示尺寸的缩略图解码快，能让更多单元格常驻。",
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
    "question": "React.memo 不能防范什么？",
    "options": [
      "一般性的 prop 变化",
      "Context 变化和父级驱动的子元素更新（新元素身份）仍会重新渲染被记忆化的子树",
      "组件自身内部的状态变化",
      "什么都防，memo 阻止所有渲染"
    ],
    "correctIndex": 1,
    "explanation": "memo 只在 props 浅相等时跳出；上下文传播和新的子元素会绕过它，所以它不是全面冻结。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "state-and-props"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "为什么在滚动中先测量（onLayout）再设置状态有抖动风险？",
    "options": [
      "onLayout 在原生线程上",
      "滚动时不能设置状态",
      "测量->setState->布局->测量循环消耗帧预算，并可能在每次滚动 tick 级联整棵树",
      "测量结果总是过期的"
    ],
    "correctIndex": 2,
    "explanation": "滚动处理器中的同步测量/setState 循环垄断帧；应优先原生驱动值，或节流/ref 读取。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "减少桥流量（更少、更大的原生调用）改善了什么？",
    "options": [
      "类型安全",
      "延迟和线程争用，因为每次序列化跨界都消耗 JS 线程时间",
      "导航动画",
      "图像对比度"
    ],
    "correctIndex": 1,
    "explanation": "每条桥消息都是受限线程上的序列化工作；批处理原生调用（新架构/JSI）或减少调用直接释放帧预算。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "native-modules"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "为什么应避免在点按/导航路径上 JSON.parse 兆字节响应？",
    "options": [
      "解析在原生层完成",
      "同步解析会阻塞 JS 线程整段解析时长，冻结触摸和转场",
      "解析后数据无法列示",
      "它需要 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "大同步解析是经典的 ANR/卡顿源；应分块、推迟到导航后，或把解析移到关键路径之外。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "networking"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "inline-requires Metro 优化改变了模块加载的什么？",
    "options": [
      "它内联所有 CSS",
      "它把大多数 require() 执行推迟到真正使用时，减少冷启动模块求值",
      "它移除包",
      "它强制急切加载"
    ],
    "correctIndex": 1,
    "explanation": "懒 require 执行意味着启动时不会预先求值每个传递导入的模块，可测地改善可交互时间。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "为什么稳定的 keyExtractor 除正确性外还能改善感知列表性能？",
    "options": [
      "稳定的身份使 FlatList 复用单元格，并在数据更新时跳过未变行的重新测量",
      "键会压缩数据",
      "键启用原生驱动",
      "它禁用 windowSize"
    ],
    "correctIndex": 0,
    "explanation": "单元格回收和记忆化都以身份稳定为前提；不稳定的键会逼出重新挂载/重新测量搅动，与渲染缓慢无异。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "release 构建中原因不明的卡顿第一诊断步骤是什么？",
    "options": [
      "重写这个屏幕",
      "在设备上用官方性能工具剖析（JS 线程、帧），先定位长任务再盲目优化",
      "增大 windowSize",
      "如果还没启用就启用 Hermes"
    ],
    "correctIndex": 1,
    "explanation": "测量能区分 JS 阻塞、原生渲染和图片解码原因；猜测式修复常常打错线程。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "黄盒子/LogBox 警告计数告诉开发者什么？",
    "options": [
      "某警告触发了多少次，折叠重复项使渲染循环警告以增长的计数可见",
      "受影响的用户数",
      "电池用量",
      "包体积"
    ],
    "correctIndex": 0,
    "explanation": "LogBox 聚合相同警告；计数上升表明代码在逐渲染执行（如行内的警告），而不是只执行一次。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Fast Refresh 为什么会掩盖只在冷启动出现的 state 缺陷？",
    "options": [
      "它禁用了错误",
      "它运行生产代码",
      "它跨编辑保留状态，所以初始化缺陷（坏种子状态、挂载时缺失副作用）在重新加载前被隐藏",
      "它清除 AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "状态保留是跳过挂载初始化的开发便利；需要完整重新加载才能重现新用户行为。",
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
    "question": "React Native 中错误边界捕获不到什么？",
    "options": [
      "事件处理器、异步回调和边界自身的错误，它们正常传播",
      "子组件的渲染错误",
      "子组件内的导航错误",
      "嵌套屏幕中的错误"
    ],
    "correctIndex": 0,
    "explanation": "边界捕获其子树在 React 提交阶段的渲染/生命周期失败；命令式处理器和 promise 需要各自的 try/catch。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "为什么生产崩溃要上传 source map？",
    "options": [
      "为了缩小包",
      "为了在生产启用 Fast Refresh",
      "使压缩后的栈追踪映射回原始文件/行/函数以便分诊",
      "为了 OTA 更新"
    ],
    "correctIndex": 2,
    "explanation": "没有符号时，崩溃报告对各厂商都只是包第 1 行；source map 通常通过崩溃报告服务恢复可操作的定位。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "用 ignoreLogs 忽略 LogBox 警告实际做了什么？",
    "options": [
      "修复底层问题",
      "仅在开发中抑制匹配消息，隐藏症状而代码路径仍运行",
      "移除发出该警告的库",
      "作用于生产崩溃报告"
    ],
    "correctIndex": 1,
    "explanation": "ignoreLogs 过滤显示模式（脆弱的字符串子串）；它是降噪工具，过宽的模式会把真实警告也藏在它后面。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "在到处加日志前，为什么先检查组件树来定位过期值缺陷？",
    "options": [
      "日志不能显示值",
      "检查组件树能自动修复缺陷",
      "DevTools 中的 props/state/hooks 回放能显示到底哪次渲染带了过期值、源于何处",
      "日志改变时序到永远不能用"
    ],
    "correctIndex": 2,
    "explanation": "看到每个组件实际收到的 props，能精确定位过期源于父级状态、记忆化，还是闭包/依赖问题。",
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
    "question": "从开发菜单重新加载重置了什么，而 Fast Refresh 不重置？",
    "options": [
      "整个 JS 上下文：全局状态、模块单例和已进入的导航状态都回到初始",
      "什么都不重置",
      "原生代码",
      "已安装的包"
    ],
    "correctIndex": 0,
    "explanation": "重新加载从头重新执行包，重现 Fast Refresh 刻意保留的冷启动初始化。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "为什么应首先把仅生产环境崩溃（开发中正常）当作链接/打包怀疑对待？",
    "options": [
      "生产崩溃总是原生的",
      "开发与生产的差异是构建配置、压缩、__DEV__ 分支和原生链接，都只在 release 中浮现",
      "开发构建隐藏错误",
      "Hermes 会移除栈追踪"
    ],
    "correctIndex": 1,
    "explanation": "仅发布版故障通常源于死代码/__DEV__ 分歧、release 变体缺失原生链接，或对压缩敏感的代码。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "native-modules"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "除栈外，有用的原生崩溃报告还需要什么信息？",
    "options": [
      "只需要设备颜色",
      "用户的密码",
      "设备/系统、构建变体/架构、应用版本和复现步骤，因为单靠原生帧很少能识别 JS 触发点",
      "只需要包体积"
    ],
    "correctIndex": 2,
    "explanation": "原生崩溃需要环境上下文（ABI、系统、构建号）外加 JS 侧复现，才能把符号映射到功能路径。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "platform-specific"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "为什么要在读取边界用 try/catch 包住 AsyncStorage 的 JSON.parse？",
    "options": [
      "你写的字符串不可能解析失败",
      "JSON 解析是异步的",
      "损坏/残缺/迁移过的值必须降级为默认值，而不是让启动崩溃，因为存储活得比版本长",
      "原生层遇到坏 JSON 会崩溃"
    ],
    "correctIndex": 2,
    "explanation": "持久化字节可能被截断或来自旧模式；有保护的解析把损坏转成可恢复的回退路径。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "storage"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Expo 中的持续原生生成（CNG）是什么？",
    "options": [
      "原生的 ios/android 文件夹按需由配置生成，不提交手工编辑版本",
      "在 CI 中生成 JS 包",
      "持续部署到应用商店",
      "一种相机功能"
    ],
    "correctIndex": 0,
    "explanation": "CNG 把已提交的配置/插件视为真实来源，在构建时重新生成原生项目，防止手工原生编辑造成漂移。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "与商店重新构建相比，eas update（EAS Update）交付了什么？",
    "options": [
      "新的原生二进制",
      "新的应用图标",
      "Android 权限",
      "向同一原生运行时上已安装应用的空中 JS/资源更新"
    ],
    "correctIndex": 3,
    "explanation": "OTA 更新替换 JS 包/资源载荷，因此缺陷修复无需商店审核即可立即发布，但原生变化仍需要重新构建。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Expo 配置插件在 prebuild 期间做什么？",
    "options": [
      "运行开发服务器",
      "给应用签名",
      "托管图片",
      "用 JS 配置以编程式方式修改生成的原生项目（权限、清单、plist）"
    ],
    "correctIndex": 3,
    "explanation": "插件是对生成原生文件的可复现代码变换，替代那些会被 prebuild 擦掉的手工编辑。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "开发构建（expo-dev-client）相比 Expo Go 提供了什么？",
    "options": [
      "应用商店页面",
      "自动 OTA",
      "包含你的配置插件/库的自定义原生二进制，可连接 Metro 实现 Fast Refresh",
      "网页部署"
    ],
    "correctIndex": 2,
    "explanation": "开发构建嵌入任意原生代码，而 Expo Go 是固定运行时；开发客户端为超出 Expo Go 的应用恢复 Fast Refresh。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "为什么要锁定与 SDK 匹配的包版本（expo install），而不是用 npm 最新版？",
    "options": [
      "最新版总是坏的",
      "npm 仓库屏蔽 expo 包",
      "Expo SDK 发布兼容的原生/JS 配对；版本不匹配会导致原生链接和运行时偏差",
      "版本号只是装饰"
    ],
    "correctIndex": 2,
    "explanation": "每个 SDK 的原生二进制与 JS 都版本锁定；expo install 解析经过测试的组合，而不是任选最新发布。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "app.config.js 返回函数相比静态 app.json 能实现什么？",
    "options": [
      "什么都不行",
      "更快打包",
      "在构建/启动时计算的动态/环境相关配置（如按渠道的 API URL）",
      "在 JS 文件中生成的原生代码"
    ],
    "correctIndex": 2,
    "explanation": "函数配置可读取 process.env 和配置档，为不同环境生成不同清单，这是静态 JSON 文件无法表达的。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "eas.json 配置了什么？",
    "options": [
      "组件样式",
      "EAS Build/Update/Submit 配置档：平台、分发、渠道与每个配置档的环境",
      "Metro 端口",
      "Jest 覆盖率"
    ],
    "correctIndex": 1,
    "explanation": "eas.json 把构建配置档（development/preview/production）与应用配置分开，使 CI 与本地构建共享可复现设置。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "为什么 Expo Go 拒绝使用任意原生模块的应用？",
    "options": [
      "它是过时的软件",
      "Apple 禁止原生模块",
      "Expo Go 是预构建的固定运行时；未知原生代码无法在没有自定义开发构建时注入",
      "二维码扫描器阻止了它们"
    ],
    "correctIndex": 2,
    "explanation": "Go 应用为该 SDK 携带固定集合的原生模块；超出部分都要求构建自己的二进制并链接这些模块。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "`npx expo-doctor` 在项目中验证什么？",
    "options": [
      "已知项目问题：SDK/包兼容性、配置正确性和常见误配置",
      "应用商店排名",
      "翻译质量",
      "图片优化"
    ],
    "correctIndex": 0,
    "explanation": "Doctor 运行 Expo 的诊断检查（版本、配置模式、原生设置），使常见升级破坏在构建前被发现。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "EAS Update 推广中 runtimeVersion 保护了什么？",
    "options": [
      "电池寿命",
      "API 密钥",
      "OTA JS 只到达与该包兼容的原生运行时安装上",
      "屏幕亮度"
    ],
    "correctIndex": 2,
    "explanation": "原生代码改变时，旧 JS 不应投递到新二进制（反之亦然）；运行时版本门控了更新兼容性。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "accessibilityState={{expanded: true}} 与标签无法沟通的是什么？",
    "options": [
      "元素的文本内容",
      "它的颜色",
      "它在屏幕上的位置",
      "一个展开/手风琴控件当前是否展开，向辅助技术传达"
    ],
    "correctIndex": 3,
    "explanation": "状态属性把动态属性（expanded、selected、busy）与静态标签分开传达，使屏幕阅读器播报状态变化，而不只是名称。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "state-and-props"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "为什么交互元素必须暴露 accessibilityRole，而不能只依赖 onPress？",
    "options": [
      "角色给元素换样式",
      "角色启用 hitSlop",
      "VoiceOver/TalkBack 会播报角色（按钮、链接、开关）；普通可点击视图常被读作惰性文本",
      "只有网页需要角色"
    ],
    "correctIndex": 2,
    "explanation": "没有角色，用户只听到文本，却不知它能行动、也不知如何激活；角色加标签构成控件的口头身份。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "importantForAccessibility='no'（Android）对装饰性区域有什么作用？",
    "options": [
      "视觉上隐藏它",
      "保持在屏幕上但从无障碍遍历中排除",
      "禁用它的触摸",
      "使它优先可聚焦"
    ],
    "correctIndex": 1,
    "explanation": "这个 Android 属性从屏幕阅读器顺序中剪掉子树而无视觉变化，是 iOS accessibilityElementsHidden 的对应物。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "platform-specific"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "为什么要支持 Dynamic Type / 字号放大到大的无障碍尺寸？",
    "options": [
      "为了应用商店截图",
      "它减少包体积",
      "放大的字体渲染更快",
      "低视力用户会全系统放大文本；布局必须换行/增长而不是裁剪"
    ],
    "correctIndex": 3,
    "explanation": "尊重系统文本缩放（不将其上限压掉）是无障碍要求；响应式换行可防止在 200%+ 尺寸下标签被截断。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "对比度指导（普通文本约 4.5:1）保护了什么？",
    "options": [
      "低视力与年长视力用户以及强光下的可读性",
      "电池",
      "品牌色彩",
      "深色模式一致性"
    ],
    "correctIndex": 0,
    "explanation": "文本与背景足够亮度对比是基准，保证正文在不同视力和光照下都清晰可读。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "stylesheet"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "为什么错误状态中要把颜色与图标/文本配对？",
    "options": [
      "为了装饰",
      "颜色足够饱和时 WCAG 就允许单独的颜色",
      "色觉缺陷会删掉纯色相信号；冗余文本/图标编码能保留含义",
      "图标让 GPU 更快"
    ],
    "correctIndex": 2,
    "explanation": "仅红/绿错误对色盲用户和灰度截图会消失；消息加图标能跨所有通道存活。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "容器上的 accessible={true} 对分组控件实现了什么？",
    "options": [
      "使每个子元素都单独可聚焦",
      "把子树合并为一个无障碍元素，整体播报",
      "它禁用子元素触摸",
      "它设置深色模式"
    ],
    "correctIndex": 1,
    "explanation": "分组使复合小部件（如星级评分、自定义滑杆）在遍历中成为只有一个标签/值的一站，而不是许多无意义的站。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "为什么聚焦顺序应遵循视觉/阅读顺序，而不依赖 order 样式小技巧？",
    "options": [
      "聚焦顺序按字母排",
      "Flex order 会自动改变树顺序",
      "屏幕阅读器和键盘遍历读树；纯视觉重排（flex order）会使播报顺序与所见顺序不同步",
      "只有网页有焦点"
    ],
    "correctIndex": 2,
    "explanation": "改变布局顺序并不会重排无障碍树，会产生令人困惑的跳跃；DOM/树顺序本身必须合逻辑。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "accessibilityValue（min/max/now/text）适合什么？",
    "options": [
      "静态标题",
      "按钮",
      "滑杆/进度指示器这类应由屏幕阅读器播报数值状态的控件",
      "图片"
    ],
    "correctIndex": 2,
    "explanation": "值补充状态，服务于可调节/范围控件，使 VoiceOver 在拇指移动时播报 'Volume, 70 percent'。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "为什么异步结果（已保存、错误）应无障碍播报，而不是只改颜色/对勾？",
    "options": [
      "颜色对每个人都够了",
      "播报能加速网络",
      "只有 iOS 有实时区域",
      "屏幕阅读器用户得不到视觉变化；实时区域/状态文本使结果非视觉可感知"
    ],
    "correctIndex": 3,
    "explanation": "添加/更新状态文本（或无障碍播报）才能使成功/失败在无视觉时可感知，是对勾的非视觉等价物。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "networking"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "场景：一个回调记录 onLayout，View 布局在 x=10, y=20, width=200, height=50。e.nativeEvent.layout 包含什么？",
    "options": [
      "{pageX: 10, pageY: 20, width: 0, height: 0}",
      "只有 width/height，从不包含位置",
      "与该 View 无关的窗口尺寸",
      "{x: 10, y: 20, width: 200, height: 50}，相对于其父级"
    ],
    "correctIndex": 3,
    "explanation": "layout 报告该视图在父坐标中的自身几何形状，这正是碰撞/锚定代码消费的东西。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "场景：\n\n```\n<View style={{display: 'none'}}><Text>Ad</Text></View><Text>Content</Text>\n```\n\n第一个被 display none 省略。Content 如何定位？",
    "options": [
      "立即位于顶部，因为那个兄弟元素不占布局空间",
      "在空白的 Ad 高度间隙之后",
      "与隐藏的 Ad 重叠",
      "它也消失了"
    ],
    "correctIndex": 0,
    "explanation": "display: 'none' 完全把盒子移出文档流，与会预留 Ad 高度的 opacity 不同。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```\n<View style={{width: 100, height: 100, overflow: 'hidden'}}>\n  <View style={{width: 200, height: 50, backgroundColor: 'red'}} />\n</View>\n``` 会渲染出什么？",
    "options": [
      "200 宽的红条，溢出父级",
      "被裁剪到父级 100 宽度的红条",
      "错误：子元素不能超过父级",
      "父级长到 200 宽"
    ],
    "correctIndex": 1,
    "explanation": "overflow: 'hidden' 将后代裁剪到父级边界，因此子元素只有前 100dp 被绘制。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "场景：E2E 测试对 <Pressable testID='checkout' accessibilityLabel='Pay'> 执行 screen.getByTestId('checkout')。这里为什么优先 testID 而非标签？",
    "options": [
      "标签随本地化而变；testID 是稳定的、非面向用户的钩子",
      "testID 会被 VoiceOver 播报",
      "标签无法查询",
      "testID 也能给按钮加样式"
    ],
    "correctIndex": 0,
    "explanation": "测试应绑定到产品文案变化破坏不了的标识符，而标签仍是面向人的名称。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "accessibility"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```\n<View>\n  <View />\n  <Text>Below</Text>\n</View>\n``` 空的内层 View 没有样式。'Below' 在哪里？",
    "options": [
      "顶部下方 50dp",
      "Below 目前从不渲染",
      "紧贴顶部下方，空 View 高为 0",
      "垂直居中"
    ],
    "correctIndex": 2,
    "explanation": "无尺寸的空 View 收缩为零高度，所以下一个兄弟直接跟随。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "场景：两个 absolute 兄弟 View 重叠（红色在先、蓝色在后），都没有 zIndex。重叠区域最上层可见哪种颜色？",
    "options": [
      "红色，第一个兄弟胜出",
      "红蓝混合",
      "都不行，重叠是错误",
      "蓝色，后面的兄弟默认覆盖前面的"
    ],
    "correctIndex": 3,
    "explanation": "没有 zIndex 时绘制顺序遵循兄弟顺序，所以第二个（蓝色）在交集处盖住第一个。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```\n<View style={{color: 'red', fontSize: 30}}>\n  <Text>Price</Text>\n</View>\n``` 'Price' 是什么颜色/尺寸？",
    "options": [
      "默认文本颜色/尺寸，View 的文本样式不会级联进 Text",
      "红色，30pt",
      "红色但默认尺寸",
      "因 View 样式无效而无法渲染"
    ],
    "correctIndex": 0,
    "explanation": "在 RN 中 View 上的字体/颜色属性对嵌套 Text 无效；样式必须放在 Text 元素本身上。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "text"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "场景：一个容器有 pointerEvents='box-only'，里面含一个 Button。点击该 Button 会怎样？",
    "options": [
      "Button 收不到触摸；容器认领了它",
      "Button 正常触发",
      "两者都触发",
      "带子元素的 box-only 会使应用崩溃"
    ],
    "correctIndex": 0,
    "explanation": "box-only 使容器本身成为触摸目标，并把其子树排除在命中测试之外。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "gestures-and-touch"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "场景：卡片的 onLayout 在竖屏时记录 width 360；用户旋转手机后卡片变为 width 740。日志会怎样，为什么？",
    "options": [
      "没有新日志，onLayout 只在挂载时触发",
      "日志用旧的 360 值重复",
      "组件以新状态重新挂载",
      "布局变化了，所以 onLayout 再次以新几何触发"
    ],
    "correctIndex": 3,
    "explanation": "onLayout 是变化通知，因此旋转或尺寸变化导致的几何更新会以测量值再次触发它。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "platform-specific"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```\n<View style={{flex: 1}}>\n  <View style={{flex: 1, backgroundColor: 'blue'}} />\n</View>\n``` 在 700 高的屏幕上。蓝色区域高度是多少？",
    "options": [
      "700 减去安全区/系统栏，因为嵌套的 flex:1 链填满了屏幕",
      "0，flex 只在行上有效",
      "屏幕的一半（350）",
      "空的蓝色 View 的内容高度 = 0"
    ],
    "correctIndex": 0,
    "explanation": "flex: 1 沿列链传播：外层填满屏幕，内层填满外层，与内容无关。",
    "docUrl": "https://reactnative.dev/docs/view",
    "topics": [
      "core-components",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```\n<Text style={{color: 'blue'}}>Total: <Text style={{color: 'green'}}>42</Text></Text>\n``` 渲染出哪些颜色？",
    "options": [
      "全部蓝色",
      "'Total: ' 为蓝色，'42' 为绿色（嵌套覆盖在其片段中胜出）",
      "全部绿色",
      "黑色和蓝色"
    ],
    "correctIndex": 1,
    "explanation": "嵌套 Text 继承未设置的属性，但片段上显式设置的颜色会在局部取代继承来的颜色。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "场景：\n\n```\n<Text numberOfLines={2} ellipsizeMode='clip'>A very long headline indeed</Text>\n```\n\n溢出。截断处会显示什么？",
    "options": [
      "中间省略号",
      "在第二行处直接切断，无省略号",
      "默认尾部省略号",
      "它换行到第三行"
    ],
    "correctIndex": 1,
    "explanation": "ellipsizeMode 'clip' 静默截断，不插入省略号标记。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```\n<Text>Read the <Text onPress={openTerms} style={{textDecorationLine: 'underline'}}>terms</Text> now</Text>\n``` 点击 'terms' 会怎样？",
    "options": [
      "什么都不发生，Text onPress 不受支持",
      "调用 openTerms 并选中整段",
      "触发父级 ScrollView 滚动",
      "调用 openTerms；其余文本无动作"
    ],
    "correctIndex": 3,
    "explanation": "带 onPress 的嵌套 Text 表现为内联链接区域，只有该片段的处理器触发。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "gestures-and-touch"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "场景：一个标题\n\n```\n<Text style={{letterSpacing: 4, fontSize: 16}}>SALE</Text>\n```\n\n位于 200dp 宽的一行中。与 letterSpacing 0 相比，该标题如何？",
    "options": [
      "测量宽度相同",
      "因字距压缩字串而更短",
      "自动居中",
      "每个字符间隙约宽 4dp，可能更早换行"
    ],
    "correctIndex": 3,
    "explanation": "字距在字形后增加空白，增大测量宽度并提前换行点。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "场景：\n\n```\n<Text style={{textAlign: 'justify', width: 200}}>long paragraph spanning several lines</Text>\n```\n\n内部行如何对齐？",
    "options": [
      "被拉伸使两端对齐，最后一行左对齐",
      "像默认那样左参差不齐",
      "每行居中",
      "右对齐"
    ],
    "correctIndex": 0,
    "explanation": "两端对齐在定宽文本盒内分配除最后一行外的词间距。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "场景：在 iOS 上长按 <Text selectable suppressHighlighting>。会发生什么？",
    "options": [
      "出现选区手柄并带永久的灰色高亮",
      "文本变得可选/可复制，且无默认高亮背景",
      "什么都不发生，suppressHighlighting 禁用了选择",
      "应用在 iOS 上崩溃"
    ],
    "correctIndex": 1,
    "explanation": "suppressHighlighting 只去掉选择期间的高亮背板；复制仍然可用。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "场景：\n\n```\n<Text dataDetectorType='link'>(555) 010-2030</Text>\n```\n\n在 iOS 上。点击该号码会怎样？",
    "options": [
      "什么都不发生，检测器只加下划线",
      "复制到 AsyncStorage",
      "导航到名为 'link' 的路由",
      "打开电话/拨号界面并填入识别出的号码"
    ],
    "correctIndex": 3,
    "explanation": "iOS 数据检测器把识别出的电话模式变成可点击操作，无需显式的链接片段。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "platform-specific"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```\n<Text style={{fontSize: 24, lineHeight: 14}}>Tall glyphs</Text>\n``` 可能的视觉结果是什么？",
    "options": [
      "间距完美的三行段落",
      "字体收缩以适配 14",
      "构建时错误",
      "行拥挤/被裁剪，因为行盒（14）远小于字形（24）"
    ],
    "correctIndex": 3,
    "explanation": "比字形矮的行盒会重叠或裁剪升部/降部，这是经典的紧行距伪影。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "场景：\n\n```\n<Text style={{fontStyle: 'italic'}}>a <Text style={{fontStyle: 'normal'}}>plain</Text> b</Text>\n```\n\n哪些词是斜体？",
    "options": [
      "只有 'a' 和 'b'；嵌套的 normal 片段覆盖了斜体",
      "全部都是",
      "只有 'plain'",
      "没有，fontStyle 不继承"
    ],
    "correctIndex": 0,
    "explanation": "继承填充未设置的样式槽；片段上显式的 fontStyle 只在该片段内取代父级的斜体。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```\n<Text>Items: {0}</Text>\n``` 会渲染什么？",
    "options": [
      "冒号后什么都没有，0 是假值被跳过",
      "错误，数字需要 String()",
      "只有没有标签的 '0'",
      "文本 'Items: 0'"
    ],
    "correctIndex": 3,
    "explanation": "在 Text 内，包括零在内的数字子元素都会被字符串化并渲染；假值跳过适用于文本内容之外的条件模式，不适用于数字文本。",
    "docUrl": "https://reactnative.dev/docs/text",
    "topics": [
      "text"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "场景：资源 icon.png、icon@2x.png、icon@3x.png 都存在，手机缩放为 3。require('./icon.png') 加载哪个文件？",
    "options": [
      "icon@3x.png，与设备匹配的缩放",
      "总是 icon.png",
      "三者混合",
      "icon@2x.png 作为中间默认"
    ],
    "correctIndex": 0,
    "explanation": "Metro 按设备 PixelRatio 选择资源变体，使 3x 显示屏得到 @3x 位图。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "platform-specific"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "场景：远程 uri 返回 404。哪些回调会触发（已附上 onLoadStart/onLoad/onError/onLoadEnd）？",
    "options": [
      "onLoadStart, onLoad",
      "onLoadStart, onError, onLoadEnd —— onLoad 不触发",
      "仅 onLoad",
      "都没有，RN 中失败是静默的"
    ],
    "correctIndex": 1,
    "explanation": "错误使加载在未成功下完成，因此生命周期是 start -> error -> end，加载指示器必须处理两条分支。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```\n<Image source={tile} style={{width: 120, height: 60}} resizeMode='repeat' />\n``` tile 固有尺寸为 30x30。什么填满了盒子？",
    "options": [
      "一张拉伸到 120x60 的副本",
      "一张居中的 30x30 图片，四周留空（不平铺）",
      "30x30 瓷砖组成的 4 比 2 网格",
      "裁剪后的中央区域"
    ],
    "correctIndex": 2,
    "explanation": "'repeat' 以自然尺寸跨边界平铺，所以 30px 图案横向重复四次、纵向两次。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "场景：100x100 样式盒内有一张 200x200 照片，resizeMode='center'。显示的是什么？",
    "options": [
      "照片放大以填满",
      "拉伸到 100x100 的照片",
      "在 onLoad 之前什么都不显示",
      "照片以自然尺寸居中，多余部分裁剪（如果更小则上下留白）"
    ],
    "correctIndex": 3,
    "explanation": "center 无缩放地把图片放在中间，裁掉溢出，而不是缩放适配。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "场景：慢远程图片上有 onLoadStart={() => setLoading(true)} 和 onLoadEnd={() => setLoading(false)}。404 时加载指示器怎样？",
    "options": [
      "无限转下去",
      "出错时从不开始",
      "双终止导致崩溃",
      "加载失败但 onLoadEnd 触发时停止"
    ],
    "correctIndex": 3,
    "explanation": "onLoadEnd 成功和错误都会触发，这正是它能安全关闭加载指示器的原因。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "debugging"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```\n<Image source={require('./photo.png')} />\n``` photo.png 固有尺寸为 300x150，且未设置样式尺寸。布局尺寸是多少？",
    "options": [
      "在远程尺寸到达前为 0x0",
      "300x150 固有尺寸（资源的 dp 等价尺寸）",
      "默认屏幕宽度",
      "默认 40x40 触控目标"
    ],
    "correctIndex": 1,
    "explanation": "打包资源向布局公开固有尺寸；远程源不公开，这也是 uri 要显式设尺寸建议的原因。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "场景：首图页眉 Image 的 priority='high'（支持处），行缩略图为默认。慢网络上预期效果是什么？",
    "options": [
      "首图比低优先级缩略图更早被获取/解码",
      "首图被着色",
      "缩略图从不被获取",
      "优先级禁用了首图的缓存"
    ],
    "correctIndex": 0,
    "explanation": "优先级是调度提示，使首屏图片在带宽/解码争夺中胜过推迟的缩略图。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```\n<Image source={require('./arrow.png')} style={{tintColor: '#333'}} />\n``` arrow.png 是带透明的黑色剪影。结果如何？",
    "options": [
      "照片颜色不变",
      "剪影重着色为 #333，透明保留",
      "完全透明",
      "反转成白色"
    ],
    "correctIndex": 1,
    "explanation": "tintColor 乘/替换非透明像素，适合单色图标，对多色照片无用。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "stylesheet"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "场景：轮播以新 uri 字符串重新渲染同一已挂载 Image 的 source。用户看到什么？",
    "options": [
      "短暂的占位/旧帧，然后加载完成后显示新图片；新源触发 onLoad",
      "在屏幕重新挂载前一直显示旧图片",
      "永久黑屏",
      "一次导航入栈"
    ],
    "correctIndex": 0,
    "explanation": "Image 响应 source 变化加载新 uri，并再次调用加载生命周期。",
    "docUrl": "https://reactnative.dev/docs/image",
    "topics": [
      "images",
      "state-and-props"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "场景：远程照片 FlatList 的 Image source 对象带 width/height 元数据，样式 width 为 100%。字节到达前的主要好处是什么？",
    "options": [
      "服务器返回更小的文件",
      "可以预留宽高比盒子，防止行在加载时从 0 高跳动",
      "请求头会自动加上",
      "缓存被禁用"
    ],
    "correctIndex": 1,
    "explanation": "已知宽高比使布局立即预留正确行高，到达的图片填满空间，而不是让列表重排。",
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
    "question": "场景：行容器宽 300。子元素 A：width 100。子元素 B：flexBasis 150, flexGrow 1。B 多宽？",
    "options": [
      "恰好 150",
      "100，没有基准时 grow 不分配",
      "300，grow 下基准被忽略",
      "200 —— B 增长了剩余的 50 空闲空间"
    ],
    "correctIndex": 3,
    "explanation": "空闲空间为 300-100-150=50；B 是唯一的增长者，所以其基准 150 加 50 得到 200。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "场景：150 宽容器中，树顺序的行子元素为 A(order 2)、B(order 0)、C(order 1)，各宽 50。从左到右的视觉顺序是什么？",
    "options": [
      "A, B, C（保留树顺序）",
      "C, B, A 反转",
      "B, C, A，按 order 值升序",
      "每次渲染随机"
    ],
    "correctIndex": 2,
    "explanation": "order 把视觉放置按升序排序（默认 0），所以 B(0) 在最前，然后 C(1)，然后 A(2)。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "场景：列容器 alignItems='stretch'，高 400。一个子元素有 alignSelf='flex-end' 且 width 80。它水平上位于哪里？",
    "options": [
      "像兄弟们一样拉伸到全宽",
      "居中",
      "右边缘，宽 80，为自身覆盖 stretch",
      "它溢出容器"
    ],
    "correctIndex": 2,
    "explanation": "alignSelf 按子元素覆盖容器的 alignItems；flex-end 把这个 80 宽子元素钉在交叉轴末端边缘。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "场景：行容器高 120，默认 alignItems。一个子元素只设了 width 50（无 height）。其渲染高度是多少？",
    "options": [
      "0",
      "仅其固有内容高度",
      "44 最小触控目标",
      "120，拉伸到容器交叉轴"
    ],
    "correctIndex": 3,
    "explanation": "默认 stretch 在无显式交叉尺寸时填满交叉轴，所以子元素变成 120 高。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\n<View style={{alignItems: 'flex-end', justifyContent: 'flex-end', width: 300, height: 200}}>\n  <View style={{position: 'absolute', width: 40, height: 40}} />\n</View>\n``` absolute 子元素在哪里？",
    "options": [
      "左上角",
      "居中",
      "通过静态对齐位置在右下角",
      "父级之外"
    ],
    "correctIndex": 2,
    "explanation": "没有偏移时，absolute 子元素取其静态位置，这里对齐把它送到右下角。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "场景：换行行容器宽 220，rowGap 10、columnGap 20 的 gap，元素 100x30。每行几个元素，第二行距第一行的 y 偏移是多少？",
    "options": [
      "每行 2 个；第二行从 y=40 开始（30 高 + 10 rowGap）",
      "每行 1 个；y=50",
      "每行 3 个；y=30",
      "每行 2 个；y=30，不计 gap"
    ],
    "correctIndex": 0,
    "explanation": "100+20+100=220 可放两个元素；换行行按元素高加 rowGap 堆叠，所以第二行从 40 开始。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "场景：列子元素 A(高 50)、B(高 50，position relative，top 10)、C(高 50)。C 的顶边在哪里？",
    "options": [
      "100 —— B 绘制下移 10，但 C 布局仍按 B 在 50-100 跟随",
      "110 —— B 的偏移把 C 推下去",
      "90 —— 重叠压紧布局",
      "C 藏在 B 后面"
    ],
    "correctIndex": 0,
    "explanation": "相对偏移仅影响绘制；文档流位置由未偏移盒子计算，因此无论 B 视觉偏移多少，C 都从 100 开始。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "场景：行宽 320：固定子元素 80，加上两个 flex:1 子元素。每个 flex 子元素多宽？",
    "options": [
      "各 160（它们忽略固定子元素）",
      "各 120 —— 基准为 0 的 flex 平分剩余 240",
      "各 80，与固定子元素一致",
      "各 240，溢出行"
    ],
    "correctIndex": 1,
    "explanation": "flex:1 表示基准 0、grow 1，所以空闲空间 320-80=240 平分成两个 120 宽子元素。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "场景：徽标在行内使用 marginLeft: -10 来重叠头像边缘。布局的什么为真？",
    "options": [
      "负 margin 会被 Yoga 拒绝",
      "整行左移到屏幕外",
      "徽标拉入前一元素空间 10dp，按设计重叠",
      "Margin 只移动绘制，像 top 偏移一样"
    ],
    "correctIndex": 2,
    "explanation": "负 margin 参与布局，把后续内容拉回，制造有意重叠（与相对偏移不同）。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\n<View style={{flexDirection: 'row', alignItems: 'baseline'}}>\n  <Text style={{fontSize: 12}}>small</Text>\n  <Text style={{fontSize: 28}}>BIG</Text>\n</View>\n``` 这些文本如何对齐？",
    "options": [
      "它们的文本基线在同一行对齐",
      "盒子的下边缘对齐",
      "中心对齐，小文本漂浮",
      "顶边对齐，BIG 的下行部分被裁掉"
    ],
    "correctIndex": 0,
    "explanation": "行内 baseline 对齐把排版基线对齐，使混合字号文本在共同基线上阅读。",
    "docUrl": "https://reactnative.dev/docs/flexbox",
    "topics": [
      "styling-and-flexbox",
      "text"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```\nconst s = StyleSheet.create({card: {opacity: 0.5}});\ns.card.opacity = 1;\n<View style={s.card} />\n``` 在已注册样式实现中渲染的不透明度是多少？",
    "options": [
      "1，变更更新了已注册样式",
      "处处抛冻结对象错误",
      "仍是 0.5 —— 修改返回的对象不能可靠更改已注册定义",
      "不透明度变 undefined 并默认 1"
    ],
    "correctIndex": 2,
    "explanation": "已注册样式由创建时间定义解析；事后修改对象不是受支持的更新渠道。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```\nstyle={[styles.base, false, undefined, styles.active]}\n``` 且 active 覆盖 color。有效样式是什么？",
    "options": [
      "false 条目会抛错",
      "base 与 active 合并；false/undefined 跳过，active 冲突胜出",
      "只有第一个条目生效",
      "只有假值条目生效"
    ],
    "correctIndex": 1,
    "explanation": "样式数组一致地容忍 false/undefined 空洞，后面的胜出，这正是条件样式用 && 守卫的原因。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "场景：开发时 StyleSheet.create({x: {margnTop: 8}})。会浮现什么？",
    "options": [
      "什么都没有，拼写错误被静默忽略",
      "Margin 自动应用到最接近的合法属性（marginTop）",
      "应用切到深色模式",
      "指出未知属性的开发警告/错误"
    ],
    "correctIndex": 3,
    "explanation": "create 时校验正是为了在开发中标记错拼的键，好过在生产时静默无效。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "debugging"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "场景：StyleSheet.flatten([styles.a, [styles.b, {opacity: 0.2}]])，其中 b 设置 opacity 0.9。展平后的 opacity 是多少？",
    "options": [
      "总是 0.9（已注册胜过内联）",
      "0.2 —— 后面的内联条目胜过 b",
      "平均值 0.55",
      "flatten 遇到嵌套数组抛错"
    ],
    "correctIndex": 1,
    "explanation": "flatten 按顺序递归解析嵌套数组，所以尾部内联 opacity 覆盖前面已注册的。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```\n<View style={{...styles.card, opacity: 0.5}} />\n``` 位于渲染 1,000 次的已记忆化行内。与 style={[styles.card, {opacity: 0.5}]} 相比成本如何？",
    "options": [
      "展开每行/每次渲染分配一个新的未注册对象，失去记忆化的稳定身份",
      "展开更快（原生复制）",
      "两者是相同对象",
      "展开永久合并进已注册样式"
    ],
    "correctIndex": 0,
    "explanation": "数组组合保留已注册引用加一个小覆盖，而展开每次渲染都重建一个普通对象。",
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
    "question": "场景：卡片样式设置 shadow* 属性和 elevation: 6。Android 上什么投射阴影，iOS 上什么？",
    "options": [
      "Android 用 shadow*，iOS 用 elevation",
      "Android 用 elevation；iOS 用 shadow* 属性",
      "两个属性在两个平台上都起作用",
      "都不起作用，RN 忽略所有阴影"
    ],
    "correctIndex": 1,
    "explanation": "两个平台阴影模型不兼容，因此每个系统只读自己的属性并忽略对方的。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```\n<View style={[StyleSheet.absoluteFill, {backgroundColor: 'rgba(0,0,0,0.5)'}]} />\n``` 位于相对父级内。会渲染什么？",
    "options": [
      "0 尺寸的不可见视图",
      "居中的方形背板",
      "父级长到屏幕大小",
      "钉住所有边缘的全父级变暗遮罩"
    ],
    "correctIndex": 3,
    "explanation": "absoluteFill 把 top/left/right/bottom 钉为 0，所以半透明视图像幕布一样盖住父级。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "core-components"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "场景：500 行在模块作用域共享 styles.card；父级样式无变化地重新渲染。已记忆化 Row 的 props.style 身份是什么？",
    "options": [
      "每次渲染新对象，memo 总是失败",
      "相同的已注册引用，其他 props 稳定时 memo 能跳出",
      "每次都字符串化 JSON",
      "样式按行重新注册"
    ],
    "correctIndex": 1,
    "explanation": "模块作用域 create 返回一个稳定的引用，供所有行和渲染复用，保持引用相等。",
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
    "question": "```\n<Text style={[styles.text, {color: theme === 'dark' ? '#fff' : '#000'}]} />\n``` 为什么用数组形式，而不是编辑 styles.text？",
    "options": [
      "styles.text 被冻结且共享；尾部动态条目按主题覆盖 color",
      "主题不能是对象",
      "Text 忽略已注册样式",
      "编辑会让应用永久切入深色"
    ],
    "correctIndex": 0,
    "explanation": "已注册基础样式保持共享；逐实例的尾部对象因为后面的胜出，叠加主题颜色。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "场景：3x 手机上 borderBottomWidth: StyleSheet.hairlineWidth。渲染出的分隔线厚度是多少？",
    "options": [
      "一个物理像素（1/3dp）—— 最细的清晰线条",
      "恰好 3dp",
      "0，Android 不支持 hairline",
      "依赖字号"
    ],
    "correctIndex": 0,
    "explanation": "hairlineWidth 解析为 1/PixelRatio dp，把分隔线吸附到单个物理像素，而不是模糊的分数行。",
    "docUrl": "https://reactnative.dev/docs/style",
    "topics": [
      "stylesheet",
      "platform-specific"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "场景：FlatList windowSize={1}，快速滑动穿过 10,000 行。可能的症状是什么？",
    "options": [
      "小渲染窗口追赶时出现短暂空白区",
      "保留了额外的空白行，没有症状",
      "列表完全无法滚动",
      "行在末端重复"
    ],
    "correctIndex": 0,
    "explanation": "只有一个视口的窗口会激进卸载，所以快速滚动跑赢单元格渲染并闪现空白。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```\n<FlatList data={items} initialNumToRender={5} maxToRenderPerBatch={5} />\n``` 有 500 项。挂载后立即渲染多少行？",
    "options": [
      "500 项一次全渲染",
      "初始 5 行，然后每帧左右的 tick 分批 5 行",
      "滚动前渲染 0 行",
      "windowSize 的数量"
    ],
    "correctIndex": 1,
    "explanation": "initialNumToRender 限制第一帧，maxToRenderPerBatch 分批渲染其余，保持首帧廉价。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "场景：在全新的 1,000 项列表上没有 getItemLayout 就执行 scrollToIndex({index: 900})。预期如何？",
    "options": [
      "失败：900 的偏移未测量，onScrollToIndexFailed 触发",
      "立即跳转到第 900 项",
      "列表在原生层崩溃",
      "测量重试后总是自动滚动到第 900 项"
    ],
    "correctIndex": 0,
    "explanation": "未渲染的偏移是未知的，所以跳转失败，必须靠失败回调（或 getItemLayout）抵达远索引。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "debugging"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "场景：numColumns={3} 且元素宽度为 '33.33%'。7 项之后，网格显示什么？",
    "options": [
      "7 项在一行溢出",
      "行数为 3、3、1",
      "错误：numColumns 需要 SectionList",
      "共 3 列，其余卸载"
    ],
    "correctIndex": 1,
    "explanation": "FlatList 把元素换行成每行 3 个的布局，最后一行剩一个元素。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "场景：data=[] 且 ListEmptyComponent 渲染 'No results'。页眉显示了，页脚呢？",
    "options": [
      "页脚也渲染在空消息下方",
      "页眉页脚都不渲染",
      "空数据时 onEndReached 触发",
      "页脚仍渲染（它在元素内容之外），空正文替代元素"
    ],
    "correctIndex": 3,
    "explanation": "页眉/页脚是列表正文四周的外框；空时只把元素区换成 ListEmptyComponent。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "场景：onEndReached 获取一页（2 秒）。用户停在列表末端，处理器没有进行中保护。结果如何？",
    "options": [
      "一次获取，RN 去重",
      "重复获取并追加重复页",
      "获取被自动取消",
      "显示 ListEmptyComponent"
    ],
    "correctIndex": 1,
    "explanation": "基于阈值的触发在获取期间停在末端时会重复，所以无保护的处理器会请求并追加重复页。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "networking"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```\n<FlatList data={rows} getItemLayout={(_, i) => ({length: 56, offset: 56 * i, index: i})} />\n``` 滚动到远索引得到改善因为？",
    "options": [
      "行变高了",
      "windowSize 被禁用",
      "偏移无需测量每个单元格即可算术计算",
      "键变得不必要"
    ],
    "correctIndex": 2,
    "explanation": "getItemLayout 一次性给出所有偏移，使跳转立即生效且内容尺寸正确，无需渲染所有行。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "场景：横向 FlatList 的 getItemLayout 长度为 120（行宽）。scrollToIndex(5) 定位到哪个偏移？",
    "options": [
      "120（只一项）",
      "沿横轴 600（5*120）",
      "约 56 的纵向默认",
      "窗口高度"
    ],
    "correctIndex": 1,
    "explanation": "横向模式长度/偏移沿 x 轴，所以索引 5 位于距起点 5*120=600dp 处。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "场景：CellComponent 包裹单元格以测量每个单元格以便动画高度。为什么这很少是比 renderItem 更好的层？",
    "options": [
      "测量/身份属于 FlatList 单元格本身，但大多数呈现逻辑在已记忆化的行内部更简单、更安全",
      "CellComponent 不能包裹行",
      "CellComponent 破坏键",
      "它只适用于 SectionList"
    ],
    "correctIndex": 0,
    "explanation": "CellComponent 是专门的外壳；普通行工作（含记忆化）在 renderItem 里做，不必与虚拟化内部机制纠缠。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "performance"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "场景：聊天 FlatList 按旧 RN 版本假设 inverted 默认值；在新版本上消息在底部上下颠倒渲染。首先检查什么？",
    "options": [
      "只检查数据顺序（反转数组）",
      "keyExtractor 的值",
      "inverted 属性与该版本 legacyInvertedDefault 的行为",
      "windowSize"
    ],
    "correctIndex": 2,
    "explanation": "inverted 默认值跨版本变过（这就是 legacyInvertedDefault 的原因）；显式设置 inverted 能让聊天方向不受版本影响。",
    "docUrl": "https://reactnative.dev/docs/flatlist",
    "topics": [
      "lists-and-scrolling",
      "platform-specific"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "场景：从 Details 出发，当栈中已有 Details(id 1) 时执行 navigation.navigate('Details', {id: 2})。结果如何？",
    "options": [
      "压入第二个 Details",
      "什么都不发生（名称已在活动状态）",
      "应用重置回 Home",
      "弹出到已有的 Details，其参数合并为 id 2"
    ],
    "correctIndex": 3,
    "explanation": "navigate 按名称去重：回到已有路由并合并新参数，而不是像 push 那样再压入一份副本。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "场景：linking 配置把 'shop/product/:id' 映射到 Product。通知打开 myapp://shop/product/42。Product 读到什么？",
    "options": [
      "什么都不读，深链接不能带参数",
      "自动读为数字 42",
      "route.params.id === '42'（路径得来的字符串）",
      "整个 URL 作为屏幕名称"
    ],
    "correctIndex": 2,
    "explanation": "路径段默认成为字符串参数，除非有 parse 函数转换，所以 id 到达时是 '42'。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "networking"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "场景：两个已入栈的 Details 屏幕的 route.params 是 {id:1}（key a）和 {id:2}（key b）。对 useFocusEffect 清理来说，它们靠什么区分？",
    "options": [
      "route.key —— 每个实例有唯一 key",
      "屏幕名称 'Details'",
      "两者标签索引都是 -1",
      "它们的标题"
    ],
    "correctIndex": 0,
    "explanation": "Key 是逐实例的身份，因此聚焦副作用和每屏状态可以区分同名副本。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```\nnavigation.setParams({sort: 'price'});\n``` 作用于 params 为 {q: 'shoes', sort: 'new'} 的屏幕。之后参数是什么？",
    "options": [
      "只有 {sort: 'price'}",
      "{q: 'shoes', sort: 'price'} —— setParams 合并",
      "未改变，params 只读",
      "{q: 'shoes'}，sort 被移除"
    ],
    "correctIndex": 1,
    "explanation": "setParams 合并进现有 params，使屏幕只需修补一个字段，无须重发其余。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "场景：用户反复从已滚动的 Feed 标签切走又切回。移动端标签默认对 Feed 滚动/状态的行为如何？",
    "options": [
      "每次切换重置到顶部、清空状态",
      "保持不变 —— 标签屏幕保持挂载且保留滚动和本地状态",
      "Feed 只在第一次切换时卸载",
      "NavigationContainer 重新挂载一切"
    ],
    "correctIndex": 1,
    "explanation": "标签默认保持屏幕挂载，所以返回时精确恢复用户离开标签时的位置。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "场景：根导航器在 token==null 时渲染 AuthStack，否则渲染 AppTabs，从状态读取 token。登录设置 token 后发生什么过渡？",
    "options": [
      "AuthStack 保持不动，token 被忽略",
      "根切换到 AppTabs；返回无法回到登录栈，因为它已卸载",
      "两栈都可见",
      "出现到 Login 的入栈动画"
    ],
    "correctIndex": 1,
    "explanation": "条件性的根渲染按鉴权状态门控流程；卸载 auth 栈会把它整个从历史中移除。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "state-and-props"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```\nconst filter = useState(() => route.params?.filter ?? 'all')[0];\n``` 之后 navigate 合并了新 filter。屏幕显示什么？",
    "options": [
      "立即显示新 filter",
      "父级卸载该屏幕",
      "仍是初始 filter —— useState 初始化器只运行一次，params prop 是实时来源",
      "过期闭包导致崩溃"
    ],
    "correctIndex": 2,
    "explanation": "从 params 种入状态会冻结第一个值；由参数驱动的 UI 应直接读取 route.params（或按参数设 key 重置）。",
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
    "question": "场景：粘贴的 param 对象包含函数回调。用已保存的导航状态重新加载时什么坏掉？",
    "options": [
      "不可序列化的 params 无法恢复/水合，产生警告并丢失值",
      "没什么，函数会序列化为 JSON",
      "原生栈崩溃",
      "Metro 重新编译该函数"
    ],
    "correctIndex": 0,
    "explanation": "持久化状态/恢复和深链接需要可序列化参数；函数和类实例在水合时会消失或警告。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "storage"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "场景：详情屏在加载后于布局副作用中执行 navigation.setOptions({title: item.name})。加载前页眉显示什么？",
    "options": [
      "保证显示 item.name",
      "永远空白",
      "仅 route.params.id 字符串化作标题",
      "导航器的默认/静态标题，直到副作用设置动态标题"
    ],
    "correctIndex": 3,
    "explanation": "setOptions 在数据到达后命令式更新页眉；在此之前，导航器准备的是默认/静态标题。",
    "docUrl": "https://reactnavigation.org/docs/getting-started",
    "topics": [
      "navigation",
      "hooks"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "场景：Android 低内存设备，深原生栈启用 detachInactiveScreens。被覆盖屏幕表现如何？",
    "options": [
      "所有原生视图保持完全附着",
      "栈被截断到 2 个屏幕",
      "不活动屏幕在原生层分离（视图释放），而 JS 导航状态仍可恢复",
      "应用改用 AsyncStorage 存屏幕"
    ],
    "correctIndex": 2,
    "explanation": "分离是内存优化：释放被覆盖路由的原生表面，不丢失其在导航状态中的位置。",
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
    "question": "```\nfunction Draft({value}) { const [d, setD] = useState(value); return <Text>{d}</Text>; }\n``` 父级把 value 从 'a' 改到 'b'。Draft 显示什么？",
    "options": [
      "'b'，状态跟随 props",
      "'a'，直到父级以新 key 重新挂载它，那会把状态重置为 'b'",
      "延迟后显示 'b'，状态最终总是跟随 props",
      "运行时错误"
    ],
    "correctIndex": 1,
    "explanation": "useState(initial) 只捕获第一次渲染的值；重新同步需要重种逻辑，或改 key 以新初始状态重新挂载。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "场景：\n\n```\n<Row key={item.id} item={item} />\n```\n\n列表重排；一行有本地 'liked' useState。用稳定 id 时，liked 状态如何？",
    "options": [
      "每次重排都丢失",
      "移动到落入该位置的任何一行",
      "随元素一起走（状态跟随 key 身份）",
      "复制到 AsyncStorage"
    ],
    "correctIndex": 2,
    "explanation": "Key 定义跨渲染的身份，所以重排后的行保留其组件实例和附着在元素上的本地状态。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```\nconst add = () => { items.push(x); setItems(items); };\n``` 搭配已记忆化列表。为什么新元素可能不出现？",
    "options": [
      "push 变更了 dispatch",
      "push 在 RN 中被禁止",
      "变更后数组引用相同，所以 React/memo 看不到变化并跳出",
      "元素被加进了 props"
    ],
    "correctIndex": 2,
    "explanation": "变更保持引用恒等；setItems(sameArray) 是 Object.is 跳出，因此不可变更新要创建新数组。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "场景：父级在渲染时计算 const count = list.length，同时在每个变异点用 setCount(list.length) 存它。说明了什么风险？",
    "options": [
      "无风险，冗余但安全",
      "双重真实来源：遗漏一条变异路径会让 count 过期，而渲染时的派生计数不会漂移",
      "count 变成 AsyncStorage",
      "React 禁止派生值"
    ],
    "correctIndex": 1,
    "explanation": "同一事实存两处就要求在每个变更点同步；在渲染时派生则使漂移不可能。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "场景：页眉徽章和购物车屏幕都需要购物车计数；数量步进器只在购物车屏幕上。计数状态应归属哪里？",
    "options": [
      "两者各自独立读取的 AsyncStorage",
      "两者各复制一份 useState，用定时器同步",
      "购物车屏幕中的路由参数内",
      "提升到共同祖先（或上下文/存储），步进器通过回调/setter 写入"
    ],
    "correctIndex": 3,
    "explanation": "共享所有权决定要提升：共同祖先处一个来源、一个写入 API，两位读取者一致。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```\n<Child theme={theme} data={store} />\n``` store 对象仅在其切片变化时身份改变，但 theme 会切换。对已记忆化的 Child 预期会出现什么性能回退？",
    "options": [
      "任何 prop 身份变化（theme）都会重新渲染 Child，即使它只读 data —— 过宽 props 扩大重新渲染",
      "Child 只在 data 变化时重新渲染",
      "Memo 忽略所有 prop 变化",
      "Child 改读 AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Memo 浅比较每个 prop；传入无关的变动 props 会抵消它，所以应收窄每个叶真正需要的 props。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "场景：key={selectedUser.id} 包裹由 useState(prop) 种入的编辑表单。选另一个用户时草稿被重置因为？",
    "options": [
      "Props 会自动变更该草稿",
      "新 key = 新身份，React 重新挂载，useState 从新 prop 重新种入",
      "表单读 AsyncStorage",
      "Key 触发导航"
    ],
    "correctIndex": 1,
    "explanation": "以 key 驱动的重新挂载是实体身份变化时重置种入草稿状态的认可方式。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "hooks"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```\nconst onSelect = useCallback(id => choose(id), []);\n``` 传给已记忆化的行，而父级因无关状态重新渲染。这些行如何？",
    "options": [
      "因回调身份而重新渲染",
      "存在 useCallback 就总是重新渲染",
      "item/onSelect props 稳定时可跳出",
      "空依赖导致崩溃"
    ],
    "correctIndex": 2,
    "explanation": "稳定的回调加稳定的 item 引用满足 memo，所以无关的父级渲染不会级联到行。",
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
    "question": "场景：子组件变更 props.user.name = 'x' 后调用 onSave。下一次父级渲染可能回退或损坏因为？",
    "options": [
      "onSave 被忽略",
      "Props 是父级拥有的输入；变更使渲染不纯，该值可能被不一致地覆盖/抛弃",
      "名称必须在 AsyncStorage 中",
      "子组件不能调用回调"
    ],
    "correctIndex": 1,
    "explanation": "变更 props 破坏单向数据流契约，并与双重/并发渲染交互糟糕；更新必须经回调/状态流回。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```\n<Layout title={title}>{content}</Layout>\n``` 其中 content 是父级中只创建一次的变量元素。已记忆化 Layout 重新渲染吗？",
    "options": [
      "元素总是由 JSX 位置重建",
      "Memo 不能接收 children",
      "content 身份稳定（同一个元素对象），title 不变时帮助 memo 跳出",
      "title 会自动存入状态"
    ],
    "correctIndex": 2,
    "explanation": "复用同一元素对象保持 children 的引用相等，这是组合能保持 memo 有效的少数方式之一。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state-and-props",
      "performance"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```\nuseLayoutEffect(() => { measureRef.current?.measureInWindow((x,y,w,h)=>setSize(w)); }, []);\n``` 这里为什么用 layout effect 而不用 useEffect？",
    "options": [
      "Layout effect 运行在原生线程上",
      "测量/setSize 在绘制前完成，避免错误尺寸的闪烁",
      "它把尺寸持久到 AsyncStorage",
      "副作用不能读 ref"
    ],
    "correctIndex": 1,
    "explanation": "同步布局阶段更新在显示前提交，所以测量校正不会闪出一帧错误几何。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```\nuseEffect(() => { fetchUser(userId); }, []);\n``` userId 从 1 -> 2 -> 3 变化。会获取哪些？",
    "options": [
      "1、2 和 3 都获取",
      "都不获取",
      "事后只获取 3",
      "仅获取 1 —— 空依赖捕获挂载闭包，后来的 userId 变化不可见"
    ],
    "correctIndex": 3,
    "explanation": "缺失依赖意味着副作用从不重跑，所以它作用于过期的挂载时 userId（经典过期闭包）。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```\nconst inc3 = () => { setN(n => n + 1); setN(n => n + 1); setN(n => n + 1); };\n``` 从 n=0 开始，一次点按后最终 n 是多少？",
    "options": [
      "1（最后写入者胜出）",
      "在 StrictMode 中抛错",
      "下次渲染前保持 0",
      "3（函数式更新基于排队状态链式累加）"
    ],
    "correctIndex": 3,
    "explanation": "每个更新器收到前一个排队结果，所以三次递增在同一批处理中合成 +3。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "场景：滚动偏移保存在由 onScroll 更新的 ref 中，按钮在按压时读取 ref.current（无需重新渲染）。为什么用 ref 不用状态？",
    "options": [
      "Ref 持久到磁盘",
      "每次滚动事件用状态更新会每帧重新渲染屏幕；ref 按需静默读取最新值",
      "状态不能存数字",
      "Ref 在原生层动画"
    ],
    "correctIndex": 1,
    "explanation": "不驱动 UI 的高频值属于 ref；状态会为没人逐帧显示的数据搅动渲染。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "场景：useCallback(() => save(userId), [userId]) 传给已记忆化子组件；userId 跨渲染保持 5。回调身份如何？",
    "options": [
      "无论如何每次渲染都变",
      "userId 为 5 时稳定，使已记忆化子组件能跳出",
      "父级重新渲染时变化",
      "在渲染间存入 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "useCallback 按依赖缓存，所以未变的 userId 返回同一个函数，保持 memo 有效。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "performance"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "场景：组件用 useContext(ThemeContext)，但测试中没有挂载 Provider。它收到什么？",
    "options": [
      "createContext 的默认值（按其定义的安全占位或 undefined）",
      "首次渲染就崩溃",
      "自动出现的新 Provider",
      "导航状态"
    ],
    "correctIndex": 0,
    "explanation": "没有提供者时，默认值就是契约；测试/渲染必须挂载提供者或设计一个合理的默认。",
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
    "question": "```\nconst [s, dispatch] = useReducer(reducer, {status: 'idle'});\ndispatch({type: 'START'});\n``` reducer 对 START 返回 {status: 'loading'}。s.status 是什么？",
    "options": [
      "'loading' —— reducer 由 action 计算出下一状态",
      "重新挂载前保持 'idle'",
      "action 对象本身",
      "未改变，dispatch 需要 useState"
    ],
    "correctIndex": 0,
    "explanation": "dispatch 把动作喂给纯 reducer，其转换结果成为新状态，集中管理合法的状态变化。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "state-and-props"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "场景：TextInput 查询状态逐击键更新；FlatList 按 useDeferredValue(query) 过滤。快速输入感觉如何？",
    "options": [
      "过滤完之前输入被阻塞",
      "列表从不更新",
      "每次击键键盘关闭",
      "输入保持响应；列表短暂滞后于延迟查询后追上"
    ],
    "correctIndex": 3,
    "explanation": "延迟值把昂贵的列表渲染降级，让紧急输入先提交，然后过滤结果落地。",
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
    "question": "```\nfunction useFlag() { if (ready) { const [x] = useState(0); } return null; }\n``` ready 在渲染间切换 false->true。结果如何？",
    "options": [
      "没问题，条件钩子大体稳定就行",
      "钩子顺序违例错误 —— 渲染间钩子数变了",
      "只是 lint 提示，运行时没问题",
      "Ready 按 ref 读取"
    ],
    "correctIndex": 1,
    "explanation": "钩子必须无条件，因为 React 按调用顺序追踪它们；某次渲染跳过 useState 会破坏槽位映射。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "场景：被抛弃的并发渲染在渲染期间递增 countRef.current，然后提交的渲染读它。问题是什么？",
    "options": [
      "无问题，ref 是事务性的",
      "Ref 在抛弃时重置",
      "被抛弃渲染的变更泄漏进已提交的输出 —— 渲染期间写 ref 不纯且依赖顺序",
      "只有类组件有此问题"
    ],
    "correctIndex": 2,
    "explanation": "并发 React 可能抛弃渲染，所以渲染期间的副作用（如 ref 变更）不能保证与提交结果一致。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "debugging"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```\n<TextInput value={v} onChangeText={setV} inputMode='email' keyboardType='email-address' />\n``` 这个组合主要获得什么？",
    "options": [
      "适合邮箱的键盘加平台语义/自动填充意图",
      "仅更快的输入",
      "自动安全输入",
      "占位样式"
    ],
    "correctIndex": 0,
    "explanation": "keyboardType 选按键，inputMode/textContentType 声明意图，两者一起改善邮箱的小键盘、自动填充和返回行为。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "场景：onChangeText 在 8 字符最小密码的第 3 字符时就显示 'Invalid'，提交也会校验。更好的体验模式是什么？",
    "options": [
      "只校验提交，永不实时提示",
      "完全阻止输入越过无效状态",
      "输入时实时格式化提示，提交/失焦（触摸感知）时做权威最小长度检查",
      "逐击键向服务器校验"
    ],
    "correctIndex": 2,
    "explanation": "逐击键立即报错在输入中途唠叨；触摸/提交门控让提示及时而不狼来了。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "场景：代码字段设置了 contextMenuHidden（支持处），尝试长按粘贴。结果如何？",
    "options": [
      "粘贴菜单仅在这个字段被抑制",
      "全应用剪贴板访问都被禁用",
      "字段变为只读",
      "应用在 Android 上崩溃"
    ],
    "correctIndex": 0,
    "explanation": "该属性把菜单抑制限定到那个输入，对需要手动输入的一次性码字段有用。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```\n<TextInput ref={emailRef} defaultValue='' /> // uncontrolled, three fields\n``` 提交时如何收集值？",
    "options": [
      "经 ref（ref.current.value 的等价物 / onSubmitEditing 数据），因为没有状态镜像文本",
      "自动从单个状态对象取",
      "从 AsyncStorage 取",
      "不改成受控就无法提交"
    ],
    "correctIndex": 0,
    "explanation": "非受控字段把文本保存在原生层，所以提交经 ref/处理器读取，而不是一个受控状态对象。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "hooks"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "场景：错误应在字段离开后才出现。onBlur 设置 touched[name]=true 且错误仅在 touched 时渲染。失焦前，无效邮箱显示什么？",
    "options": [
      "立即红色错误",
      "焦点被夺回",
      "KeyboardType 改变",
      "尚未显示错误（原始状态），即使内部无效"
    ],
    "correctIndex": 3,
    "explanation": "已触摸门控把有效性（始终计算）和可见性（交互后）分开，避免过早喊错误。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "state-and-props"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "场景：SMS 验证码字段有 textContentType='oneTimeCode'。iOS 上短信到达时，用户得到什么？",
    "options": [
      "一个深色模式代码字段",
      "提供插入已收到验证码的自动填充建议",
      "数字的安全掩码",
      "自动提交到服务器"
    ],
    "correctIndex": 1,
    "explanation": "声明一次性验证码意图使 iOS 把短信验证码弹在键盘上方，一键插入。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "platform-specific"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```\n<TextInput placeholder='Search' placeholderTextColor='#999' style={{color: '#000'}} />\n``` 空状态与已输入文本的颜色分别是什么？",
    "options": [
      "都为 #999",
      "都为 #000",
      "占位符继承样式 color #000",
      "空时占位符为 #999；已输入文本为 #000"
    ],
    "correctIndex": 3,
    "explanation": "placeholderTextColor 只给空状态提示着色；style.color 管理实际输入文本。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "stylesheet"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "场景：每次击键都 await AsyncStorage.setItem('draft', wholeForm)。输入迟滞且废弃草稿留存。更好的做法是什么？",
    "options": [
      "防抖/在失焦或提交边界持久化，而不是逐击键",
      "保持原样，持久化是免费的",
      "逐击键存进路由参数",
      "每次按键清空存储"
    ],
    "correctIndex": 0,
    "explanation": "逐击键磁盘 I/O 伤害响应并且存垃圾；在有意义的边界持久化可同时解决两者。",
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
    "question": "```\n<TextInput multiline style={{height: 80}} value={bio} onChangeText={setBio} />\n``` 超过 80dp 的长简介会怎样？",
    "options": [
      "把整个屏幕永远推得更高",
      "永久截断在 80dp",
      "在 80dp 字段内内部滚动",
      "打开第二个输入框"
    ],
    "correctIndex": 2,
    "explanation": "有界多行字段在内部滚动内容，而不是无限增长布局。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "场景：付费按钮在 3 秒付款请求期间保持可用；用户双击。没有保护时可能的结果是什么？",
    "options": [
      "第二次点击被 RN 自动忽略",
      "键盘收起并取消",
      "导航重置表单",
      "重复的付款提交（双重扣款风险）"
    ],
    "correctIndex": 3,
    "explanation": "异步提交窗口需要进行中（禁用/加载）保护；移动端没有内在的双击去重。",
    "docUrl": "https://reactnative.dev/docs/textinput",
    "topics": [
      "inputs-and-forms",
      "networking"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```\n<Pressable onPressRetainOffset={false} onPress={save}>\n``` 手指从按钮开始，滑出 20dp，放开时仍在外部保持，然后返回在内部放开。onPress 会怎样？",
    "options": [
      "在最终内部放开时触发（保留默认的宽容行为）",
      "在滑出那刻触发",
      "触发两次",
      "在该游走模式下不触发，直到在内部重新按下"
    ],
    "correctIndex": 3,
    "explanation": "禁用了保留偏移时，离开边界会取消按压（像严格的原生按钮），必须在内部重新开始。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "场景：抽屉边缘 View 的 onStartShouldSetResponderCapture 对边缘触摸返回 true。边缘附近的子按钮如何？",
    "options": [
      "仍得到所有触摸（捕获无作用）",
      "捕获时崩溃",
      "仅在 iOS 上可用",
      "边缘触摸在捕获阶段被抽屉的认领夺走"
    ],
    "correctIndex": 3,
    "explanation": "捕获先运行祖先，所以返回 true 在下降到子组件前认领触摸 —— 这正是预期的抽屉手势接管。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "场景：一个 28x28 图标 Pressable 四边用 hitSlop={12}。有效触控目标约为多少？",
    "options": [
      "仍为 28x28（hitSlop 是视觉的）",
      "12x12",
      "RN 强制恰好 44x44",
      "52x52（每轴 28 + 12 + 12）"
    ],
    "correctIndex": 3,
    "explanation": "hitSlop 无形扩大命中矩形，把小字形变成约 52dp 的目标而不改变像素。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "场景：拖动中途 PanResponder 的 gestureState.numberActiveTouches 变为 2。正确解读是什么？",
    "options": [
      "第二根手指加入；捏合/多点触控处理可能开始（自定义逻辑或手势库）",
      "平移结束了",
      "ScrollView 接管了",
      "视图被卸载了"
    ],
    "correctIndex": 0,
    "explanation": "活动触摸数追踪此手势中的手指，提示可能出现捏合发端，简单 PanResponder 代码通常交给它处理。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "场景：FlatList 中一行 Pressable 在用户本想滚动列表时触发了 onPress。首先尝试哪些调整？",
    "options": [
      "完全移除 Pressable",
      "增大 windowSize",
      "设置 accessibilityRole='link'",
      "在行上用 delayPressIn 和/或响应者协商让滚动胜出意图，点按留给已定下的按压"
    ],
    "correctIndex": 3,
    "explanation": "按压与滚动仲裁靠延迟按压激活解决，使真正的滚动先认领触摸。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "场景：可拖卡片的 onResponderTerminationRequest 在父级 ScrollView 要求接管触摸时返回 false。结果如何？",
    "options": [
      "ScrollView 无论如何都胜出",
      "滚动和拖动以相同方式并行进行",
      "应用终止手势系统",
      "卡片保留响应者并继续拖动；滚动被拒绝该触摸"
    ],
    "correctIndex": 3,
    "explanation": "返回 false 拒绝终止，这正是子拖动抵御祖先滚动接管的方式。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```\n<Pressable delayPressOut={250} onPress={go}>\n``` 快速点按的按压视觉如何？",
    "options": [
      "放开后逗留约 250ms，导航反馈才完成",
      "从不显示",
      "按 250ms 网络时间延迟 onPress",
      "250ms 后重复 onPress"
    ],
    "correctIndex": 0,
    "explanation": "delayPressOut 保持释放回调/视觉，使快速点按在转场前仍有可感知的反馈。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "场景：加载期间一个透明全屏 View（无处理器，pointerEvents 默认）覆盖内容。下方的点按如何？",
    "options": [
      "穿透（无处理器 = 无认领）",
      "被阻挡 —— 即使没有 onPress，最顶层的 auto 视图也会认领命中测试",
      "仅在 iOS 上可用",
      "触发加载指示器"
    ],
    "correctIndex": 1,
    "explanation": "命中测试遵循最顶层的 auto 视图，与是否有处理器无关；真穿透覆盖层需要 pointerEvents='none'。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "场景：一个自定义可点 View 有 accessibilityRole='button' 但只有 16x16 且无 hitSlop。无障碍/可用性判定如何？",
    "options": [
      "没问题，角色修复尺寸需求",
      "16dp 是平台强制最小值",
      "角色承诺了按钮，但目标对触摸和开关用户都小到不可用；应把命中区增大到约 44dp",
      "角色应改成 'text'"
    ],
    "correctIndex": 2,
    "explanation": "播报语义和物理可操作性必须匹配；即使标签正确，小目标也违反运动无障碍指导。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "accessibility"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "场景：父级 View 在捕获阶段为轮播授予响应者，而内层 Pressable 期望点按。按钮上的点按如何？",
    "options": [
      "父级在捕获阶段先认领，除非捕获对点按意图的触摸返回 false，否则按钮可能挨饿",
      "按钮胜出（捕获只是建议）",
      "总是两者都触发",
      "捕获只影响鼠标"
    ],
    "correctIndex": 0,
    "explanation": "捕获阶段认领会抢在后代之前，所以贪心的祖先必须有选择地放弃才能保留子组件点按。",
    "docUrl": "https://reactnative.dev/docs/handling-touches",
    "topics": [
      "gestures-and-touch",
      "core-components"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```\nconst x = new Animated.Value(0);\nAnimated.event([null, {dx: x}], {useNativeDriver: true})(e, gestureState);\n``` 其中 gestureState.dx 为 40。x 变成多少？",
    "options": [
      "40，dx 直接映射到 x 上",
      "0（事件无法设值）",
      "随机弹簧结果",
      "一个新的 Value 对象"
    ],
    "correctIndex": 0,
    "explanation": "Animated.event 把手势字段绑到该值上，所以拖动距离驱动 x，而无需每次移动 setState。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "场景：抽屉在 JS 驱动上动画 left: -300 -> 0 时卡顿；切到带 useNativeDriver 的 transform translateX 后修复，因为？",
    "options": [
      "Transform 运行在合成器/原生侧，无需逐帧 JS 布局，而 left 每帧强制 Yoga 重排",
      "translateX 可序列化",
      "新 RN 不支持 left",
      "原生驱动增加弹簧"
    ],
    "correctIndex": 0,
    "explanation": "影响布局的属性每帧使测量失效；transform 廉价地移动已渲染图层，且能留在原生侧。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "场景：Animated.spring(v, {toValue: 1, tension: 40, friction: 7}) 对比 friction 为 20（更硬阻尼）的同一配置。手感差异是什么？",
    "options": [
      "时长相同（未用 friction）",
      "RN 中弹性从不过冲",
      "低 friction 过冲/弹跳更多后稳定；高 friction 稳定更平静",
      "Friction 改变 outputRange"
    ],
    "correctIndex": 2,
    "explanation": "弹簧阻尼决定过冲：低摩擦会越过目标振荡，高摩擦则临界阻尼式地收敛到目标。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "场景：用户抓住飞行中的卡片；处理器调用 v.stopAnimation() 后把触摸映射到 v。为什么先停止？",
    "options": [
      "否则正在运行的动画会不断覆盖手势想设的值",
      "停止只是装饰",
      "停止触发导航",
      "抓取时值重置为 0"
    ],
    "correctIndex": 0,
    "explanation": "正在进行的动画和手势同时写一个值会打架；停止把当前位置冻结作手势起点。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "gestures-and-touch"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "场景：v.interpolate({inputRange: [0, 0.5, 1], outputRange: [0, 100, 50]}) 在 0.75 求值得到什么？",
    "options": [
      "钳制到 100",
      "50",
      "75（100 与 50 停点之间中间）",
      "递减范围报错"
    ],
    "correctIndex": 2,
    "explanation": "停点 0.5->100 和 1->50 之间的分段内插把 0.75 精确放在中间即 75。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "场景：Animated 值监听器调用 setState；组件卸载时没有移除监听器。症状风险是什么？",
    "options": [
      "无风险，监听器会自动清理",
      "导航重置值",
      "样式冻结",
      "泄漏的监听器不断触发并对已卸载组件 setState（警告/日志噪声）"
    ],
    "correctIndex": 3,
    "explanation": "监听器活得比组件长，除非被移除；副作用清理要把 addListener 与移除配对，防止泄漏。",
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
    "question": "场景：Android（遗留设置）上 LayoutAnimation.configureNext(preset) 后 setState 没有动画。缺失的步骤是什么？",
    "options": [
      "某处用 useNativeDriver:true",
      "弹簧配置",
      "Metro 重载",
      "Android 上 UIManager.setLayoutAnimationEnabledExperimental(true) 的选择加入"
    ],
    "correctIndex": 3,
    "explanation": "Android 历史上用实验性 UIManager 标志门控 LayoutAnimation；没有它，configureNext 在那里静默无操作。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "platform-specific"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "场景：系统减少动态已开启，但首图视差在滚动时滑 300dp。正确处理是什么？",
    "options": [
      "缩短/禁用该视差运动，同时保留内容/状态过渡",
      "忽略它，iOS 设置不会进 RN",
      "禁用所有动画，包括按钮不透明度反馈",
      "强制浅色模式"
    ],
    "correctIndex": 0,
    "explanation": "减少动态指导去掉大幅非必要位移（视差/滑动），同时保留必要的状态/不透明度变化。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "场景：opacity = Animated.multiply(scale, fade)，两值都在变。依赖的样式如何更新？",
    "options": [
      "只能经 setState 监听器",
      "永不，multiply 是静态的",
      "派生节点在动画图中重算，无需 JS 重新渲染",
      "仅在导航时"
    ],
    "correctIndex": 2,
    "explanation": "派生 Animated 节点声明式组合值，脱离渲染路径、以动画速度更新。",
    "docUrl": "https://reactnative.dev/docs/animated",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "场景：JS 驱动（无原生驱动）的不透明度动画在 FlatList 快滑时停顿。根因和修复是什么？",
    "options": [
      "不透明度无法动画",
      "逐帧 JS/桥工作与滚动渲染争用；useNativeDriver 把帧移到 JS 之外",
      "FlatList 阻挡不透明度",
      "不透明度需要弹簧"
    ],
    "correctIndex": 1,
    "explanation": "JS 线程产帧与列表工作竞争；原生驱动动画没有这种争用。",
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
    "question": "```\nconst res = await fetch(url);\nconsole.log('ok?', res.ok); // url returns 404 with JSON body\n``` 日志和必需的处理是什么？",
    "options": [
      "fetch 抛错，由 catch 处理",
      "resolve 且 ok=false、status 404；代码必须按 ok/status 分支，而不是靠 catch",
      "ok=true，因为 fetch 成功了",
      "res.json() 自动抛错"
    ],
    "correctIndex": 1,
    "explanation": "传输成功而 HTTP 失败是已 resolve 的响应；只有网络层失败才 reject，所以状态检查才是错误路径。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```\nconst res = await fetch(deleteUrl, {method: 'DELETE'});\nif (res.status === 204) setDeleted(true);\nconst data = await res.json();\n``` 204 分支命中 json()。结果如何？",
    "options": [
      "json() 对空正文抛解析错误 —— 分支必须跳过解析",
      "data 干净地为 null",
      "data = {}",
      "Fetch 自动重试"
    ],
    "correctIndex": 0,
    "explanation": "204 表示无内容；解析空正文会抛错，所以必须用状态门控正文解析。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "debugging"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "场景：停滞连接上搜索获取挂起 60 秒；屏幕没有超时。正确的截止模式是什么？",
    "options": [
      "只用信号，它自己超时",
      "AbortController 加定时器（如 setTimeout 中止 / AbortSignal.timeout），在截止时取消并显示错误",
      "立即循环重试",
      "增大 windowSize"
    ],
    "correctIndex": 1,
    "explanation": "取消能力（信号）加截止定时器给 fetch 一个有界生命周期，并有可恢复的超时状态。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "场景：网页版靠 cookie 保持登录；RN fetch 没发 Cookie，API 返回 401。可能原因是什么？",
    "options": [
      "RN fetch 不能发请求头",
      "API 屏蔽移动 UA",
      "Metro 剥掉 cookie",
      "移动端 fetch 不自动共享浏览器 cookie 行为；credentials/cookie 处理是平台特定的，必须配置"
    ],
    "correctIndex": 3,
    "explanation": "假设网页会话 cookie 是经典移植错误；RN 需要按平台行为显式处理 credentials 或用令牌鉴权。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "platform-specific"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```\nfetch(base + '/search?q=' + userInput);\n``` userInput 是 'a&admin=true'。服务器收到什么？",
    "options": [
      "一个参数 q='a&admin=true'",
      "自动编码的空格",
      "总是 414 URI 过长",
      "q='a' 外加伪造的 admin=true 参数 —— 未编码拼接破坏了边界"
    ],
    "correctIndex": 3,
    "explanation": "裸 & 会拆分参数；encodeURIComponent/URLSearchParams 保持单个逻辑值并防止参数注入。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "inputs-and-forms"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "场景：乐观点赞立即增加；服务器回复 409（已以不同方式点过）。客户端正确行为是什么？",
    "options": [
      "保留乐观值，它是真实来源",
      "无限重试 POST",
      "清空 AsyncStorage",
      "回滚乐观变更（及派生计数），并显示服务器状态/错误"
    ],
    "correctIndex": 3,
    "explanation": "乐观是暂定的：拒绝要求补偿本地变更，使 UI 与服务器真实情况重新收敛。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "场景：POST /charge 发生模糊超时（请求可能已落地）。自动重试决策是什么？",
    "options": [
      "盲重试 3 次，超时安全",
      "改用 GET 重试",
      "用新 key 再 POST",
      "不要盲重试非幂等扣款；用幂等键/状态端点来协调"
    ],
    "correctIndex": 3,
    "explanation": "非幂等操作的模糊超时有双重扣款风险；安全重试需要幂等键或服务端协调。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```\nfetch(url, {headers: {Authorization: 'Bearer ' + token}});\nconsole.log(token);\n``` 审查发现是什么？",
    "options": [
      "没问题，令牌是公开的",
      "请求头名必须全小写",
      "Bearer 需要 HTTP 而不是 HTTPS",
      "令牌不得记录，也不得明文存入 AsyncStorage；应使用安全存储和脱敏日志"
    ],
    "correctIndex": 3,
    "explanation": "Bearer 令牌是账户凭证；记录或明文持久化会泄漏它，所以安全存储和日志卫生是强制的。",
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
    "question": "场景：五个屏幕各自手写基准 URL、鉴权头和 401 处理且彼此漂移。中央 API 客户端如何修复？",
    "options": [
      "到处取消状态检查",
      "禁用 fetch 缓存",
      "对所有调用统一基准 URL、鉴权注入、401 时刷新和错误映射",
      "把逻辑移到 StyleSheet"
    ],
    "correctIndex": 2,
    "explanation": "单个客户端使跨切面网络策略统一，而不是逐屏复制粘贴并分歧。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "state-and-props"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "场景：令牌过期；八个并行调用都得到 401。正确的刷新流程是什么？",
    "options": [
      "八次并行刷新，再八次重试",
      "单飞刷新（一次交换）、存新令牌、把每个原请求重试一次",
      "不刷新就重试原请求",
      "第一次 401 就强制退出登录"
    ],
    "correctIndex": 1,
    "explanation": "去重刷新防止踩踏/令牌失效竞态，并把每个请求的重试限定为一次。",
    "docUrl": "https://reactnative.dev/docs/network",
    "topics": [
      "networking",
      "storage"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "场景：登录用四次顺序 await 的 setItem 写首选项；第二次后应用被杀。重新启动时首选项如何？",
    "options": [
      "全有或全无（原子性）",
      "可能两个新加两个旧 —— 顺序写入不是事务",
      "都没有，被杀回滚一切",
      "改写到服务器"
    ],
    "correctIndex": 1,
    "explanation": "没有事务分组时，序列中途崩溃会留下混合代次；multiSet 缩小但不消除那个窗口。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "场景：两个库都用键 'session'。应用退出登录时移除 'session'。症状是什么？",
    "options": [
      "什么都不发生，键会自动命名空间",
      "键按每个库加密",
      "移除只针对最后写入者",
      "另一个库的 session 也被删除 —— 平面存储需要 'app:session' 这类前缀键"
    ],
    "correctIndex": 3,
    "explanation": "单一平面字符串映射意味着未加前缀的键会在功能/库间冲突；命名空间限定归属和清除范围。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "场景：用户删除并重装应用；AsyncStorage 中的引导（onboarding）标记如何？",
    "options": [
      "自动从沙盒备份恢复",
      "随已卸载的沙盒一起消失；标记回到首次运行默认值",
      "卸载时上传到服务器",
      "默认保存在设备钥匙串中"
    ],
    "correctIndex": 1,
    "explanation": "应用沙盒存储随卸载而亡；活过重装需要服务端账户状态，而不是设备键。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "platform-specific"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```\nconst keys = await AsyncStorage.getAllKeys();\nconst vals = await AsyncStorage.multiGet(keys);\n``` 在启动时有 20,000 个键。预期成本如何？",
    "options": [
      "很重：启动时加载/桥接整个字符串映射；需要小键设计",
      "无关紧要，AsyncStorage 是数据库",
      "不可能，getAllKeys 上限 100",
      "比一次 getItem 更快"
    ],
    "correctIndex": 0,
    "explanation": "批量读取把每个值跨桥物化；AsyncStorage 适合小首选项集，不适合两万条记录的数据集。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "场景：旧版本存的首选项对象 {theme:'dark', v:1}；新版本预期 {theme, v:2, fontScale}。启动读取会做什么？",
    "options": [
      "缺 fontScale 而崩溃",
      "把对象送到服务器修复",
      "版本感知的迁移/默认填充（并重新保存），而不是信任旧结构",
      "删除所有键"
    ],
    "correctIndex": 2,
    "explanation": "已存的版本字段让启动代码用默认值把遗留结构向前迁移，而不是传播 undefined 字段。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```\nawait AsyncStorage.setItem('flag', 'null');\n(await AsyncStorage.getItem('flag')) === null;\n``` 结果如何？",
    "options": [
      "true —— 已存的 'null' 会自动解析回来",
      "读取 'null' 时抛错",
      "false —— 字符串 'null'（四个字符）不是 null；缺失应用 removeItem",
      "getItem 对字符串返回 undefined"
    ],
    "correctIndex": 2,
    "explanation": "AsyncStorage 原样返回字符串；缺失（removeItem）和字面字符串 'null' 对键和相等比较是可观察的不同。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "场景：在已 root 设备的取证转储中从 AsyncStorage 读到鉴权令牌。流程失误是什么？",
    "options": [
      "无失误，AsyncStorage 静态加密",
      "秘密应放在平台安全存储（Keychain/Keystore），而不是明文沙盒文件",
      "令牌应放在路由参数中",
      "getItem 读取时加密了它"
    ],
    "correctIndex": 1,
    "explanation": "明文沙盒存储（外加备份/日志）暴露令牌；系统密钥库才是凭证应有的家。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "networking"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```\ntry { data = JSON.parse(raw); } catch { data = defaults; }\n``` raw 为 '{corrupt'。启动行为如何？",
    "options": [
      "启动时以解析错误崩溃",
      "把 raw 发到服务器",
      "回退到默认值，并可用干净值覆写损坏数据",
      "无限重试循环"
    ],
    "correctIndex": 2,
    "explanation": "在存储边界有保护地解析把损坏从启动崩溃转成可恢复的默认值路径。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "场景：手动编辑/备份恢复后，解析后的首选项 theme=42（数字）。防御性读取如何做？",
    "options": [
      "信任它，JSON 类型会被遵从",
      "原样重新字符串化它",
      "对字段做结构/类型校验，对无效条目逐字段回退到默认值",
      "在生产环境崩溃以暴露损坏"
    ],
    "correctIndex": 2,
    "explanation": "合法 JSON 也可能结构错误；逐字段校验把坏数据限制在其字段内，而不让下游渲染出错。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "debugging"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "场景：退出时持久化 6 键首选项组。与六次 await 的 setItem 相比，multiSet 主要买到了什么？",
    "options": [
      "加密",
      "自动版本化",
      "更少的桥往返和更窄的部分写入窗口",
      "服务器同步"
    ],
    "correctIndex": 2,
    "explanation": "一次批处理原生调用减少异步开销，也减少写相关键组时崩溃交错的窗口。",
    "docUrl": "https://reactnative.dev/docs/asyncstorage",
    "topics": [
      "storage",
      "performance"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```\nPlatform.select({ios: 'a', android: 'b'})\n``` 在网页上。结果是什么？",
    "options": [
      "'a'（第一个键胜出）",
      "抛不变量错误",
      "'b'，经原生回退",
      "undefined —— 没有 web/native/default 条目匹配"
    ],
    "correctIndex": 3,
    "explanation": "select 需要 web/default 条目才能服务网页目标；缺失条目返回 undefined，而不是猜另一个系统的值。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "场景：Widget.web.js、Widget.native.js 和 Widget.js 都存在；为网页打包而 import './Widget'。Metro 加载哪个？",
    "options": [
      "Widget.native.js",
      "总是 Widget.js",
      "Widget.web.js（平台扩展在网页上胜出）",
      "三者合并"
    ],
    "correctIndex": 2,
    "explanation": "解析器顺序优先目标平台文件，然后原生/通用回退，所以网页得到它的 .web.js 变体。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```\nconst pad = Platform.OS === 'ios' ? 20 : Platform.OS === 'android' ? 12 : 8;\n``` 加上以后新增的 'windows' 目标。与 Platform.select 相比的维护问题是什么？",
    "options": [
      "无问题，三元可无限扩展",
      "三元不能带类型",
      "分散的分支掩盖了缺失平台；select 映射在一个地方声明每个目标（及默认）",
      "select 在原生层惰性求值"
    ],
    "correctIndex": 2,
    "explanation": "集中式的 select 映射使逐平台覆盖可审计；嵌套三元会藏住哪些目标被忘了。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "场景：Android 覆盖层用 Dimensions.get('screen').height 定尺寸，结果部分位于导航栏下。正确来源是什么？",
    "options": [
      "'screen' 是对的，系统栏在它里面",
      "PixelRatio.get()",
      "useWindowDimensions().screen",
      "'window'（应用可用区域），或 screen 减内边距以处理系统栏下的内容"
    ],
    "correctIndex": 3,
    "explanation": "Android 上 screen 包含系统栏，而 window 是应用区域；覆盖层必须按 window（加安全区内边距）定尺寸/偏移。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "场景：3x 设备上 PixelRatio.roundToNearestPixel(0.6) 用于边框宽度。目的何在？",
    "options": [
      "换算为物理 px",
      "取整字号",
      "设置滚动偏移",
      "把 0.6dp 吸附到整物理像素边界（约 0.67dp），使细线保持清晰"
    ],
    "correctIndex": 3,
    "explanation": "分数 dp 边框在高密度屏上跨像素模糊；取整到像素边界使细线锐利。",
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
    "question": "场景：首次渲染后调用 allowRTL(true) 期望立即镜像。可见效果是什么？",
    "options": [
      "整棵树立即镜像",
      "重启应用前什么都不发生 —— 布局方向在原生层级创建时就固定了",
      "只有新 Text 镜像，视图不变",
      "Metro 重载可应用它"
    ],
    "correctIndex": 1,
    "explanation": "翻转 RTL 改变原生布局方向，发生在层级创建时，因此需要重启/重建才能一致地应用。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "场景：Android 半透明状态栏配照片页眉；标题位于时钟下方。缺失的是什么部分？",
    "options": [
      "更大的字体",
      "针对半透明栏的顶部安全区内边距处理（SafeAreaView/useSafeAreaInsets）",
      "深色模式",
      "PixelRatio 取整"
    ],
    "correctIndex": 1,
    "explanation": "半透明使内容能绘制在系统栏后方，把内边距责任转给应用布局。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "core-components"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "场景：共享阴影样式在 iOS 上可用；Android 显示平面卡片，且共享代码的 'works on my iPhone' 检查通过了。流程修复是什么？",
    "options": [
      "在两个系统上都实际运行平台变体 —— 平台分歧会从共享 JS 中静默出现",
      "多加 shadow 属性",
      "到处禁用阴影",
      "使用 .web.js 文件"
    ],
    "correctIndex": 0,
    "explanation": "平台分歧的渲染（elevation 对阴影、手势、解析器）意味着单系统验证无法证明共享代码。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "debugging"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```\nconst scheme = useColorScheme();\nconst bg = scheme === 'dark' ? '#000' : '#fff';\n``` 用户在应用打开时切换系统深色模式。背景如何？",
    "options": [
      "直到重启才变",
      "变成平台蓝",
      "实时更新 —— 钩子订阅 Appearance 变化并重新渲染",
      "仅导航时更新"
    ],
    "correctIndex": 2,
    "explanation": "useColorScheme 订阅而不是快照，所以派生颜色无需重新启动就跟随系统主题变化。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "stylesheet"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "场景：只有 Widget.native.js 和 Widget.js 存在；为 iOS 打包。Metro 选哪个？",
    "options": [
      "Widget.js（native 仅 Android）",
      "两者合并",
      "Widget.native.js —— 链中排在普通 .js 之前的共享原生回退",
      "错误：文件含糊"
    ],
    "correctIndex": 2,
    "explanation": ".native.js 是 iOS+Android 通用变体；没有 .ios.js 时，它胜过通用 .js 回退。",
    "docUrl": "https://reactnative.dev/docs/platform-specific-code",
    "topics": [
      "platform-specific",
      "expo-and-tooling"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "场景：codegen 规范给 Fabric 组件加了 prop 'level: Int32'。重新生成并构建后，JS 传 level='high' 会怎样？",
    "options": [
      "静默强制转为 0",
      "浮现类型/codegen 不匹配（编译/开发错误），而不是静默的错误原生值",
      "运行时忽略 level",
      "Metro 把字符串转 int"
    ],
    "correctIndex": 1,
    "explanation": "规范驱动的胶水代码跨边界强制 props 类型，所以类型错误的传值会可见地失败，而不是损坏原生状态。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "场景：TurboModule 同步方法在 JS 调用路径上解析 5MB 载荷。用户点按冻结因为？",
    "options": [
      "JSI 反正都是异步的",
      "TurboModule 不能解析",
      "桥队列得很好",
      "同步原生工作阻塞 JS 线程整段时长；重工作应放在异步方法里"
    ],
    "correctIndex": 3,
    "explanation": "同步 JSI 返回看起来免费 —— 调用方仍卡在工作时长上；异步 API 让 JS 线程保持响应。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "场景：构建失败：原生 'getCount' 返回 String，但规范声明 number。Codegen 校验发现了什么？",
    "options": [
      "样式拼写错误",
      "构建时规范/实现签名不匹配",
      "缺失 AsyncStorage 键",
      "慢网络"
    ],
    "correctIndex": 1,
    "explanation": "两侧都源自同一规范，所以原生签名分歧会在编译时失败，而不是产生运行时惊喜。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```\nconst n = TurboModules.Math.add(2, 3); // sync spec: add(a,b): number\n``` n 是什么？",
    "options": [
      "Promise<number>",
      "经 JSI 同步得到 5",
      "重新加载前为 undefined",
      "一个导航动作"
    ],
    "correctIndex": 1,
    "explanation": "同步规范方法直接在进程内返回值，没有 promise 或桥队列参与。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "场景：迁移期间新 Fabric 屏幕嵌入了遗留原生视图管理器组件。什么使这成为可能？",
    "options": [
      "遗留组件在 Fabric 中被禁止",
      "Codegen 重写了旧组件",
      "Metro 把 .js 别名到原生",
      "Fabric/旧架构互操作层在增量迁移中桥接组件模型"
    ],
    "correctIndex": 3,
    "explanation": "互操作垫片让新旧组件系统逐屏共存，使迁移是增量的，而不是一次性大改。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```\nimport {TurboModuleRegistry} from 'react-native';\nconst m = TurboModuleRegistry.getEnforcing('Missing');\n``` 启动时会怎样？",
    "options": [
      "静默返回 null",
      "立即抛不变量错误 —— 对未链接模块快速失败",
      "创建一个空模块",
      "回退到 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "getEnforcing 把缺失的注册变成早期、可诊断的崩溃，而不是之后的方法未定义错误。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "debugging"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "场景：屏幕在副作用中加了原生事件监听器又从不移除；反复进出导航后每个事件回调倍增。如何修复？",
    "options": [
      "增大原生缓冲区",
      "把屏幕记忆化",
      "在副作用清理中移除订阅（remove/removeListeners），像钩子拆卸一样",
      "重启 Metro"
    ],
    "correctIndex": 2,
    "explanation": "原生发射器保留 JS 回调；不清理时每次挂载都加上一个活着的处理器，向过期实例投递。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "hooks"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "场景：Fabric onChange 处理器从类似文本输入的原生组件读取 e.nativeEvent.text。文本的来源是什么？",
    "options": [
      "AsyncStorage",
      "导航参数",
      "平台组件发出的、规范声明的原生事件载荷",
      "一次 fetch 响应"
    ],
    "correctIndex": 2,
    "explanation": "Fabric 事件携带规范定义的原生载荷，所以文本从原生侧以带类型的形式随每个变化事件到达。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "场景：开发者把琐碎的 a+b 包进 TurboModule 并发布。审查结论如何？",
    "options": [
      "理想的原生用法",
      "被 codegen 禁止",
      "坏味道：为 JS 琐碎工作付出跨界/链接/线程成本；原生模块应留给平台能力或重原生工作",
      "总让应用更快"
    ],
    "correctIndex": 2,
    "explanation": "原生模块在硬件/系统/重工作上才挣得复杂度；JS 中的琐碎计算避免了链接和生命周期风险。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "performance"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "场景：启用新架构使仅遗留库无法链接/渲染。库作者必需的动作是什么？",
    "options": [
      "提供 codegen 规范/兼容新架构的实现（或在支持处依赖互操作）",
      "让用户永远留在旧架构",
      "重命名 JS 入口文件",
      "把它加入 AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "Fabric/TurboModules 期望规范驱动的实现；仅遗留模块在新渲染器下需要更新或互操作垫片。",
    "docUrl": "https://reactnative.dev/docs/turbo-native-modules-introduction",
    "topics": [
      "native-modules",
      "expo-and-tooling"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "场景：开发构建滚动 20fps，同一台中端设备 release 构建 58fps。结论是什么？",
    "options": [
      "Release 在作弊",
      "Hermes 只存在于 release",
      "设备自我升级了",
      "开发开销扭曲了剖析；应按代表性硬件上的 release 构建判断卡顿"
    ],
    "correctIndex": 3,
    "explanation": "开发工具（未压缩 JS、红盒子、Fast Refresh）膨胀帧时；设备上的 release 数字才是用户的预算。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "场景：点按一行动画前触发 900ms 的过滤/排序，视觉上无响应。第一诊断工具是什么？",
    "options": [
      "剖析设备上的 JS 线程/长任务，先确认 JS 阻塞再优化",
      "重写所有行",
      "提高 windowSize",
      "启用深色模式"
    ],
    "correctIndex": 0,
    "explanation": "点按路径上长同步 JS 工作可直接测量；先剖析使修复对准真正饱和的线程。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "场景：一行把 4032x3024 照片解码成 80dp 缩略图。更廉价的流水线是什么？",
    "options": [
      "更大的 hitSlop",
      "提供/渲染接近显示尺寸的缩略图衍生图，以减少解码成本和内存带宽",
      "禁用缓存",
      "使用 tintColor"
    ],
    "correctIndex": 1,
    "explanation": "解码成本随源像素增长；显示尺寸的衍生图能快速解码，并在快滑时保持更多单元格常驻。",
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
    "question": "```\nconst Row = React.memo(({item, theme}) => ...);\n``` ThemeContext 值变化但 item 未变。Row 如何？",
    "options": [
      "跳出（memo 阻止上下文）",
      "重新渲染 —— 消费的值变化了，上下文传播绕过 memo",
      "挂载后再不重新渲染",
      "移到原生线程"
    ],
    "correctIndex": 1,
    "explanation": "Memo 守的是 props 而非上下文：被消费的上下文变化了仍按设计重新渲染子树。",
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
    "question": "场景：onScroll 处理器测量一个视图（:measure），setState 其高度，布局偏移，处理器再次触发……最佳修复方向是什么？",
    "options": [
      "打断 测量->setState->布局 循环：原生驱动值、ref 或节流/次优读取",
      "更频繁测量",
      "增加更多状态",
      "禁用滚动"
    ],
    "correctIndex": 0,
    "explanation": "滚动处理器中同步的测量/setState 循环会抖动帧；经 ref/原生值读取可消除循环。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "场景：每秒 200 次发送传感器 tick 的微小原生模块调用使 JS 饱和。架构修复是什么？",
    "options": [
      "批处理/合并原生上报（更少更大的消息，适用时用 JSI/新架构）",
      "在 JS 循环中调用得更慢",
      "把结果字符串化到 AsyncStorage",
      "增大超时"
    ],
    "correctIndex": 0,
    "explanation": "逐条消息的序列化跨界成本主导；批处理直接减少桥/线程争用。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "native-modules"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```\nconst data = JSON.parse(hugeBody); // 4MB, inside onPress\nnavigate('Details');\n``` 点按在导航前感觉冻结，因为？",
    "options": [
      "导航很慢",
      "同步解析整时长阻塞 JS 线程，延迟转场工作",
      "JSON.parse 是网络受限的",
      "Details 需要 AsyncStorage"
    ],
    "correctIndex": 1,
    "explanation": "多兆字节同步解析垄断 JS 线程；应推迟/分块，或移出点按路径。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "networking"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "场景：启用 Metro inline-requires 使冷启动降约 800ms。机制是什么？",
    "options": [
      "包缩减到无",
      "大多数 require() 推迟到首次使用，所以启动不再急切求值每个传递模块",
      "打包时生成 Hermes 字节码",
      "图片惰性加载"
    ],
    "correctIndex": 1,
    "explanation": "惰性 require 执行跳过未使用模块的预先求值，减少可交互时间。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "expo-and-tooling"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "场景：列表数据每秒更新；稳定键使只有变化的行重新渲染，因为？",
    "options": [
      "键压缩更新",
      "windowSize 增长",
      "原生驱动介入",
      "单元格身份稳定使 FlatList 复用/跳过未变行（配合 memo），而不是重新挂载加重新测量搅动"
    ],
    "correctIndex": 3,
    "explanation": "稳定身份是回收和 memo 跳出的基底；不稳定键使每次更新看起来像整表替换。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "lists-and-scrolling"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "场景：已发布构建有不明卡顿；团队猜测图片修复搞了一个迭代而无效。他们跳过了第一步什么？",
    "options": [
      "在设备上剖析 JS 线程/帧以定位长任务/出错线程",
      "更多猜测，更广",
      "到处 windowSize=21",
      "深色模式"
    ],
    "correctIndex": 0,
    "explanation": "未测量的优化打错线程的概率和打对一样大；剖析能分离 JS、原生渲染和解码原因。",
    "docUrl": "https://reactnative.dev/docs/performance",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "场景：LogBox 显示同一警告 ×250 计数器在滚动时攀升。解读是什么？",
    "options": [
      "一则警告逐渲染/滚动 tick 触发（如一行内）—— 找到发出该警告的组件",
      "250 个不同缺陷",
      "受影响用户 250 次",
      "电池 250 单位"
    ],
    "correctIndex": 0,
    "explanation": "聚合计数暴露循环：逐渲染重复的相同警告指向热点代码，而不是 250 个独立缺陷。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "场景：草稿保留缺陷编辑时从不重现，只在全新安装上出现。为什么？",
    "options": [
      "Fast Refresh 清除存储",
      "Fast Refresh 保留状态并跳过挂载初始化器，把冷启动种入缺陷藏到重新加载前",
      "编辑修复了 AsyncStorage",
      "生产构建加上了该缺陷"
    ],
    "correctIndex": 1,
    "explanation": "保留的状态绕过新用户走的初始化路径；完整重新加载才能重现它。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "hooks"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```\n<ErrorBoundary fallback={<Text>Oops</Text>}>\n  <Screen />\n</ErrorBoundary>\n``` Screen 的 onPress 抛错。边界结果如何？",
    "options": [
      "显示 Oops 回退",
      "有时崩溃",
      "不捕获该处理器错误 —— 它作为普通异常传播，除非处理器自己捕获",
      "自动导航回家"
    ],
    "correctIndex": 2,
    "explanation": "边界捕获渲染阶段的子树错误；事件处理器/异步抛错发生在 React 渲染提交之外，需要本地处理。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "场景：生产崩溃报告写 'bundle line 1 col 48213'。团队上传了该构建的 source map。分诊获得什么？",
    "options": [
      "更快的包",
      "压缩帧对应的原始文件/行/函数，使崩溃可操作",
      "OTA 投递",
      "深色模式"
    ],
    "correctIndex": 1,
    "explanation": "Source map 把压缩后的生产栈符号化回已编写的代码位置。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```\nLogBox.ignoreLogs(['Warning: ...third-party...']);\n``` 在开发中。对该库警告的效果是什么？",
    "options": [
      "库被修补了",
      "匹配的开发消息被抑制而已；底层行为仍继续，生产不受影响",
      "警告变成错误",
      "Metro 停止打包该库"
    ],
    "correctIndex": 1,
    "explanation": "ignoreLogs 在开发中按模式过滤显示；它既不修复起因，也不作用于生产报告。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "场景：子组件显示过期总额。DevTools 组件检查显示父级传 total=5 而状态为 9。下一步怎么办？",
    "options": [
      "向上追踪：找到过期 prop 的计算/记忆化处（通常是父级依赖/memo 问题）",
      "在子组件加更多 console 日志",
      "盲目重启 Metro",
      "清除 AsyncStorage"
    ],
    "correctIndex": 0,
    "explanation": "看到收到的 props 把过期定位到来源（父级派生/memo），而不是在叶组件里凭猜测记日志。",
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
    "question": "场景：编辑后，Fast Refresh 下旧会话的怪异全局状态残留。用开发菜单 Reload 如何修复？",
    "options": [
      "清除 AsyncStorage",
      "以全新的 JS 上下文重新执行包（单例/全局重置为初始）",
      "重建原生代码",
      "仅清除缓存"
    ],
    "correctIndex": 1,
    "explanation": "Reload 是 JS 冷重启；Fast Refresh 有意保留正在运行的上下文及其累积的全局变量。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "场景：屏幕开发中正常，release 中白屏并带链接类错误。首选怀疑什么？",
    "options": [
      "样式值",
      "字体缩放",
      "只在 __DEV__ 的分支与 release 变体的原生链接/压缩差异，开发构建掩盖了它们",
      "FlatList 的键"
    ],
    "correctIndex": 2,
    "explanation": "仅发布版故障集中在构建变体差异：死代码消除、原生链接和压缩器敏感性。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "native-modules"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "场景：一份原生崩溃报告只附 .so/.dylib 回溯。要可操作分诊还需要什么？",
    "options": [
      "用户密码",
      "样式令牌",
      "构建变体/ABI、系统/设备、应用版本和 JS 复现步骤，以把符号映射到功能",
      "仅包体积"
    ],
    "correctIndex": 2,
    "explanation": "环境加版本加复现上下文把不透明的原生帧变成可追踪的缺陷。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "platform-specific"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```\nconst raw = await AsyncStorage.getItem('prefs');\nconst prefs = JSON.parse(raw);\n``` raw 在写入中途被杀时截断。没有 try/catch 时，启动会怎样？",
    "options": [
      "自动返回默认值",
      "JSON.parse 等待更多数据",
      "原生层修复 JSON",
      "启动解析时抛错并使启动崩溃；有保护的解析回退到默认值"
    ],
    "correctIndex": 3,
    "explanation": "截断的已存 JSON 是现实的启动崩溃向量；捕获并用默认值可将其限制住。",
    "docUrl": "https://reactnative.dev/docs/debugging",
    "topics": [
      "debugging",
      "storage"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "场景：队友在 CNG 项目中手工编辑了生成的 ios/Podfile；下次 prebuild/build 会重新生成原生文件。那手工编辑会如何？",
    "options": [
      "永久保留",
      "应用到 JS 包",
      "自动升为 app.json",
      "丢失 —— 应改为配置插件，因为原生文件夹由生成"
    ],
    "correctIndex": 3,
    "explanation": "CNG 把配置/插件当真实来源；未记录的原生编辑在重生时会被覆盖。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "场景：纯 JS 缺陷修复（无原生变化）必须今天到达已安装应用，且无需商店审核。机制是什么？",
    "options": [
      "向兼容 runtimeVersions 的 EAS Update OTA",
      "仅 eas build 一个新二进制",
      "Expo Go 重新扫 QR 码",
      "推送到 npm"
    ],
    "correctIndex": 0,
    "explanation": "OTA 的 JS/资源更新立即部署到匹配的原生运行时；只有原生变化才迫使用商店重新构建。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "场景：某库需要 AndroidManifest/plist 中的权限。CNG 中的常用做法是什么？",
    "options": [
      "新增/维护一个在 prebuild 时应用原生修改的配置插件",
      "直接编辑 android/ 并提交",
      "在组件里硬编码",
      "在 StyleSheet 中设置"
    ],
    "correctIndex": 0,
    "explanation": "插件在每次生成时可复现地编码原生微调，替代脆弱的手工编辑生成文件。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "platform-specific"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "场景：应用需要 Expo Go 中没有的自定义原生模块，但仍想用 Fast Refresh。路径是什么？",
    "options": [
      "构建含该模块的 expo-dev-client 开发构建，并连到 Metro",
      "留在 Expo Go 并抱有希望",
      "先发布到商店",
      "在 Go 中用网页导出"
    ],
    "correctIndex": 0,
    "explanation": "开发构建嵌入任意原生代码，同时保留固定 Expo Go 运行时给不了的 Metro/Fast Refresh。",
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
    "question": "场景：SDK 升级后，刚用 npm 安装的相机包 'latest' 在开发构建中原生崩溃。首个补救是什么？",
    "options": [
      "随机降级 SDK",
      "清除 AsyncStorage",
      "锁定 SDK 兼容版本（expo install <pkg>）并重建开发客户端",
      "禁用 Hermes"
    ],
    "correctIndex": 2,
    "explanation": "与 SDK 锁定的原生/JS 配对必须匹配；装上经过测试的版本并重建二进制可解决版本偏差。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```\n// app.config.js\nexport default ({config}) => ({...config, extra: {apiUrl: process.env.API_URL}});\n``` 这里为什么要用函数配置？",
    "options": [
      "样式原因",
      "它启用 TypeScript",
      "它给应用签名",
      "在配置解析时按构建环境计算的环境相关值（staging 与生产 API URL）"
    ],
    "correctIndex": 3,
    "explanation": "函数配置在构建/启动时求值环境，所以同一代码库按环境生成清单。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "networking"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "场景：预览构建仍在使用生产环境变量。eas.json 的补救是什么？",
    "options": [
      "编辑组件",
      "按配置档手动重命名 app.json",
      "把键存入 AsyncStorage",
      "在 eas.json 中定义带逐配置档 env/分发设置的构建配置档"
    ],
    "correctIndex": 3,
    "explanation": "eas.json 配置档可复现地把 development/preview/production 构建设置与应用配置分开。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "场景：在 Expo Go 中导入蓝牙原生库抛出链接错误。解释和路径是什么？",
    "options": [
      "二维码过期",
      "移动端禁止蓝牙",
      "Metro 打不了蓝牙的包",
      "Expo Go 是没有该模块的固定运行时；应改用自定义开发构建（或受支持的库）"
    ],
    "correctIndex": 3,
    "explanation": "未知原生代码不能注入预构建的 Go 应用；开发客户端二进制把它链接进来。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "场景：升级后构建神秘失败。`npx expo-doctor` 的作用是？",
    "options": [
      "重写原生代码",
      "发布应用",
      "优化图片",
      "运行 Expo 诊断检查（版本/配置/常见误配置），提前浮现已知破坏"
    ],
    "correctIndex": 3,
    "explanation": "Doctor 把常见升级/配置陷阱固化为检查，把神秘失败收窄到已知问题。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "debugging"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "场景：为新原生运行时构建的 OTA JS 更新到达旧二进制并崩溃。缺失的保护是什么？",
    "options": [
      "runtimeVersion 门控使更新只投递给兼容的原生运行时",
      "更大的包",
      "深色模式",
      "更多 RAM"
    ],
    "correctIndex": 0,
    "explanation": "运行时版本化防止 JS/原生不匹配的投递；不兼容的安装安全地跳过/拒绝更新而不是崩溃。",
    "docUrl": "https://docs.expo.dev/more/glossary-of-terms",
    "topics": [
      "expo-and-tooling",
      "native-modules"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```\n<Pressable accessibilityState={{expanded: open}}>\n``` VoiceOver 切换时播报什么？",
    "options": [
      "标签加 expanded/collapsed 状态变化",
      "只有标签，和关闭时一样",
      "焦点离开前什么都不播报",
      "仅当角色是 link 时播报 expanded"
    ],
    "correctIndex": 0,
    "explanation": "accessibilityState 把动态属性与标签分开传达，所以辅助技术播报新的展开状态。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "state-and-props"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "场景：一个可点卡片 View 有 onPress 和标签，但 VoiceOver 把它读作纯文本。缺失的是什么部分？",
    "options": [
      "更大的字体",
      "hitSlop",
      "深色模式",
      "accessibilityRole='button'（或真正的 Pressable/Button），使其作为控件被播报和激活"
    ],
    "correctIndex": 3,
    "explanation": "角色告诉辅助技术这是可激活的控件；没有它，尽管有触摸处理，该元素仍是惰性文本。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "gestures-and-touch"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```\n<View importantForAccessibility='no-hide-descendants'>\n``` 包裹 Android 上的装饰插图。遍历效果是什么？",
    "options": [
      "插图优先可聚焦",
      "触摸被转发",
      "里面的文本转大写",
      "子树从屏幕阅读器遍历中排除，但仍可见"
    ],
    "correctIndex": 3,
    "explanation": "no-hide-descendants 无视觉或触摸变化地把子树从 Android 无障碍顺序剪掉。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "platform-specific"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "场景：用户把 iOS 大文本设为无障碍尺寸 5；卡片标题以 … 裁剪、按钮溢出。原因/修复是什么？",
    "options": [
      "字体缺陷，禁用缩放",
      "固定高度/单行布局无法吸收系统缩放；应允许换行/增长并尊重缩放，而不是将其压掉",
      "切到浅色模式",
      "增大 PixelRatio"
    ],
    "correctIndex": 1,
    "explanation": "无障碍文本尺寸是平台契约；灵活换行布局尊重它们，而不是截断低视力用户的文本。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "text"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "场景：正文 #8a8a8a 在 #ffffff 上户外难读。违反了哪个指导？",
    "options": [
      "文本/背景对比度对普通文本需要约 4.5:1",
      "44pt 目标",
      "角色命名",
      "聚焦顺序"
    ],
    "correctIndex": 0,
    "explanation": "浅灰加白远远达不到对比度指导，使低视力和强光可读性失效。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "stylesheet"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "场景：无效字段只粉色描边；色盲用户反复提交。如何修复？",
    "options": [
      "更饱和的粉色",
      "让字段更高",
      "除颜色外加错误文本/图标，使含义不只依赖色相",
      "禁用校验"
    ],
    "correctIndex": 2,
    "explanation": "冗余编码（文本加图标）能活过色觉缺陷和灰度，不像单色相信号。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```\n<View accessible accessibilityLabel='Rate 4 stars'>rating widgets</View>\n``` 遍历把这一组当作什么？",
    "options": [
      "每颗星单独一个",
      "一个带分组标签合并的无障碍元素",
      "什么都不是（accessible 藏起来它）",
      "自动带按钮角色"
    ],
    "correctIndex": 1,
    "explanation": "accessible 分组把复合小部件折叠为单个播报停点并带其值标签。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "core-components"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "场景：flex order 把 'Delete' 视觉上放首位，但 VoiceOver 却最后到（树顺序）。用户体验如何？",
    "options": [
      "令人困惑的脱节 —— 遍历遵循树顺序，应把树本身重排为逻辑序列",
      "完美，视觉的一切都重要",
      "VoiceOver 自动跟随 flex order",
      "Delete 不可达"
    ],
    "correctIndex": 0,
    "explanation": "布局顺序不会重排无障碍树；逻辑树顺序必须与预期的阅读顺序一致。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "styling-and-flexbox"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```\n<Slider accessibilityValue={{min: 0, max: 100, now: volume, text: volume + '%'}} />\n``` VoiceOver/TalkBack 播报什么？",
    "options": [
      "不播报任何数字",
      "仅仅标签 'Slider'",
      "展开状态",
      "随滑杆移动播报可调值/百分比"
    ],
    "correctIndex": 3,
    "explanation": "accessibilityValue 向辅助技术暴露范围位置，补充可调控件的状态。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "inputs-and-forms"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "场景：保存成功；只有绿对勾替换了按钮。屏幕阅读器用户听到什么？",
    "options": [
      "什么都听不到 —— 应加入状态文本/播报，使结果非视觉可感知",
      "自动播报 'Saved'",
      "对勾的颜色名称",
      "只有导航声音"
    ],
    "correctIndex": 0,
    "explanation": "纯视觉的结果对屏幕阅读器不可见；状态文本/播报提供非视觉的等价物。",
    "docUrl": "https://reactnative.dev/docs/accessibility",
    "topics": [
      "accessibility",
      "networking"
    ]
  }
];

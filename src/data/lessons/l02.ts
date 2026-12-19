import { Lesson } from '../../types/academy';

export const LESSON_02: Lesson = {
  id: 1,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 2,
  title: { ar: 'الشبكات وأنواعها', en: 'Networks and Their Types' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'ما الذي تتخيله عندما تسمع كلمة «شبكة»؟ وكم شبكة استخدمتها في حياتك حتى الآن؟',
    en: 'What do you picture when you hear the word "network"? How many networks have you used in your life so far?',
  },
  objectives: [
    { ar: 'يشرح ماهية الشبكة.', en: 'Explain what a network is.' },
    { ar: 'يصف أنواع الشبكات المختلفة.', en: 'Describe the different types of networks.' },
    { ar: 'يذكر أكبر عدد من الأمثلة على أنواع الشبكات في حياته اليومية.', en: 'Give as many everyday examples of network types as possible.' },
  ],
  summary: {
    ar: 'الشبكة هي مجموعة من الأشخاص أو الأجهزة المتصلة بهدف مشترك؛ فشبكة العائلة تربط بين أقاربك جميعًا، وشبكة الحاسب الآلي تربط الأجهزة معًا لتبادل المعلومات. ومن أنواع الشبكات: الشبكة المحلية (LAN) التي تربط أجهزة الحاسب الآلي داخل منزل أو مكتب صغير، ويمكنها ربط الطابعات وأجهزة التوجيه (الراوتر)؛ وشبكة الإنترنت وهي شبكة عالمية تربط أجهزة الحاسب الآلي في مختلف أنحاء العالم، ويمكن الوصول إليها باستخدام بوابة (Gateway) مثل جهاز التوجيه (الراوتر) لربط الأجهزة بمزود خدمة الإنترنت (ISP)، ويحتوي الإنترنت على كم هائل من المعلومات أشبه بمكتبة ضخمة تضم كتبًا وصورًا وفيديوهات ومواقع إلكترونية. ومن المواقع المفيدة على شبكة الإنترنت موقع بنك المعرفة المصري، وهو متاح بالمجان للمصريين. وتنقسم الشبكات إلى شبكات مفتوحة مثل الإنترنت والشبكة العنكبوتية العالمية (WWW) التي هي جزء من شبكة الإنترنت، وشبكات مغلقة مثل شبكة الإنترانت (Intranet) وشبكة معمل الحاسب الآلي الموجودة بالمدرسة.',
    en: 'A network is a group of people or devices connected for a shared purpose: a family network links all your relatives, and a computer network links devices together to exchange information. Types of networks include the local area network (LAN), which links computers inside a home or small office and can connect printers and routers; and the Internet, a global network linking computers all over the world, reached through a gateway such as the router that connects devices to an Internet service provider (ISP). The Internet holds a huge amount of information, like a giant library of books, images, videos and websites. A useful Egyptian site on the Internet is the Egyptian Knowledge Bank, free for all Egyptians. Networks are either open, such as the Internet and the World Wide Web (WWW), which is part of the Internet, or closed, such as an intranet and the school computer lab network.',
  },
  detailedSections: [
    {
      heading: { ar: 'الشبكة', en: 'The Network' },
      layout: 'list',
      items: [
        { title: { ar: 'تعريف الشبكة', en: 'Definition' }, description: { ar: 'هي مجموعة من الأشخاص أو الأجهزة المتصلة بهدف مشترك.', en: 'A group of people or devices connected for a shared purpose.' } },
        { title: { ar: 'أمثلة', en: 'Examples' }, description: { ar: 'شبكة العائلة تربط بين أقاربك جميعًا؛ وشبكة الحاسب الآلي تربط الأجهزة معًا لتبادل المعلومات.', en: 'A family network links all your relatives; a computer network links devices to exchange information.' } },
      ],
    },
    {
      heading: { ar: 'أنواع الشبكات', en: 'Types of Networks' },
      layout: 'grid',
      items: [
        { title: { ar: '1. الشبكة المحلية (LAN)', en: '1. Local area network (LAN)' }, description: { ar: 'تربط أجهزة الحاسب الآلي داخل منزل أو مكتب صغير. يمكنها ربط: الطابعات، وأجهزة التوجيه (الراوتر).', en: 'Links computers inside a home or small office. It can connect printers and routers.' } },
        { title: { ar: '2. شبكة الإنترنت', en: '2. The Internet' }, description: { ar: 'شبكة عالمية تربط أجهزة الحاسب الآلي في مختلف أنحاء العالم. يمكن الوصول إليها باستخدام بوابة (Gateway)، مثل جهاز التوجيه (الراوتر)؛ لربط الأجهزة بمزود خدمة الإنترنت (ISP). وتحتوي على كم هائل من المعلومات أشبه بمكتبة ضخمة تضم كتبًا وصورًا وفيديوهات ومواقع إلكترونية.', en: 'A global network linking computers across the world. It is reached through a gateway, such as the router, which connects devices to an Internet service provider (ISP). It holds a huge amount of information, like a giant library of books, images, videos and websites.' } },
      ],
    },
    {
      heading: { ar: 'أمثلة الشبكات المفتوحة والمغلقة', en: 'Examples of Open and Closed Networks' },
      layout: 'compare',
      items: [
        { title: { ar: 'الشبكات المفتوحة', en: 'Open networks' }, description: { ar: 'الإنترنت، والشبكة العنكبوتية العالمية (WWW) التي هي جزء من شبكة الإنترنت.', en: 'The Internet, and the World Wide Web (WWW), which is part of the Internet.' } },
        { title: { ar: 'الشبكات المغلقة', en: 'Closed networks' }, description: { ar: 'شبكة الإنترانت (Intranet)، وشبكة معمل الحاسب الآلي الموجودة بالمدرسة.', en: 'An intranet, and the school computer lab network.' } },
        { title: { ar: 'معلومة', en: 'Did you know?' }, description: { ar: 'موقع بنك المعرفة المصري يُعتبر أحد المواقع الإلكترونية المفيدة على شبكة الإنترنت، ومتاح بالمجان للمصريين.', en: 'The Egyptian Knowledge Bank is a useful website on the Internet, free for all Egyptians.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الشبكة', en: 'Network' }, def: { ar: 'مجموعة من الأشخاص أو الأجهزة المتصلة بهدف مشترك.', en: 'A group of people or devices connected for a shared purpose.' } },
    { term: { ar: 'الشبكة المحلية (LAN)', en: 'LAN' }, def: { ar: 'شبكة تربط أجهزة الحاسب الآلي داخل منزل أو مكتب صغير.', en: 'A network linking computers inside a home or small office.' } },
    { term: { ar: 'شبكة الإنترنت', en: 'The Internet' }, def: { ar: 'شبكة عالمية تربط أجهزة الحاسب الآلي في مختلف أنحاء العالم.', en: 'A global network linking computers around the world.' } },
    { term: { ar: 'البوابة (Gateway)', en: 'Gateway' }, def: { ar: 'وسيلة للوصول إلى شبكة الإنترنت، مثل جهاز التوجيه (الراوتر).', en: 'A way to reach the Internet, such as the router.' } },
    { term: { ar: 'مزود خدمة الإنترنت (ISP)', en: 'ISP' }, def: { ar: 'الجهة التي تتيح الأجهزة بالوصول إلى شبكة الإنترنت.', en: 'The provider that lets devices reach the Internet.' } },
    { term: { ar: 'الشبكة العنكبوتية العالمية (WWW)', en: 'World Wide Web (WWW)' }, def: { ar: 'شبكة مفتوحة، وهي جزء من شبكة الإنترنت.', en: 'An open network that is part of the Internet.' } },
    { term: { ar: 'الإنترانت (Intranet)', en: 'Intranet' }, def: { ar: 'شبكة مغلقة تُستخدم داخل مؤسسة، مثل المدرسة.', en: 'A closed network used inside an organisation, such as a school.' } },
  ],
  examples: [
    { text: { ar: 'شبكة منزلية تربط الحاسب والهاتف والطابعة عبر الراوتر (شبكة محلية LAN).', en: 'A home network linking the computer, phone and printer through the router (a LAN).' }, enriched: true },
    { text: { ar: 'شبكة معمل الحاسب الآلي بالمدرسة شبكة مغلقة لا يدخلها إلا من داخل المدرسة.', en: 'The school computer lab network is closed: only people inside the school use it.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'الشبكات وأنواعها', en: 'Networks and Their Types' },
    branches: [
      {
        title: { ar: 'معنى الشبكة', en: 'What a network is' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'أشخاص أو أجهزة متصلة', en: 'People or devices connected' }, info: { ar: 'بهدف مشترك.', en: 'For a shared purpose.' } },
          { label: { ar: 'شبكة العائلة', en: 'Family network' }, info: { ar: 'تربط الأقارب جميعًا.', en: 'Links all relatives.' } },
        ],
      },
      {
        title: { ar: 'أنواع الشبكات', en: 'Types' },
        color: '#22c55e',
        children: [
          { label: { ar: 'الشبكة المحلية LAN', en: 'LAN' }, info: { ar: 'داخل منزل أو مكتب صغير: طابعات وراوتر.', en: 'Home or small office: printers and router.' } },
          { label: { ar: 'شبكة الإنترنت', en: 'Internet' }, info: { ar: 'عالمية عبر بوابة (Gateway) ومزود خدمة ISP.', en: 'Global, via a gateway and an ISP.' } },
        ],
      },
      {
        title: { ar: 'مفتوحة ومغلقة', en: 'Open and closed' },
        color: '#e3a018',
        children: [
          { label: { ar: 'مفتوحة: الإنترنت وWWW', en: 'Open: Internet and WWW' }, info: { ar: 'WWW جزء من الإنترنت.', en: 'WWW is part of the Internet.' } },
          { label: { ar: 'مغلقة: الإنترانت والمدرسة', en: 'Closed: intranet and school' }, info: { ar: 'داخل مؤسسة واحدة.', en: 'Inside one organisation.' } },
        ],
      },
    ],
  },
  modelType: 'network',
  activityType: 'networkBuilder',
  quiz: [
    { type: 'mcq', q: { ar: 'تربط ........ أجهزة الحاسب الآلي بعضها ببعض؛ لتبادل المعلومات والبيانات المهمة.', en: '........ link computers to each other to exchange information and important data.' }, opts: [{ ar: 'شبكات الكمبيوتر', en: 'computer networks' }, { ar: 'البصمة الرقمية', en: 'the digital fingerprint' }, { ar: 'معالج الكلمات', en: 'the word processor' }, { ar: 'الجداول الحسابية', en: 'spreadsheets' }], ans: 0, exp: { ar: 'شبكات الكمبيوتر تربط الأجهزة لتبادل المعلومات.', en: 'Computer networks link devices to exchange information.' } },
    { type: 'mcq', q: { ar: 'عند توصيل جهازي حاسب آلي ببعضهما في نفس المكان، فقد أصبح لديك ........', en: 'When you connect two computers in the same place you now have ........' }, opts: [{ ar: 'CPU', en: 'a CPU' }, { ar: 'ماسح ضوئي', en: 'a scanner' }, { ar: 'شبكة محلية (LAN)', en: 'a LAN' }, { ar: 'ISP', en: 'an ISP' }], ans: 2, exp: { ar: 'ربط أجهزة في مكان واحد يكوّن شبكة محلية (LAN).', en: 'Linking devices in one place makes a LAN.' } },
    { type: 'mcq', q: { ar: 'تربط شبكة ........ أجهزة الحاسب الآلي ومستخدميها حول أنحاء العالم.', en: 'The ........ network links computers and their users all over the world.' }, opts: [{ ar: 'المغلقة', en: 'closed' }, { ar: 'البصمة الرقمية', en: 'digital fingerprint' }, { ar: 'الإنترنت', en: 'Internet' }, { ar: 'المحلية', en: 'local' }], ans: 2, exp: { ar: 'الإنترنت شبكة عالمية.', en: 'The Internet is a global network.' } },
    { type: 'mcq', q: { ar: 'شبكة ........ يقتصر استخدامها على الأشخاص الذين تربطهم علاقة عمل في مؤسسة معينة.', en: 'The ........ network is limited to people who work together in one organisation.' }, opts: [{ ar: 'الإنترانت', en: 'intranet' }, { ar: 'الشبكة العنكبوتية WWW', en: 'WWW' }, { ar: 'تطبيقات الكمبيوتر', en: 'computer applications' }, { ar: 'برامج التشغيل', en: 'operating programs' }], ans: 0, exp: { ar: 'الإنترانت شبكة مغلقة داخل مؤسسة.', en: 'An intranet is a closed network inside an organisation.' } },
    { type: 'mcq', q: { ar: 'شبكة معمل الحاسب الآلي بالمدرسة هي شبكة ........', en: 'The school computer lab network is a ........ network.' }, opts: [{ ar: 'مغلقة closed network', en: 'closed' }, { ar: 'إنترنت Internet', en: 'Internet' }, { ar: 'عنكبوتية WWW', en: 'WWW' }, { ar: 'مفتوحة opened network', en: 'open' }], ans: 0, exp: { ar: 'معمل المدرسة شبكة مغلقة.', en: 'A school lab is a closed network.' } },
    { type: 'mcq', q: { ar: 'موقع بنك المعرفة المصري EKB متاح على ........ بالمجان لجميع المصريين.', en: 'The Egyptian Knowledge Bank is available on the ........ free for all Egyptians.' }, opts: [{ ar: 'الجداول الحسابية', en: 'spreadsheets' }, { ar: 'التطبيقات المختلفة', en: 'various applications' }, { ar: 'الشبكة العنكبوتية العالمية', en: 'the World Wide Web' }, { ar: 'العروض التقديمية', en: 'presentations' }], ans: 2, exp: { ar: 'بنك المعرفة موقع على الشبكة العنكبوتية العالمية.', en: 'The Knowledge Bank is a site on the World Wide Web.' } },
    { type: 'mcq', q: { ar: 'جهاز ........ يربط جهاز الكمبيوتر بمزود خدمة الإنترنت (ISP).', en: 'The ........ device connects the computer to the Internet service provider.' }, opts: [{ ar: 'وحدة المعالجة المركزية (CPU)', en: 'CPU' }, { ar: 'البلوتوث', en: 'Bluetooth' }, { ar: 'الشبكات المفتوحة', en: 'open networks' }, { ar: 'التوجيه (الراوتر)', en: 'router' }], ans: 3, exp: { ar: 'الراوتر يربط الأجهزة بمزود خدمة الإنترنت.', en: 'The router connects devices to the ISP.' } },
    { type: 'mcq', q: { ar: 'تُعد ........ جزءًا من شبكة الإنترنت.', en: '........ is part of the Internet.' }, opts: [{ ar: 'الراوتر', en: 'the router' }, { ar: 'شبكة الكمبيوتر المغلقة', en: 'the closed computer network' }, { ar: 'الشبكة العنكبوتية العالمية WWW', en: 'the World Wide Web' }, { ar: 'الرسائل المزعجة Spam', en: 'spam messages' }], ans: 2, exp: { ar: 'الشبكة العنكبوتية العالمية جزء من شبكة الإنترنت.', en: 'The WWW is part of the Internet.' } },
    { type: 'mcq', q: { ar: 'تُستخدم ........ للوصول إلى شبكة الإنترنت.', en: 'A ........ is used to reach the Internet.' }, opts: [{ ar: 'الفأرة', en: 'mouse' }, { ar: 'الشاشة', en: 'screen' }, { ar: 'بوابة (Gateway)', en: 'gateway' }, { ar: 'لوحة المفاتيح', en: 'keyboard' }], ans: 2, exp: { ar: 'البوابة (Gateway) وسيلة الوصول إلى الإنترنت.', en: 'A gateway is the way to reach the Internet.' } },
    { type: 'mcq', q: { ar: 'وظيفة جهاز التوجيه هي ........', en: 'The job of the router is to ........' }, opts: [{ ar: 'طباعة المستندات', en: 'print documents' }, { ar: 'ربط الأجهزة بمزود خدمة الإنترنت', en: 'connect devices to the ISP' }, { ar: 'عرض الفيديوهات', en: 'play videos' }, { ar: 'تخزين الملفات', en: 'store files' }], ans: 1, exp: { ar: 'الراوتر يربط الأجهزة بمزود خدمة الإنترنت.', en: 'The router connects devices to the ISP.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'الإنترنت شبكة محلية صغيرة.', en: 'The Internet is a small local network.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الإنترنت شبكة عالمية.', en: 'False: the Internet is a global network.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' } },
    { type: 'tf', q: { ar: 'الشبكة المحلية تربط أجهزة الحاسب داخل قارة كاملة.', en: 'A LAN links computers across a whole continent.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الشبكة المحلية داخل منزل أو مكتب صغير.', en: 'False: a LAN covers a home or small office.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' } },
    { type: 'mcq', q: { ar: 'شبكة تُستخدم لمشاركة الملفات داخل معمل الحاسب الآلي في المدرسة هي ........', en: 'The network used to share files inside the school computer lab is a ........' }, opts: [{ ar: 'شبكة الإنترنت', en: 'Internet network' }, { ar: 'الشبكة العنكبوتية', en: 'web network' }, { ar: 'الشبكة المفتوحة', en: 'open network' }, { ar: 'الشبكة المغلقة', en: 'closed network' }], ans: 3, exp: { ar: 'معمل المدرسة شبكة مغلقة.', en: 'A school lab is a closed network.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' } },
  ],
};

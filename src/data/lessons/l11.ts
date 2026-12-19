import { Lesson } from '../../types/academy';

export const LESSON_11: Lesson = {
  id: 10,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 5,
  title: { ar: 'الأمن الوقائي وانتقاء المصادر الرقمية', en: 'Proactive Security and Choosing Digital Sources' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'كيف يمكنك التأكد من أن مصادر المعلومات التي تجدها على الإنترنت صحيحة؟',
    en: 'How can you make sure the information sources you find online are correct?',
  },
  objectives: [
    { ar: 'يشرح مفهوم الأمن الوقائي.', en: 'Explain the meaning of proactive security.' },
    { ar: 'يستخدم أدوات تكنولوجيا المعلومات والاتصالات ومصادرها لدعم عمليات صنع القرار.', en: 'Use ICT tools and sources to support decision making.' },
    { ar: 'يتجنب إدخال بياناته في صفحات غير آمنة.', en: 'Avoid entering personal data into unsafe pages.' },
  ],
  summary: {
    ar: 'الأمن الوقائي هو مجموعة من الإجراءات والتدابير التي يتم اتخاذها مسبقًا لحماية الأفراد أو المؤسسات أو الأنظمة من المخاطر والتهديدات قبل حدوثها، ويهدف إلى منع المشكلات وتقليل فرص وقوع الحوادث أو الاختراقات، ويمنع المشكلات من خلال: التخطيط الجيد، ونشر الوعي، واستخدام وسائل الحماية المناسبة. وتظهر أهمية الأمن الوقائي في: الحفاظ على سلامة المعلومات والأجهزة والأشخاص، وتقليل الخسائر المادية والمعنوية، وتوفير بيئة آمنة ومستقرة، سواء في الحياة اليومية أو عند استخدام التكنولوجيا والإنترنت. وترتبط المصادر الرقمية بالأمن الوقائي من خلال توفير المعلومات الصحيحة وإرشادات تساعد على حماية الأفراد والمؤسسات من المخاطر الرقمية. وعند إجراء البحث تتبع ثلاث خطوات: أولًا اختيار المصادر المعتمدة والموثوقة، مثل موقع إلكتروني أوصى به معلمك مثل بنك المعرفة المصري، أو عنوان إلكتروني (URL) تدخله مباشرة، وإذا واجهتك صعوبة في العثور على مصدر جيد فاسأل معلمك أو أحد أفراد أسرتك؛ ثانيًا فهم الفرق بين الحقائق والآراء، فالحقائق عبارات يمكن إثبات صحتها أو خطئها ويمكن للجميع أن يتفقوا عليها، والآراء وجهات نظر ومعتقدات شخصية يمكن الجدال حولها، ويجب أن يركز بحثك على الحقائق؛ ثالثًا التأكد من صحة المعلومات من أكثر من مرجع، ومن الأفضل أن تكون المصادر متفقة فيما بينها وموثوقة ومستندة إلى حقائق لا آراء. ويمكن أن تكون المصادر الموثوقة رسومات بيانية أو صورًا أو مخططات معلوماتية (Infographics) أو جداول أو فيديوهات أو خرائط أو مواقع ثقافية أو قواعد بيانات أو سجلات. ولتجنب إدخال بياناتك في صفحات مجهولة أو غير موثوقة: تأكد أولًا من صحة الموقع قبل كتابة أي معلومات شخصية أو مالية، ويفضل فحص عنوان الموقع والتأكد من وجود علامة القفل بجوار الرابط، ولا تضغط على الروابط المرسلة من مصادر غير معروفة أو رسائل مشبوهة، واستخدم برامج الحماية وحدّث المتصفح باستمرار، ولا تشارك كلمات المرور أو بيانات البطاقات البنكية إلا عبر مواقع موثوقة ومعروفة.',
    en: 'Proactive security is a set of measures taken in advance to protect individuals, organisations or systems from risks and threats before they happen. It aims to prevent problems and reduce the chance of incidents or breaches, through good planning, spreading awareness and using suitable protection tools. Its importance shows in keeping information, devices and people safe, reducing material and moral losses, and providing a safe, stable environment in daily life and when using technology and the internet. Digital sources connect to proactive security by providing correct information and guidance that helps protect people and organisations from digital risks. When you research, follow three steps: first, choose approved, trusted sources, such as a website your teacher recommended like the Egyptian Knowledge Bank, or an address (URL) you type directly, and if finding a good source is hard ask your teacher or a family member; second, understand the difference between facts and opinions: facts are statements that can be proven true or false and everyone can agree on, while opinions are personal views and beliefs people can argue about, so your research should focus on facts; third, check that the information is correct from more than one reference, and it is better that your sources agree with each other, are trusted, and rest on facts rather than opinions. Trusted sources can be charts, pictures, infographics, tables, videos, maps, cultural websites, databases or records. To avoid entering your data into unknown or untrusted pages: check the site is genuine before typing any personal or financial information, look at the address and the padlock sign next to the link, never click links sent by unknown sources or suspicious messages, use protection software and keep the browser updated, and share passwords or bank-card details only on trusted, known sites.',
  },
  detailedSections: [
    {
      heading: { ar: 'ما هو الأمن الوقائي؟', en: 'What proactive security is' },
      layout: 'list',
      items: [
        { title: { ar: 'التعريف', en: 'Definition' }, description: { ar: 'مجموعة من الإجراءات والتدابير التي يتم اتخاذها مسبقًا لحماية الأفراد أو المؤسسات أو الأنظمة من المخاطر والتهديدات قبل حدوثها.', en: 'A set of measures taken in advance to protect individuals, organisations or systems from risks and threats before they happen.' } },
        { title: { ar: 'أهدافه', en: 'Its goals' }, description: { ar: 'منع المشكلات، وتقليل فرص وقوع الحوادث أو الاختراقات.', en: 'Prevent problems and reduce the chance of incidents or breaches.' } },
        { title: { ar: 'كيف يمنع المشكلات؟', en: 'How it prevents problems' }, description: { ar: 'التخطيط الجيد، نشر الوعي، استخدام وسائل الحماية المناسبة.', en: 'Good planning, spreading awareness, using suitable protection tools.' } },
        { title: { ar: 'أهميته', en: 'Its importance' }, description: { ar: 'الحفاظ على سلامة المعلومات والأجهزة والأشخاص؛ تقليل الخسائر المادية والمعنوية؛ توفير بيئة آمنة ومستقرة في الحياة اليومية وعند استخدام التكنولوجيا والإنترنت.', en: 'Keeping information, devices and people safe; reducing material and moral losses; a safe, stable environment in daily life and online.' } },
        { title: { ar: 'علاقته بالمصادر الرقمية', en: 'Link to digital sources' }, description: { ar: 'ترتبط من خلال توفير المعلومات الصحيحة، وإرشادات تساعد على حماية الأفراد والمؤسسات من المخاطر الرقمية.', en: 'Digital sources provide correct information and guidance that protects people and organisations from digital risks.' } },
      ],
    },
    {
      heading: { ar: 'خطوات استخدام المصادر الرقمية عند البحث', en: 'Steps for using digital sources in research' },
      layout: 'steps',
      items: [
        { title: { ar: 'الخطوة الأولى: اختيار المصادر المعتمدة والموثوقة', en: 'Step 1: choose approved, trusted sources' }, description: { ar: 'موقع إلكتروني أوصى به معلمك مثل بنك المعرفة المصري، أو عنوان إلكتروني (URL) تدخله مباشرة. وإذا واجهتك صعوبة في العثور على مصدر جيد فاسأل معلمك أو أحد أفراد أسرتك لمساعدتك.', en: 'A website your teacher recommended, like the Egyptian Knowledge Bank, or a URL you type directly. If finding a good source is hard, ask your teacher or a family member.' } },
        { title: { ar: 'الخطوة الثانية: فهم الفرق بين الحقائق والآراء', en: 'Step 2: tell facts from opinions' }, description: { ar: 'الحقائق: عبارات يمكن إثبات صحتها أو خطئها، ويمكن للجميع أن يتفقوا عليها. الآراء: وجهات نظر ومعتقدات شخصية يمكن الجدال حولها. ويجب أن يركز بحثك على الحقائق.', en: 'Facts can be proven true or false and everyone can agree on them. Opinions are personal views people can argue about. Your research should focus on facts.' } },
        { title: { ar: 'الخطوة الثالثة: التأكد من صحة المعلومات', en: 'Step 3: check the information is correct' }, description: { ar: 'يجب التأكد من صحة المعلومات من أكثر من مرجع، ومن الأفضل التأكد من: أنها متفقة فيما بينها (فإذا ذكر مصدر واحد شيئًا لا نعتبره حقيقة ونسلم بها)، وأن جميع المصادر موثوقة، وأنها مستندة إلى حقائق لا آراء.', en: 'Check from more than one reference: that the sources agree with each other (one source saying something does not make it a fact), that all sources are trusted, and that they rest on facts not opinions.' } },
      ],
    },
    {
      heading: { ar: 'المصادر الموثوقة', en: 'Trusted sources' },
      layout: 'list',
      items: [
        { title: { ar: 'أمثلة للمصادر الموثوقة', en: 'Examples of trusted sources' }, description: { ar: 'رسومات بيانية، صور، مخططات معلوماتية (Infographics)، جداول، فيديوهات، خرائط، مواقع ثقافية، قواعد بيانات، سجلات. وكل هذه المصادر يمكن أن تكون مفيدة في عرض الأفكار بشكل واضح وموثوق.', en: 'Charts, pictures, infographics, tables, videos, maps, cultural websites, databases, records. All can present ideas clearly and reliably.' } },
        { title: { ar: 'ملاحظة', en: 'Note' }, description: { ar: 'يجب عليك استخدام المصادر الرقمية الموثوقة، والتمييز بين الحقائق والآراء، والتأكد من صحة المعلومات.', en: 'Use trusted digital sources, tell facts from opinions, and check the information is correct.' } },
      ],
    },
    {
      heading: { ar: 'إرشادات لتجنب إدخال بياناتك في صفحات مجهولة أو غير موثوقة', en: 'Guidance to avoid entering data on unknown or untrusted pages' },
      layout: 'list',
      items: [
        { title: { ar: 'التحقق أولًا', en: 'Check first' }, description: { ar: 'يجب التأكد أولًا من صحة الموقع الإلكتروني قبل كتابة أي معلومات شخصية أو مالية.', en: 'Make sure the site is genuine before typing any personal or financial information.' } },
        { title: { ar: 'علامة القفل', en: 'The padlock' }, description: { ar: 'يفضل فحص عنوان الموقع والتأكد من وجود علامة القفل بجوار الرابط.', en: 'Look at the address and the padlock sign next to the link.' } },
        { title: { ar: 'الروابط', en: 'Links' }, description: { ar: 'عدم الضغط على الروابط المرسلة من مصادر غير معروفة أو رسائل مشبوهة.', en: 'Do not click links from unknown sources or suspicious messages.' } },
        { title: { ar: 'الحماية والتحديث', en: 'Protection and updates' }, description: { ar: 'استخدام برامج الحماية وتحديث المتصفح باستمرار.', en: 'Use protection software and keep the browser updated.' } },
        { title: { ar: 'بيانات حساسة', en: 'Sensitive data' }, description: { ar: 'عدم مشاركة كلمات المرور أو بيانات البطاقات البنكية إلا عبر مواقع موثوقة ومعروفة.', en: 'Share passwords or bank-card details only on trusted, known sites.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الأمن الوقائي', en: 'Proactive security' }, def: { ar: 'إجراءات وتدابير تُتخذ مسبقًا لحماية الأفراد والمؤسسات والأنظمة من المخاطر قبل حدوثها.', en: 'Measures taken in advance to protect people, organisations and systems from risks before they happen.' } },
    { term: { ar: 'الحقائق (Facts)', en: 'Facts' }, def: { ar: 'عبارات يمكن إثبات صحتها أو خطئها، ويمكن للجميع أن يتفقوا عليها.', en: 'Statements that can be proven true or false and everyone can agree on.' } },
    { term: { ar: 'الآراء (Opinions)', en: 'Opinions' }, def: { ar: 'وجهات نظر ومعتقدات شخصية، يمكن الجدال حولها.', en: 'Personal views and beliefs that people can argue about.' } },
    { term: { ar: 'بنك المعرفة المصري', en: 'Egyptian Knowledge Bank' }, def: { ar: 'موقع موثوق يُوصي به المعلم للبحث عن المعلومات.', en: 'A trusted site teachers recommend for research.' } },
    { term: { ar: 'المخططات المعلوماتية (Infographics)', en: 'Infographics' }, def: { ar: 'مصدر موثوق يعرض المعلومات والأفكار بشكل واضح.', en: 'A trusted source that presents information clearly.' } },
  ],
  examples: [
    { text: { ar: 'عبارة «تقع الأهرامات الثلاثة في مصر» حقيقة.', en: '"The three pyramids are in Egypt" is a fact.' }, enriched: true },
    { text: { ar: 'عبارة «أحب استخدام الصور أكثر من النصوص» رأي.', en: '"I like pictures more than text" is an opinion.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'الأمن الوقائي وانتقاء المصادر', en: 'Proactive Security and Sources' },
    branches: [
      {
        title: { ar: 'الأمن الوقائي', en: 'Proactive security' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'إجراءات مسبقة', en: 'Advance measures' }, info: { ar: 'قبل حدوث الخطر.', en: 'Before the risk.' } },
          { label: { ar: 'منع المشكلات', en: 'Prevent problems' }, info: { ar: 'تخطيط ووعي وحماية.', en: 'Planning, awareness, protection.' } },
          { label: { ar: 'أهميته', en: 'Importance' }, info: { ar: 'سلامة وتقليل خسائر وبيئة آمنة.', en: 'Safety, fewer losses, safe environment.' } },
        ],
      },
      {
        title: { ar: 'خطوات البحث', en: 'Research steps' },
        color: '#22c55e',
        children: [
          { label: { ar: 'اختيار المصادر', en: 'Choose sources' }, info: { ar: 'معتمدة وموثوقة.', en: 'Approved and trusted.' } },
          { label: { ar: 'حقائق وآراء', en: 'Facts and opinions' }, info: { ar: 'ركّز على الحقائق.', en: 'Focus on facts.' } },
          { label: { ar: 'التأكد', en: 'Verify' }, info: { ar: 'أكثر من مرجع.', en: 'More than one reference.' } },
        ],
      },
      {
        title: { ar: 'حماية بياناتك', en: 'Protect your data' },
        color: '#e3a018',
        children: [
          { label: { ar: 'علامة القفل', en: 'Padlock' }, info: { ar: 'بجوار الرابط.', en: 'Next to the link.' } },
          { label: { ar: 'لا روابط مجهولة', en: 'No unknown links' }, info: { ar: 'احذر الرسائل المشبوهة.', en: 'Beware suspicious messages.' } },
          { label: { ar: 'تحديث الحماية', en: 'Update protection' }, info: { ar: 'برامج الحماية والمتصفح.', en: 'Security software and browser.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'searchSim',
  quiz: [
    { type: 'tf', q: { ar: 'للوصول للموقع يتم كتابة محدد موقع المعلومات (URL) في محرك البحث.', en: 'To reach a site you type its URL into the search engine.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: يُكتب العنوان في محرك البحث.', en: 'True: the address goes in the search engine.' } },
    { type: 'tf', q: { ar: 'للحصول على المواقع الرقمية الموثوقة يُفضل اتباع المواقع المقترحة من معلمك مثل «بنك المعرفة المصري».', en: 'For trusted digital sources it is best to follow sites your teacher suggests, like the Egyptian Knowledge Bank.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من المصادر الموثوقة.', en: 'True: a trusted source.' } },
    { type: 'tf', q: { ar: 'الآراء تنتج عن البحث والملاحظة ويمكن إثباتها.', en: 'Opinions come from research and observation and can be proven.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الآراء وجهات نظر شخصية.', en: 'False: opinions are personal views.' } },
    { type: 'tf', q: { ar: 'يجب استخدام مصادر متعددة أثناء بحثك لضمان معرفتك بكل الحقائق المهمة.', en: 'You should use several sources in your research to make sure you know the important facts.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: مصادر متعددة تتحقق من الحقائق.', en: 'True: multiple sources verify facts.' } },
    { type: 'tf', q: { ar: 'نستخدم المخططات والجداول والخرائط للحصول على حقائق يمكن قياسها.', en: 'We use charts, tables and maps to get facts that can be measured.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من المصادر الموثوقة.', en: 'True: they are trusted sources.' } },
    { type: 'tf', q: { ar: 'الحقائق تستند إلى وجهات نظر الشخص وخبراته.', en: 'Facts rest on a person views and experience.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: هذا وصف الآراء.', en: 'False: that describes opinions.' } },
    { type: 'tf', q: { ar: 'يمكن الاعتماد على أي موقع إلكتروني بدون التأكد من صحته.', en: 'Any website can be trusted without checking it.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب التأكد من صحة الموقع.', en: 'False: the site must be checked.' } },
    { type: 'tf', q: { ar: 'الأمن الوقائي يعني التعامل مع المشكلات بعد حدوثها فقط.', en: 'Proactive security means dealing with problems only after they happen.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الأمن الوقائي إجراءات مسبقة.', en: 'False: it is advance action.' } },
    { type: 'tf', q: { ar: 'يكفي الاعتماد على مصدر واحد فقط للتأكد من صحة المعلومات.', en: 'One source is enough to confirm information.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب أكثر من مرجع.', en: 'False: more than one reference.' } },
    { type: 'tf', q: { ar: 'من الأمن الضغط على الروابط المرسلة من مصادر مجهولة.', en: 'It is safe to click links sent from unknown sources.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: لا نضغط عليها.', en: 'False: we do not click them.' } },
    { type: 'tf', q: { ar: 'المخططات المعلوماتية (Infographics) لا تفيد في عرض الأفكار.', en: 'Infographics are not useful for presenting ideas.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: تفيد في عرض الأفكار.', en: 'False: they do help.' } },
    { type: 'tf', q: { ar: 'السجلات وقواعد البيانات يمكن أن تكون مصادر موثوقة.', en: 'Records and databases can be trusted sources.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من المصادر الموثوقة.', en: 'True: they are trusted sources.' } },
    { type: 'mcq', q: { ar: 'الحقائق (Facts) ........', en: 'Facts ........' }, opts: [{ ar: 'لا يمكن إثباتها', en: 'cannot be proven' }, { ar: 'تعتمد على الآراء', en: 'depend on opinions' }, { ar: 'لا يمكن برهنتها', en: 'cannot be demonstrated' }, { ar: 'يمكن إثباتها', en: 'can be proven' }], ans: 3, exp: { ar: 'الحقائق يمكن إثبات صحتها أو خطئها.', en: 'Facts can be proven true or false.' } },
    { type: 'mcq', q: { ar: 'الآراء (Opinions) ........', en: 'Opinions ........' }, opts: [{ ar: 'تحتمل الجدل', en: 'can be argued about' }, { ar: 'تعبر عن حقائق فقط', en: 'express facts only' }, { ar: 'ثابتة لا يمكن تغييرها', en: 'are fixed and unchangeable' }, { ar: 'ناتجة عن بحث وقابلة للإثبات', en: 'come from research and are provable' }], ans: 0, exp: { ar: 'الآراء وجهات نظر يمكن الجدال حولها.', en: 'Opinions are views people can argue about.' } },
    { type: 'mcq', q: { ar: 'يُعرف ........ على أنه الإجراءات والتدابير التي يتم اتخاذها مسبقًا لحمايتك من المخاطر الرقمية.', en: '........ is the set of measures taken in advance to protect you from digital risks.' }, opts: [{ ar: 'البرمجيات الخبيثة', en: 'Malware' }, { ar: 'برمجيات التخويف', en: 'Scareware' }, { ar: 'الأمن الوقائي', en: 'Proactive security' }, { ar: 'البصمة الرقمية', en: 'Digital footprint' }], ans: 2, exp: { ar: 'الأمن الوقائي إجراءات مسبقة.', en: 'Proactive security is advance action.' } },
    { type: 'mcq', q: { ar: 'الخطوة الأولى في البحث هي ........', en: 'The first step in research is ........' }, opts: [{ ar: 'كتابة النتائج', en: 'writing the results' }, { ar: 'اختيار المصادر الموثوقة', en: 'choosing trusted sources' }, { ar: 'طباعة البحث', en: 'printing the research' }, { ar: 'حذف المعلومات', en: 'deleting information' }], ans: 1, exp: { ar: 'أول خطوة اختيار مصادر موثوقة.', en: 'First choose trusted sources.' } },
    { type: 'mcq', q: { ar: 'أحد الأمثلة على المصادر الموثوقة والمعتمدة ........', en: 'One example of a trusted, approved source is ........' }, opts: [{ ar: 'الموقع العشوائي', en: 'a random site' }, { ar: 'تعليقات الإنترنت', en: 'internet comments' }, { ar: 'الموقع المجهول', en: 'an unknown site' }, { ar: 'بنك المعرفة المصري', en: 'the Egyptian Knowledge Bank' }], ans: 3, exp: { ar: 'بنك المعرفة المصري موقع معتمد.', en: 'The Egyptian Knowledge Bank is approved.' } },
    { type: 'mcq', q: { ar: 'من وسائل تحقيق الأمن الوقائي ........', en: 'One way to achieve proactive security is ........' }, opts: [{ ar: 'إهمال التحديثات', en: 'ignoring updates' }, { ar: 'مشاركة كلمات المرور', en: 'sharing passwords' }, { ar: 'نشر الوعي', en: 'spreading awareness' }, { ar: 'فتح الروابط المجهولة', en: 'opening unknown links' }], ans: 2, exp: { ar: 'نشر الوعي من وسائل الأمن الوقائي.', en: 'Awareness is one of its means.' } },
    { type: 'mcq', q: { ar: 'تُعد ........ من أنواع المصادر الرقمية.', en: '........ is a type of digital source.' }, opts: [{ ar: 'الصور', en: 'Pictures' }, { ar: 'الألعاب', en: 'Games' }, { ar: 'التلغرافات', en: 'Telegraphs' }, { ar: 'الإعلانات', en: 'Adverts' }], ans: 0, exp: { ar: 'الصور مصدر رقمي موثوق.', en: 'Pictures are a trusted digital source.' } },
    { type: 'mcq', q: { ar: 'عند البحث عن المعلومات يجب التركيز على ........', en: 'When researching you should focus on ........' }, opts: [{ ar: 'الآراء', en: 'opinions' }, { ar: 'الحقائق', en: 'facts' }, { ar: 'التخمين', en: 'guessing' }, { ar: 'التعليقات', en: 'comments' }], ans: 1, exp: { ar: 'يجب التركيز على الحقائق.', en: 'Focus on facts.' } },
    { type: 'mcq', q: { ar: 'يمكن استخدام المخططات المعلوماتية في ........', en: 'Infographics can be used for ........' }, opts: [{ ar: 'الترفيه', en: 'entertainment' }, { ar: 'عرض الأفكار', en: 'presenting ideas' }, { ar: 'حذف البيانات', en: 'deleting data' }, { ar: 'الطباعة', en: 'printing' }], ans: 1, exp: { ar: 'لعرض الأفكار بوضوح.', en: 'To present ideas clearly.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'يجب اختيار مصادر موثوقة عند إجراء البحث.', en: 'Trusted sources must be chosen when researching.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: أول خطوة في البحث.', en: 'True: the first research step.' }, frequency: 3, source: { ar: 'اختر نفسك — الأمن الوقائي', en: 'Test Yourself — Proactive Security' } },
    { type: 'tf', q: { ar: 'يُعتبر بنك المعرفة المصري من المصادر الموثوقة للبحث عن المعلومات.', en: 'The Egyptian Knowledge Bank is a trusted source for research.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: موقع موثوق.', en: 'True: a trusted site.' }, frequency: 3, source: { ar: 'اختر نفسك — الأمن الوقائي', en: 'Test Yourself — Proactive Security' } },
    { type: 'tf', q: { ar: 'يمكن أن تكون الصور مصدرًا للمعلومات.', en: 'Pictures can be a source of information.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من المصادر الموثوقة.', en: 'True: a trusted source.' }, frequency: 2, source: { ar: 'اختر نفسك — الأمن الوقائي', en: 'Test Yourself — Proactive Security' } },
  ],
};

import { Lesson } from '../../types/academy';

export const LESSON_09: Lesson = {
  id: 8,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 3,
  title: { ar: 'طرق التعامل مع المواقع الإلكترونية الاحتيالية', en: 'Dealing with Fraudulent Websites' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'ليست كل المواقع على الإنترنت آمنة، هل رأيت إعلانًا على الإنترنت يعدك بجائزة كبيرة، ولم تحصل عليها؟',
    en: 'Not every website on the internet is safe. Have you seen an online advert promising a big prize that you never received?',
  },
  objectives: [
    { ar: 'يوضح أساليب خداع المستخدمين.', en: 'Explain the ways users are deceived.' },
    { ar: 'يشرح كيفية تجنب المواقع الإلكترونية الاحتيالية.', en: 'Explain how to avoid fraudulent websites.' },
    { ar: 'يحدد الأشخاص أو الجهات التي يمكن إبلاغها عن المشكلات المتعلقة بالمواقع الإلكترونية.', en: 'Identify the people or bodies to report website problems to.' },
  ],
  summary: {
    ar: 'تستخدم الجهات المحتالة أساليب مختلفة لخداع المستخدمين عبر الإنترنت بهدف سرقة البيانات أو الأموال، ومن أشهرها: الرسائل الوهمية التي تدعي الفوز بجوائز أو تطلب تحديث البيانات الشخصية؛ وإنشاء مواقع وصفحات مزيفة تشبه المواقع الرسمية لخداع المستخدم وإقناعه بإدخال كلمة المرور أو البيانات البنكية؛ وإرسال بعض الرسائل الضارة عبر البريد الإلكتروني أو تطبيقات التواصل الاجتماعي. والمواقع الإلكترونية الاحتيالية هي مواقع مزيفة وتُعد من الحيل الشائعة التي تخدع الناس لكشف معلوماتهم الشخصية أو سرقة أموالهم، أو لمنحها إذن الوصول إلى أجهزتهم الخاصة، وأنواعها: مواقع التسوق عبر الإنترنت، ومواقع برمجيات التخويف (Scareware)، ومواقع الاحتيال عبر المكافآت؛ وتتبع ثلاث خطوات: تجذب انتباهك بتقديم شيء يثير حماسك، ثم تعرّضك للخطر بأن تجعلك تضغط على رابط أو زر يسمح لها بجمع بياناتك الشخصية أو الوصول إلى جهازك، ثم تستغل بياناتك للحصول على المال أو إلحاق الضرر بك من خلال برمجيات التخويف. ولتجنّب الوقوع ضحية لها يجب: التحقق من عنوان الموقع (URL) للتأكد من أن الموقع حقيقي وموثوق؛ والانتباه لأي أخطاء إملائية أو نحوية؛ والتأكد من الموقع عبر البحث عنه على الإنترنت قبل إدخال أي معلومات. ويتكون عنوان الموقع (محدد موقع المعلومات "URL") من ثلاثة أجزاء رئيسية: البروتوكول (Protocol)، واسم المورد (Resource Name)، ومسار الملف (File Path). وإذا وقعت ضحية لاحتيال ما يجب عليك إبلاغ: أحد أفراد أسرتك، معلمك، خط مساعدة الأطفال، إدارة مكافحة جرائم الإنترنت.',
    en: 'Fraudsters use several methods to deceive users online in order to steal data or money, the most famous being: fake messages claiming prize wins or asking you to update personal data; fake sites and pages that look like official ones to trick you into entering your password or bank details; and harmful messages sent through email or social apps. Fraudulent websites are fake sites and a common trick that deceives people into revealing personal information, losing money, or granting access to their own devices. Their types are online shopping sites, scareware sites and reward-scam sites, and they follow three steps: they attract your attention with something exciting, they put you at risk by making you click a link or button that lets them collect your data or reach your device, then they exploit your data for money or harm through scareware. To avoid becoming a victim: check the site address (URL) to make sure the site is real and trusted, watch for spelling or grammar mistakes, and verify the site by searching for it online before entering any information. A URL has three main parts: the protocol, the resource name and the file path. If you fall victim to a scam, report it to a family member, your teacher, the child helpline, or the internet crime department.',
  },
  detailedSections: [
    {
      heading: { ar: 'أشهر أساليب خداع المستخدمين', en: 'The most common ways users are deceived' },
      layout: 'grid',
      items: [
        { title: { ar: '1. الرسائل الوهمية', en: '1. Fake messages' }, description: { ar: 'الرسائل الوهمية التي تدعي الفوز بجوائز، أو تطلب تحديث البيانات الشخصية.', en: 'Messages claiming prize wins, or asking you to update personal data.' } },
        { title: { ar: '2. مواقع وصفحات مزيفة', en: '2. Fake sites and pages' }, description: { ar: 'إنشاء مواقع وصفحات مزيفة تشبه المواقع الرسمية لخداع المستخدم وإقناعه بإدخال كلمة المرور أو البيانات البنكية.', en: 'Fake sites that look official, to trick users into entering a password or bank details.' } },
        { title: { ar: '3. رسائل ضارة', en: '3. Harmful messages' }, description: { ar: 'إرسال بعض الرسائل الضارة عبر البريد الإلكتروني أو تطبيقات التواصل الاجتماعي.', en: 'Harmful messages sent through email or social apps.' } },
      ],
    },
    {
      heading: { ar: 'المواقع الإلكترونية الاحتيالية وأنواعها', en: 'Fraudulent websites and their types' },
      layout: 'list',
      items: [
        { title: { ar: 'ما هي؟', en: 'What they are' }, description: { ar: 'مواقع مزيفة وتُعد من الحيل الشائعة التي تخدع الناس لـ: كشف معلوماتهم الشخصية أو سرقة أموالهم، أو منحها إذن الوصول إلى أجهزتهم الخاصة.', en: 'Fake sites, a common trick to make people reveal personal information, lose money, or give access to their devices.' } },
        { title: { ar: 'أنواعها', en: 'Types' }, description: { ar: 'مواقع التسوق عبر الإنترنت؛ مواقع برمجيات التخويف (Scareware)؛ مواقع الاحتيال عبر المكافآت.', en: 'Online shopping sites; scareware sites; reward-scam sites.' } },
        { title: { ar: 'خطواتها الثلاث', en: 'Their three steps' }, description: { ar: 'تجذب انتباهك: تقدّم لك شيئًا يجذب انتباهك أو يثير حماسك. تعرّضك للخطر: تجعلك تضغط على رابط أو زر يسمح لها بجمع بياناتك الشخصية أو الوصول إلى جهازك. تستغل بياناتك: للحصول على المال أو إلحاق الضرر بك من خلال برمجيات التخويف.', en: 'Attract your attention with something exciting; put you at risk by making you click a link or button so they can collect your data or reach your device; exploit your data for money or harm through scareware.' } },
      ],
    },
    {
      heading: { ar: 'كيفية تجنب المواقع الاحتيالية', en: 'How to avoid fraudulent websites' },
      layout: 'steps',
      items: [
        { title: { ar: 'التحقق من عنوان الموقع (URL)', en: 'Check the URL' }, description: { ar: 'لتتأكد من أن الموقع حقيقي وموثوق.', en: 'To make sure the site is real and trusted.' } },
        { title: { ar: 'الانتباه للأخطاء', en: 'Watch for mistakes' }, description: { ar: 'الانتباه لأي أخطاء إملائية أو نحوية (غالبًا ما يرتكبها المحتالون).', en: 'Watch for spelling or grammar mistakes, often made by fraudsters.' } },
        { title: { ar: 'البحث عن الموقع', en: 'Search for the site' }, description: { ar: 'التأكد من الموقع عبر البحث عنه على الإنترنت قبل إدخال أي معلومات؛ لمعرفة إذا كان مُدرجًا ضمن عمليات الاحتيال المعروفة.', en: 'Verify the site by searching online before entering any information, to see if it is listed among known scams.' } },
      ],
    },
    {
      heading: { ar: 'عنوان الموقع (URL)', en: 'The website address (URL)' },
      layout: 'grid',
      items: [
        { title: { ar: 'البروتوكول (Protocol)', en: 'Protocol' }, description: { ar: 'الجزء الأول من عنوان الموقع، مثل https.', en: 'The first part of the address, such as https.' } },
        { title: { ar: 'اسم المورد (Resource Name)', en: 'Resource name' }, description: { ar: 'اسم الموقع نفسه، مثل www.selaheltelmeez.com.', en: 'The site name itself, such as www.selaheltelmeez.com.' } },
        { title: { ar: 'مسار الملف (File Path)', en: 'File path' }, description: { ar: 'المسار داخل الموقع، مثل /company.', en: 'The path inside the site, such as /company.' } },
        { title: { ar: 'ماذا تفعل إذا تعرضت للاحتيال؟', en: 'If you are scammed' }, description: { ar: 'يجب عليك إبلاغ: أحد أفراد أسرتك، معلمك، خط مساعدة الأطفال، إدارة مكافحة جرائم الإنترنت.', en: 'Report it to a family member, your teacher, the child helpline, or the internet crime department.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'المواقع الاحتيالية', en: 'Fraudulent websites' }, def: { ar: 'مواقع مزيفة تخدع الناس لكشف معلوماتهم أو سرقة أموالهم.', en: 'Fake sites that deceive people into revealing information or losing money.' } },
    { term: { ar: 'برمجيات التخويف (Scareware)', en: 'Scareware' }, def: { ar: 'برمجيات تتضمن تحذيرات مزيفة لإخافتك والحصول على بياناتك.', en: 'Software with fake warnings to frighten you and get your data.' } },
    { term: { ar: 'محدد موقع المعلومات (URL)', en: 'URL' }, def: { ar: 'عنوان الموقع، ويتكون من البروتوكول واسم المورد ومسار الملف.', en: 'The site address: protocol, resource name and file path.' } },
    { term: { ar: 'البروتوكول (Protocol)', en: 'Protocol' }, def: { ar: 'الجزء الأول من عنوان الموقع مثل https.', en: 'The first part of the address, such as https.' } },
  ],
  examples: [
    { text: { ar: 'إعلان يقول "لقد ربحت جائزة، أدخل بياناتك": موقع احتيال عبر المكافآت.', en: 'An advert saying "you won a prize, enter your details": a reward-scam site.' }, enriched: true },
    { text: { ar: 'صفحة تشبه موقع البنك وتطلب كلمة المرور: صفحة مزيفة.', en: 'A page looking like a bank site and asking for your password: a fake page.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'المواقع الاحتيالية', en: 'Fraudulent Websites' },
    branches: [
      {
        title: { ar: 'الأساليب', en: 'Methods' },
        color: '#ef4444',
        children: [
          { label: { ar: 'رسائل وهمية', en: 'Fake messages' }, info: { ar: 'جوائز وهمية.', en: 'Fake prizes.' } },
          { label: { ar: 'صفحات مزيفة', en: 'Fake pages' }, info: { ar: 'تشبه الرسمية.', en: 'Look official.' } },
          { label: { ar: 'رسائل ضارة', en: 'Harmful messages' }, info: { ar: 'بريد وتواصل اجتماعي.', en: 'Email and social.' } },
        ],
      },
      {
        title: { ar: 'الأنواع', en: 'Types' },
        color: '#e3a018',
        children: [
          { label: { ar: 'تسوق', en: 'Shopping' }, info: { ar: 'متاجر وهمية.', en: 'Fake shops.' } },
          { label: { ar: 'Scareware', en: 'Scareware' }, info: { ar: 'تخويف مزيف.', en: 'Fake warnings.' } },
          { label: { ar: 'مكافآت', en: 'Rewards' }, info: { ar: 'جوائز وهمية.', en: 'Fake prizes.' } },
        ],
      },
      {
        title: { ar: 'الحماية', en: 'Protection' },
        color: '#22c55e',
        children: [
          { label: { ar: 'تحقق من URL', en: 'Check the URL' }, info: { ar: 'البروتوكول والاسم والمسار.', en: 'Protocol, name, path.' } },
          { label: { ar: 'انتبه للأخطاء', en: 'Watch mistakes' }, info: { ar: 'إملائية ونحوية.', en: 'Spelling and grammar.' } },
          { label: { ar: 'ابحث عنه', en: 'Search it' }, info: { ar: 'قبل إدخال أي معلومات.', en: 'Before entering data.' } },
          { label: { ar: 'أبلغ', en: 'Report' }, info: { ar: 'الأسرة، المعلم، مكافحة جرائم الإنترنت.', en: 'Family, teacher, internet crime unit.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'phishHunt',
  quiz: [
    { type: 'tf', q: { ar: 'إحدى طرق الاحتيال عبر الإنترنت إرسال برامج تعليمية.', en: 'Sending educational programs is one online fraud method.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: البرامج التعليمية ليست احتيالًا.', en: 'False: educational programs are not fraud.' } },
    { type: 'tf', q: { ar: 'برمجيات التخويف تتضمن تحذيرات مزيفة حول وجود مشكلة ما في الحاسب الآلي.', en: 'Scareware includes fake warnings about a computer problem.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: تحذيرات مزيفة لإخافتك.', en: 'True: fake warnings to frighten you.' } },
    { type: 'tf', q: { ar: 'من طرق الاحتيال عبر الإنترنت عرض المكافآت أو الجوائز الوهمية.', en: 'Offering fake rewards or prizes is an online fraud method.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: مواقع الاحتيال عبر المكافآت.', en: 'True: reward-scam sites.' } },
    { type: 'tf', q: { ar: 'المواقع الاحتيالية تحاول اختراق خصوصيتك من خلال الحصول على معلوماتك الشخصية.', en: 'Fraudulent sites try to breach your privacy by getting your personal information.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: هدفها جمع بياناتك.', en: 'True: they aim to collect your data.' } },
    { type: 'tf', q: { ar: 'لتجنب المواقع الإلكترونية الاحتيالية يجب البحث عنها عبر الإنترنت؛ للتأكد من مصداقيتها.', en: 'To avoid fraudulent sites, search for them online to check their credibility.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: البحث يكشف الاحتيال المعروف.', en: 'True: searching reveals known scams.' } },
    { type: 'tf', q: { ar: 'الموقع الإلكتروني الموثوق توجد به أخطاء إملائية.', en: 'A trusted website contains spelling mistakes.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الأخطاء من علامات المواقع الاحتيالية.', en: 'False: mistakes signal fraudulent sites.' } },
    { type: 'mcq', q: { ar: 'مواقع برمجيات التخويف (Scareware) تعتبر من المواقع ........', en: 'Scareware sites are ........ sites.' }, opts: [{ ar: 'الموثوقة', en: 'trusted' }, { ar: 'التعليمية', en: 'educational' }, { ar: 'الاحتيالية', en: 'fraudulent' }, { ar: 'العلمية', en: 'scientific' }], ans: 2, exp: { ar: 'Scareware من أنواع المواقع الاحتيالية.', en: 'Scareware is a type of fraudulent site.' } },
    { type: 'mcq', q: { ar: 'في حال وقعت ضحية لأحد المواقع الإلكترونية الاحتيالية ........', en: 'If you fall victim to a fraudulent site, ........' }, opts: [{ ar: 'يجب الإبلاغ عن الأمر', en: 'you must report it' }, { ar: 'يجب الوثوق بالموقع', en: 'you must trust the site' }, { ar: 'يجب التعامل معها بشكل أكبر', en: 'you must deal with it more' }, { ar: 'لا يجب إخبار أحد بذلك', en: 'you must tell no one' }], ans: 0, exp: { ar: 'الإبلاغ هو التصرف الصحيح.', en: 'Reporting is the right action.' } },
    { type: 'mcq', q: { ar: 'تعتمد معظم أساليب خداع مستخدمي شبكة الإنترنت على ........', en: 'Most ways of deceiving internet users rely on ........' }, opts: [{ ar: 'الرسائل الوهمية التي تدّعي الفوز بجوائز', en: 'fake messages claiming prize wins' }, { ar: 'الرسائل الرسمية من جهات معروفة', en: 'official messages from known bodies' }, { ar: 'البرامج المكتبية', en: 'office programs' }, { ar: 'برنامج الرسام', en: 'Paint' }], ans: 0, exp: { ar: 'الرسائل الوهمية أشهر الأساليب.', en: 'Fake messages are the most common method.' } },
    { type: 'mcq', q: { ar: 'مواقع إلكترونية مزيفة تخدع الناس للحصول على معلوماتهم الشخصية تسمى المواقع ........', en: 'Fake sites that deceive people to get their personal data are called ........ sites.' }, opts: [{ ar: 'التواصل الاجتماعي', en: 'social' }, { ar: 'التسوق', en: 'shopping' }, { ar: 'الاحتيالية', en: 'fraudulent' }, { ar: 'التجارية', en: 'commercial' }], ans: 2, exp: { ar: 'هي المواقع الاحتيالية.', en: 'They are fraudulent sites.' } },
    { type: 'mcq', q: { ar: 'أولى خطوات عمل المواقع الاحتيالية ........', en: 'The first step of a fraudulent site is ........' }, opts: [{ ar: 'سرقة البيانات', en: 'stealing data' }, { ar: 'جذب الانتباه', en: 'attracting attention' }, { ar: 'استغلال البيانات', en: 'exploiting data' }, { ar: 'جني المال', en: 'earning money' }], ans: 1, exp: { ar: 'تبدأ بجذب انتباهك.', en: 'It starts by attracting your attention.' } },
    { type: 'mcq', q: { ar: 'إحدى وسائل تجنب المواقع الاحتيالية ........', en: 'One way to avoid fraudulent sites is ........' }, opts: [{ ar: 'الضغط على أي رابط', en: 'clicking any link' }, { ar: 'تجاهل الأخطاء الإملائية', en: 'ignoring spelling mistakes' }, { ar: 'التحقق من عنوان الموقع', en: 'checking the site address' }, { ar: 'عدم البحث عن الموقع', en: 'not searching for the site' }], ans: 2, exp: { ar: 'التحقق من URL ضروري.', en: 'Checking the URL is essential.' } },
    { type: 'mcq', q: { ar: 'عند وقوع شخص كضحية لموقع احتيالي، يجب أن يتصل بـ ........', en: 'A victim of a fraudulent site should contact ........' }, opts: [{ ar: 'وزارة التربية والتعليم', en: 'the Ministry of Education' }, { ar: 'إدارة مكافحة جرائم الإنترنت', en: 'the internet crime department' }, { ar: 'البنك المركزي', en: 'the central bank' }, { ar: 'بنك المعرفة المصري', en: 'the Egyptian Knowledge Bank' }], ans: 1, exp: { ar: 'إدارة مكافحة جرائم الإنترنت جهة الإبلاغ.', en: 'The internet crime department handles reports.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'كل المواقع على الإنترنت آمنة تمامًا.', en: 'All websites on the internet are completely safe.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: ليست كل المواقع آمنة.', en: 'False: not all sites are safe.' }, frequency: 2, source: { ar: 'اختر نفسك — المواقع الاحتيالية', en: 'Test Yourself — Fraudulent Websites' } },
    { type: 'tf', q: { ar: 'يجب إخفاء الأمر إذا وقعت ضحية لأحد المواقع الإلكترونية الاحتيالية.', en: 'You should hide it if you fall victim to a fraudulent site.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب الإبلاغ عنه.', en: 'False: it must be reported.' }, frequency: 2, source: { ar: 'اختر نفسك — المواقع الاحتيالية', en: 'Test Yourself — Fraudulent Websites' } },
    { type: 'tf', q: { ar: 'يتكون عنوان الموقع من أربعة أجزاء رئيسية.', en: 'A website address has four main parts.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يتكون من ثلاثة أجزاء.', en: 'False: it has three parts.' }, frequency: 2, source: { ar: 'اختر نفسك — المواقع الاحتيالية', en: 'Test Yourself — Fraudulent Websites' } },
  ],
};

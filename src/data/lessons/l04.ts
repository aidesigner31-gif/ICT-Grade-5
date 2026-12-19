import { Lesson } from '../../types/academy';

export const LESSON_04: Lesson = {
  id: 3,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 4,
  title: { ar: 'مشكلات الاتصال بالإنترنت وخطوات حلها', en: 'Internet Connection Problems and How to Fix Them' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'ماذا يفعل العلماء عندما يرفض الحاسب الآلي التعاون معهم؟',
    en: 'What do scientists do when the computer refuses to cooperate?',
  },
  objectives: [
    { ar: 'يصف المشكلات الشائعة في تكنولوجيا المعلومات والاتصالات.', en: 'Describe common ICT problems.' },
    { ar: 'يضع حلولًا لمشكلات تكنولوجيا المعلومات والاتصالات الشائعة.', en: 'Suggest fixes for common ICT problems.' },
    { ar: 'يشرح كيف يساعده اتباع خطوات محددة على اكتشاف المشكلات وإصلاحها.', en: 'Explain how following set steps helps find and fix problems.' },
  ],
  summary: {
    ar: 'يستخدم العلماء بعض البرامج المكتبية في عملهم، مثل Word وPowerPoint وExcel، بالإضافة إلى البريد الإلكتروني ومؤتمرات الفيديو لمشاركة أبحاثهم أو اكتشافاتهم مع الآخرين، ولكن أحيانًا تحدث مشاكل في جهاز الحاسب الآلي. ولحل المشكلات المتعلقة بجهاز الحاسب الآلي نتبع خطوات: تحديد المشكلة، هل هي متعلقة بالأجهزة (Hardware) أم بالبرامج (Software) أم ناتجة عن خطأ من المستخدم؟ ثم التخطيط للحلول بالتفكير فيما قد يُصلح المشكلة، ثم تجربة الحلول واحدًا تلو الآخر حتى تجد ما يعمل، ثم المراجعة: أي حل نجح؟ ولماذا؟ وإذا لم ينجح أي من الحلول فماذا تعلمت من المحاولة؟ وأخيرًا طلب المساعدة من معلمك أو أحد أفراد عائلتك إذا لم تستطع إيجاد الحل. ومن المشكلات الشائعة: بطء الحاسب الآلي عند فتح أحد التطبيقات، وبطء المتصفح، وبطء سرعة التحميل من الإنترنت، وعدم وجود اتصال بالإنترنت؛ ولكل منها حلول مقترحة مثل إعادة تشغيل الحاسب الآلي والراوتر، والتحقق من وجود تحديثات، وحذف التطبيقات غير المرغوبة، وفحص إشارة الواي فاي، والتحقق من سرعة الإنترنت، واستخدام أداة إصلاح الواي فاي، والتواصل مع مزود خدمة الإنترنت، وتجربة كابل إنترنت جديد.',
    en: 'Scientists use office programs such as Word, PowerPoint and Excel, plus email and video conferences, to share their research and discoveries, but sometimes the computer has problems. To solve computer problems we follow steps: identify the problem (hardware, software, or a user mistake), plan possible fixes, try the fixes one at a time until one works, review which fix worked and why (or what the attempt taught you), and finally ask for help from your teacher or a family member if you cannot find the fix. Common problems include a slow computer when opening an app, a slow browser, slow downloads, and no Internet connection; each has suggested fixes such as restarting the computer and router, checking for updates, deleting unwanted apps, checking the Wi-Fi signal, checking Internet speed, using the Wi-Fi repair tool, contacting the Internet service provider, and trying a new Internet cable.',
  },
  detailedSections: [
    {
      heading: { ar: 'دور الحاسب الآلي في دعم العلماء', en: 'The Computer\'s Role in Supporting Scientists' },
      layout: 'list',
      items: [
        { title: { ar: 'البرامج المكتبية', en: 'Office programs' }, description: { ar: 'يستخدم العلماء بعض البرامج المكتبية في عملهم، مثل Word وPowerPoint وExcel، بالإضافة إلى البريد الإلكتروني ومؤتمرات الفيديو لمشاركة أبحاثهم أو اكتشافاتهم مع الآخرين.', en: 'Scientists use office programs such as Word, PowerPoint and Excel, plus email and video conferences, to share their research and discoveries.' } },
        { title: { ar: 'لكن', en: 'But' }, description: { ar: 'أحيانًا تحدث مشاكل في جهاز الحاسب الآلي.', en: 'Sometimes problems happen with the computer.' } },
      ],
    },
    {
      heading: { ar: 'خطوات حل المشكلات المتعلقة بجهاز الحاسب الآلي', en: 'Steps for Solving Computer Problems' },
      layout: 'steps',
      items: [
        { title: { ar: '1. تحديد المشكلة', en: '1. Identify the problem' }, description: { ar: 'تحديد سبب المشكلة، هل هي متعلقة بالأجهزة (Hardware)، أم بالبرامج (Software)، أم ناتجة عن خطأ من المستخدم؟', en: 'Work out the cause: is it hardware, software, or a user mistake?' } },
        { title: { ar: '2. التخطيط للحلول', en: '2. Plan fixes' }, description: { ar: 'التفكير فيما قد يُصلح المشكلة.', en: 'Think about what might fix the problem.' } },
        { title: { ar: '3. تجربة الحلول', en: '3. Try the fixes' }, description: { ar: 'تطبيق الحلول واحدًا تلو الآخر حتى تجد ما يعمل.', en: 'Apply the fixes one at a time until one works.' } },
        { title: { ar: '4. المراجعة', en: '4. Review' }, description: { ar: 'أي حل نجح؟ ولماذا؟ وإذا لم ينجح أي من الحلول، فماذا تعلمت من المحاولة؟', en: 'Which fix worked, and why? If none worked, what did the attempt teach you?' } },
        { title: { ar: '5. طلب المساعدة', en: '5. Ask for help' }, description: { ar: 'إذا لم تستطع إيجاد الحل، اطلب المساعدة من معلمك أو أحد أفراد عائلتك.', en: 'If you cannot find the fix, ask your teacher or a family member for help.' } },
      ],
    },
    {
      heading: { ar: 'بعض المشكلات الشائعة في الحاسب الآلي وحلولها', en: 'Common Computer Problems and Their Fixes' },
      layout: 'grid',
      items: [
        { title: { ar: 'المشكلة 1: بطء الحاسب الآلي عند فتح أحد التطبيقات', en: 'Problem 1: the computer is slow when opening an app' }, description: { ar: 'الحلول المقترحة: إعادة تشغيل الحاسب الآلي؛ التحقق من وجود تحديثات؛ حذف التطبيقات غير المرغوبة.', en: 'Fixes: restart the computer; check for updates; delete unwanted apps.' } },
        { title: { ar: 'المشكلة 2: بطء المتصفح', en: 'Problem 2: the browser is slow' }, description: { ar: 'الحلول المقترحة: فحص إشارة الواي فاي (Wi-Fi)؛ تحديث التطبيقات.', en: 'Fixes: check the Wi-Fi signal; update the apps.' } },
        { title: { ar: 'المشكلة 3: بطء سرعة التحميل من الإنترنت', en: 'Problem 3: downloads from the Internet are slow' }, description: { ar: 'الحلول المقترحة: إعادة تشغيل الحاسب الآلي والراوتر؛ التحقق من سرعة الإنترنت.', en: 'Fixes: restart the computer and router; check the Internet speed.' } },
        { title: { ar: 'المشكلة 4: عدم وجود اتصال بالإنترنت', en: 'Problem 4: there is no Internet connection' }, description: { ar: 'الحلول المقترحة: استخدام أداة إصلاح الواي فاي (Wi-Fi)؛ التحقق من اتصال الراوتر؛ إعادة تشغيل الراوتر؛ التواصل مع مزود خدمة الإنترنت؛ تجربة كابل إنترنت جديد.', en: 'Fixes: use the Wi-Fi repair tool; check the router connection; restart the router; contact the Internet service provider; try a new Internet cable.' } },
        { title: { ar: 'انتبه', en: 'Note' }, description: { ar: 'اتباع خطوات محددة لحل المشكلات يساعد على إيجاد الحلول بشكل أسرع، وإذا لم ينجح حل ما مع مشكلة معينة فقد يساعد على حل مشكلة أخرى لاحقًا.', en: 'Following set steps helps you find fixes faster, and a fix that fails on one problem may solve another one later.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'المشكلة (Hardware)', en: 'Hardware problem' }, def: { ar: 'مشكلة متعلقة بالأجهزة المادية في الحاسب الآلي.', en: 'A problem with the physical parts of the computer.' } },
    { term: { ar: 'المشكلة (Software)', en: 'Software problem' }, def: { ar: 'مشكلة متعلقة بالبرامج والتطبيقات.', en: 'A problem with programs and applications.' } },
    { term: { ar: 'المتصفح', en: 'Browser' }, def: { ar: 'التطبيق الذي نفتح به صفحات الإنترنت.', en: 'The app used to open Internet pages.' } },
    { term: { ar: 'أداة إصلاح الواي فاي', en: 'Wi-Fi repair tool' }, def: { ar: 'أداة تُستخدم لإصلاح مشكلة عدم وجود اتصال بالإنترنت.', en: 'A tool used to fix a missing Internet connection.' } },
    { term: { ar: 'مزود خدمة الإنترنت (ISP)', en: 'ISP' }, def: { ar: 'الجهة التي نواصل معها عند استمرار مشكلة الاتصال.', en: 'The provider we contact when a connection problem continues.' } },
  ],
  examples: [
    { text: { ar: 'حاسب بطيء عند فتح التطبيقات: نبدأ بإعادة التشغيل، ثم التحقق من التحديثات، ثم حذف التطبيقات غير المرغوبة.', en: 'A slow computer: restart, then check for updates, then delete unwanted apps.' }, enriched: true },
    { text: { ar: 'لا يوجد اتصال بالإنترنت: نعيد تشغيل الراوتر، وإن لم ينجح نتصل بمزود الخدمة.', en: 'No Internet: restart the router, and if that fails contact the provider.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'مشكلات الاتصال بالإنترنت وحلها', en: 'Internet Problems and Fixes' },
    branches: [
      {
        title: { ar: 'خطوات الحل', en: 'Fix steps' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'تحديد المشكلة', en: 'Identify' }, info: { ar: 'أجهزة أم برامج أم خطأ مستخدم.', en: 'Hardware, software or user error.' } },
          { label: { ar: 'التخطيط للحلول', en: 'Plan' }, info: { ar: 'ما الذي قد يصلحها؟', en: 'What might fix it?' } },
          { label: { ar: 'تجربة الحلول', en: 'Try' }, info: { ar: 'واحدًا تلو الآخر.', en: 'One at a time.' } },
          { label: { ar: 'المراجعة', en: 'Review' }, info: { ar: 'أي حل نجح ولماذا؟', en: 'Which worked and why?' } },
          { label: { ar: 'طلب المساعدة', en: 'Ask for help' }, info: { ar: 'من المعلم أو الأسرة.', en: 'Teacher or family.' } },
        ],
      },
      {
        title: { ar: 'المشكلات الشائعة', en: 'Common problems' },
        color: '#22c55e',
        children: [
          { label: { ar: 'بطء الحاسب', en: 'Slow computer' }, info: { ar: 'إعادة التشغيل والتحديثات.', en: 'Restart and updates.' } },
          { label: { ar: 'بطء المتصفح', en: 'Slow browser' }, info: { ar: 'فحص إشارة الواي فاي.', en: 'Check the Wi-Fi signal.' } },
          { label: { ar: 'بطء التحميل', en: 'Slow downloads' }, info: { ar: 'إعادة تشغيل الراوتر.', en: 'Restart the router.' } },
          { label: { ar: 'لا يوجد اتصال', en: 'No connection' }, info: { ar: 'أداة الإصلاح ثم مزود الخدمة.', en: 'Repair tool, then the provider.' } },
        ],
      },
      {
        title: { ar: 'دعم العلماء', en: 'Helping scientists' },
        color: '#e3a018',
        children: [
          { label: { ar: 'Word وPowerPoint وExcel', en: 'Word, PowerPoint, Excel' }, info: { ar: 'برامج مكتبية للعمل.', en: 'Office programs for work.' } },
          { label: { ar: 'البريد الإلكتروني', en: 'Email' }, info: { ar: 'لمشاركة الأبحاث.', en: 'To share research.' } },
          { label: { ar: 'مؤتمرات الفيديو', en: 'Video conferences' }, info: { ar: 'للتواصل مع الآخرين.', en: 'To meet others.' } },
        ],
      },
    ],
  },
  modelType: 'network',
  activityType: 'techClassifier',
  quiz: [
    { type: 'mcq', q: { ar: 'الخطوة الأولى من خطوات اكتشاف المشكلات وحلها ........', en: 'The first step in finding and fixing problems is ........' }, opts: [{ ar: 'التوصل إلى الحل المناسب للمشكلة', en: 'reaching the right fix' }, { ar: 'تحديد المشكلة', en: 'identifying the problem' }, { ar: 'الاستعانة بمعلمك أو أحد أفراد أسرتك', en: 'asking your teacher or family' }, { ar: 'دراسة الحلول المحتملة للمشكلة', en: 'studying possible fixes' }], ans: 1, exp: { ar: 'نبدأ دائمًا بتحديد المشكلة.', en: 'We always start by identifying the problem.' } },
    { type: 'mcq', q: { ar: 'الخطوة الأخيرة من خطوات اكتشاف المشكلات وحلها ........', en: 'The last step in finding and fixing problems is ........' }, opts: [{ ar: 'تحديد المشكلة', en: 'identifying the problem' }, { ar: 'التوصل إلى الحل المناسب للمشكلة', en: 'reaching the right fix' }, { ar: 'الاستعانة بمعلمك أو أحد أفراد أسرتك', en: 'asking your teacher or family' }, { ar: 'دراسة الحلول المحتملة للمشكلة', en: 'studying possible fixes' }], ans: 2, exp: { ar: 'الخطوة الأخيرة هي طلب المساعدة إذا لم نتوصل للحل.', en: 'The last step is asking for help if no fix worked.' } },
    { type: 'mcq', q: { ar: 'أحد الحلول المقترحة في حالة بُطء محرك البحث ........', en: 'One suggested fix for a slow browser/search engine is ........' }, opts: [{ ar: 'تغيير لوحة المفاتيح', en: 'change the keyboard' }, { ar: 'التحقق من الاتصال بالـ Wi-Fi', en: 'check the Wi-Fi connection' }, { ar: 'شراء طابعة', en: 'buy a printer' }, { ar: 'شراء شاشة', en: 'buy a screen' }], ans: 1, exp: { ar: 'فحص إشارة الواي فاي من حلول بطء المتصفح.', en: 'Checking the Wi-Fi signal is a fix for a slow browser.' } },
    { type: 'mcq', q: { ar: 'إذا استنفدت الحلول المتاحة لإصلاح جهازك فيمكنك ........', en: 'If you have used up the available fixes for your device you can ........' }, opts: [{ ar: 'طلب المساعدة من شخص مجهول لك', en: 'ask a stranger for help' }, { ar: 'طلب المساعدة من معلمك', en: 'ask your teacher for help' }, { ar: 'تجاهل المشكلة', en: 'ignore the problem' }, { ar: 'استبدال الجهاز', en: 'replace the device' }], ans: 1, exp: { ar: 'نطلب المساعدة من المعلم أو أحد أفراد الأسرة.', en: 'We ask our teacher or a family member.' } },
    { type: 'mcq', q: { ar: 'أحد الحلول المقترحة لحل مشكلة بُطء الحاسب الآلي ........', en: 'One suggested fix for a slow computer is ........' }, opts: [{ ar: 'حذف الملفات', en: 'deleting files' }, { ar: 'إعادة تشغيله', en: 'restarting it' }, { ar: 'فصل كابل الإنترنت', en: 'unplugging the Internet cable' }, { ar: 'غلق الشاشة', en: 'turning off the screen' }], ans: 1, exp: { ar: 'إعادة التشغيل من الحلول المقترحة لبطء الحاسب.', en: 'Restarting is a suggested fix for a slow computer.' } },
    { type: 'mcq', q: { ar: 'يُعد ........ من الحلول المقترحة لتحسين سرعة التحميل من الإنترنت.', en: '........ is a suggested fix to improve download speed.' }, opts: [{ ar: 'إعادة تشغيل الراوتر', en: 'restarting the router' }, { ar: 'إغلاق الشاشة', en: 'turning off the screen' }, { ar: 'حذف الملفات', en: 'deleting files' }, { ar: 'فصل الكهرباء', en: 'cutting the power' }], ans: 0, exp: { ar: 'إعادة تشغيل الحاسب والراوتر ثم التحقق من سرعة الإنترنت.', en: 'Restart the computer and router, then check the speed.' } },
    { type: 'mcq', q: { ar: 'بُطء المتصفح قد يكون بسبب ........', en: 'A slow browser may be caused by ........' }, opts: [{ ar: 'حجم الشاشة', en: 'screen size' }, { ar: 'زيادة سرعة الإنترنت', en: 'higher Internet speed' }, { ar: 'قوة الجهاز', en: 'device power' }, { ar: 'ضعف إشارة الـ Wi-Fi', en: 'a weak Wi-Fi signal' }], ans: 3, exp: { ar: 'ضعف إشارة الواي فاي من أسباب بطء المتصفح.', en: 'A weak Wi-Fi signal slows the browser.' } },
    { type: 'mcq', q: { ar: 'يشارك العلماء أبحاثهم عبر ........', en: 'Scientists share their research through ........' }, opts: [{ ar: 'البريد الإلكتروني', en: 'email' }, { ar: 'الطابعة', en: 'a printer' }, { ar: 'الماسح الضوئي', en: 'a scanner' }, { ar: 'الكاميرا', en: 'a camera' }], ans: 0, exp: { ar: 'البريد الإلكتروني ومؤتمرات الفيديو لتبادل الأبحاث.', en: 'Email and video conferences share research.' } },
    { type: 'mcq', q: { ar: 'التخطيط للحلول يعني ........', en: 'Planning fixes means ........' }, opts: [{ ar: 'التفكير في حل المشكلة', en: 'thinking about how to solve the problem' }, { ar: 'تحديد المشكلة', en: 'identifying the problem' }, { ar: 'حذف الملفات', en: 'deleting files' }, { ar: 'طلب المساعدة', en: 'asking for help' }], ans: 0, exp: { ar: 'التخطيط للحلول هو التفكير فيما قد يصلح المشكلة.', en: 'Planning is thinking about what might fix it.' } },
    { type: 'mcq', q: { ar: 'تجربة الحلول تُعتبر الخطوة ........ في خطوات حل المشكلات.', en: 'Trying the fixes is the ........ step in solving problems.' }, opts: [{ ar: 'الأولى', en: 'first' }, { ar: 'الثالثة', en: 'third' }, { ar: 'الأخيرة', en: 'last' }, { ar: 'الثانية', en: 'second' }], ans: 1, exp: { ar: 'الخطوات: تحديد، تخطيط، تجربة، مراجعة، طلب مساعدة.', en: 'Steps: identify, plan, try, review, ask for help.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'يجب تجربة جميع الحلول في وقت واحد لحل مشكلة ما.', en: 'You should try all the fixes at once to solve a problem.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: نطبق الحلول واحدًا تلو الآخر حتى نجد ما يعمل.', en: 'False: we apply fixes one at a time until one works.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' } },
    { type: 'tf', q: { ar: 'سرعة التحميل لا تتأثر بسرعة الإنترنت.', en: 'Download speed is not affected by Internet speed.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: التحقق من سرعة الإنترنت من حلول بطء التحميل.', en: 'False: checking Internet speed is a fix for slow downloads.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' } },
    { type: 'tf', q: { ar: 'تحديث البرامج يساعد على حل بعض المشكلات.', en: 'Updating programs helps solve some problems.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: التحقق من التحديثات من الحلول المقترحة.', en: 'True: checking for updates is a suggested fix.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' } },
  ],
};

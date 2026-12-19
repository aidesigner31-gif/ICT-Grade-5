import { Lesson } from '../../types/academy';

export const LESSON_07: Lesson = {
  id: 6,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 1,
  title: { ar: 'أساليب حماية البيانات والمعلومات', en: 'Methods of Protecting Data and Information' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'هل تعتقد أنك في مأمن عند استخدام الإنترنت؟ وهل فكرت أنه يمكن أن تتعرّض بياناتك لخطر السرقة؟',
    en: 'Do you think you are safe when using the internet? Have you thought your data could be at risk of theft?',
  },
  objectives: [
    { ar: 'يصف أهمية حماية المعلومات الشخصية.', en: 'Describe the importance of protecting personal information.' },
    { ar: 'يوضح أهمية النسخ الاحتياطي للبيانات.', en: 'Explain the importance of backing up data.' },
    { ar: 'يشرح طرق حماية المعلومات والبيانات الشخصية.', en: 'Explain ways to protect information and personal data.' },
  ],
  summary: {
    ar: 'يستخدم قراصنة الحاسوب الآلي المعلومات الشخصية في نشر الفيروسات وسرقة الأموال، والمعلومات الشخصية مثل: الاسم، وكلمة المرور، وتفاصيل الحساب البنكي؛ لذلك عليك أن تحرص على ألا تتعرض للقرصنة. ومن طرق الحفاظ على أمان المعلومات والملفات: مشاركة أقل قدر من المعلومات الشخصية عبر الإنترنت، لأنه كلما قلّت المعلومات التي تنشرها قلّت فرصة سرقتها؛ واستخدام كلمات مرور قوية وفريدة؛ وتثبيت برنامج مكافحة الفيروسات (مضاد للفيروسات) لأنه يساعد على اكتشاف الفيروسات وإزالتها من أجهزتك تلقائيًا عبر البرنامج؛ والحفاظ على أمان المعلومات والملفات من خلال تحديث الأجهزة باستمرار، لأن التحديثات غالبًا تتضمن تحديثات أمنية تسد الثغرات التي قد يستغلها القراصنة وتساعدك على مواجهة المخاطر المحتملة عبر شبكة الإنترنت؛ ونسخ البيانات احتياطيًا، ويمكن القيام بذلك تلقائيًا عبر تطبيق، أو يدويًا باستخدام ذاكرة فلاش أو قرص صلب خارجي. وتُعد الأقراص الصلبة الخارجية خيارًا ممتازًا للنسخ الاحتياطي لأنها توفر مساحة أكبر وتحافظ على ملفاتك المهمة من الفيروسات.',
    en: 'Computer pirates use personal information to spread viruses and steal money, and personal information includes your name, your password and your bank account details, so make sure you are not hacked. Ways to keep information and files safe: share the least possible personal information online, because the less you publish the less chance it is stolen; use strong and unique passwords; install an antivirus program, which finds and removes viruses from your devices automatically; keep devices updated, because updates often include security updates that close gaps pirates exploit and help you face risks on the internet; and back up data, either automatically through an app or manually with flash memory or an external hard disk. External hard disks are an excellent backup choice because they offer more space and keep your important files safe from viruses.',
  },
  detailedSections: [
    {
      heading: { ar: 'مخاطر سرقة المعلومات الشخصية', en: 'Risks of personal information theft' },
      layout: 'grid',
      items: [
        { title: { ar: 'ما الذي يفعله القراصنة؟', en: 'What pirates do' }, description: { ar: 'يستخدم قراصنة الحاسوب الآلي المعلومات الشخصية في: نشر الفيروسات، سرقة الأموال.', en: 'Computer pirates use personal information to spread viruses and steal money.' } },
        { title: { ar: 'المعلومات الشخصية', en: 'Personal information' }, description: { ar: 'مثل: الاسم، كلمة المرور، تفاصيل الحساب البنكي.', en: 'Such as your name, your password and your bank account details.' } },
        { title: { ar: 'عليك أن تحرص', en: 'Be careful' }, description: { ar: 'عليك أن تحرص على ألا تتعرض للقرصنة.', en: 'Make sure you are not hacked.' } },
      ],
    },
    {
      heading: { ar: 'طرق الحفاظ على أمان المعلومات والملفات', en: 'Ways to keep information and files safe' },
      layout: 'steps',
      items: [
        { title: { ar: '1. مشاركة أقل قدر من المعلومات الشخصية عبر الإنترنت', en: '1. Share the least personal information online' }, description: { ar: 'لأنه كلما قلّت المعلومات التي تنشرها قلّت فرصة سرقتها.', en: 'The less you publish, the less chance it is stolen.' } },
        { title: { ar: '2. استخدام كلمات مرور قوية وفريدة', en: '2. Use strong, unique passwords' }, description: { ar: 'كلمة المرور القوية والفريدة تحمي حساباتك.', en: 'A strong, unique password protects your accounts.' } },
        { title: { ar: '3. تثبيت برنامج مكافحة الفيروسات', en: '3. Install antivirus' }, description: { ar: 'برنامج مكافحة الفيروسات (مضاد للفيروسات) يساعد على اكتشاف الفيروسات وإزالتها من أجهزتك تلقائيًا عبر البرنامج.', en: 'Antivirus finds and removes viruses from your devices automatically.' } },
        { title: { ar: '4. تحديث الأجهزة باستمرار', en: '4. Keep devices updated' }, description: { ar: 'لأن التحديثات غالبًا تتضمن تحديثات أمنية: تسد الثغرات التي قد يستغلها القراصنة، وتساعدك على مواجهة المخاطر المحتملة عبر شبكة الإنترنت.', en: 'Updates often include security updates that close gaps pirates exploit and help you face risks on the internet.' } },
        { title: { ar: '5. نسخ البيانات احتياطيًا', en: '5. Back up data' }, description: { ar: 'ويمكن القيام بذلك: تلقائيًا عبر تطبيق، أو يدويًا باستخدام ذاكرة فلاش أو قرص صلب خارجي.', en: 'Automatically through an app, or manually with flash memory or an external hard disk.' } },
      ],
    },
    {
      heading: { ar: 'ملاحظة', en: 'Note' },
      layout: 'compare',
      items: [
        { title: { ar: 'الأقراص الصلبة الخارجية', en: 'External hard disks' }, description: { ar: 'تُعد خيارًا ممتازًا للنسخ الاحتياطي؛ لأنها توفر مساحة أكبر، وتحافظ على ملفاتك المهمة من الفيروسات.', en: 'An excellent backup choice: they offer more space and keep your important files safe from viruses.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'المعلومات الشخصية', en: 'Personal information' }, def: { ar: 'مثل الاسم وكلمة المرور وتفاصيل الحساب البنكي.', en: 'Such as name, password and bank account details.' } },
    { term: { ar: 'قراصنة الحاسوب', en: 'Computer pirates' }, def: { ar: 'من يستخدمون المعلومات الشخصية في نشر الفيروسات وسرقة الأموال.', en: 'People who use personal information to spread viruses and steal money.' } },
    { term: { ar: 'برنامج مكافحة الفيروسات', en: 'Antivirus program' }, def: { ar: 'برنامج يكتشف الفيروسات ويزيلها من أجهزتك تلقائيًا.', en: 'A program that finds and removes viruses automatically.' } },
    { term: { ar: 'التحديثات الأمنية', en: 'Security updates' }, def: { ar: 'تحديثات تسد الثغرات التي قد يستغلها القراصنة.', en: 'Updates that close gaps pirates may exploit.' } },
    { term: { ar: 'النسخ الاحتياطي', en: 'Backup' }, def: { ar: 'نسخ البيانات لحمايتها من الفقدان، تلقائيًا أو يدويًا.', en: 'Copying data to protect it from loss, automatically or manually.' } },
  ],
  examples: [
    { text: { ar: 'نسخ ملفاتك المهمة على قرص صلب خارجي كل أسبوع.', en: 'Copying your important files to an external hard disk weekly.' }, enriched: true },
    { text: { ar: 'تثبيت تحديثات الجهاز فور صدورها.', en: 'Installing device updates as soon as they are released.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'حماية البيانات', en: 'Protecting Data' },
    branches: [
      {
        title: { ar: 'المخاطر', en: 'Risks' },
        color: '#ef4444',
        children: [
          { label: { ar: 'سرقة الأموال', en: 'Money theft' }, info: { ar: 'بالحساب البنكي.', en: 'Via bank details.' } },
          { label: { ar: 'نشر الفيروسات', en: 'Spreading viruses' }, info: { ar: 'عبر الأجهزة.', en: 'Across devices.' } },
        ],
      },
      {
        title: { ar: 'طرق الحماية', en: 'Protection' },
        color: '#22c55e',
        children: [
          { label: { ar: 'أقل معلومات', en: 'Least data' }, info: { ar: 'قلّة النشر.', en: 'Publish less.' } },
          { label: { ar: 'كلمات مرور قوية', en: 'Strong passwords' }, info: { ar: 'قوية وفريدة.', en: 'Strong and unique.' } },
          { label: { ar: 'مكافحة الفيروسات', en: 'Antivirus' }, info: { ar: 'اكتشاف وإزالة.', en: 'Detect and remove.' } },
          { label: { ar: 'تحديث الأجهزة', en: 'Update devices' }, info: { ar: 'تحديثات أمنية.', en: 'Security updates.' } },
        ],
      },
      {
        title: { ar: 'النسخ الاحتياطي', en: 'Backup' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'تلقائي', en: 'Automatic' }, info: { ar: 'عبر تطبيق.', en: 'Through an app.' } },
          { label: { ar: 'يدوي', en: 'Manual' }, info: { ar: 'فلاش أو قرص صلب خارجي.', en: 'Flash or external disk.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'safetyAudit',
  quiz: [
    { type: 'tf', q: { ar: 'كلما قلّت المعلومات التي تنشرها قلّت فرص سرقتها من القراصنة.', en: 'The less you publish, the less chance pirates steal it.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: قلة النشر تقلل فرص السرقة.', en: 'True: publishing less reduces theft chances.' } },
    { type: 'tf', q: { ar: 'يمكن للمخترق استخدام رقم الحساب البنكي الخاص بأحد البالغين لسرقة أمواله.', en: 'A hacker can use an adult bank account number to steal money.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: تفاصيل الحساب البنكي من المعلومات الشخصية.', en: 'True: bank details are personal information.' } },
    { type: 'tf', q: { ar: 'يجب استخدام كلمات مرور ضعيفة؛ للحفاظ على أمان المعلومات الشخصية.', en: 'Weak passwords should be used to keep personal information safe.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب استخدام كلمات مرور قوية وفريدة.', en: 'False: use strong, unique passwords.' } },
    { type: 'tf', q: { ar: 'يمكن استخدام قرص صلب خارجي لعمل نسخة احتياطية من ملفاتك وحفظها.', en: 'An external hard disk can be used to back up and keep your files.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من وسائل النسخ الاحتياطي.', en: 'True: it is a backup medium.' } },
    { type: 'tf', q: { ar: 'لا يهم عمل نسخ احتياطية من الملفات المهمة؛ منعًا لاحتمالية فقدانها على جهازك.', en: 'Backing up important files does not matter against the chance of losing them.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: النسخ الاحتياطي مهم لحماية الملفات.', en: 'False: backups matter for protecting files.' } },
    { type: 'mcq', q: { ar: 'يُعد أحد الأجهزة الملحقة التي تُستخدم لحفظ الملفات بشكل آمن ........', en: 'One accessory used to keep files safe is ........' }, opts: [{ ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'القرص الصلب الخارجي', en: 'an external hard disk' }, { ar: 'الشاشة', en: 'the screen' }], ans: 2, exp: { ar: 'القرص الصلب الخارجي مساحة كبيرة للنسخ الاحتياطي.', en: 'An external disk gives large backup space.' } },
    { type: 'mcq', q: { ar: 'تُستخدم ذاكرة الفلاش في ........', en: 'Flash memory is used to ........' }, opts: [{ ar: 'طباعة الملفات', en: 'print files' }, { ar: 'عمل نسخة احتياطية من ملفاتك', en: 'back up your files' }, { ar: 'حذف الملفات', en: 'delete files' }, { ar: 'تصوير الملفات', en: 'photograph files' }], ans: 1, exp: { ar: 'الفلاش وسيلة نسخ احتياطي.', en: 'Flash is a backup medium.' } },
    { type: 'mcq', q: { ar: 'تحديث أجهزتك باستمرار يساعدك في ........', en: 'Updating your devices helps you ........' }, opts: [{ ar: 'تغيير لوحة المفاتيح', en: 'change the keyboard' }, { ar: 'حذف البرامج', en: 'delete programs' }, { ar: 'مواجهة المخاطر المحتملة', en: 'face potential risks' }, { ar: 'زيادة مساحة تخزين الملفات', en: 'increase storage space' }], ans: 2, exp: { ar: 'التحديثات الأمنية تساعد على مواجهة المخاطر.', en: 'Security updates help face risks.' } },
    { type: 'mcq', q: { ar: 'الاسم وكلمة المرور تُعتبر من المعلومات ........', en: 'Name and password are ........ information.' }, opts: [{ ar: 'العامة', en: 'public' }, { ar: 'الشخصية', en: 'personal' }, { ar: 'غير السرية', en: 'non-secret' }, { ar: 'الثقافية', en: 'cultural' }], ans: 1, exp: { ar: 'الاسم وكلمة المرور معلومات شخصية.', en: 'Name and password are personal.' } },
    { type: 'mcq', q: { ar: 'يستخدم قراصنة الحاسوب الآلي المعلومات الشخصية في ........', en: 'Computer pirates use personal information to ........' }, opts: [{ ar: 'إنشاء البرامج', en: 'create programs' }, { ar: 'حماية الأجهزة', en: 'protect devices' }, { ar: 'النسخ الاحتياطي', en: 'back up' }, { ar: 'نشر الفيروسات', en: 'spread viruses' }], ans: 3, exp: { ar: 'من أهدافهم نشر الفيروسات وسرقة الأموال.', en: 'They spread viruses and steal money.' } },
    { type: 'mcq', q: { ar: 'يجب استخدام برامج ........ لحماية المعلومات على الأجهزة.', en: 'We must use ........ programs to protect information.' }, opts: [{ ar: 'القرصنة', en: 'hacking' }, { ar: 'تعديل الصور', en: 'photo editing' }, { ar: 'مكافحة الفيروسات', en: 'antivirus' }, { ar: 'الكتابة', en: 'typing' }], ans: 2, exp: { ar: 'مكافحة الفيروسات تكتشف الفيروسات وتزيلها.', en: 'Antivirus detects and removes viruses.' } },
    { type: 'mcq', q: { ar: 'يمكن حفظ النسخ الاحتياطي على ........', en: 'A backup can be kept on ........' }, opts: [{ ar: 'الشاشة', en: 'the screen' }, { ar: 'ذاكرة الفلاش', en: 'flash memory' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'الماسح الضوئي', en: 'the scanner' }], ans: 1, exp: { ar: 'الفلاش وسيلة حفظ للنسخ الاحتياطي.', en: 'Flash memory holds backups.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'حماية الملفات على الأجهزة أمر غير ضروري.', en: 'Protecting files on devices is unnecessary.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: حماية الملفات ضرورية.', en: 'False: it is necessary.' }, frequency: 2, source: { ar: 'اختر نفسك — الوحدة الثانية، الدرس الأول', en: 'Test Yourself — Unit 2, Lesson 1' } },
    { type: 'tf', q: { ar: 'النسخ الاحتياطي لا يساعدك على حماية الملفات.', en: 'Backups do not help protect files.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: النسخ الاحتياطي يحمي الملفات من الفقدان.', en: 'False: backups protect files from loss.' }, frequency: 2, source: { ar: 'اختر نفسك — الوحدة الثانية، الدرس الأول', en: 'Test Yourself — Unit 2, Lesson 1' } },
    { type: 'tf', q: { ar: 'القرص الصلب الخارجي يوفر مساحة تخزين أكبر من ذاكرة الفلاش.', en: 'An external hard disk offers more storage than flash memory.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: الأقراص الصلبة الخارجية توفر مساحة أكبر.', en: 'True: external disks give more space.' }, frequency: 2, source: { ar: 'اختر نفسك — الوحدة الثانية، الدرس الأول', en: 'Test Yourself — Unit 2, Lesson 1' } },
  ],
};

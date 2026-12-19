import { Lesson } from '../../types/academy';

export const LESSON_08: Lesson = {
  id: 7,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 2,
  title: { ar: 'إدارة كلمات المرور', en: 'Managing Passwords' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'درست في العام الماضي بعض أساليب حماية بياناتك الشخصية من عمليات سرقة المعلومات وانتحال الشخصية، هل تعرف الطرق الجديدة التي يستخدمها القراصنة لسرقة البيانات؟',
    en: 'Last year you learned ways to protect your personal data from information theft and impersonation. Do you know the new ways pirates use to steal data?',
  },
  objectives: [
    { ar: 'يفهم أهمية حماية كلمة المرور.', en: 'Understand the importance of protecting a password.' },
    { ar: 'يشرح الغرض من برنامج إدارة كلمات المرور.', en: 'Explain the purpose of a password manager.' },
    { ar: 'يناقش كيفية استخدام المصادقة متعددة العوامل لحماية البيانات والحسابات.', en: 'Discuss how multi-factor authentication protects data and accounts.' },
  ],
  summary: {
    ar: 'توجد أنواع وأشكال مختلفة من التصيد الاحتيالي يستخدمها القراصنة للوصول إلى معلوماتك؛ فالتصيد الاحتيالي (Phishing) يقوم فيه القراصنة بإرسال رسائل بريد إلكتروني مزيفة تبدو حقيقية، ومحاولة خداعك للضغط على رابط، وسرقة بياناتك الشخصية أو المصرفية، أما التصيد الاحتيالي (Smishing) فهو نوع آخر من التصيد يتم عبر الرسائل النصية. ومن علامات رسائل التصيد الاحتيالي: وجود أخطاء إملائية أو نحوية بها، وطلبها الكثير من المعلومات الشخصية. ويجب استخدام كلمة مرور قوية ومدير كلمات مرور للحفاظ على أمانك؛ فمدير كلمات المرور الجيد ينشئ كلمات مرور فريدة، ويفحص كلمات المرور ويتأكد أنها ليست ضعيفة أو مستخدمة من قبل شخص آخر، ويعطي تنبيهًا إذا تمت سرقة أي من كلمات المرور. وتُستخدم المصادقة متعددة العوامل (MFA) لتعزيز أمانك لأنها تتطلب عاملين أو أكثر من وسائل التحقق، مثل كلمة المرور (عامل يعرفه المستخدم)، ورمز يُرسَل إلى الهاتف (عامل يملكه المستخدم)؛ فإذا سرق القراصنة كلمة المرور فسيمكنهم الوصول إلى حسابك، إلا إذا امتلكوا الرمز المؤقت.',
    en: 'Pirates use several forms of phishing to reach your information. In phishing they send fake emails that look real, try to trick you into clicking a link, and steal your personal or banking data; smishing is another kind of phishing done through text messages. Signs of phishing messages include spelling or grammar mistakes and asking for a lot of personal information. Use a strong password and a password manager to stay safe: a good password manager creates unique passwords, checks passwords and makes sure they are not weak or already used by someone else, and alerts you if any password is stolen. Multi-factor authentication (MFA) strengthens your safety because it requires two or more verification factors, such as your password (a factor you know) and a code sent to your phone (a factor you have). If pirates steal the password they could reach your account, unless they also have the temporary code.',
  },
  detailedSections: [
    {
      heading: { ar: 'التصيد الاحتيالي وأنواعه', en: 'Phishing and its types' },
      layout: 'grid',
      items: [
        { title: { ar: 'التصيد الاحتيالي (Phishing)', en: 'Phishing' }, description: { ar: 'يقوم القراصنة به: إرسال رسائل بريد إلكتروني مزيفة تبدو حقيقية؛ محاولة خداعك للضغط على رابط؛ سرقة بياناتك الشخصية أو المصرفية.', en: 'Pirates send fake emails that look real, try to trick you into clicking a link, and steal your personal or banking data.' } },
        { title: { ar: 'التصيد الاحتيالي (Smishing)', en: 'Smishing' }, description: { ar: 'نوع آخر من التصيد يتم عبر الرسائل النصية.', en: 'Another kind of phishing, done through text messages.' } },
        { title: { ar: 'علامات رسائل التصيد الاحتيالي', en: 'Signs of phishing messages' }, description: { ar: 'يوجد بها أخطاء إملائية أو نحوية؛ تطلب الكثير من المعلومات الشخصية.', en: 'Spelling or grammar mistakes; asking for a lot of personal information.' } },
      ],
    },
    {
      heading: { ar: 'برامج إدارة المرور', en: 'Password managers' },
      layout: 'list',
      items: [
        { title: { ar: 'لماذا نحتاجها؟', en: 'Why we need them' }, description: { ar: 'يجب استخدام كلمة مرور قوية، ومدير كلمات مرور للحفاظ على أمانك على أمانك.', en: 'Use a strong password and a password manager to stay safe.' } },
        { title: { ar: 'مدير كلمات المرور الجيد', en: 'A good password manager' }, description: { ar: 'ينشئ كلمات مرور فريدة؛ يفحص كلمات المرور ويتأكد أنها ليست: ضعيفة، أو مستخدمة من قبل شخص آخر؛ يعطي تنبيهًا إذا تمت سرقة أي من كلمات المرور.', en: 'Creates unique passwords; checks that passwords are not weak or already used by someone else; alerts you if any password is stolen.' } },
      ],
    },
    {
      heading: { ar: 'المصادقة متعددة العوامل (MFA)', en: 'Multi-factor authentication (MFA)' },
      layout: 'compare',
      items: [
        { title: { ar: 'ما هي؟', en: 'What it is' }, description: { ar: 'تُستخدم لتعزيز أمانك؛ لأنها تتطلب عاملين أو أكثر من وسائل التحقق.', en: 'Used to strengthen your safety because it requires two or more verification factors.' } },
        { title: { ar: 'كلمة المرور', en: 'Password' }, description: { ar: 'عامل يعرفه المستخدم.', en: 'A factor the user knows.' } },
        { title: { ar: 'رمز يُرسَل إلى الهاتف', en: 'Code sent to the phone' }, description: { ar: 'عامل يملكه المستخدم.', en: 'A factor the user has.' } },
        { title: { ar: 'انتبه', en: 'Note' }, description: { ar: 'إذا سرق القراصنة كلمة المرور فسيمكنهم الوصول إلى حسابك، إلا إذا امتلكوا الرمز المؤقت.', en: 'If pirates steal the password they could reach your account, unless they also have the temporary code.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'التصيد الاحتيالي (Phishing)', en: 'Phishing' }, def: { ar: 'رسائل بريد إلكتروني مزيفة تبدو حقيقية لخداعك وسرقة بياناتك.', en: 'Fake emails that look real to trick you and steal your data.' } },
    { term: { ar: 'التصيد الاحتيالي (Smishing)', en: 'Smishing' }, def: { ar: 'تصيد يتم عبر الرسائل النصية.', en: 'Phishing done through text messages.' } },
    { term: { ar: 'مدير كلمات المرور', en: 'Password manager' }, def: { ar: 'برنامج ينشئ كلمات مرور فريدة ويفحصها وينبهك إذا سُرقت.', en: 'A program that creates unique passwords, checks them and alerts you if stolen.' } },
    { term: { ar: 'المصادقة متعددة العوامل (MFA)', en: 'Multi-factor authentication' }, def: { ar: 'تحقق يتطلب عاملين أو أكثر، مثل كلمة المرور ورمز على الهاتف.', en: 'Verification needing two or more factors, such as a password and a phone code.' } },
  ],
  examples: [
    { text: { ar: 'رسالة نصية تقول إن شحنتك متوقفة وتطلب بياناتك: هذا Smishing.', en: 'A text saying your parcel is held and asking for your details: smishing.' }, enriched: true },
    { text: { ar: 'تسجيل الدخول بكلمة المرور ثم رمز يُرسَل إلى هاتفك: مصادقة متعددة العوامل.', en: 'Signing in with a password then a code sent to your phone: MFA.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'كلمات المرور', en: 'Passwords' },
    branches: [
      {
        title: { ar: 'التصيد الاحتيالي', en: 'Phishing' },
        color: '#ef4444',
        children: [
          { label: { ar: 'Phishing', en: 'Phishing' }, info: { ar: 'بريد إلكتروني مزيف.', en: 'Fake email.' } },
          { label: { ar: 'Smishing', en: 'Smishing' }, info: { ar: 'رسائل نصية.', en: 'Text messages.' } },
          { label: { ar: 'علاماته', en: 'Signs' }, info: { ar: 'أخطاء إملائية وطلب معلومات.', en: 'Spelling errors, asking for data.' } },
        ],
      },
      {
        title: { ar: 'مدير كلمات المرور', en: 'Password manager' },
        color: '#22c55e',
        children: [
          { label: { ar: 'ينشئ كلمات فريدة', en: 'Creates unique ones' }, info: { ar: 'لكل حساب.', en: 'For each account.' } },
          { label: { ar: 'يفحصها', en: 'Checks them' }, info: { ar: 'ضعيفة أو مستخدمة.', en: 'Weak or reused.' } },
          { label: { ar: 'ينبهك', en: 'Alerts you' }, info: { ar: 'إذا سُرقت.', en: 'If stolen.' } },
        ],
      },
      {
        title: { ar: 'المصادقة متعددة العوامل', en: 'MFA' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'عاملان أو أكثر', en: 'Two or more factors' }, info: { ar: 'تحقق أقوى.', en: 'Stronger check.' } },
          { label: { ar: 'كلمة المرور', en: 'Password' }, info: { ar: 'شيء تعرفه.', en: 'Something you know.' } },
          { label: { ar: 'رمز الهاتف', en: 'Phone code' }, info: { ar: 'شيء تملكه.', en: 'Something you have.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'passwordLab',
  quiz: [
    { type: 'tf', q: { ar: 'توجد أنواع وأشكال مختلفة من التصيد الاحتيالي.', en: 'Phishing has several types and forms.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: منها Phishing و Smishing.', en: 'True: including phishing and smishing.' } },
    { type: 'tf', q: { ar: 'تُستخدم المصادقة متعددة العوامل (MFA) لتعزيز أمانك.', en: 'MFA is used to strengthen your safety.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: تتطلب عاملين أو أكثر.', en: 'True: it needs two or more factors.' } },
    { type: 'tf', q: { ar: 'كلمة المرور في المصادقة متعددة العوامل يجب أن لا يعرفها المستخدم.', en: 'In MFA the password must be unknown to the user.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: كلمة المرور عامل يعرفه المستخدم.', en: 'False: the password is a factor the user knows.' } },
    { type: 'tf', q: { ar: 'المصادقة متعددة العوامل هي تقديم طريقة واحدة للتعريف عن نفسك.', en: 'MFA means identifying yourself with a single method.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: تتطلب عاملين أو أكثر.', en: 'False: it needs two or more factors.' } },
    { type: 'tf', q: { ar: 'يتم استخدام البريد الإلكتروني في التصيد الاحتيالي.', en: 'Email is used in phishing.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: رسائل بريد مزيفة.', en: 'True: fake emails.' } },
    { type: 'mcq', q: { ar: 'كل الطرق التالية تمكنّك من الحفاظ على أمان معلوماتك الشخصية ما عدا ........', en: 'All these keep your personal information safe except ........' }, opts: [{ ar: 'مشاركة اسمك وعنوانك مع جميع المواقع التي تطلبها', en: 'sharing your name and address with every site that asks' }, { ar: 'استخدام مكافح الفيروسات', en: 'using antivirus' }, { ar: 'استخدام كلمات مرور قوية', en: 'using strong passwords' }, { ar: 'الحد من المعلومات التي تشاركها', en: 'limiting what you share' }], ans: 0, exp: { ar: 'مشاركة بياناتك مع كل موقع غير آمنة.', en: 'Sharing with every site is unsafe.' } },
    { type: 'mcq', q: { ar: 'يمكن للمخترق إرسال فيروس إلى جميع العناوين الموجودة في بريدك الإلكتروني إذا تمكن من معرفة ........', en: 'A hacker can send a virus to all addresses in your email if they learn ........' }, opts: [{ ar: 'عنوان بريدك الإلكتروني وكلمة المرور', en: 'your email address and password' }, { ar: 'عناوين أصدقائك', en: 'your friends addresses' }, { ar: 'رقم حسابك المصرفي', en: 'your bank account number' }, { ar: 'تاريخ ميلادك', en: 'your birth date' }], ans: 0, exp: { ar: 'الاختراق يحتاج عنوان بريدك وكلمة المرور.', en: 'A hack needs your address and password.' } },
    { type: 'mcq', q: { ar: 'كل المواقع التالية يمكنك تصفحها بشكل آمن ما عدا ........', en: 'All these sites are safe to browse except ........' }, opts: [{ ar: 'موقع وزارة التربية والتعليم', en: 'the Ministry of Education site' }, { ar: 'بوابة مصر الرقمية', en: 'the Digital Egypt portal' }, { ar: 'مكتبة الإسكندرية', en: 'the Alexandria Library' }, { ar: 'مواقع الإعلانات', en: 'advertising sites' }], ans: 3, exp: { ar: 'مواقع الإعلانات قد تكون غير آمنة.', en: 'Ad sites may be unsafe.' } },
    { type: 'mcq', q: { ar: 'يُستخدم برنامج ........ في إنشاء كلمات مرور قوية.', en: 'A ........ program is used to create strong passwords.' }, opts: [{ ar: 'مدير كلمات المرور', en: 'password manager' }, { ar: 'التصيد الاحتيالي', en: 'phishing' }, { ar: 'متصفح الإنترنت', en: 'web browser' }, { ar: 'مكافحة الفيروسات', en: 'antivirus' }], ans: 0, exp: { ar: 'مدير كلمات المرور ينشئ كلمات فريدة.', en: 'A password manager creates unique ones.' } },
    { type: 'mcq', q: { ar: 'المصادقة متعددة العوامل (MFA) تتطلب ........ من وسائل التحقق.', en: 'MFA requires ........ verification factors.' }, opts: [{ ar: 'عاملاً واحدًا', en: 'one factor' }, { ar: 'عاملين أو أكثر', en: 'two or more factors' }, { ar: 'كلمة مرور فقط', en: 'a password only' }, { ar: 'بريدًا إلكترونيًا فقط', en: 'an email only' }], ans: 1, exp: { ar: 'MFA تحتاج عاملين أو أكثر.', en: 'MFA needs two or more.' } },
    { type: 'mcq', q: { ar: 'يُستخدم التصيد الاحتيالي في ........', en: 'Phishing is used for ........' }, opts: [{ ar: 'حماية البيانات', en: 'protecting data' }, { ar: 'تسريع الحاسوب', en: 'speeding up the computer' }, { ar: 'تحسين الإنترنت', en: 'improving the internet' }, { ar: 'سرقة البيانات', en: 'stealing data' }], ans: 3, exp: { ar: 'التصيد هدفه سرقة البيانات.', en: 'Phishing aims to steal data.' } },
    { type: 'mcq', q: { ar: 'إحدى علامات رسائل التصيد الاحتيالي ........', en: 'One sign of phishing messages is ........' }, opts: [{ ar: 'تطلب الكثير من المعلومات الشخصية', en: 'asking for a lot of personal information' }, { ar: 'الكتابة الصحيحة', en: 'correct writing' }, { ar: 'النص السليم', en: 'sound text' }, { ar: 'تنشئ كلمات مرور', en: 'creating passwords' }], ans: 0, exp: { ar: 'من علاماتها طلب معلومات شخصية كثيرة.', en: 'They ask for a lot of personal data.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'مدير كلمات المرور ينشئ كلمات مرور ضعيفة.', en: 'A password manager creates weak passwords.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: ينشئ كلمات مرور فريدة وقوية.', en: 'False: it creates unique, strong ones.' }, frequency: 2, source: { ar: 'اختر نفسك — إدارة كلمات المرور', en: 'Test Yourself — Managing Passwords' } },
    { type: 'tf', q: { ar: 'جميع رسائل البريد الإلكتروني آمنة.', en: 'All emails are safe.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: بعضها رسائل تصيد احتيالي.', en: 'False: some are phishing.' }, frequency: 2, source: { ar: 'اختر نفسك — إدارة كلمات المرور', en: 'Test Yourself — Managing Passwords' } },
    { type: 'tf', q: { ar: 'التصيد عبر الرسائل النصية يُسمى Phishing.', en: 'Phishing through text messages is called Phishing.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يُسمى Smishing.', en: 'False: it is called smishing.' }, frequency: 2, source: { ar: 'اختر نفسك — إدارة كلمات المرور', en: 'Test Yourself — Managing Passwords' } },
  ],
};

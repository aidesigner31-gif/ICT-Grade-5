import { ExamPaper } from '../types/academy';

const TF_OPTS = [
  { ar: 'صح', en: 'True' },
  { ar: 'خطأ', en: 'False' },
];

// اختبارات المحافظات على شهر نوفمبر — student book pp. 96-97
export const NOVEMBER_PAPERS: ExamPaper[] = [
  {
    id: 'november-giza',
    category: 'monthly',
    title: { ar: 'اختبار نوفمبر — محافظة الجيزة', en: 'November Exam — Giza' },
    subtitle: { ar: 'اختبارات المحافظات على شهر نوفمبر (ص 96)', en: 'Governorate papers on November (p. 96)' },
    source: { ar: 'اختبارات المحافظات على شهر نوفمبر', en: 'November Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'يستخدم قراصنة الكمبيوتر معلوماتك الشخصية لاقتحام نظام الكمبيوتر الخاص بك.', en: 'Computer hackers use your personal information to break into your computer system.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: القراصنة يستغلون المعلومات الشخصية لاقتحام الأنظمة.', en: 'True: hackers exploit personal information to break into systems.' } },
      { type: 'tf', q: { ar: 'إحدى طرق الحفاظ على المعلومات استخدام مكافح الفيروسات.', en: 'One way to keep information safe is using antivirus software.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: برامج مكافحة الفيروسات تحمي الملفات وتصلح ما أتلفته.', en: 'True: antivirus protects files and repairs the damage.' } },
      { type: 'tf', q: { ar: 'المصادقة متعددة العوامل MFA تُستخدم لتدعيم وتقوية كلمة المرور لحمايتك من المخترقين.', en: 'MFA strengthens your password to protect you from hackers.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: MFA تضيف طريقة تحقق ثانية بجانب كلمة المرور.', en: 'True: MFA adds a second verification step beside the password.' } },
      { type: 'tf', q: { ar: 'الإنترانت شبكة مغلقة، وهي أكثر أمانًا من الإنترنت.', en: 'The intranet is a closed network and is safer than the Internet.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الشبكات المغلقة أكثر أمانًا لمشاركة المعلومات.', en: 'True: closed networks are safer for sharing information.' } },
      { type: 'tf', q: { ar: 'لإنشاء صيغة بسيطة في برنامج إكسل نبدأ بعلامة @.', en: 'To create a simple formula in Excel we start with the @ sign.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: الصيغة تبدأ بعلامة يساوي (=).', en: 'False: a formula starts with the equals sign (=).' } },
      { type: 'mcq', q: { ar: 'يُساعد برنامج ........ على إجراء العمليات الحسابية.', en: 'The ........ program helps carry out calculations.' }, opts: [{ ar: 'الرسام', en: 'Paint' }, { ar: 'مكافح الفيروسات', en: 'antivirus' }, { ar: 'Excel', en: 'Excel' }, { ar: 'Word', en: 'Word' }], ans: 2, exp: { ar: 'برامج الجداول الحسابية مثل Excel لتنظيم الأرقام والحسابات.', en: 'Spreadsheets such as Excel organise numbers and calculations.' } },
      { type: 'mcq', q: { ar: 'مشاركة المعلومات على الإنترنت ........', en: 'Sharing information on the Internet is ........' }, opts: [{ ar: 'أكثر أمانًا', en: 'safer' }, { ar: 'أكثر مصداقية', en: 'more credible' }, { ar: 'أقل أمانًا', en: 'less safe' }, { ar: 'أكثر دقة', en: 'more accurate' }], ans: 2, exp: { ar: 'المشاركة عبر الإنترنت أقل أمانًا، فكلما قلّت معلوماتك قلّ خطرها.', en: 'Sharing online is less safe: the less you share, the lower the risk.' } },
      { type: 'mcq', q: { ar: 'المجلد على جهاز الكمبيوتر يمكن أن يحتوي على ........', en: 'A folder on the computer can contain ........' }, opts: [{ ar: 'رسائل ورقية', en: 'paper letters' }, { ar: 'ملفات وصور وفيديو', en: 'files, images and video' }, { ar: 'كتب ورقية', en: 'paper books' }, { ar: 'أقلام وصور مطبوعة', en: 'pens and printed pictures' }], ans: 1, exp: { ar: 'المجلد يحتوي على ملفات رقمية وصور ومقاطع فيديو.', en: 'A folder holds digital files, images and videos.' } },
      { type: 'mcq', q: { ar: 'في ........ يتم استخدام البريد الإلكتروني لسرقة بياناتك.', en: 'In ........ email is used to steal your data.' }, opts: [{ ar: 'التصيد الاحتيالي', en: 'phishing' }, { ar: 'معالج الكلمات', en: 'word processing' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'الماسح الضوئي', en: 'the scanner' }], ans: 0, exp: { ar: 'التصيد الاحتيالي يستخدم رسائل بريد مزيفة لسرقة البيانات.', en: 'Phishing uses fake email to steal data.' } },
      { type: 'mcq', q: { ar: 'يُعد ........ أحد الأجهزة الملحقة التي تُستخدم لحفظ الملفات بشكل آمن.', en: '........ is an accessory device used to store files safely.' }, opts: [{ ar: 'القرص الصلب', en: 'the hard disk' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'لوحة المفاتيح', en: 'the keyboard' }], ans: 0, exp: { ar: 'القرص الصلب مكان الحفظ الرئيسي للملفات.', en: 'The hard disk is the main place for storing files.' } },
    ],
  },
  {
    id: 'november-kafr-elsheikh',
    category: 'monthly',
    title: { ar: 'اختبار نوفمبر — محافظة كفر الشيخ', en: 'November Exam — Kafr El-Sheikh' },
    subtitle: { ar: 'اختبارات المحافظات على شهر نوفمبر (ص 96-97)', en: 'Governorate papers on November (pp. 96-97)' },
    source: { ar: 'اختبارات المحافظات على شهر نوفمبر', en: 'November Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'يُعد استخدام ذاكرة فلاش والقرص الصلب الخارجي طريقة أكثر أمانًا لحفظ الملفات ونسخها.', en: 'Using flash memory and an external hard disk is a safer way to save and copy files.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: النسخ على وحدات تخزين خارجية يحمي الملفات من الضياع.', en: 'True: copying to external storage protects files from loss.' } },
      { type: 'tf', q: { ar: 'رسائل التصيد الاحتيالي غالبًا ما تطلب الكثير من البيانات الشخصية.', en: 'Phishing messages often ask for a lot of personal data.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: طلب بيانات شخصية كثيرة من علامات رسائل التصيد.', en: 'True: asking for lots of personal data is a sign of phishing.' } },
      { type: 'tf', q: { ar: 'عليك أن تتوخى الحذر عند التعامل مع أشخاص جدد على شبكة الإنترنت.', en: 'You must be careful when dealing with new people on the Internet.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الحذر واجب مع الأشخاص الجدد على الإنترنت.', en: 'True: caution is needed with new people online.' } },
      { type: 'tf', q: { ar: 'يستخدم القراصنة الإنترنت لاقتحام أنظمة الكمبيوتر وسرقة المعلومات.', en: 'Hackers use the Internet to break into computer systems and steal information.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: القرصنة تمكّن شخصًا من الدخول إلى جهاز عبر الإنترنت.', en: 'True: hacking gets someone into a computer through the Internet.' } },
      { type: 'tf', q: { ar: 'جميع المواقع الإلكترونية مواقع احتيالية؛ لذلك يجب توخي الحذر.', en: 'All websites are fraudulent, so you must be careful.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: ليست كل المواقع احتيالية، لكن الحذر مطلوب دائمًا.', en: 'False: not every site is fraudulent, but care is always needed.' } },
      { type: 'mcq', q: { ar: 'الجزء الأخير من عنوان المواقع ........', en: 'The last part of a website address is the ........' }, opts: [{ ar: 'البروتوكول', en: 'protocol' }, { ar: 'مسار الملف', en: 'file path' }, { ar: 'اسم المورد', en: 'domain name' }, { ar: 'سرعة الإنترنت', en: 'connection speed' }], ans: 1, exp: { ar: 'عنوان الموقع يبدأ بالبروتوكول ثم اسم المورد وينتهي بمسار الملف.', en: 'A web address starts with the protocol, then the domain, and ends with the file path.' } },
      { type: 'mcq', q: { ar: 'تُعتبر مشاركة المعلومات عبر شبكة الإنترنت ........', en: 'Sharing information over the Internet is ........' }, opts: [{ ar: 'أقل أمانًا', en: 'less safe' }, { ar: 'أكثر أمانًا', en: 'safer' }, { ar: 'أكثر دقة', en: 'more accurate' }, { ar: 'لا تحتاج حذرًا', en: 'not in need of care' }], ans: 0, exp: { ar: 'المشاركة عبر الإنترنت أقل أمانًا من المشاركة المحدودة مع من نعرفهم.', en: 'Sharing online is less safe than sharing only with people we know.' } },
      { type: 'mcq', q: { ar: 'أحد أشكال ........ رسالة تصلك من شخص مجهول تطلب منك بيانات للحصول على جائزة.', en: 'One form of ........ is a message from an unknown person asking for data to win a prize.' }, opts: [{ ar: 'الإنترنت', en: 'the Internet' }, { ar: 'إدارة كلمات المرور', en: 'password management' }, { ar: 'التصيد الاحتيالي', en: 'phishing' }, { ar: 'معالجة النصوص', en: 'word processing' }], ans: 2, exp: { ar: 'الرسائل المجهولة التي تعرض جوائز مقابل بيانات هي تصيد احتيالي.', en: 'Unknown messages offering prizes for data are phishing.' } },
      { type: 'mcq', q: { ar: 'يستخدم ........ المعلومات الشخصية لسرقة المعلومات.', en: '........ use personal information to steal data.' }, opts: [{ ar: 'الرسامون', en: 'painters' }, { ar: 'القراصنة', en: 'hackers' }, { ar: 'المعلمون', en: 'teachers' }, { ar: 'المهندسون', en: 'engineers' }], ans: 1, exp: { ar: 'القراصنة يستخدمون المعلومات الشخصية للوصول إلى بياناتك.', en: 'Hackers use personal information to reach your data.' } },
      { type: 'mcq', q: { ar: 'تُستخدم الشبكة الداخلية (إنترانت) في ........', en: 'The intranet is used for ........' }, opts: [{ ar: 'القرصنة', en: 'hacking' }, { ar: 'سرقة البيانات', en: 'stealing data' }, { ar: 'مشاركة المعلومات', en: 'sharing information' }, { ar: 'إتلاف الملفات', en: 'damaging files' }], ans: 2, exp: { ar: 'الإنترانت شبكة مغلقة آمنة لمشاركة المعلومات مع من نعرفهم.', en: 'The intranet is a closed, safe network for sharing with people we know.' } },
    ],
  },
  {
    id: 'november-portsaid',
    category: 'monthly',
    title: { ar: 'اختبار نوفمبر — محافظة بورسعيد', en: 'November Exam — Port Said' },
    subtitle: { ar: 'اختبارات المحافظات على شهر نوفمبر (ص 97)', en: 'Governorate papers on November (p. 97)' },
    source: { ar: 'اختبارات المحافظات على شهر نوفمبر', en: 'November Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'أولى خطوات حل المشكلات هي تحديد المشكلة.', en: 'The first step in solving problems is identifying the problem.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: تبدأ خطوات الحل بتحديد المشكلة.', en: 'True: solving starts by identifying the problem.' } },
      { type: 'tf', q: { ar: 'إدارة الملفات الرقمية تعني تنظيمها بطريقة عشوائية على الكمبيوتر.', en: 'Digital file management means arranging files randomly on the computer.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: إدارة الملفات تعني تنظيمها بطريقة يسهل إيجادها.', en: 'False: file management means organising files so they are easy to find.' } },
      { type: 'tf', q: { ar: 'يمكن أن يحتوي المجلد الرئيسي على مجلدات فرعية داخله.', en: 'A main folder can contain sub-folders inside it.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: يمكن إنشاء مجلدات فرعية داخل المجلد الرئيسي.', en: 'True: sub-folders can be created inside the main folder.' } },
      { type: 'tf', q: { ar: 'مشاركة البيانات عبر الإنترنت أقل أمانًا من مشاركتها المباشرة.', en: 'Sharing data online is less safe than sharing it directly.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: المشاركة عبر الإنترنت أقل أمانًا من التسليم المباشر.', en: 'True: sharing online is less safe than handing it over directly.' } },
      { type: 'tf', q: { ar: 'من الأفضل أن تكون كلمات المرور سهلة التخمين حتى يسهل تذكرها.', en: 'Passwords are best kept easy to guess so they are easy to remember.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: كلمات المرور القوية صعبة التخمين ولا تُكتب أو تُشارك.', en: 'False: strong passwords are hard to guess and are never written down or shared.' } },
      { type: 'mcq', q: { ar: 'في حالة وجود مشكلة بطء محرك البحث فإن أحد الحلول المقترحة ........', en: 'If the search engine is slow, one suggested fix is ........' }, opts: [{ ar: 'التأكد من اتصال الـ Wi-Fi', en: 'checking the Wi-Fi connection' }, { ar: 'شراء شاشة', en: 'buying a screen' }, { ar: 'تغيير الفأرة', en: 'changing the mouse' }, { ar: 'تغيير لوحة المفاتيح', en: 'changing the keyboard' }], ans: 0, exp: { ar: 'ضعف الاتصال من أسباب بطء المتصفح، فنتحقق من الـ Wi-Fi.', en: 'A weak connection slows the browser, so check the Wi-Fi.' } },
      { type: 'mcq', q: { ar: 'يُستخدم الميكروفون لإدخال ........', en: 'The microphone is used to input ........' }, opts: [{ ar: 'الصور', en: 'images' }, { ar: 'الأصوات', en: 'sound' }, { ar: 'النصوص', en: 'text' }, { ar: 'الرسوم', en: 'drawings' }], ans: 1, exp: { ar: 'الميكروفون وحدة إدخال للأصوات.', en: 'The microphone is an input device for sound.' } },
      { type: 'mcq', q: { ar: 'تُستخدم ........ لإدخال النصوص إلى الكمبيوتر.', en: '........ is used to input text into the computer.' }, opts: [{ ar: 'الماسح الضوئي', en: 'the scanner' }, { ar: 'الكاميرا', en: 'the camera' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'لوحة المفاتيح', en: 'the keyboard' }], ans: 3, exp: { ar: 'لوحة المفاتيح وحدة الإدخال الأساسية للنصوص.', en: 'The keyboard is the main input device for text.' } },
      { type: 'mcq', q: { ar: 'لإجراء العمليات الحسابية في برنامج إكسل Excel يجب أن تبدأ الصيغة بعلامة ........', en: 'To carry out calculations in Excel the formula must start with the sign ........' }, opts: [{ ar: 'أكبر من «>»', en: 'greater than >' }, { ar: 'أقل من «<»', en: 'less than <' }, { ar: 'يساوي «=»', en: 'equals =' }, { ar: 'الشباك «#»', en: 'hash #' }], ans: 2, exp: { ar: 'كل صيغة في إكسل تبدأ بعلامة يساوي (=).', en: 'Every Excel formula starts with =.' } },
      { type: 'mcq', q: { ar: 'لحماية الملفات من الضياع في حالة تعطل الأجهزة يجب عمل ........', en: 'To protect files from loss when devices fail you must make a ........' }, opts: [{ ar: 'نسخة احتياطية', en: 'backup copy' }, { ar: 'تعديل', en: 'edit' }, { ar: 'مشاركة', en: 'share' }, { ar: 'ترتيب', en: 'sort' }], ans: 0, exp: { ar: 'النسخة الاحتياطية تحمي الملفات من الضياع عند تعطل الجهاز.', en: 'A backup protects files from loss when a device fails.' } },
    ],
  },
];

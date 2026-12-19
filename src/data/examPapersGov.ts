import { ExamPaper } from '../types/academy';

const TF_OPTS = [
  { ar: 'صح', en: 'True' },
  { ar: 'خطأ', en: 'False' },
];

// اختبارات المحافظات على شهر أكتوبر — student book pp. 94-95
export const GOVERNORATE_PAPERS: ExamPaper[] = [
  {
    id: 'october-gharbia',
    category: 'monthly',
    title: { ar: 'اختبار أكتوبر — محافظة الغربية', en: 'October Exam — Gharbia' },
    subtitle: { ar: 'اختبارات المحافظات على شهر أكتوبر (ص 94)', en: 'Governorate papers on October (p. 94)' },
    source: { ar: 'اختبارات المحافظات على شهر أكتوبر', en: 'October Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'لا يمكنك استخدام أدوات تكنولوجيا المعلومات والاتصالات لمشاركة الأفكار.', en: 'You cannot use ICT tools to share ideas.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: أدوات تكنولوجيا المعلومات والاتصالات تُستخدم في مشاركة الأفكار والمعلومات.', en: 'False: ICT tools are used to share ideas and information.' } },
      { type: 'tf', q: { ar: 'سلك الإيثرنت هو سلك يربط جهاز الكمبيوتر بالراوتر.', en: 'The Ethernet cable connects the computer to the router.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: كابل ومنفذ الإيثرنت يربطان الحاسب بالموجّه.', en: 'True: the Ethernet cable and port link the computer to the router.' } },
      { type: 'tf', q: { ar: 'تُعد الشبكة العنكبوتية (WWW) جزءًا من شبكة الإنترنت.', en: 'The World Wide Web (WWW) is part of the Internet.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الشبكة العالمية إحدى الشبكات المفتوحة وجزء من الإنترنت.', en: 'True: the web is an open network and part of the Internet.' } },
      { type: 'tf', q: { ar: 'تقاس سرعة الإنترنت بوحدة القياس ميجابت في الثانية (Mbps).', en: 'Internet speed is measured in megabits per second (Mbps).' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الميجابت في الثانية وحدة قياس سرعة الشبكة.', en: 'True: megabits per second measures network speed.' } },
      { type: 'tf', q: { ar: 'جيجابايت هي وحدة لقياس عدد الدورات التي تنفذها وحدة المعالجة المركزية.', en: 'The gigabyte measures the cycles performed by the CPU.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: الهرتز (Hz) وحدة قياس الدورات، والجيجابايت وحدة سعة تخزين.', en: 'False: hertz measures cycles; the gigabyte measures storage capacity.' } },
      { type: 'mcq', q: { ar: 'أكمل: كابل ............. يربط أجهزة الحاسب الآلي بالموجّه. (من البنك: مفتوحة — القرص الصلب الخارجي — الراوتر — WWW — إثرنت — نقل الملفات القديمة)', en: 'Complete: the ............. cable connects computers to the router. (Bank: open — external hard disk — router — WWW — Ethernet — move old files)' }, opts: [{ ar: 'إثرنت', en: 'Ethernet' }, { ar: 'مفتوحة', en: 'open' }, { ar: 'القرص الصلب الخارجي', en: 'external hard disk' }, { ar: 'الراوتر', en: 'router' }], ans: 0, exp: { ar: 'كابل الإيثرنت يربط الحاسب بالموجّه.', en: 'The Ethernet cable connects the computer to the router.' } },
      { type: 'mcq', q: { ar: 'أكمل: تُعتبر الشبكة العنكبوتية (WWW) شبكة .............', en: 'Complete: the World Wide Web (WWW) is a ............. network.' }, opts: [{ ar: 'مغلقة', en: 'closed' }, { ar: 'مفتوحة', en: 'open' }, { ar: 'محلية', en: 'local' }, { ar: 'خاصة', en: 'private' }], ans: 1, exp: { ar: 'الشبكة العالمية (WWW) إحدى الشبكات المفتوحة.', en: 'The web is one of the open networks.' } },
      { type: 'mcq', q: { ar: 'أكمل: يُعتبر ............. مثل القرص الثابت، ولكنه يعمل بشكل أسرع.', en: 'Complete: the ............. is like the fixed disk but works faster.' }, opts: [{ ar: 'الراوتر', en: 'router' }, { ar: 'القرص الصلب الخارجي', en: 'external hard disk' }, { ar: 'إثرنت', en: 'Ethernet' }, { ar: 'WWW', en: 'WWW' }], ans: 1, exp: { ar: 'القرص الصلب الخارجي وحدة تخزين إضافية بسرعة أعلى من الأقراص القديمة.', en: 'An external hard disk is extra storage that works faster than old disks.' } },
      { type: 'mcq', q: { ar: 'أكمل: اتصال جهاز كمبيوتر بالإنترنت يحتاج إلى بوابة Gateway مثل جهاز .............', en: 'Complete: connecting a computer to the Internet needs a gateway such as the .............' }, opts: [{ ar: 'الطابعة', en: 'printer' }, { ar: 'الماسح الضوئي', en: 'scanner' }, { ar: 'الراوتر', en: 'router' }, { ar: 'الشاشة', en: 'screen' }], ans: 2, exp: { ar: 'الموجّه (Router) هو بوابة الوصول إلى الإنترنت.', en: 'The router is the gateway to the Internet.' } },
      { type: 'mcq', q: { ar: 'أكمل: لحل مشكلة عدم وجود مساحة لتخزين الملفات على جهاز الكمبيوتر يجب .............', en: 'Complete: to fix having no space to store files on the computer you must .............' }, opts: [{ ar: 'نقل الملفات القديمة', en: 'move the old files' }, { ar: 'شراء شاشة', en: 'buy a screen' }, { ar: 'تغيير الراوتر', en: 'change the router' }, { ar: 'إيقاف الإنترنت', en: 'turn off the Internet' }], ans: 0, exp: { ar: 'من حلول نقص المساحة نقل الملفات القديمة إلى وحدة تخزين خارجية.', en: 'Moving old files to external storage is one fix for low space.' } },
    ],
  },
  {
    id: 'october-sharqia',
    category: 'monthly',
    title: { ar: 'اختبار أكتوبر — محافظة الشرقية', en: 'October Exam — Sharqia' },
    subtitle: { ar: 'اختبارات المحافظات على شهر أكتوبر (ص 94-95)', en: 'Governorate papers on October (pp. 94-95)' },
    source: { ar: 'اختبارات المحافظات على شهر أكتوبر', en: 'October Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'تُعتبر bit أكبر وحدة بيانات.', en: 'The bit is the largest unit of data.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: البت (bit) أصغر وحدة بيانات.', en: 'False: the bit is the smallest unit of data.' } },
      { type: 'tf', q: { ar: 'تُستخدم تقنية البلوتوث لنقل البيانات بين الأجهزة المحمولة اللاسلكية.', en: 'Bluetooth is used to move data between wireless mobile devices.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: البلوتوث تقنية لاسلكية لنقل البيانات بين الأجهزة القريبة.', en: 'True: Bluetooth moves data wirelessly between nearby devices.' } },
      { type: 'tf', q: { ar: 'جهاز التوجيه (الراوتر) يربط جهاز الكمبيوتر بمزود خدمة الإنترنت.', en: 'The router connects the computer to the Internet service provider.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الراوتر بوابة الاتصال بمزود الخدمة.', en: 'True: the router is the gateway to the provider.' } },
      { type: 'tf', q: { ar: 'تحديد المشكلة هو الخطوة الأولى من خطوات اكتشاف المشكلات وحلها.', en: 'Identifying the problem is the first step in finding and solving problems.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: تبدأ الخطوات بتحديد المشكلة.', en: 'True: the steps begin with identifying the problem.' } },
      { type: 'tf', q: { ar: 'يُستخدم الماسح الضوئي لإدخال الصور إلى جهاز الحاسب الآلي.', en: 'The scanner is used to enter images into the computer.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: الماسح الضوئي من وحدات الإدخال ويُستخدم لإدخال الصور.', en: 'True: the scanner is an input device used for images.' } },
      { type: 'mcq', q: { ar: 'كابل ............. يربط أجهزة الحاسب الآلي بالراوتر.', en: 'The ............. cable connects computers to the router.' }, opts: [{ ar: 'الإيثرنت', en: 'Ethernet' }, { ar: 'USD', en: 'USD' }, { ar: 'USB', en: 'USB' }, { ar: 'Wi-Fi', en: 'Wi-Fi' }], ans: 0, exp: { ar: 'كابل الإيثرنت هو الذي يربط الحاسب بالموجّه.', en: 'The Ethernet cable connects the computer to the router.' } },
      { type: 'mcq', q: { ar: 'تستخدم البنوك شبكات ............. لمشاركة المعلومات الخاصة بها.', en: 'Banks use ............. networks to share their private information.' }, opts: [{ ar: 'مفتوحة', en: 'open' }, { ar: 'مغلقة', en: 'closed' }, { ar: 'البرامج الرسمية', en: 'official software' }, { ar: 'مواقع التواصل الاجتماعي', en: 'social media' }], ans: 1, exp: { ar: 'البنوك تستخدم شبكات مغلقة (إنترانت) لحماية معلوماتها.', en: 'Banks use closed networks (intranet) to protect their information.' } },
      { type: 'mcq', q: { ar: 'تربط ............. أجهزة الحاسب الآلي بعضها ببعض؛ لتبادل المعلومات والبيانات المهمة.', en: '............. link computers together to exchange important information and data.' }, opts: [{ ar: 'الجداول الحسابية', en: 'spreadsheets' }, { ar: 'البصمة الرقمية', en: 'the digital fingerprint' }, { ar: 'شبكات الكمبيوتر', en: 'computer networks' }, { ar: 'برامج معالجة الكلمات', en: 'word processors' }], ans: 2, exp: { ar: 'الشبكة مجموعة من الأجهزة المتصلة بهدف مشترك لتبادل البيانات.', en: 'A network is devices connected for a shared purpose, to exchange data.' } },
      { type: 'mcq', q: { ar: 'أحد الحلول المقترحة في حالة بطء محرك البحث .............', en: 'One suggested fix when the search engine is slow is ............. ' }, opts: [{ ar: 'شراء الطابعة', en: 'buying a printer' }, { ar: 'تغيير لوحة المفاتيح', en: 'changing the keyboard' }, { ar: 'التحقق من الاتصال بالـ Wi-Fi', en: 'checking the Wi-Fi connection' }, { ar: 'شراء شاشة', en: 'buying a screen' }], ans: 2, exp: { ar: 'بطء المتصفح قد يرجع لضعف الاتصال، فنتحقق من الـ Wi-Fi.', en: 'A slow browser may come from a weak connection, so check the Wi-Fi.' } },
      { type: 'mcq', q: { ar: 'إحدى طرق حفظ المعلومات وتخزينها .............', en: 'One way to save and store information is ............. ' }, opts: [{ ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'ذاكرة الفلاش', en: 'flash memory' }, { ar: 'الطابعة', en: 'the printer' }], ans: 2, exp: { ar: 'ذاكرة الفلاش وحدة تخزين متنقلة لحفظ الملفات ونقلها.', en: 'Flash memory is portable storage for saving and moving files.' } },
    ],
  },
  {
    id: 'october-benisuef',
    category: 'monthly',
    title: { ar: 'اختبار أكتوبر — محافظة بني سويف', en: 'October Exam — Beni Suef' },
    subtitle: { ar: 'اختبارات المحافظات على شهر أكتوبر (ص 95)', en: 'Governorate papers on October (p. 95)' },
    source: { ar: 'اختبارات المحافظات على شهر أكتوبر', en: 'October Governorate Papers' },
    durationMinutes: 20,
    questions: [
      { type: 'tf', q: { ar: 'الراوتر هو جهاز يربط الكمبيوتر بالإنترنت بواسطة الواي فاي Wi-Fi فقط.', en: 'The router connects the computer to the Internet by Wi-Fi only.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: الموجّه يوصّل الأجهزة بالإنترنت عبر الواي فاي أو الإيثرنت.', en: 'False: the router connects devices over Wi-Fi or Ethernet.' } },
      { type: 'tf', q: { ar: 'شبكة الكمبيوتر الداخلية بالمدرسة تُعتبر شبكة مفتوحة.', en: 'The school internal computer network is an open network.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: شبكة المدرسة الداخلية شبكة مغلقة.', en: 'False: the school internal network is closed.' } },
      { type: 'tf', q: { ar: 'يمكنك الاستعانة بأحد أفراد أسرتك أو معلمك إذا لم تتوصل لحل المشكلة.', en: 'You can ask a family member or your teacher if you cannot solve the problem.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: طلب المساعدة من الخبراء خطوة مقبولة عند تعذّر الحل.', en: 'True: asking for expert help is a valid step when you cannot solve it.' } },
      { type: 'tf', q: { ar: 'شبكات الكمبيوتر لا تمنح ذوي الهمم أي استفادة.', en: 'Computer networks give people with special needs no benefit.' }, opts: TF_OPTS, ans: 1, exp: { ar: 'خطأ: الشبكات تساعدهم على أداء واجباتهم والتسوق والتعلم عن بُعد.', en: 'False: networks help them with tasks, shopping and remote learning.' } },
      { type: 'tf', q: { ar: 'قد تعود مشكلة عدم القدرة على تخزين الملفات إلى عدم وجود مساحة كافية.', en: 'Not being able to store files may be because there is not enough space.' }, opts: TF_OPTS, ans: 0, exp: { ar: 'صح: من أسباب المشكلة عدم وجود مساحة كافية، ويُحل بنقل الملفات القديمة.', en: 'True: not enough space is a cause, fixed by moving old files.' } },
      { type: 'mcq', q: { ar: 'تربط ............. أجهزة الكمبيوتر بعضها ببعض؛ لتبادل البيانات والمعلومات.', en: '............. link computers together to exchange data and information.' }, opts: [{ ar: 'البصمة الرقمية', en: 'the digital fingerprint' }, { ar: 'شبكات الكمبيوتر', en: 'computer networks' }, { ar: 'معالج الكلمات', en: 'the word processor' }, { ar: 'الجداول الحسابية', en: 'spreadsheets' }], ans: 1, exp: { ar: 'شبكات الكمبيوتر تربط الأجهزة لتبادل البيانات.', en: 'Computer networks link devices to exchange data.' } },
      { type: 'mcq', q: { ar: 'كابل ............. يربط جهاز الكمبيوتر بجهاز الراوتر.', en: 'The ............. cable connects the computer to the router.' }, opts: [{ ar: 'الإيثرنت', en: 'Ethernet' }, { ar: 'HDMI', en: 'HDMI' }, { ar: 'USB', en: 'USB' }, { ar: 'ذاكرة الفلاش', en: 'flash memory' }], ans: 0, exp: { ar: 'كابل ومنفذ الإيثرنت يربطان الحاسب بالموجّه.', en: 'The Ethernet cable and port link the computer to the router.' } },
      { type: 'mcq', q: { ar: 'تستخدم البنوك شبكات ............. لمشاركة المعلومات الخاصة بها.', en: 'Banks use ............. networks to share their private information.' }, opts: [{ ar: 'مفتوحة', en: 'open' }, { ar: 'مغلقة', en: 'closed' }, { ar: 'تواصل اجتماعي', en: 'social media' }, { ar: 'عالمية', en: 'worldwide' }], ans: 1, exp: { ar: 'الشبكات المغلقة أكثر أمانًا لمشاركة المعلومات الخاصة.', en: 'Closed networks are safer for sharing private information.' } },
      { type: 'mcq', q: { ar: 'يُعتبر مكبر الصوت الذي يعمل بتقنية البلوتوث مثالًا على .............', en: 'A speaker that works over Bluetooth is an example of ............. ' }, opts: [{ ar: 'الخصوصية', en: 'privacy' }, { ar: 'التسوق عبر الإنترنت', en: 'online shopping' }, { ar: 'إنترنت الأشياء', en: 'the Internet of Things' }, { ar: 'الإنترنت', en: 'the Internet' }], ans: 2, exp: { ar: 'إنترنت الأشياء تربط الأجهزة الرقمية بالإنترنت ومنها مكبرات الصوت الذكية.', en: 'IoT connects digital devices, including smart speakers.' } },
      { type: 'mcq', q: { ar: 'أولى خطوات حل المشكلة هي .............', en: 'The first step in solving a problem is ............. ' }, opts: [{ ar: 'الاستعانة بالمعلم', en: 'asking the teacher' }, { ar: 'ترك المشكلة', en: 'leaving the problem' }, { ar: 'دراسة الحلول', en: 'studying the solutions' }, { ar: 'تحديد المشكلة', en: 'identifying the problem' }], ans: 3, exp: { ar: 'تبدأ خطوات حل المشكلات بتحديد المشكلة.', en: 'Problem solving begins with identifying the problem.' } },
    ],
  },
];

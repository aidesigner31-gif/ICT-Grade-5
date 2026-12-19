// Grade 5 lab scenarios — one per lesson activity type.
// Every prompt is taken from the lesson content in the student book (Term 1).

export interface LabChallengeItem {
  prompt: { ar: string; en: string };
  options: { label: { ar: string; en: string }; ok: boolean; note: { ar: string; en: string } }[];
}

export const LAB_SCENARIOS: Record<string, { title: { ar: string; en: string }; steps: LabChallengeItem[] }> = {
  hardwareSorter: {
    title: { ar: 'مختبر الأجهزة الملحقة', en: 'Accessory Devices Lab' },
    steps: [
      {
        prompt: { ar: 'أي مما يلي يُعد من وحدات الإدخال؟', en: 'Which of these is an input device?' },
        options: [
          { label: { ar: 'لوحة المفاتيح', en: 'The keyboard' }, ok: true, note: { ar: 'صحيح! لوحة المفاتيح والميكروفون وكاميرا الويب والماسح الضوئي من وحدات الإدخال.', en: 'Correct! The keyboard, microphone, webcam and scanner are input devices.' } },
          { label: { ar: 'الطابعة', en: 'The printer' }, ok: false, note: { ar: 'الطابعة من أجهزة الإخراج.', en: 'The printer is an output device.' } },
        ],
      },
      {
        prompt: { ar: 'وحدة تخزين صغيرة متنقلة تُستخدم لوضع الملفات فيها ونقلها إلى جهاز آخر:', en: 'A small portable storage unit used to hold files and move them to another device:' },
        options: [
          { label: { ar: 'وحدة تخزين الفلاش', en: 'Flash memory' }, ok: true, note: { ar: 'أحسنت! وحدة تخزين الفلاش (Flash Memory) جهاز صغير متنقل لنقل الملفات.', en: 'Well done! Flash memory is a small portable unit for moving files.' } },
          { label: { ar: 'القرص الصلب', en: 'The hard disk' }, ok: false, note: { ar: 'القرص الصلب هو المكان الرئيسي لحفظ الملفات داخل الحاسب، وليس وحدة متنقلة.', en: 'The hard disk is the main internal place for files, not a portable unit.' } },
        ],
      },
      {
        prompt: { ar: 'كابل يُستخدم لنقل الصوت والفيديو بين الأجهزة:', en: 'A cable used to carry sound and video between devices:' },
        options: [
          { label: { ar: 'كابل HDMI', en: 'HDMI cable' }, ok: true, note: { ar: 'ممتاز! كابل HDMI لنقل الصوت والفيديو.', en: 'Great! The HDMI cable carries sound and video.' } },
          { label: { ar: 'كابل الإيثرنت', en: 'Ethernet cable' }, ok: false, note: { ar: 'كابل الإيثرنت يربط الحاسب بالموجّه، ولا ينقل الصوت والفيديو.', en: 'The Ethernet cable links the computer to the router; it does not carry sound and video.' } },
        ],
      },
    ],
  },
  networkBuilder: {
    title: { ar: 'مختبر بناء الشبكات', en: 'Network Builder Lab' },
    steps: [
      {
        prompt: { ar: 'جهاز يُستخدم لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت:', en: 'A device that connects several devices to the Internet over Wi-Fi or Ethernet:' },
        options: [
          { label: { ar: 'الموجّه (Router)', en: 'The router' }, ok: true, note: { ar: 'صحيح! الموجّه بوابة الوصول إلى الإنترنت.', en: 'Correct! The router is the gateway to the Internet.' } },
          { label: { ar: 'الماسح الضوئي', en: 'The scanner' }, ok: false, note: { ar: 'الماسح الضوئي وحدة إدخال لإدخال الصور.', en: 'A scanner is an input device for images.' } },
        ],
      },
      {
        prompt: { ar: 'شبكة تربط أجهزة الحاسب الآلي داخل منزل أو مكتب صغير:', en: 'A network that connects computers inside a home or small office:' },
        options: [
          { label: { ar: 'الشبكة المحلية (LAN)', en: 'Local Area Network (LAN)' }, ok: true, note: { ar: 'أحسنت! LAN تربط الأجهزة والطابعات داخل منزل أو مكتب صغير.', en: 'Well done! A LAN links devices and printers in a home or small office.' } },
          { label: { ar: 'شبكة الإنترنت', en: 'The Internet' }, ok: false, note: { ar: 'الإنترنت شبكة عالمية تربط الأجهزة في مختلف أنحاء العالم.', en: 'The Internet is a worldwide network.' } },
        ],
      },
      {
        prompt: { ar: 'شبكة مغلقة تُعتبر مكانًا آمنًا لمشاركة المعلومات مع أشخاص نعرفهم:', en: 'A closed network that is a safe place to share information with people we know:' },
        options: [
          { label: { ar: 'شبكة الإنترانت (Intranet)', en: 'The intranet' }, ok: true, note: { ar: 'ممتاز! الإنترانت شبكة مغلقة آمنة داخل المؤسسة.', en: 'Great! The intranet is a safe closed network inside an organisation.' } },
          { label: { ar: 'الشبكة العالمية (WWW)', en: 'The World Wide Web' }, ok: false, note: { ar: 'الشبكة العالمية إحدى الشبكات المفتوحة.', en: 'The web is one of the open networks.' } },
        ],
      },
    ],
  },
  assistiveMatcher: {
    title: { ar: 'مختبر التقنيات المساعدة', en: 'Assistive Technology Lab' },
    steps: [
      {
        prompt: { ar: 'برامج تكبّر كل ما يظهر على الشاشة كالكلمات والصور لمساعدة ضعاف البصر:', en: 'Software that enlarges everything on screen, such as words and images, to help people with weak vision:' },
        options: [
          { label: { ar: 'برمجيات تكبير الشاشة', en: 'Screen magnifier software' }, ok: true, note: { ar: 'صحيح! تكبير الشاشة يساعد ضعاف البصر على التفاعل مع الحاسب.', en: 'Correct! Screen magnifiers help people with weak vision use the computer.' } },
          { label: { ar: 'مكبرات الصوت', en: 'Speakers' }, ok: false, note: { ar: 'مكبرات الصوت تُخرج الأصوات ولا تكبّر الشاشة.', en: 'Speakers output sound; they do not enlarge the screen.' } },
        ],
      },
      {
        prompt: { ar: 'برامج تُحوّل النص إلى كلام أو الكلام إلى نص لمساعدة من لديهم صعوبات في النطق واللغة:', en: 'Software that turns text into speech or speech into text for people with speech and language difficulties:' },
        options: [
          { label: { ar: 'برمجيات التواصل البديلة', en: 'Alternative communication software' }, ok: true, note: { ar: 'أحسنت! هذه البرمجيات تساعد على التواصل مع الآخرين.', en: 'Well done! These programs help people communicate.' } },
          { label: { ar: 'برامج الجداول الحسابية', en: 'Spreadsheet programs' }, ok: false, note: { ar: 'برامج الجداول تُستخدم في تنظيم الأرقام والحسابات.', en: 'Spreadsheets organise numbers and calculations.' } },
        ],
      },
      {
        prompt: { ar: 'تقنية تربط الأجهزة الرقمية بالإنترنت من خلال الواي فاي:', en: 'A technology that connects digital devices to the Internet through Wi-Fi:' },
        options: [
          { label: { ar: 'إنترنت الأشياء (IoT)', en: 'The Internet of Things (IoT)' }, ok: true, note: { ar: 'ممتاز! إنترنت الأشياء تربط الأجهزة الرقمية بالإنترنت.', en: 'Great! IoT connects digital devices to the Internet.' } },
          { label: { ar: 'كابل HDMI', en: 'The HDMI cable' }, ok: false, note: { ar: 'كابل HDMI ينقل الصوت والفيديو بين الأجهزة فقط.', en: 'HDMI only carries sound and video between devices.' } },
        ],
      },
    ],
  },
  techClassifier: {
    title: { ar: 'مختبر حل مشكلات الاتصال', en: 'Connection Problems Lab' },
    steps: [
      {
        prompt: { ar: 'ما الخطوة الأولى في اكتشاف المشكلات وحلها؟', en: 'What is the first step in finding and solving problems?' },
        options: [
          { label: { ar: 'تحديد المشكلة', en: 'Identifying the problem' }, ok: true, note: { ar: 'صحيح! نبدأ بتحديد المشكلة ثم دراسة الحلول ثم تجربتها.', en: 'Correct! Identify the problem, study solutions, then test them.' } },
          { label: { ar: 'تجربة الحلول', en: 'Testing the solutions' }, ok: false, note: { ar: 'تجربة الحلول هي الخطوة الأخيرة.', en: 'Testing is the last step.' } },
        ],
      },
      {
        prompt: { ar: 'الكمبيوتر لا يتصل بالإنترنت، ما التصرف المناسب؟', en: 'The computer will not connect to the Internet. What is the right action?' },
        options: [
          { label: { ar: 'التحقق من كابل الإيثرنت وإعادة تشغيل الموجّه', en: 'Check the Ethernet cable and restart the router' }, ok: true, note: { ar: 'أحسنت! فحص الكابل وإعادة تشغيل الموجّه من حلول انقطاع الاتصال.', en: 'Well done! Checking the cable and restarting the router are fixes for a lost connection.' } },
          { label: { ar: 'حذف كل الملفات من الجهاز', en: 'Deleting all the files on the device' }, ok: false, note: { ar: 'حذف الملفات لا علاقة له بالاتصال بالإنترنت.', en: 'Deleting files has nothing to do with the connection.' } },
        ],
      },
      {
        prompt: { ar: 'المتصفح بطيء عند فتح الصفحات، ما الحل المقترح؟', en: 'The browser is slow to open pages. What is the suggested fix?' },
        options: [
          { label: { ar: 'التحقق من سرعة الاتصال وتحديث المتصفح', en: 'Check the connection speed and update the browser' }, ok: true, note: { ar: 'صحيح! ضعف الاتصال أو قدم المتصفح يسبب البطء.', en: 'Correct! A weak connection or an old browser causes slowness.' } },
          { label: { ar: 'شراء طابعة جديدة', en: 'Buying a new printer' }, ok: false, note: { ar: 'الطابعة لا تؤثر على سرعة المتصفح.', en: 'A printer does not affect browser speed.' } },
        ],
      },
    ],
  },
  driveShareLab: {
    title: { ar: 'مختبر الملفات الرقمية', en: 'Digital Files Lab' },
    steps: [
      {
        prompt: { ar: 'المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي:', en: 'The main place for storing files inside the computer:' },
        options: [
          { label: { ar: 'القرص الصلب', en: 'The hard disk' }, ok: true, note: { ar: 'صحيح! القرص الصلب مكان الحفظ الرئيسي وبمساحة كبيرة.', en: 'Correct! The hard disk is the main place, with a large capacity.' } },
          { label: { ar: 'لوحة المفاتيح', en: 'The keyboard' }, ok: false, note: { ar: 'لوحة المفاتيح وحدة إدخال ولا تحفظ الملفات.', en: 'The keyboard is an input device; it does not store files.' } },
        ],
      },
      {
        prompt: { ar: 'لمشاركة ملف مع زميل عبر الإنترنت بشكل آمن:', en: 'To share a file with a classmate online safely:' },
        options: [
          { label: { ar: 'إرسال رابط مشاركة مع تحديد من يستطيع الوصول', en: 'Send a share link limited to who may open it' }, ok: true, note: { ar: 'أحسنت! نحدد صلاحية الوصول بدلًا من نشر الملف للجميع.', en: 'Well done! Limit access instead of publishing the file to everyone.' } },
          { label: { ar: 'نشر كلمة المرور مع الملف', en: 'Publishing the password with the file' }, ok: false, note: { ar: 'لا تُشارك كلمات المرور؛ فذلك يعرّض حسابك للخطر.', en: 'Never share passwords; it puts your account at risk.' } },
        ],
      },
      {
        prompt: { ar: 'لإنشاء مجلد جديد في ويندوز نبدأ بـ:', en: 'To create a new folder in Windows you start by:' },
        options: [
          { label: { ar: 'الضغط بزر الفأرة الأيمن ثم جديد New ثم مجلد Folder', en: 'Right-clicking, then New, then Folder' }, ok: true, note: { ar: 'صحيح! هذه خطوات إنشاء مجلد جديد.', en: 'Correct! Those are the steps to create a folder.' } },
          { label: { ar: 'الضغط على مفتاح Enter', en: 'Pressing the Enter key' }, ok: false, note: { ar: 'Enter لا ينشئ مجلدًا.', en: 'Enter does not create a folder.' } },
        ],
      },
    ],
  },
  stockSim: {
    title: { ar: 'مختبر مشاركة المعلومات', en: 'Information Sharing Lab' },
    steps: [
      {
        prompt: { ar: 'أي معلومات يُفضل عدم مشاركتها على الإنترنت؟', en: 'Which information is best never shared online?' },
        options: [
          { label: { ar: 'رقم الحساب البنكي', en: 'Your bank account number' }, ok: true, note: { ar: 'صحيح! البيانات البنكية تُعرّضك لسرقة الأموال.', en: 'Correct! Banking details expose you to money theft.' } },
          { label: { ar: 'اسم المادة الدراسية', en: 'The name of a school subject' }, ok: false, note: { ar: 'اسم المادة معلومة عامة لا تضر.', en: 'A subject name is harmless public information.' } },
        ],
      },
      {
        prompt: { ar: 'مشاركة معلوماتك الشخصية مع أشخاص لا تعرفهم عبر الإنترنت:', en: 'Sharing your personal information with strangers online:' },
        options: [
          { label: { ar: 'تعرّضك للقرصنة وسرقة البيانات', en: 'Exposes you to hacking and data theft' }, ok: true, note: { ar: 'أحسنت! مشاركة المعلومات الشخصية تعرّضك للقرصنة.', en: 'Well done! Sharing personal information exposes you to hacking.' } },
          { label: { ar: 'آمنة تمامًا ولا خطر فيها', en: 'Is completely safe with no risk' }, ok: false, note: { ar: 'لا شيء آمن تمامًا على الإنترنت؛ كلما قلّت معلوماتك قلّ خطرها.', en: 'Nothing is completely safe online; the less you share, the lower the risk.' } },
        ],
      },
      {
        prompt: { ar: 'عند التسوق عبر الإنترنت يجب التأكد من:', en: 'When shopping online you must check that:' },
        options: [
          { label: { ar: 'أن الموقع موثوق ويبدأ عنوانه بـ https', en: 'The site is trustworthy and its address starts with https' }, ok: true, note: { ar: 'صحيح! الموقع الموثوق وhttps من علامات الأمان.', en: 'Correct! A trusted site and https are signs of safety.' } },
          { label: { ar: 'أن الموقع يعرض أكبر عدد من الإعلانات', en: 'The site shows the most advertisements' }, ok: false, note: { ar: 'كثرة الإعلانات ليست دليل ثقة.', en: 'Lots of adverts are not a sign of trust.' } },
        ],
      },
    ],
  },
  safetyAudit: {
    title: { ar: 'مختبر حماية البيانات', en: 'Data Protection Lab' },
    steps: [
      {
        prompt: { ar: 'برنامج يكشف الفيروسات والبرامج الضارة ويصلح الملفات التي أتلفتها:', en: 'Software that detects viruses and harmful programs and repairs the files they damaged:' },
        options: [
          { label: { ar: 'برامج مكافحة الفيروسات', en: 'Antivirus programs' }, ok: true, note: { ar: 'صحيح! مكافحة الفيروسات تكشف الضار وتصلح الملفات.', en: 'Correct! Antivirus detects harm and repairs files.' } },
          { label: { ar: 'برنامج الرسام', en: 'Paint' }, ok: false, note: { ar: 'الرسام برنامج رسم ولا يحمي من الفيروسات.', en: 'Paint is a drawing program; it does not protect against viruses.' } },
        ],
      },
      {
        prompt: { ar: 'النسخة الاحتياطية من الملفات تحمي من:', en: 'A backup copy of your files protects against:' },
        options: [
          { label: { ar: 'فقدان البيانات', en: 'Losing data' }, ok: true, note: { ar: 'أحسنت! النسخة الاحتياطية تستعيد ملفاتك إذا فُقدت.', en: 'Well done! A backup restores your files if they are lost.' } },
          { label: { ar: 'زيادة سرعة الإنترنت', en: 'Increasing Internet speed' }, ok: false, note: { ar: 'النسخ الاحتياطي لا علاقة له بسرعة الإنترنت.', en: 'Backups have nothing to do with Internet speed.' } },
        ],
      },
      {
        prompt: { ar: 'مشاركة كلمة المرور مع صديق عبر الرسائل:', en: 'Sharing your password with a friend by message:' },
        options: [
          { label: { ar: 'خطر يعرّض حسابك للاختراق', en: 'A risk that exposes your account to hacking' }, ok: true, note: { ar: 'صحيح! كلمة المرور سرّية ولا تُشارك مع أحد.', en: 'Correct! A password is private and shared with no one.' } },
          { label: { ar: 'آمن إذا كان صديقًا مقربًا', en: 'Safe if it is a close friend' }, ok: false, note: { ar: 'حتى مع الأصدقاء، مشاركة كلمة المرور غير آمنة.', en: 'Even with friends, sharing a password is unsafe.' } },
        ],
      },
    ],
  },
  passwordLab: {
    title: { ar: 'مختبر كلمات المرور', en: 'Passwords Lab' },
    steps: [
      {
        prompt: { ar: 'أي كلمة مرور أقوى؟', en: 'Which password is stronger?' },
        options: [
          { label: { ar: 'Tq7#mZ2!pL', en: 'Tq7#mZ2!pL' }, ok: true, note: { ar: 'صحيح! حروف كبيرة وصغيرة وأرقام ورموز وطول كافٍ.', en: 'Correct! Upper and lower case, numbers, symbols and enough length.' } },
          { label: { ar: '123456', en: '123456' }, ok: false, note: { ar: 'أرقام متتابعة سهلة التخمين.', en: 'Sequential digits are easy to guess.' } },
        ],
      },
      {
        prompt: { ar: 'برنامج ينشئ كلمات مرور قوية ويحفظها بأمان وينبّهك إذا كانت ضعيفة أو مسروقة:', en: 'A program that creates and safely stores strong passwords and warns you if one is weak or stolen:' },
        options: [
          { label: { ar: 'برنامج إدارة كلمات المرور', en: 'A password manager' }, ok: true, note: { ar: 'أحسنت! مدير كلمات المرور ينشئ ويحفظ كلمات قوية.', en: 'Well done! A password manager creates and stores strong passwords.' } },
          { label: { ar: 'برنامج إدارة الملفات', en: 'A file manager' }, ok: false, note: { ar: 'إدارة الملفات لتنظيم الملفات فقط.', en: 'File management only organises files.' } },
        ],
      },
      {
        prompt: { ar: 'المصادقة متعددة العوامل (MFA) تعني:', en: 'Multi-factor authentication (MFA) means:' },
        options: [
          { label: { ar: 'التحقق من هويتك بطريقتين على الأقل', en: 'Verifying your identity in at least two ways' }, ok: true, note: { ar: 'صحيح! غالبًا عامل تعرفه وعامل تملكه.', en: 'Correct! Usually something you know plus something you have.' } },
          { label: { ar: 'استخدام كلمة مرور واحدة لكل الحسابات', en: 'Using one password for every account' }, ok: false, note: { ar: 'تكرار كلمة المرور يضاعف الخطر إذا سُرقت.', en: 'Reusing a password multiplies the risk if it is stolen.' } },
        ],
      },
    ],
  },
  phishHunt: {
    title: { ar: 'مختبر صيد المواقع الاحتيالية', en: 'Fraudulent Sites Lab' },
    steps: [
      {
        prompt: { ar: 'رسالة تطلب بياناتك البنكية مقابل جائزة مالية كبيرة:', en: 'A message asking for your bank details in exchange for a big cash prize:' },
        options: [
          { label: { ar: 'رسالة تصيّد احتيالي', en: 'A phishing message' }, ok: true, note: { ar: 'صحيح! الجوائز الوهمية أسلوب جذب انتباه في التصيد.', en: 'Correct! Fake prizes are a phishing hook.' } },
          { label: { ar: 'رسالة رسمية موثوقة', en: 'A trusted official message' }, ok: false, note: { ar: 'لا جهة رسمية تطلب بياناتك البنكية برسالة.', en: 'No official body asks for bank details by message.' } },
        ],
      },
      {
        prompt: { ar: 'من علامات الموقع الاحتيالي:', en: 'One sign of a fraudulent website is:' },
        options: [
          { label: { ar: 'أخطاء إملائية ورابط غريب يطلب بياناتك', en: 'Spelling mistakes and an odd link asking for your data' }, ok: true, note: { ar: 'أحسنت! الأخطاء الإملائية والروابط الغريبة من علامات الاحتيال.', en: 'Well done! Spelling mistakes and odd links are signs of fraud.' } },
          { label: { ar: 'كتابة سليمة وشهادة أمان https دائمًا', en: 'Correct writing and always an https certificate' }, ok: false, note: { ar: 'بعض المواقع الاحتيالية تستخدم https أيضًا، فلا تعتمد عليها وحدها.', en: 'Some fraudulent sites also use https, so do not rely on it alone.' } },
        ],
      },
      {
        prompt: { ar: 'التصيّد الاحتيالي الذي يتم بواسطة الرسائل النصية يسمى:', en: 'Phishing carried out through text messages is called:' },
        options: [
          { label: { ar: 'Smishing', en: 'Smishing' }, ok: true, note: { ar: 'صحيح! Smishing تصيد عبر الرسائل النصية.', en: 'Correct! Smishing is phishing by text message.' } },
          { label: { ar: 'Phishing', en: 'Phishing' }, ok: false, note: { ar: 'Phishing يتم عبر البريد الإلكتروني.', en: 'Phishing comes by email.' } },
        ],
      },
    ],
  },
  ethicsSorter: {
    title: { ar: 'مختبر حقوق النشر', en: 'Copyright Lab' },
    steps: [
      {
        prompt: { ar: 'نسخ نص من موقع ونشره باسمك:', en: 'Copying text from a site and publishing it as your own:' },
        options: [
          { label: { ar: 'مخالف لحقوق النشر', en: 'Breaks copyright' }, ok: true, note: { ar: 'صحيح! حقوق النشر تمنع النسخ والاستخدام دون إذن.', en: 'Correct! Copyright forbids copying and use without permission.' } },
          { label: { ar: 'مسموح دائمًا', en: 'Always allowed' }, ok: false, note: { ar: 'الاستخدام دون إذن مخالف إلا في حالات الرخصة.', en: 'Use without permission breaks the rules unless a licence allows it.' } },
        ],
      },
      {
        prompt: { ar: 'رخصة تسمح باستخدام بعض الأعمال مجانًا:', en: 'A licence that allows some works to be used free of charge:' },
        options: [
          { label: { ar: 'رخصة المشاع الإبداعي', en: 'Creative Commons' }, ok: true, note: { ar: 'أحسنت! المشاع الإبداعي يسمح باستخدام بعض الأعمال مجانًا.', en: 'Well done! Creative Commons allows some works to be used free.' } },
          { label: { ar: 'حقوق النشر', en: 'Copyright' }, ok: false, note: { ar: 'حقوق النشر تمنع الاستخدام دون إذن.', en: 'Copyright forbids use without permission.' } },
        ],
      },
      {
        prompt: { ar: 'الرمز الدولي لحقوق النشر هو:', en: 'The international copyright symbol is:' },
        options: [
          { label: { ar: '©', en: '©' }, ok: true, note: { ar: 'صحيح! حرف C مع دائرة حوله.', en: 'Correct! The letter C in a circle.' } },
          { label: { ar: '®', en: '®' }, ok: false, note: { ar: '® رمز العلامة التجارية المسجلة.', en: '® is the registered trademark symbol.' } },
        ],
      },
    ],
  },
  searchSim: {
    title: { ar: 'مختبر انتقاء المصادر الرقمية', en: 'Digital Sources Lab' },
    steps: [
      {
        prompt: { ar: 'عند البحث عن معلومة لبحثك تعتمد على:', en: 'When searching for information for your research you rely on:' },
        options: [
          { label: { ar: 'مصادر موثوقة ومتعددة', en: 'Several reliable sources' }, ok: true, note: { ar: 'صحيح! نستخدم أكثر من مصدر موثوق للتأكد من المعلومة.', en: 'Correct! Use more than one reliable source to confirm.' } },
          { label: { ar: 'أول نتيجة تظهر في محرك البحث', en: 'The first result in the search engine' }, ok: false, note: { ar: 'النتيجة الأولى ليست دائمًا الأكثر موثوقية.', en: 'The first result is not always the most reliable.' } },
        ],
      },
      {
        prompt: { ar: 'الأمن الوقائي يعني:', en: 'Proactive security means:' },
        options: [
          { label: { ar: 'إجراءات تُتخذ مسبقًا لمنع المخاطر الرقمية', en: 'Measures taken in advance to prevent digital risks' }, ok: true, note: { ar: 'أحسنت! الوقاية قبل حدوث الضرر.', en: 'Well done! Prevention before harm happens.' } },
          { label: { ar: 'معالجة الأضرار بعد حدوثها فقط', en: 'Only dealing with damage after it happens' }, ok: false, note: { ar: 'الأمن الوقائي يسبق الضرر ولا ينتظره.', en: 'Proactive security comes before the harm.' } },
        ],
      },
      {
        prompt: { ar: 'المخططات المعلوماتية التي تستخدمها في البحث يجب أن تكون:', en: 'The infographics you use in research must be:' },
        options: [
          { label: { ar: 'من مصدر موثوق', en: 'From a reliable source' }, ok: true, note: { ar: 'صحيح! نتأكد من موثوقية المصدر قبل الاستخدام.', en: 'Correct! Check the source is reliable before using it.' } },
          { label: { ar: 'عشوائية من أي موقع', en: 'Random, from any site' }, ok: false, note: { ar: 'المصادر العشوائية قد تحمل معلومات غير دقيقة.', en: 'Random sources may hold inaccurate information.' } },
        ],
      },
    ],
  },
  reportBuilder: {
    title: { ar: 'مختبر توثيق المعلومات', en: 'Documenting Sources Lab' },
    steps: [
      {
        prompt: { ar: 'الصفحة التي تُذكر فيها المصادر بنهاية التقرير البحثي:', en: 'The page where sources are listed at the end of a research report:' },
        options: [
          { label: { ar: 'الأعمال المقتبس منها', en: 'Works cited' }, ok: true, note: { ar: 'صحيح! تُذكر المصادر بنظام في صفحة الأعمال المقتبس منها.', en: 'Correct! Sources are listed in order on the works-cited page.' } },
          { label: { ar: 'المقدمة', en: 'The introduction' }, ok: false, note: { ar: 'المقدمة في بداية التقرير وتعرّف بالموضوع.', en: 'The introduction opens the report and presents the topic.' } },
        ],
      },
      {
        prompt: { ar: 'عند الاقتباس الحرفي لنص من مصدر نستخدم:', en: 'When quoting a text word for word from a source we use:' },
        options: [
          { label: { ar: 'علامات التنصيص " " مع ذكر المصدر', en: 'Quotation marks " " and cite the source' }, ok: true, note: { ar: 'أحسنت! التنصيص يميّز النص المقتبس ويجب ذكر المصدر.', en: 'Well done! Quotation marks show the borrowed text, and the source must be cited.' } },
          { label: { ar: 'النص كما هو دون أي علامات', en: 'The text as it is, with no marks' }, ok: false, note: { ar: 'النسخ دون تنصيص يُعد انتحالًا.', en: 'Copying without quotation marks is plagiarism.' } },
        ],
      },
      {
        prompt: { ar: 'إعادة الصياغة تعني:', en: 'Paraphrasing means:' },
        options: [
          { label: { ar: 'تغيير المفردات وبنية الجملة مع الحفاظ على المعنى', en: 'Changing the vocabulary and sentence structure while keeping the meaning' }, ok: true, note: { ar: 'صحيح! إعادة الصياغة مع الحفاظ على المعنى وذكر المصدر.', en: 'Correct! Rephrase, keep the meaning, and cite the source.' } },
          { label: { ar: 'نسخ النص كما هو', en: 'Copying the text exactly' }, ok: false, note: { ar: 'النسخ الحرفي ليس إعادة صياغة.', en: 'Exact copying is not paraphrasing.' } },
        ],
      },
    ],
  },
};

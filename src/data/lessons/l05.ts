import { Lesson } from '../../types/academy';

export const LESSON_05: Lesson = {
  id: 4,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 5,
  title: { ar: 'الملفات الرقمية وكيفية التعامل معها', en: 'Digital Files and How to Handle Them' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'كيف يمكنك إدخال الصور إلى الحاسب الآلي، ثم حفظها وتنظيمها بسهولة؟',
    en: 'How can you get pictures into the computer, then save and organise them easily?',
  },
  objectives: [
    { ar: 'يصف أنواعًا مختلفة من ملحقات الأجهزة الإلكترونية.', en: 'Describe different kinds of electronic device accessories.' },
    { ar: 'يتجنب استخدام وسائط تخزين مجهولة.', en: 'Avoid using storage media from unknown sources.' },
    { ar: 'يصف ماهية إدارة الملفات.', en: 'Describe what file management is.' },
  ],
  summary: {
    ar: 'ملحقات الأجهزة الإلكترونية هي أجهزة يتم توصيلها بالحاسب الآلي لتساعدنا على إنجاز المهام، ومن أمثلتها وحدات الإدخال: الماسح الضوئي (Scanner)، وكاميرا الويب (Web Cam)، والميكروفون (Microphone)، ولوحة المفاتيح (Keyboard)؛ وتُستخدم لإدخال البيانات والمعلومات مثل النصوص والأصوات ولقطات الفيديو والصور، وذلك بما يناسب نوع البيانات المدخلة. وبعد إدخال البيانات ومعالجتها نحتاج لحفظ الملفات حتى لا نفقدها، ويتم الحفظ على القرص الصلب (Hard Disk Drive) وهو المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي ويتميز بمساحة تخزينية كبيرة جدًا، أو على وحدة تخزين الفلاش (Flash Memory) وهي جهاز صغير متنقل يمكن توصيله بالحاسب الآلي لوضع الملفات بها ونقلها إلى أي جهاز آخر. واستخدام Flash Memory مجهولة المصدر قد يعرّض الأجهزة والبيانات للفيروسات أو سرقة المعلومات؛ لذلك يجب تجنب توصيل أي وحدة تخزين غير معروفة بالحاسوب أو الهاتف، واستخدام وحدات موثوقة من أشخاص معروفين وفحصها ببرنامج مكافحة فيروسات مُحدَّث قبل فتح الملفات. ويمكن الحصول على المعلومات من أحد مواقع شبكة الإنترنت الموثوقة أو مكتبة المدرسة أو رمز الاستجابة السريعة (QR code). وتنظيم المعلومات على الحاسب الآلي يشبه تنظيم الكتب في المكتبة؛ فعند إنشاء مجلدات ووضع كل نوع من الملفات في مكانه يصبح العثور عليها سريعًا وسهلًا، وهذا يسمى "إدارة الملفات"، والتي تعني تنظيم الملفات داخل الحاسب الآلي بطريقة تسهّل إيجادها، ويساعد نظام التشغيل مثل ويندوز (Windows) في إدارتها عن طريق إنشاء المجلدات (Folders)، وتسمية الملفات، ونقل الملفات، وحفظ الصور والفيديو.',
    en: 'Electronic device accessories are devices connected to the computer to help us finish tasks; input units include the scanner, web cam, microphone and keyboard, used to enter data such as text, sound, video clips and images, whichever suits the type of data. After entering and processing data we must save our files so we do not lose them: on the hard disk drive, the main place for files inside the computer with a very large storage space, or on flash memory, a small portable device that plugs into the computer to hold files and carry them to another device. Flash memory from an unknown source can expose devices and data to viruses or information theft, so never plug unknown storage into a computer or phone; use trusted flash memory from people you know and scan it with an updated antivirus program before opening its files. Information can come from a trusted website, the school library, or a QR code. Organising information on the computer is like organising books in a library: making folders and putting each kind of file in its place makes finding them fast and easy, and this is called "file management", which means organising files inside the computer so they are easy to find. The operating system, such as Windows, helps manage files by creating folders, naming files, moving files, and saving pictures and video.',
  },
  detailedSections: [
    {
      heading: { ar: 'ملحقات الأجهزة الإلكترونية', en: 'Electronic Device Accessories' },
      layout: 'grid',
      items: [
        { title: { ar: 'الماسح الضوئي (Scanner)', en: 'Scanner' }, description: { ar: 'وحدة إدخال تُستخدم لإدخال الصور والنصوص إلى الحاسب الآلي.', en: 'An input unit for bringing images and text into the computer.' } },
        { title: { ar: 'كاميرا الويب (Web Cam)', en: 'Web cam' }, description: { ar: 'وحدة إدخال لالتقاط الصور ومقاطع الفيديو.', en: 'An input unit for capturing photos and video clips.' } },
        { title: { ar: 'الميكروفون (Microphone)', en: 'Microphone' }, description: { ar: 'وحدة إدخال لإدخال الأصوات.', en: 'An input unit for entering sound.' } },
        { title: { ar: 'لوحة المفاتيح (Keyboard)', en: 'Keyboard' }, description: { ar: 'وحدة إدخال لإدخال النصوص.', en: 'An input unit for entering text.' } },
        { title: { ar: 'انتبه', en: 'Note' }, description: { ar: 'هناك العديد من وحدات الإدخال يمكن استخدامها، وذلك بما يناسب نوع البيانات المدخلة.', en: 'Many input units exist; use the one that suits the type of data.' } },
      ],
    },
    {
      heading: { ar: 'حفظ الملفات', en: 'Saving Files' },
      layout: 'compare',
      items: [
        { title: { ar: 'القرص الصلب (Hard Disk Drive)', en: 'Hard disk drive' }, description: { ar: 'المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي، ويتميز بمساحة تخزينية كبيرة جدًا.', en: 'The main place for files inside the computer, with very large storage space.' } },
        { title: { ar: 'وحدة تخزين الفلاش (Flash Memory)', en: 'Flash memory' }, description: { ar: 'جهاز صغير متنقل يمكن توصيله بالحاسب الآلي، تُستخدم لوضع الملفات بها ونقلها إلى أي جهاز آخر.', en: 'A small portable device that plugs into the computer to hold files and carry them to another device.' } },
        { title: { ar: 'وحدات التخزين مجهولة المصدر', en: 'Unknown-source storage' }, description: { ar: 'استخدام Flash Memory مجهولة المصدر قد يعرّض الأجهزة والبيانات للفيروسات أو سرقة المعلومات؛ لذلك يجب تجنب توصيل أي وحدة تخزين غير معروفة بالحاسوب أو الهاتف، واستخدام وحدات موثوقة من أشخاص معروفين، وفحصها ببرنامج مكافحة فيروسات مُحدَّث قبل فتح الملفات الموجودة عليها.', en: 'Flash memory from an unknown source can expose devices and data to viruses or theft. Never plug unknown storage into a computer or phone; use trusted media from people you know, and scan it with an updated antivirus before opening its files.' } },
      ],
    },
    {
      heading: { ar: 'الوصول للمعلومات وتنظيمها', en: 'Reaching and Organising Information' },
      layout: 'list',
      items: [
        { title: { ar: 'الوصول للمعلومات', en: 'Reaching information' }, description: { ar: 'يمكن الحصول على المعلومات من: أحد مواقع شبكة الإنترنت الموثوقة؛ مكتبة المدرسة؛ رمز الاستجابة السريعة (QR code).', en: 'From a trusted website, the school library, or a QR code.' } },
        { title: { ar: 'تنظيم المعلومات', en: 'Organising information' }, description: { ar: 'تنظيم المعلومات على الحاسب الآلي يشبه تنظيم الكتب في المكتبة؛ فعند إنشاء مجلدات ووضع كل نوع من الملفات في مكانه يصبح العثور عليها سريعًا وسهلًا، وهذا يسمى "إدارة الملفات".', en: 'Organising files is like organising books in a library: folders with each kind of file in its place make finding them fast and easy. This is called file management.' } },
      ],
    },
    {
      heading: { ar: 'إدارة الملفات', en: 'File Management' },
      layout: 'steps',
      items: [
        { title: { ar: '1. إنشاء المجلدات (Folders)', en: '1. Creating folders' }, description: { ar: 'المجلد مثل الصندوق؛ يمكن وضع ملفات متشابهة داخله، مثل: صور العائلة، واجبات المدرسة.', en: 'A folder is like a box holding similar files, such as family photos or school homework.' } },
        { title: { ar: '2. تسمية الملفات', en: '2. Naming files' }, description: { ar: 'يجب اختيار أسماء واضحة للملفات؛ حتى نعرف محتواها بسهولة.', en: 'Choose clear names so you know the content easily.' } },
        { title: { ar: '3. نقل الملفات', en: '3. Moving files' }, description: { ar: 'يمكن نقل الملفات من مكان إلى آخر داخل الحاسب الآلي.', en: 'Files can be moved from one place to another inside the computer.' } },
        { title: { ar: '4. حفظ الصور والفيديو', en: '4. Saving pictures and video' }, description: { ar: 'استخدام كاميرا الويب لالتقاط الصور ومقاطع الفيديو، ثم حفظها في أحد المجلدات وتسميته على سبيل المثال: "صور وفيديوهات"، ثم تنظيمها داخل المجلد حسب التاريخ أو الحدث.', en: 'Capture photos and clips with the web cam, save them in a folder named for example "Pictures and videos", and sort them inside by date or event.' } },
        { title: { ar: 'خطوات إنشاء مجلد جديد', en: 'Steps to create a new folder' }, description: { ar: 'اذهب إلى المكان الذي تريد إنشاء المجلد فيه (سطح المكتب Desktop، المستندات Documents، الصور Pictures)؛ اضغط على زر الفأرة الأيمن في أي مساحة فارغة؛ ضع مؤشر الفأرة على كلمة "جديد (New)"؛ اختر "مجلد (Folder)" بالضغط عليها بزر الفأرة الأيسر فيظهر المجلد باسم مؤقت "New Folder"؛ اكتب الاسم الذي تريده مثل "واجبات الرياضيات" أو "صور العائلة"؛ اضغط على زر Enter من لوحة المفاتيح لتثبيت الاسم.', en: 'Go to the place where you want the folder (Desktop, Documents, Pictures); right-click on empty space; hover over "New"; click "Folder" with the left button, and it appears as "New Folder"; type the name you want, such as "Maths homework" or "Family photos"; press Enter to set the name.' } },
        { title: { ar: 'انتبه', en: 'Note' }, description: { ar: 'المجلد الرئيسي يمكن أن يحتوي على مجلد فرعي واحد أو أكثر.', en: 'A main folder can contain one or more sub-folders.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الملحقات', en: 'Accessories' }, def: { ar: 'أجهزة يتم توصيلها بالحاسب الآلي لتساعدنا على إنجاز المهام.', en: 'Devices connected to the computer to help finish tasks.' } },
    { term: { ar: 'الماسح الضوئي (Scanner)', en: 'Scanner' }, def: { ar: 'وحدة إدخال لإدخال الصور والنصوص.', en: 'An input unit for images and text.' } },
    { term: { ar: 'القرص الصلب (HDD)', en: 'Hard disk drive' }, def: { ar: 'المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي.', en: 'The main place for files inside the computer.' } },
    { term: { ar: 'وحدة تخزين الفلاش (Flash Memory)', en: 'Flash memory' }, def: { ar: 'جهاز صغير متنقل لحفظ الملفات ونقلها بين الأجهزة.', en: 'A small portable device for holding and carrying files.' } },
    { term: { ar: 'رمز الاستجابة السريعة (QR code)', en: 'QR code' }, def: { ar: 'رمز يساعد على الوصول إلى المعلومات.', en: 'A code that helps reach information.' } },
    { term: { ar: 'إدارة الملفات', en: 'File management' }, def: { ar: 'تنظيم الملفات داخل الحاسب الآلي بطريقة تسهّل إيجادها.', en: 'Organising files inside the computer so they are easy to find.' } },
    { term: { ar: 'المجلد (Folder)', en: 'Folder' }, def: { ar: 'مثل الصندوق، يمكن وضع ملفات متشابهة داخله.', en: 'Like a box that holds similar files.' } },
  ],
  examples: [
    { text: { ar: 'إنشاء مجلد "واجبات المدرسة" ووضع ملفات الواجبات داخله.', en: 'Creating a "School homework" folder and putting homework files inside.' }, enriched: true },
    { text: { ar: 'فحص ذاكرة فلاش ببرنامج مكافحة فيروسات قبل فتح ملفاتها.', en: 'Scanning a flash drive with antivirus before opening its files.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'الملفات الرقمية', en: 'Digital Files' },
    branches: [
      {
        title: { ar: 'الملحقات ووحدات الإدخال', en: 'Accessories and input' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'الماسح الضوئي', en: 'Scanner' }, info: { ar: 'إدخال الصور والنصوص.', en: 'Images and text.' } },
          { label: { ar: 'كاميرا الويب', en: 'Web cam' }, info: { ar: 'صور وفيديو.', en: 'Photos and video.' } },
          { label: { ar: 'الميكروفون', en: 'Microphone' }, info: { ar: 'الأصوات.', en: 'Sound.' } },
          { label: { ar: 'لوحة المفاتيح', en: 'Keyboard' }, info: { ar: 'النصوص.', en: 'Text.' } },
        ],
      },
      {
        title: { ar: 'حفظ الملفات', en: 'Saving files' },
        color: '#22c55e',
        children: [
          { label: { ar: 'القرص الصلب HDD', en: 'Hard disk' }, info: { ar: 'المكان الرئيسي، مساحة كبيرة.', en: 'Main place, large space.' } },
          { label: { ar: 'Flash Memory', en: 'Flash memory' }, info: { ar: 'صغيرة ومتنقلة لنقل الملفات.', en: 'Small, portable, carries files.' } },
          { label: { ar: 'تجنب المجهولة', en: 'Avoid unknown media' }, info: { ar: 'فيروسات وسرقة معلومات.', en: 'Viruses and data theft.' } },
        ],
      },
      {
        title: { ar: 'إدارة الملفات', en: 'File management' },
        color: '#e3a018',
        children: [
          { label: { ar: 'إنشاء مجلدات', en: 'Create folders' }, info: { ar: 'New ← Folder.', en: 'New → Folder.' } },
          { label: { ar: 'تسمية الملفات', en: 'Name files' }, info: { ar: 'أسماء واضحة.', en: 'Clear names.' } },
          { label: { ar: 'نقل الملفات', en: 'Move files' }, info: { ar: 'من مكان لآخر.', en: 'From place to place.' } },
          { label: { ar: 'حفظ الصور والفيديو', en: 'Save photos and video' }, info: { ar: 'تنظيم حسب التاريخ.', en: 'Sort by date.' } },
        ],
      },
    ],
  },
  modelType: 'drive',
  activityType: 'driveShareLab',
  quiz: [
    { type: 'mcq', q: { ar: 'إحدى طرق حفظ المعلومات وتخزينها ........', en: 'One way to save and store information is ........' }, opts: [{ ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'الطابعة', en: 'the printer' }, { ar: 'ذاكرة الفلاش', en: 'flash memory' }], ans: 3, exp: { ar: 'ذاكرة الفلاش من وسائط حفظ المعلومات.', en: 'Flash memory is a storage medium.' } },
    { type: 'mcq', q: { ar: 'المجلد على جهاز الكمبيوتر يمكن أن يحتوي على ........', en: 'A folder on the computer can contain ........' }, opts: [{ ar: 'كتب ورقية', en: 'paper books' }, { ar: 'ملفات الصور والفيديو', en: 'photo and video files' }, { ar: 'أقلام وصور مطبوعة', en: 'pens and printed photos' }, { ar: 'رسائل ورقية', en: 'paper letters' }], ans: 1, exp: { ar: 'المجلد يحتوي ملفات مثل الصور والفيديو.', en: 'A folder holds files such as photos and video.' } },
    { type: 'mcq', q: { ar: 'استخدامك Flash Memory مجهولة المصدر قد يعرّض الأجهزة والبيانات لـ ........', en: 'Using flash memory from an unknown source can expose devices and data to ........' }, opts: [{ ar: 'سرقة الملفات', en: 'file theft' }, { ar: 'إصلاح الطابعة', en: 'printer repair' }, { ar: 'توصيل الأجهزة بشكل آمن', en: 'safe device connection' }, { ar: 'حماية جهازك من الفيروسات', en: 'protecting your device from viruses' }], ans: 0, exp: { ar: 'قد تتسبب في الفيروسات أو سرقة المعلومات.', en: 'It can cause viruses or information theft.' } },
    { type: 'mcq', q: { ar: 'المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي ........', en: 'The main place for files inside the computer is ........' }, opts: [{ ar: 'الكاميرا', en: 'the camera' }, { ar: 'القرص الصلب', en: 'the hard disk' }, { ar: 'الميكروفون', en: 'the microphone' }, { ar: 'الشاشة', en: 'the screen' }], ans: 1, exp: { ar: 'القرص الصلب هو المكان الرئيسي للملفات.', en: 'The hard disk is the main place for files.' } },
    { type: 'mcq', q: { ar: 'يجب وضع ........ لكل ملف ومجلد.', en: 'You must give every file and folder a ........' }, opts: [{ ar: 'حجم', en: 'size' }, { ar: 'لون', en: 'colour' }, { ar: 'شكل', en: 'shape' }, { ar: 'اسم', en: 'name' }], ans: 3, exp: { ar: 'تسمية الملفات تساعد على معرفة محتواها.', en: 'Naming files helps you know their content.' } },
    { type: 'mcq', q: { ar: 'يمكن إضافة ........ داخل المجلد الرئيسي.', en: 'You can add ........ inside the main folder.' }, opts: [{ ar: 'مسارات', en: 'paths' }, { ar: 'رموز استجابة', en: 'QR codes' }, { ar: 'مجلدات فرعية', en: 'sub-folders' }, { ar: 'أقسام', en: 'sections' }], ans: 2, exp: { ar: 'المجلد الرئيسي يمكن أن يحتوي مجلدًا فرعيًا أو أكثر.', en: 'A main folder can hold one or more sub-folders.' } },
    { type: 'mcq', q: { ar: 'يتم فحص وحدة التخزين باستخدام ........', en: 'Storage is scanned with ........' }, opts: [{ ar: 'برنامج الرسم', en: 'a drawing program' }, { ar: 'برنامج مكافحة الفيروسات', en: 'an antivirus program' }, { ar: 'الآلة الحاسبة', en: 'the calculator' }, { ar: 'المتصفح', en: 'the browser' }], ans: 1, exp: { ar: 'نفحص وحدات التخزين ببرنامج مكافحة فيروسات مُحدَّث.', en: 'Scan storage with an updated antivirus.' } },
    { type: 'mcq', q: { ar: 'يُفضل ........ الملفات للوصول إلى المعلومة بسهولة داخل الجهاز.', en: 'It is best to ........ files to reach information easily.' }, opts: [{ ar: 'حذف', en: 'delete' }, { ar: 'تنظيم', en: 'organise' }, { ar: 'عدم ترتيب', en: 'leave unsorted' }, { ar: 'مشاركة', en: 'share' }], ans: 1, exp: { ar: 'تنظيم الملفات يسهّل الوصول إليها.', en: 'Organising files makes them easy to find.' } },
    { type: 'mcq', q: { ar: 'لإنشاء مجلد جديد نستخدم الأمر ........', en: 'To create a new folder we use the ........ command.' }, opts: [{ ar: 'New', en: 'New' }, { ar: 'And', en: 'And' }, { ar: 'Open', en: 'Open' }, { ar: 'Save', en: 'Save' }], ans: 0, exp: { ar: 'من القائمة نختار New ثم Folder.', en: 'From the menu choose New, then Folder.' } },
    { type: 'mcq', q: { ar: 'تسمية الملفات تساعد على ........', en: 'Naming files helps with ........' }, opts: [{ ar: 'حذفها', en: 'deleting them' }, { ar: 'إخفائها', en: 'hiding them' }, { ar: 'معرفة محتواها', en: 'knowing their content' }, { ar: 'نقلها', en: 'moving them' }], ans: 2, exp: { ar: 'الاسم الواضح يعرّفنا بمحتوى الملف.', en: 'A clear name tells us the content.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'توصيل وحدة تخزين Flash Memory مجهولة لا يؤثر على أمان الجهاز.', en: 'Plugging in unknown flash memory does not affect device safety.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: قد تعرّض الجهاز للفيروسات أو سرقة المعلومات.', en: 'False: it can expose the device to viruses or theft.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' } },
    { type: 'tf', q: { ar: 'يستحيل البحث عن المعلومات من خلال مكتبة المدرسة.', en: 'It is impossible to find information through the school library.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: مكتبة المدرسة من مصادر المعلومات.', en: 'False: the school library is an information source.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' } },
    { type: 'tf', q: { ar: 'تنظيم الملفات يجعل الوصول إليها صعبًا.', en: 'Organising files makes them hard to reach.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: التنظيم يسهّل الوصول.', en: 'False: organising makes them easy to reach.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' } },
  ],
};

import { Lesson } from '../../types/academy';

export const LESSON_01: Lesson = {
  id: 0,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 1,
  title: { ar: 'الأجهزة الملحقة بالحاسب الآلي', en: 'Devices Attached to the Computer' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'درسنا أجهزة الحاسب ومكوناتها المادية، مثل وحدات الإدخال ووحدات الإخراج، وتعرفنا أيضًا على البرامج المكتبية وأنظمة التشغيل. هل تعرف ما هي الأجهزة الملحقة بالحاسب الآلي؟',
    en: 'We studied computers and their physical components, such as input and output units, and we met office programs and operating systems. Do you know what devices are attached to a computer?',
  },
  objectives: [
    { ar: 'يوضّح المفاهيم الأساسية للأدوات الملحقة بالحاسب الآلي.', en: 'Explain the basic concepts of devices attached to a computer.' },
    { ar: 'يصف مشكلات الحاسب الآلي الشائعة.', en: 'Describe common computer problems.' },
    { ar: 'يشرح كيفية حل بعض مشكلات الحاسب الآلي الشائعة.', en: 'Explain how to solve some common computer problems.' },
  ],
  summary: {
    ar: 'من ملحقات الحاسب الآلي: القرص الصلب الخارجي، الذي يكون أسرع من القرص الصلب التقليدي (HDD) لأنه يتصل مباشرة بمنفذ الحاسب الآلي؛ وكابل ومنفذ الإيثرنت (Ethernet) اللذان يربطان الحاسب الآلي بالموجّه (Router) المتصل بالإنترنت، لذلك كابل الإيثرنت أسرع وأكثر استقرارًا من شبكة الواي فاي؛ وذاكرة الفلاش مثل USB أو SSD وهي سريعة جدًا لأنها لا تحتوي على أجزاء متحركة؛ والموجّه (Router) الذي يُستخدم لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت؛ وكابل HDMI الذي يُستخدم لنقل الصوت والفيديو بين الأجهزة. ولوحدات القياس: البت (bit) أصغر وحدة بيانات، والبايت (Byte) = 8 بت ويمثل حرفًا واحدًا، والكيلوبايت (KB) = 1024 بايت، والميجابايت (MB) = 1024 كيلوبايت، والجيجابايت (GB) = 1024 ميجابايت، والتيرابايت (TB) = 1024 جيجابايت. وتُقاس سرعة الشبكة أو الاتصال بالإنترنت بالميجابت في الثانية (Mbps)، وتُقاس سرعة المعالج بالهيرتز (Hz) الذي يدل على عدد الدورات التي يقوم بها المعالج (وحدة المعالجة المركزية) في الثانية. ومن مشكلات الحاسب الآلي الشائعة: عدم ظهور صورة على الشاشة بسبب كابل HDMI غير متصل جيدًا أو تالف، وضعف جودة المكالمات المرئية بسبب انخفاض سرعة الواي فاي، وعدم القدرة على تخزين ملفات جديدة بسبب استهلاك مساحة التخزين، وتوقف الإنترنت بسبب انقطاع الاتصال؛ ولكل مشكلة سبب محتمل وحل مقترح.',
    en: 'Devices attached to a computer include the external hard drive, faster than the traditional HDD because it plugs straight into the computer port; the Ethernet cable and port, which connect the computer to the router linked to the Internet, so Ethernet is faster and steadier than Wi-Fi; flash memory such as USB or SSD, very fast because it has no moving parts; the router, used to connect several devices to the Internet over Wi-Fi or Ethernet; and the HDMI cable, used to carry sound and video between devices. Units of measurement: the bit is the smallest unit of data, a byte is 8 bits and represents one character, a kilobyte is 1024 bytes, a megabyte is 1024 kilobytes, a gigabyte is 1024 megabytes and a terabyte is 1024 gigabytes. Network or Internet connection speed is measured in megabits per second (Mbps), and processor speed in hertz (Hz), the number of cycles the processor (CPU) performs each second. Common computer problems include no picture on the screen because an HDMI cable is loose or damaged, poor video call quality because Wi-Fi is slow, being unable to store new files because storage is full, and no Internet because the connection dropped; every problem has a likely cause and a suggested fix.',
  },
  detailedSections: [
    {
      heading: { ar: 'الأجهزة الملحقة بالحاسب الآلي', en: 'Devices Attached to the Computer' },
      layout: 'grid',
      items: [
        { title: { ar: '1. القرص الصلب الخارجي', en: '1. External hard drive' }, description: { ar: 'يكون أسرع من القرص الصلب التقليدي (HDD)؛ لأنه يتصل مباشرة بمنفذ الحاسب الآلي.', en: 'Faster than the traditional hard drive (HDD) because it plugs directly into the computer port.' } },
        { title: { ar: '2. كابل ومنفذ الإيثرنت (Ethernet)', en: '2. Ethernet cable and port' }, description: { ar: 'يربطان الحاسب الآلي بالموجّه (Router)، الذي يتصل بالإنترنت؛ لذلك كابل الإيثرنت أسرع وأكثر استقرارًا من شبكة الواي فاي.', en: 'They connect the computer to the router, which connects to the Internet; Ethernet is faster and more stable than Wi-Fi.' } },
        { title: { ar: '3. ذاكرة الفلاش', en: '3. Flash memory' }, description: { ar: 'مثل USB أو SSD وهي سريعة جدًا؛ لأنها لا تحتوي على أجزاء متحركة.', en: 'Such as USB or SSD, and very fast because it has no moving parts.' } },
        { title: { ar: '4. الموجّه (Router)', en: '4. Router' }, description: { ar: 'يُستخدم لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت.', en: 'Used to connect several devices to the Internet over Wi-Fi or Ethernet.' } },
        { title: { ar: '5. كابل HDMI', en: '5. HDMI cable' }, description: { ar: 'يُستخدم لنقل الصوت والفيديو بين الأجهزة.', en: 'Used to carry sound and video between devices.' } },
      ],
    },
    {
      heading: { ar: 'وحدات القياس', en: 'Units of Measurement' },
      layout: 'list',
      items: [
        { title: { ar: 'وحدات قياس السعة التخزينية', en: 'Storage capacity units' }, description: { ar: 'بت (bit) أصغر وحدة بيانات؛ بايت (Byte) = 8 بت ويمثل حرفًا واحدًا؛ كيلوبايت (KB) = 1024 بايت؛ ميجابايت (MB) = 1024 كيلوبايت؛ جيجابايت (GB) = 1024 ميجابايت؛ تيرابايت (TB) = 1024 جيجابايت.', en: 'Bit is the smallest data unit; byte = 8 bits and represents one character; KB = 1024 bytes; MB = 1024 KB; GB = 1024 MB; TB = 1024 GB.' } },
        { title: { ar: 'وحدة قياس سرعة الشبكة أو الاتصال بالإنترنت', en: 'Network or Internet speed unit' }, description: { ar: 'ميجابت في الثانية (Mbps).', en: 'Megabits per second (Mbps).' } },
        { title: { ar: 'وحدة قياس سرعة المعالج', en: 'Processor speed unit' }, description: { ar: 'هيرتز (Hz) وتدل على عدد الدورات التي يقوم بها المعالج (وحدة المعالجة المركزية) في الثانية.', en: 'Hertz (Hz), the number of cycles the processor (CPU) performs per second.' } },
      ],
    },
    {
      heading: { ar: 'بعض المشكلات الشائعة مع ملحقات الحاسب الآلي وحلولها', en: 'Common Problems with Computer Accessories and Their Fixes' },
      layout: 'steps',
      items: [
        { title: { ar: 'المشكلة 1: تم توصيل جهاز الكمبيوتر بالشاشة؛ لكن لا تظهر أي صورة.', en: 'Problem 1: the computer is connected to the screen but no picture appears.' }, description: { ar: 'السبب المحتمل: قد يكون كابل HDMI غير متصل جيدًا أو تالفًا. الحل المقترح: تأكد من توصيل كابل HDMI بإحكام من الطرفين، أو جرّب استخدام كابل آخر.', en: 'Likely cause: the HDMI cable is loose or damaged. Fix: check the HDMI cable is tight at both ends, or try another cable.' } },
        { title: { ar: 'المشكلة 2: إذا كانت مكالمتك المرئية ضعيفة الجودة.', en: 'Problem 2: your video call quality is poor.' }, description: { ar: 'السبب المحتمل: سرعة الواي فاي منخفضة. الحل المقترح: استخدام اتصال سلكي (كابل إيثرنت) بدلًا من اللاسلكي.', en: 'Likely cause: low Wi-Fi speed. Fix: use a wired (Ethernet) connection instead of wireless.' } },
        { title: { ar: 'المشكلة 3: إذا لم تتمكن من تخزين ملفات جديدة.', en: 'Problem 3: you cannot store new files.' }, description: { ar: 'السبب المحتمل: استهلاك مساحة التخزين المتوافرة. الحل المقترح: نقل بعض الملفات إلى قرص صلب خارجي.', en: 'Likely cause: storage space is used up. Fix: move some files to an external hard drive.' } },
        { title: { ar: 'المشكلة 4: الإنترنت لا يعمل.', en: 'Problem 4: the Internet does not work.' }, description: { ar: 'السبب المحتمل: انقطاع الاتصال. الحل المقترح: استخدام اتصال سلكي أو تواصل مع مزود خدمة الإنترنت.', en: 'Likely cause: the connection dropped. Fix: use a wired connection or contact the Internet service provider.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الإيثرنت (Ethernet)', en: 'Ethernet' }, def: { ar: 'كابل ومنفذ يربطان الحاسب الآلي بالموجّه (Router) المتصل بالإنترنت.', en: 'A cable and port connecting the computer to the router linked to the Internet.' } },
    { term: { ar: 'الموجّه (Router)', en: 'Router' }, def: { ar: 'جهاز يُستخدم لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت.', en: 'A device that connects several devices to the Internet over Wi-Fi or Ethernet.' } },
    { term: { ar: 'كابل HDMI', en: 'HDMI cable' }, def: { ar: 'كابل يُستخدم لنقل الصوت والفيديو بين الأجهزة.', en: 'A cable used to carry sound and video between devices.' } },
    { term: { ar: 'البت (bit)', en: 'Bit' }, def: { ar: 'أصغر وحدة بيانات.', en: 'The smallest unit of data.' } },
    { term: { ar: 'البايت (Byte)', en: 'Byte' }, def: { ar: 'يساوي 8 بت، ويمثل حرفًا واحدًا.', en: 'Equals 8 bits and represents one character.' } },
    { term: { ar: 'الميجابت في الثانية (Mbps)', en: 'Megabits per second (Mbps)' }, def: { ar: 'وحدة قياس سرعة الشبكة أو الاتصال بالإنترنت.', en: 'The unit for network or Internet connection speed.' } },
    { term: { ar: 'الهيرتز (Hz)', en: 'Hertz (Hz)' }, def: { ar: 'وحدة قياس سرعة المعالج، وتدل على عدد الدورات التي يقوم بها في الثانية.', en: 'The unit for processor speed, the cycles it performs per second.' } },
  ],
  examples: [
    { text: { ar: 'مكالمة فيديو متقطعة بسبب ضعف الواي فاي؛ والحل استخدام كابل إيثرنت.', en: 'A choppy video call caused by weak Wi-Fi; the fix is an Ethernet cable.' }, enriched: true },
    { text: { ar: 'نقل صور قديمة إلى قرص صلب خارجي لتفريغ مساحة على الجهاز.', en: 'Moving old photos to an external hard drive to free space on the device.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'الأجهزة الملحقة بالحاسب الآلي', en: 'Computer Accessories' },
    branches: [
      {
        title: { ar: 'الملحقات', en: 'Accessories' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'القرص الصلب الخارجي', en: 'External hard drive' }, info: { ar: 'أسرع من HDD ويتصل بالمنفذ مباشرة.', en: 'Faster than HDD and plugs into the port.' } },
          { label: { ar: 'كابل الإيثرنت', en: 'Ethernet cable' }, info: { ar: 'يربط الحاسب بالموجّه، أسرع وأثبت من الواي فاي.', en: 'Links the computer to the router; faster and steadier than Wi-Fi.' } },
          { label: { ar: 'ذاكرة الفلاش', en: 'Flash memory' }, info: { ar: 'USB أو SSD بلا أجزاء متحركة.', en: 'USB or SSD with no moving parts.' } },
          { label: { ar: 'الموجّه (Router)', en: 'Router' }, info: { ar: 'يوصل عدة أجهزة بالإنترنت.', en: 'Connects several devices to the Internet.' } },
          { label: { ar: 'كابل HDMI', en: 'HDMI cable' }, info: { ar: 'ينقل الصوت والفيديو.', en: 'Carries sound and video.' } },
        ],
      },
      {
        title: { ar: 'وحدات القياس', en: 'Units' },
        color: '#22c55e',
        children: [
          { label: { ar: 'bit ← Byte ← KB', en: 'bit → Byte → KB' }, info: { ar: '1 بايت = 8 بت، 1 كيلوبايت = 1024 بايت.', en: '1 byte = 8 bits, 1 KB = 1024 bytes.' } },
          { label: { ar: 'MB ← GB ← TB', en: 'MB → GB → TB' }, info: { ar: 'كل وحدة = 1024 من التي قبلها.', en: 'Each unit = 1024 of the previous one.' } },
          { label: { ar: 'Mbps', en: 'Mbps' }, info: { ar: 'سرعة الشبكة والإنترنت.', en: 'Network and Internet speed.' } },
          { label: { ar: 'Hz', en: 'Hz' }, info: { ar: 'سرعة المعالج: دورات في الثانية.', en: 'Processor speed: cycles per second.' } },
        ],
      },
      {
        title: { ar: 'المشكلات وحلولها', en: 'Problems & Fixes' },
        color: '#e3a018',
        children: [
          { label: { ar: 'لا تظهر صورة', en: 'No picture' }, info: { ar: 'تأكد من كابل HDMI أو استبدله.', en: 'Check or replace the HDMI cable.' } },
          { label: { ar: 'مكالمة رديئة', en: 'Poor video call' }, info: { ar: 'استخدم كابل إيثرنت.', en: 'Use an Ethernet cable.' } },
          { label: { ar: 'لا يمكن التخزين', en: 'Cannot store files' }, info: { ar: 'انقل ملفات إلى قرص خارجي.', en: 'Move files to an external drive.' } },
          { label: { ar: 'الإنترنت لا يعمل', en: 'No Internet' }, info: { ar: 'اتصال سلكي أو مزوّد الخدمة.', en: 'Wired connection or the provider.' } },
        ],
      },
    ],
  },
  modelType: 'laptop',
  activityType: 'hardwareSorter',
  quiz: [
    { type: 'mcq', q: { ar: 'كابل ........ يربط أجهزة الكمبيوتر بجهاز الراوتر.', en: 'The ........ cable connects computers to the router.' }, opts: [{ ar: 'إيثرنت (Ethernet)', en: 'Ethernet' }, { ar: 'واي فاي (Wi-Fi)', en: 'Wi-Fi' }, { ar: 'USB', en: 'USB' }, { ar: 'ذاكرة الفلاش', en: 'flash memory' }], ans: 0, exp: { ar: 'كابل الإيثرنت يربط الحاسب بالموجّه (Router).', en: 'The Ethernet cable connects the computer to the router.' } },
    { type: 'mcq', q: { ar: 'يُستخدم ........ لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي.', en: '........ is used to connect several devices to the Internet over Wi-Fi.' }, opts: [{ ar: 'الموجّه (Router)', en: 'the router' }, { ar: 'الميكروفون', en: 'the microphone' }, { ar: 'البايت', en: 'the byte' }, { ar: 'كابل HDMI', en: 'the HDMI cable' }], ans: 0, exp: { ar: 'الموجّه يوصل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت.', en: 'The router connects several devices over Wi-Fi or Ethernet.' } },
    { type: 'mcq', q: { ar: 'القرص الصلب الخارجي أسرع من ........ لأنه يتصل بالمنفذ.', en: 'The external hard drive is faster than ........ because it plugs into the port.' }, opts: [{ ar: 'القرص الصلب التقليدي', en: 'the traditional hard drive' }, { ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'سلك إيثرنت', en: 'an Ethernet cable' }], ans: 0, exp: { ar: 'القرص الصلب الخارجي أسرع من HDD التقليدي.', en: 'An external hard drive is faster than a traditional HDD.' } },
    { type: 'mcq', q: { ar: 'تُعتبر بت (bit) أصغر وحدة لقياس ........', en: 'A bit is the smallest unit for measuring ........' }, opts: [{ ar: 'البيانات', en: 'data' }, { ar: 'سرعة الإنترنت', en: 'Internet speed' }, { ar: 'سرعة المعالج', en: 'processor speed' }, { ar: 'الشحن السريع', en: 'fast charging' }], ans: 0, exp: { ar: 'البت أصغر وحدة بيانات.', en: 'A bit is the smallest unit of data.' } },
    { type: 'mcq', q: { ar: 'يُستخدم هيرتز (Hz) لقياس عدد الدورات التي ينفذها ........ في الثانية الواحدة.', en: 'Hertz measures the cycles performed by the ........ each second.' }, opts: [{ ar: 'المعالج', en: 'processor' }, { ar: 'الذاكرة RAM', en: 'RAM' }, { ar: 'USB', en: 'USB' }, { ar: 'الإيثرنت', en: 'Ethernet' }], ans: 0, exp: { ar: 'الهيرتز يقيس سرعة المعالج (CPU).', en: 'Hertz measures processor (CPU) speed.' } },
    { type: 'mcq', q: { ar: 'كيلوبايت (KB) يساوي 1024 ........', en: 'A kilobyte (KB) equals 1024 ........' }, opts: [{ ar: 'بايت B', en: 'bytes' }, { ar: 'ميجابايت MB', en: 'megabytes' }, { ar: 'جيجابايت GB', en: 'gigabytes' }, { ar: 'تيرابايت TB', en: 'terabytes' }], ans: 0, exp: { ar: 'الكيلوبايت = 1024 بايت.', en: 'A kilobyte is 1024 bytes.' } },
    { type: 'mcq', q: { ar: 'تيرابايت (TB) = ........', en: 'A terabyte (TB) = ........' }, opts: [{ ar: '1024 KB', en: '1024 KB' }, { ar: '1024 MB', en: '1024 MB' }, { ar: '1024 B', en: '1024 B' }, { ar: '1024 GB', en: '1024 GB' }], ans: 3, exp: { ar: 'التيرابايت = 1024 جيجابايت.', en: 'A terabyte is 1024 gigabytes.' } },
    { type: 'mcq', q: { ar: 'وحدة القياس ........ تُستخدم لقياس سرعة الشبكة أو الاتصال بشبكة الإنترنت.', en: '........ is the unit for network or Internet connection speed.' }, opts: [{ ar: 'تيرابايت (TB)', en: 'terabyte' }, { ar: 'ميجابايت (MB)', en: 'megabyte' }, { ar: 'ميجابت في الثانية (Mbps)', en: 'megabits per second' }, { ar: 'بايت (Byte)', en: 'byte' }], ans: 2, exp: { ar: 'سرعة الشبكة تُقاس بالميجابت في الثانية (Mbps).', en: 'Network speed is measured in Mbps.' } },
    { type: 'mcq', q: { ar: 'لحل مشكلة عدم ظهور أي صورة على الشاشة بعد توصيل جهاز الكمبيوتر بها ........', en: 'To fix no picture on the screen after connecting the computer ........' }, opts: [{ ar: 'أغلق جهاز الكمبيوتر', en: 'turn the computer off' }, { ar: 'استخدم كابل HDMI آخر', en: 'use another HDMI cable' }, { ar: 'حمّل برنامج الوورد', en: 'install Word' }, { ar: 'غيّر كابل الإيثرنت', en: 'change the Ethernet cable' }], ans: 1, exp: { ar: 'تأكد من توصيل كابل HDMI أو جرّب كابلًا آخر.', en: 'Check the HDMI cable or try another one.' } },
    { type: 'mcq', q: { ar: 'لحل مشكلة عدم القدرة على تخزين الملفات بالحاسب الآلي، يمكنك ........', en: 'To fix being unable to store files you can ........' }, opts: [{ ar: 'توصيل جهاز الكمبيوتر بالإنترنت', en: 'connect the computer to the Internet' }, { ar: 'توصيل جهاز الكمبيوتر بالراوتر', en: 'connect the computer to the router' }, { ar: 'نقل الملفات القديمة إلى قرص صلب خارجي', en: 'move old files to an external hard drive' }, { ar: 'نقل جهاز الكمبيوتر لمكان آخر', en: 'move the computer elsewhere' }], ans: 2, exp: { ar: 'نقل الملفات إلى قرص خارجي يوفّر مساحة تخزين.', en: 'Moving files to an external drive frees storage space.' } },
  ],
  frequentQuestions: [
    { type: 'mcq', q: { ar: 'كلمة "ICT" تتكون من 3 حروف، وتحتاج إلى 3 ........ لتمثيلها في الذاكرة.', en: 'The word "ICT" has 3 letters and needs 3 ........ in memory.' }, opts: [{ ar: 'كيلوبايت KB', en: 'kilobytes' }, { ar: 'بايت B', en: 'bytes' }, { ar: 'ميجابايت MB', en: 'megabytes' }, { ar: 'جيجابايت GB', en: 'gigabytes' }], ans: 1, exp: { ar: 'كل حرف يمثله بايت واحد، فثلاثة حروف تحتاج 3 بايت.', en: 'Each character takes one byte, so three letters need three bytes.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' } },
    { type: 'tf', q: { ar: 'الموجّه هو جهاز يربط جهاز الكمبيوتر بالإنترنت بواسطة الـ Wi-Fi فقط.', en: 'The router connects the computer to the Internet over Wi-Fi only.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الموجّه يوصل الأجهزة بالواي فاي أو الإيثرنت.', en: 'False: the router connects devices over Wi-Fi or Ethernet.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' } },
    { type: 'tf', q: { ar: 'البايت يساوي 8 بت.', en: 'A byte equals 8 bits.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: 1 بايت = 8 بت.', en: 'True: 1 byte = 8 bits.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' } },
  ],
};

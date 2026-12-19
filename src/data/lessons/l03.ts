import { Lesson } from '../../types/academy';

export const LESSON_03: Lesson = {
  id: 2,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 3,
  title: { ar: 'أنظمة التواصل الذكية', en: 'Smart Communication Systems' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'كيف تتواصل أجهزتك معًا عندما ترسل رسالة أو تشاهد فيديو عبر الإنترنت؟',
    en: 'How do your devices talk to each other when you send a message or watch a video over the Internet?',
  },
  objectives: [
    { ar: 'يصف طرق التواصل الذكي.', en: 'Describe smart ways of communicating.' },
    { ar: 'يشرح فكرة عمل إنترنت الأشياء.', en: 'Explain how the Internet of Things works.' },
    { ar: 'يشرح الخدمات التي تقدمها الأنظمة الذكية في حياتنا.', en: 'Explain the services smart systems offer in our lives.' },
  ],
  summary: {
    ar: 'أصبحت الأنظمة الذكية جزءًا من حياتنا اليومية؛ حيث نستخدم شبكات الحاسب الآلي في إرسال رسالة نصية، والتسوق عبر الإنترنت، ومشاركة دروسنا، ورفع أو تحميل مقاطع فيديو. وتستخدم الشركات نوعين من الشبكات لتبادل المعلومات: الشبكات المغلقة (Closed Networks) والشبكات المفتوحة (Open Networks). وإنترنت الأشياء (Internet of Things - IoT) تقنية تربط الأجهزة الرقمية بالإنترنت من خلال الواي فاي، وهي مفيدة لذوي الاحتياجات الخاصة، ومن استخداماته التحكم في الأجهزة مثل مكبرات الصوت التي تعمل بالبلوتوث، ونقل البيانات لا سلكيًا بين الأجهزة على مسافات قصيرة. ويُستخدم البلوتوث أيضًا لنقل البيانات بين الأجهزة المحمولة لا سلكيًا. وتمنح شبكات الحاسب الآلي ذوي الاحتياجات الخاصة مزيدًا من الاستقلالية وزيادة ثقتهم بأنفسهم؛ حيث تساعدهم على الوصول للمعلومات والتسوق عبر الإنترنت (التجارة الإلكترونية)، وتساعد ضعاف البصر على أداء واجباتهم المنزلية باستخدام قارئات الشاشة، والقراءة بطريقة "برايل"، والوصول إلى الملفات المهمة، وكتابة الأبحاث.',
    en: 'Smart systems are now part of daily life: we use computer networks to send a text message, shop online, share our lessons, and upload or download videos. Companies use two kinds of network to exchange information: closed networks and open networks. The Internet of Things (IoT) is a technology that connects digital devices to the Internet over Wi-Fi; it is useful for people with special needs, and its uses include controlling devices such as Bluetooth speakers and moving data wirelessly between devices over short distances. Bluetooth is also used to move data between mobile devices without wires. Computer networks give people with special needs more independence and confidence: they help with reaching information and shopping online (e-commerce), and help people with weak eyesight do homework with screen readers, read in Braille, reach important files and write research.',
  },
  detailedSections: [
    {
      heading: { ar: 'أنظمة التواصل الذكية', en: 'Smart Communication Systems' },
      layout: 'grid',
      items: [
        { title: { ar: 'إرسال رسالة نصية', en: 'Sending a text message' }, description: { ar: 'من استخدامات شبكات الحاسب الآلي اليومية.', en: 'One everyday use of computer networks.' } },
        { title: { ar: 'التسوق عبر الإنترنت', en: 'Shopping online' }, description: { ar: 'شراء المنتجات والخدمات من خلال الشبكة.', en: 'Buying products and services over the network.' } },
        { title: { ar: 'مشاركة دروسنا', en: 'Sharing our lessons' }, description: { ar: 'إرسال الدروس والملفات إلى الزملاء.', en: 'Sending lessons and files to classmates.' } },
        { title: { ar: 'رفع أو تحميل مقاطع فيديو', en: 'Uploading or downloading videos' }, description: { ar: 'نشر الفيديو أو الحصول عليه من الإنترنت.', en: 'Posting a video or getting one from the Internet.' } },
      ],
    },
    {
      heading: { ar: 'أنواع شبكات الحاسب الآلي', en: 'Types of Computer Networks' },
      layout: 'compare',
      items: [
        { title: { ar: '1. الشبكات المغلقة (Closed Networks)', en: '1. Closed networks' }, description: { ar: 'تستخدمها الشركات لتبادل المعلومات، ويكون استخدامها مقصورًا على من يعملون بها.', en: 'Used by companies to exchange information, limited to the people who work there.' } },
        { title: { ar: '2. الشبكات المفتوحة (Open Networks)', en: '2. Open networks' }, description: { ar: 'شبكات متاحة للجميع، مثل شبكة الإنترنت.', en: 'Networks open to everyone, such as the Internet.' } },
      ],
    },
    {
      heading: { ar: 'إنترنت الأشياء (Internet of Things - IoT)', en: 'The Internet of Things (IoT)' },
      layout: 'list',
      items: [
        { title: { ar: 'ما هي التقنية؟', en: 'What is it?' }, description: { ar: 'تقنية تربط الأجهزة الرقمية بالإنترنت من خلال الواي فاي.', en: 'A technology that connects digital devices to the Internet over Wi-Fi.' } },
        { title: { ar: 'لمن تكون مفيدة؟', en: 'Who does it help?' }, description: { ar: 'هذه التقنية مفيدة لذوي الاحتياجات الخاصة.', en: 'It is useful for people with special needs.' } },
        { title: { ar: 'استخداماته', en: 'Uses' }, description: { ar: 'التحكم في الأجهزة، مثل: مكبرات الصوت التي تعمل بالبلوتوث؛ ونقل البيانات لا سلكيًا بين الأجهزة على مسافات قصيرة.', en: 'Controlling devices, such as Bluetooth speakers, and moving data wirelessly between devices over short distances.' } },
        { title: { ar: 'معلومة', en: 'Did you know?' }, description: { ar: 'يُستخدم البلوتوث أيضًا لنقل البيانات بين الأجهزة المحمولة لا سلكيًا.', en: 'Bluetooth is also used to move data between mobile devices without wires.' } },
      ],
    },
    {
      heading: { ar: 'أهمية شبكات الحاسب الآلي لذوي الاحتياجات الخاصة', en: 'Why Networks Matter for People with Special Needs' },
      layout: 'steps',
      items: [
        { title: { ar: 'الاستقلالية والثقة', en: 'Independence and confidence' }, description: { ar: 'تمنح شبكات الحاسب الآلي ذوي الاحتياجات الخاصة مزيدًا من الاستقلالية وزيادة ثقتهم بأنفسهم.', en: 'Computer networks give people with special needs more independence and greater self-confidence.' } },
        { title: { ar: 'الوصول للمعلومات والتسوق', en: 'Reaching information and shopping' }, description: { ar: 'تساعدهم على الوصول للمعلومات، والتسوق عبر الإنترنت (التجارة الإلكترونية).', en: 'They help them reach information and shop online (e-commerce).' } },
        { title: { ar: 'مساعدة ضعاف البصر', en: 'Helping people with weak eyesight' }, description: { ar: 'تساعدهم على أداء واجباتهم المنزلية باستخدام قارئات الشاشة، والقراءة بطريقة "برايل"، والوصول إلى الملفات المهمة، وكتابة الأبحاث.', en: 'They help them do homework with screen readers, read in Braille, reach important files and write research.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'إنترنت الأشياء (IoT)', en: 'Internet of Things (IoT)' }, def: { ar: 'تقنية تربط الأجهزة الرقمية بالإنترنت من خلال الواي فاي.', en: 'A technology connecting digital devices to the Internet over Wi-Fi.' } },
    { term: { ar: 'الشبكات المغلقة (Closed Networks)', en: 'Closed networks' }, def: { ar: 'شبكات تستخدمها الشركات لتبادل المعلومات داخل المؤسسة.', en: 'Networks companies use to exchange information inside the organisation.' } },
    { term: { ar: 'الشبكات المفتوحة (Open Networks)', en: 'Open networks' }, def: { ar: 'شبكات متاحة للجميع، مثل الإنترنت.', en: 'Networks open to everyone, such as the Internet.' } },
    { term: { ar: 'البلوتوث (Bluetooth)', en: 'Bluetooth' }, def: { ar: 'تقنية لنقل البيانات لا سلكيًا بين الأجهزة المحمولة على مسافات قصيرة.', en: 'A technology for moving data wirelessly between mobile devices over short distances.' } },
    { term: { ar: 'التجارة الإلكترونية', en: 'E-commerce' }, def: { ar: 'التسوق عبر الإنترنت.', en: 'Shopping over the Internet.' } },
    { term: { ar: 'قارئات الشاشة', en: 'Screen readers' }, def: { ar: 'برامج تساعد ضعاف البصر على استخدام الحاسب الآلي وقراءة المحتوى.', en: 'Programs that help people with weak eyesight use the computer and read content.' } },
    { term: { ar: 'طريقة برايل', en: 'Braille' }, def: { ar: 'طريقة قراءة يستخدمها ضعاف البصر.', en: 'A reading method used by people with weak eyesight.' } },
  ],
  examples: [
    { text: { ar: 'التحكم في مكبر صوت يعمل بالبلوتوث من الهاتف عبر إنترنت الأشياء.', en: 'Controlling a Bluetooth speaker from the phone through the Internet of Things.' }, enriched: true },
    { text: { ar: 'طالب ضعيف البصر يكتب بحثه على الحاسب بمساعدة قارئ الشاشة.', en: 'A student with weak eyesight writes research on the computer with a screen reader.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'أنظمة التواصل الذكية', en: 'Smart Communication' },
    branches: [
      {
        title: { ar: 'استخداماتنا اليومية', en: 'Daily uses' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'رسالة نصية', en: 'Text message' }, info: { ar: 'عبر شبكة الحاسب.', en: 'Over the computer network.' } },
          { label: { ar: 'تسوق إلكتروني', en: 'Online shopping' }, info: { ar: 'شراء عبر الإنترنت.', en: 'Buying over the Internet.' } },
          { label: { ar: 'مشاركة الدروس', en: 'Sharing lessons' }, info: { ar: 'ملفات ودروس.', en: 'Files and lessons.' } },
          { label: { ar: 'فيديو', en: 'Video' }, info: { ar: 'رفع وتحميل.', en: 'Upload and download.' } },
        ],
      },
      {
        title: { ar: 'إنترنت الأشياء IoT', en: 'IoT' },
        color: '#22c55e',
        children: [
          { label: { ar: 'يربط الأجهزة بالواي فاي', en: 'Connects devices over Wi-Fi' }, info: { ar: 'أجهزة رقمية بالإنترنت.', en: 'Digital devices to the Internet.' } },
          { label: { ar: 'مفيد لذوي الاحتياجات الخاصة', en: 'Helps special needs' }, info: { ar: 'تحكم أسهل في الأجهزة.', en: 'Easier device control.' } },
          { label: { ar: 'البلوتوث', en: 'Bluetooth' }, info: { ar: 'نقل بيانات لاسلكيًا لمسافات قصيرة.', en: 'Wireless data over short distances.' } },
        ],
      },
      {
        title: { ar: 'شبكات مغلقة ومفتوحة', en: 'Closed & open' },
        color: '#e3a018',
        children: [
          { label: { ar: 'مغلقة', en: 'Closed' }, info: { ar: 'داخل الشركات.', en: 'Inside companies.' } },
          { label: { ar: 'مفتوحة', en: 'Open' }, info: { ar: 'مثل الإنترنت.', en: 'Such as the Internet.' } },
          { label: { ar: 'قارئات الشاشة وبرايل', en: 'Screen readers, Braille' }, info: { ar: 'لضعاف البصر.', en: 'For weak eyesight.' } },
        ],
      },
    ],
  },
  modelType: 'assistive',
  activityType: 'assistiveMatcher',
  quiz: [
    { type: 'mcq', q: { ar: 'تستخدم البنوك شبكات ........ لمشاركة المعلومات الخاصة.', en: 'Banks use ........ networks to share private information.' }, opts: [{ ar: 'مغلقة', en: 'closed' }, { ar: 'التواصل الاجتماعي', en: 'social media' }, { ar: 'مفتوحة', en: 'open' }, { ar: 'البرامج الرسمية', en: 'official software' }], ans: 0, exp: { ar: 'البنوك تستخدم شبكات مغلقة لحماية معلوماتها.', en: 'Banks use closed networks to protect their information.' } },
    { type: 'mcq', q: { ar: 'يسمح لك ........ بالتحكم في الأجهزة المتصلة بالإنترنت عن طريق الواي فاي.', en: '........ lets you control devices connected to the Internet over Wi-Fi.' }, opts: [{ ar: 'البريد الإلكتروني', en: 'email' }, { ar: 'محرك البحث', en: 'a search engine' }, { ar: 'إنترنت الأشياء', en: 'the Internet of Things' }, { ar: 'موقع التواصل', en: 'a social site' }], ans: 2, exp: { ar: 'إنترنت الأشياء يربط الأجهزة الرقمية بالإنترنت عبر الواي فاي.', en: 'IoT connects digital devices to the Internet over Wi-Fi.' } },
    { type: 'mcq', q: { ar: 'نستخدم ........ للتواصل بعضنا مع بعض.', en: 'We use ........ to communicate with each other.' }, opts: [{ ar: 'الماسح الضوئي', en: 'a scanner' }, { ar: 'الفأرة', en: 'a mouse' }, { ar: 'شبكات الحاسب الآلي', en: 'computer networks' }, { ar: 'الطابعة', en: 'a printer' }], ans: 2, exp: { ar: 'شبكات الحاسب الآلي وسيلة التواصل.', en: 'Computer networks are the means of communication.' } },
    { type: 'mcq', q: { ar: 'تمنح ........ الأشخاص ذوي الهمم مزيدًا من الاستقلالية وزيادة ثقتهم بأنفسهم.', en: '........ give people with special needs more independence and confidence.' }, opts: [{ ar: 'الراوتر', en: 'routers' }, { ar: 'شبكات الحاسب الآلي', en: 'computer networks' }, { ar: 'الكاميرا', en: 'cameras' }, { ar: 'الطابعات', en: 'printers' }], ans: 1, exp: { ar: 'شبكات الحاسب تمنحهم استقلالية وثقة.', en: 'Computer networks give them independence and confidence.' } },
    { type: 'mcq', q: { ar: 'يستعين ........ ببرامج قارئات الشاشة لتأدية واجباتهم المدرسية عبر الإنترنت.', en: '........ use screen reader programs to do their schoolwork online.' }, opts: [{ ar: 'ضعاف السمع', en: 'people with weak hearing' }, { ar: 'ضعاف البصر', en: 'people with weak eyesight' }, { ar: 'ذوو الإعاقة الحركية', en: 'people with movement disabilities' }, { ar: 'ضعاف الحركة', en: 'people with weak movement' }], ans: 1, exp: { ar: 'قارئات الشاشة تساعد ضعاف البصر.', en: 'Screen readers help people with weak eyesight.' } },
    { type: 'mcq', q: { ar: 'تساعد برامج ........ ضعاف البصر في كتابة الأبحاث على الحاسب الآلي.', en: '........ programs help people with weak eyesight write research on the computer.' }, opts: [{ ar: 'الطابعات', en: 'printer' }, { ar: 'الميكروفون', en: 'microphone' }, { ar: 'قارئات الشاشة', en: 'screen reader' }, { ar: 'الماسح الضوئي', en: 'scanner' }], ans: 2, exp: { ar: 'قارئات الشاشة تساعد في القراءة والكتابة.', en: 'Screen readers help with reading and writing.' } },
    { type: 'mcq', q: { ar: 'يسمى التسوق عبر الإنترنت بـ ........', en: 'Shopping over the Internet is called ........' }, opts: [{ ar: 'الراوتر', en: 'the router' }, { ar: 'مكبرات الصوت', en: 'speakers' }, { ar: 'البحث', en: 'searching' }, { ar: 'التجارة الإلكترونية', en: 'e-commerce' }], ans: 3, exp: { ar: 'التجارة الإلكترونية هي التسوق عبر الإنترنت.', en: 'E-commerce is shopping over the Internet.' } },
    { type: 'mcq', q: { ar: 'لنقل البيانات بين الأجهزة المحمولة اللاسلكية، تستخدم التقنية الشبكية ........', en: 'To move data between wireless mobile devices, the networking technology used is ........' }, opts: [{ ar: 'الماسح الضوئي', en: 'scanner' }, { ar: 'المؤشر', en: 'pointer' }, { ar: 'البلوتوث', en: 'Bluetooth' }, { ar: 'لوحة التحكم', en: 'control panel' }], ans: 2, exp: { ar: 'البلوتوث ينقل البيانات لاسلكيًا بين الأجهزة المحمولة.', en: 'Bluetooth moves data wirelessly between mobile devices.' } },
    { type: 'mcq', q: { ar: 'يُعبّر مصطلح ........ عن أجهزة متصلة بالإنترنت، ويمكن التحكم بها عن بُعد.', en: 'The term ........ means devices connected to the Internet that can be controlled remotely.' }, opts: [{ ar: 'البلوتوث', en: 'Bluetooth' }, { ar: 'الشبكة العنكبوتية', en: 'the World Wide Web' }, { ar: 'إنترنت الأشياء', en: 'the Internet of Things' }, { ar: 'الخصوصية الرقمية', en: 'digital privacy' }], ans: 2, exp: { ar: 'إنترنت الأشياء يربط الأجهزة ويتيح التحكم بها عن بُعد.', en: 'IoT connects devices and allows remote control.' } },
    { type: 'mcq', q: { ar: 'تُعد ........ وسيلة لشراء المنتجات عبر الإنترنت.', en: '........ is the way to buy products over the Internet.' }, opts: [{ ar: 'قارئات الشاشة', en: 'screen readers' }, { ar: 'طريقة برايل', en: 'Braille' }, { ar: 'إنترنت الأشياء', en: 'the Internet of Things' }, { ar: 'التسوق عبر الإنترنت', en: 'online shopping' }], ans: 3, exp: { ar: 'التسوق عبر الإنترنت (التجارة الإلكترونية) لشراء المنتجات.', en: 'Online shopping (e-commerce) is for buying products.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'الشبكات المفتوحة تسمى (Closed Networks).', en: 'Open networks are called Closed Networks.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: المفتوحة هي Open Networks، والمغلقة هي Closed Networks.', en: 'False: open networks are Open Networks; closed ones are Closed Networks.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' } },
    { type: 'tf', q: { ar: 'شبكات الكمبيوتر لا تمنح الأشخاص ذوي الاحتياجات الخاصة أي استفادة منها.', en: 'Computer networks give people with special needs no benefit.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: تمنحهم استقلالية وثقة وتساعدهم في الدراسة والتسوق.', en: 'False: they give independence and confidence and help with study and shopping.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' } },
    { type: 'mcq', q: { ar: 'يعتبر مكبر الصوت الذي يعمل بتقنية البلوتوث مثالًا على ........', en: 'A Bluetooth speaker is an example of ........' }, opts: [{ ar: 'شبكة الإنترنت', en: 'the Internet network' }, { ar: 'التسوق الإلكتروني', en: 'e-commerce' }, { ar: 'اتصال سلكي', en: 'a wired connection' }, { ar: 'إنترنت الأشياء', en: 'the Internet of Things' }], ans: 3, exp: { ar: 'مكبر الصوت الذي يعمل بالبلوتوث من أمثلة إنترنت الأشياء.', en: 'A Bluetooth speaker is an IoT example.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' } },
  ],
};

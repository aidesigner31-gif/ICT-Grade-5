import { Lesson } from '../../types/academy';

export const LESSON_06: Lesson = {
  id: 5,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 6,
  title: { ar: 'مشاركة المعلومات: متى؟ وأين؟ وكيف؟', en: 'Sharing Information: When? Where? How?' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'مشاركة المعلومات تشبه إعطاء هدية؛ يجب أن نعرف لمن نعطيها؟ ومتى؟ وكيف؟',
    en: 'Sharing information is like giving a gift: we must know who we give it to, when, and how.',
  },
  objectives: [
    { ar: 'يناقش متى يمكن أن يقرر نشر المعلومات على شبكة داخلية.', en: 'Discuss when information can be published on an internal network.' },
    { ar: 'يناقش متى يمكن أن يقرر نشر المعلومات على شبكة الإنترنت.', en: 'Discuss when information can be published on the internet.' },
    { ar: 'يشرح كيفية مشاركة المعلومات باستخدام جداول البيانات.', en: 'Explain how to share information using spreadsheets.' },
  ],
  summary: {
    ar: 'الشبكة الداخلية إنترانت (Intranet) تشبه عائلتنا؛ حيث تُعتبر مكانًا آمنًا لمشاركة المعلومات مع أشخاص نعرفهم ونثق بهم فقط (معلمك، زملائك)، ويمكن استخدامها في المنزل عندما تريد أن ترسل صورة عائلية لأخيك أو أختك على جهاز الحاسب الآلي، وفي المدرسة عندما تريد أن ترسل واجبًا لمعلمك أو تشارك مشروعًا مع زملائك في الفصل. أما الإنترنت فهو العالم الكبير الذي فيه كل أنواع الناس والغرباء؛ لذلك يجب أن نكون حذرين جدًا عند مشاركة أي شيء عليه، ويُستخدم في نشر المعلومات العامة مثل فيديو عن رحلة إلى حديقة الحيوان ليراه أصدقاؤك حول العالم، وفي نشر المعلومات المفيدة للجميع مثل معلومات علمية عن الفضاء أو الطبيعة في مدوّنة؛ ولا تشارك أبدًا على الإنترنت معلوماتك الشخصية مثل اسمك بالكامل أو عنوان منزلك أو رقم هاتفك. وتساعدنا برامج الجداول الحسابية مثل مايكروسوفت إكسل (MS Excel) على تنظيم الأرقام والحسابات، ولإجراء العمليات الحسابية نكتب علامة (=) أولًا في الخلية ثم العملية، ونستخدم (+) للجمع، أو (−) للطرح، أو (*) للضرب، أو (/) للقسمة بين الخلايا. ويمكن ترتيب المعلومات في إكسل من خلال شريط الأدوات (Toolbar)، ثم النقر على علامة التبويب "بيانات" (Data)، ثم الضغط على "فرز" (Sort).',
    en: 'An intranet is like our family: a safe place to share information only with people we know and trust, such as your teacher and classmates. It is used at home, when you want to send a family photo to your brother or sister on the home computer, and at school, when you send homework to your teacher or share a project with classmates. The internet is the big world, with all kinds of people and strangers, so we must be very careful about sharing anything there. It is used to publish public information, like a video of a zoo trip for friends around the world, and useful information for everyone, like science information about space or nature in a blog. Never share your personal information on the internet, such as your full name, your home address or your phone number. Spreadsheet programs such as Microsoft Excel help us organise numbers and calculations: to calculate, type (=) first in the cell, then the operation, using (+) for addition, (−) for subtraction, (*) for multiplication and (/) for division between cells. Information can be sorted in Excel from the Toolbar, then the "Data" tab, then "Sort".',
  },
  detailedSections: [
    {
      heading: { ar: 'مشاركة المعلومات على الشبكة الداخلية "إنترانت"', en: 'Sharing on the intranet' },
      layout: 'compare',
      items: [
        { title: { ar: 'ما هي الإنترانت؟', en: 'What is an intranet?' }, description: { ar: 'الشبكة الداخلية إنترانت (Intranet) تشبه عائلتنا؛ حيث تُعتبر مكانًا آمنًا لمشاركة المعلومات مع أشخاص نعرفهم ونثق بهم فقط: معلمك، زملائك.', en: 'An intranet is like our family: a safe place to share information only with people we know and trust, such as your teacher and classmates.' } },
        { title: { ar: 'المنزل', en: 'Home' }, description: { ar: 'عندما تريد أن ترسل صورة عائلية لأخيك أو أختك على جهاز الحاسب الآلي في المنزل.', en: 'When you want to send a family photo to your brother or sister on the home computer.' } },
        { title: { ar: 'المدرسة', en: 'School' }, description: { ar: 'عندما تريد أن ترسل واجبًا لمعلمك، أو تشارك مشروعًا مع زملائك في الفصل.', en: 'When you want to send homework to your teacher, or share a project with your classmates.' } },
      ],
    },
    {
      heading: { ar: 'مشاركة المعلومات على شبكة الإنترنت', en: 'Sharing on the internet' },
      layout: 'grid',
      items: [
        { title: { ar: 'الإنترنت عالم كبير', en: 'The internet is a big world' }, description: { ar: 'الإنترنت هو العالم الكبير، فيه كل أنواع الناس والغرباء؛ لذلك يجب أن نكون حذرين جدًا عند مشاركة أي شيء عليه.', en: 'The internet has all kinds of people and strangers, so be very careful about sharing anything there.' } },
        { title: { ar: 'المعلومات العامة', en: 'Public information' }, description: { ar: 'عندما تريد أن تنشر فيديو عن رحلة إلى حديقة الحيوان؛ ليراه أصدقاؤك حول العالم.', en: 'For example publishing a video of a zoo trip for friends around the world to see.' } },
        { title: { ar: 'المعلومات المفيدة للجميع', en: 'Useful information for everyone' }, description: { ar: 'عندما تشارك معلومات علمية عن الفضاء أو الطبيعة في مدوّنة.', en: 'For example sharing science information about space or nature in a blog.' } },
        { title: { ar: 'لا تشارك معلوماتك الشخصية أبدًا', en: 'Never share personal information' }, description: { ar: 'لا تشارك أبدًا على الإنترنت معلوماتك الشخصية، مثل: اسمك بالكامل، عنوان منزلك، رقم هاتفك.', en: 'Never share your full name, your home address or your phone number on the internet.' } },
      ],
    },
    {
      heading: { ar: 'برامج الجداول الحسابية والصيغ الحسابية', en: 'Spreadsheet programs and formulas' },
      layout: 'list',
      items: [
        { title: { ar: 'برامج الجداول الحسابية', en: 'Spreadsheet programs' }, description: { ar: 'هي أدوات رائعة لمساعدتنا على تنظيم الأرقام والحسابات، ومن أمثلتها: مايكروسوفت إكسل (MS Excel).', en: 'Great tools for organising numbers and calculations, such as Microsoft Excel.' } },
        { title: { ar: 'كتابة الصيغة', en: 'Writing a formula' }, description: { ar: 'لإجراء العمليات الحسابية نكتب علامة (=) أولًا في الخلية، ثم نكتب العملية. استخدم (+) للجمع، أو (−) للطرح، أو (*) للضرب، أو (/) للقسمة بين الخلايا.', en: 'Type (=) first in the cell, then the operation: (+) addition, (−) subtraction, (*) multiplication, (/) division between cells.' } },
        { title: { ar: 'أمثلة', en: 'Examples' }, description: { ar: 'جمع الخليتين C2 و B5: =B5+C2؛ حاصل ضرب الخلايا C4 و B2 و A3: =A3*B2*C4؛ قسمة الخلية C3 على الخلية B6: =C3/B6؛ طرح قيمة الخلية A5 من مجموع الخليتين A2 و A1: =A1+A2-A5.', en: 'Add C2 and B5: =B5+C2; multiply C4, B2 and A3: =A3*B2*C4; divide C3 by B6: =C3/B6; subtract A5 from A1+A2: =A1+A2-A5.' } },
      ],
    },
    {
      heading: { ar: 'خطوات ترتيب المعلومات', en: 'Steps to sort information' },
      layout: 'steps',
      items: [
        { title: { ar: '1', en: '1' }, description: { ar: 'الذهاب إلى شريط الأدوات (Toolbar).', en: 'Go to the Toolbar.' } },
        { title: { ar: '2', en: '2' }, description: { ar: 'النقر على علامة التبويب "بيانات" (Data).', en: 'Click the "Data" tab.' } },
        { title: { ar: '3', en: '3' }, description: { ar: 'الضغط على "فرز" (Sort).', en: 'Click "Sort".' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الشبكة الداخلية (Intranet)', en: 'Intranet' }, def: { ar: 'شبكة داخلية تُعتبر مكانًا آمنًا لمشاركة المعلومات مع أشخاص نعرفهم ونثق بهم.', en: 'An internal network that is a safe place to share information with people we know and trust.' } },
    { term: { ar: 'الإنترنت', en: 'Internet' }, def: { ar: 'الشبكة العالمية التي فيها كل أنواع الناس، ويجب الحذر عند مشاركة المعلومات عليها.', en: 'The worldwide network with all kinds of people; be careful when sharing there.' } },
    { term: { ar: 'برامج الجداول الحسابية', en: 'Spreadsheet programs' }, def: { ar: 'أدوات لتنظيم الأرقام والحسابات، مثل مايكروسوفت إكسل.', en: 'Tools for organising numbers and calculations, such as Microsoft Excel.' } },
    { term: { ar: 'الصيغة الحسابية', en: 'Formula' }, def: { ar: 'تبدأ بعلامة (=) في الخلية ثم العملية الحسابية بين الخلايا.', en: 'Starts with (=) in the cell, then the calculation between cells.' } },
    { term: { ar: 'فرز (Sort)', en: 'Sort' }, def: { ar: 'أمر في تبويب "بيانات" لترتيب المعلومات.', en: 'A command in the "Data" tab for arranging information.' } },
  ],
  examples: [
    { text: { ar: 'إرسال واجب لمعلمك عبر الشبكة الداخلية للمدرسة.', en: 'Sending homework to your teacher over the school intranet.' }, enriched: true },
    { text: { ar: 'حساب مجموع درجاتك في إكسل بالصيغة =B2+C2.', en: 'Totalling your marks in Excel with =B2+C2.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'مشاركة المعلومات', en: 'Sharing Information' },
    branches: [
      {
        title: { ar: 'الشبكة الداخلية', en: 'Intranet' },
        color: '#22c55e',
        children: [
          { label: { ar: 'آمنة', en: 'Safe' }, info: { ar: 'أشخاص نعرفهم ونثق بهم.', en: 'People we know and trust.' } },
          { label: { ar: 'المنزل', en: 'Home' }, info: { ar: 'صورة عائلية.', en: 'A family photo.' } },
          { label: { ar: 'المدرسة', en: 'School' }, info: { ar: 'واجب أو مشروع.', en: 'Homework or a project.' } },
        ],
      },
      {
        title: { ar: 'الإنترنت', en: 'Internet' },
        color: '#ef4444',
        children: [
          { label: { ar: 'عالم كبير', en: 'Big world' }, info: { ar: 'حذر شديد.', en: 'Be very careful.' } },
          { label: { ar: 'معلومات عامة', en: 'Public information' }, info: { ar: 'فيديو رحلة.', en: 'A trip video.' } },
          { label: { ar: 'مفيدة للجميع', en: 'Useful for all' }, info: { ar: 'مدوّنة علمية.', en: 'A science blog.' } },
          { label: { ar: 'لا للمعلومات الشخصية', en: 'No personal data' }, info: { ar: 'الاسم، العنوان، الهاتف.', en: 'Name, address, phone.' } },
        ],
      },
      {
        title: { ar: 'الجداول الحسابية', en: 'Spreadsheets' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'MS Excel', en: 'MS Excel' }, info: { ar: 'تنظيم الأرقام.', en: 'Organise numbers.' } },
          { label: { ar: 'علامة =', en: 'The = sign' }, info: { ar: 'بداية الصيغة.', en: 'Start of a formula.' } },
          { label: { ar: '+ − * /', en: '+ − * /' }, info: { ar: 'جمع، طرح، ضرب، قسمة.', en: 'Add, subtract, multiply, divide.' } },
          { label: { ar: 'فرز', en: 'Sort' }, info: { ar: 'بيانات ← فرز.', en: 'Data → Sort.' } },
        ],
      },
    ],
  },
  modelType: 'stocks',
  activityType: 'stockSim',
  quiz: [
    { type: 'mcq', q: { ar: 'تُعتبر مشاركة المعلومات عبر شبكة داخلية ........', en: 'Sharing information over an intranet is ........' }, opts: [{ ar: 'أقل أمانًا', en: 'less safe' }, { ar: 'أكثر أمانًا', en: 'safer' }, { ar: 'أقل مصداقية', en: 'less credible' }, { ar: 'أقل دقة', en: 'less accurate' }], ans: 1, exp: { ar: 'الإنترانت مكان آمن لمشاركة المعلومات مع من نثق بهم.', en: 'An intranet is safe for sharing with people we trust.' } },
    { type: 'mcq', q: { ar: 'لجمع القيم الموجودة في الأعمدة B و C بالصف رقم 1، نكتب الصيغة ........', en: 'To add the values in columns B and C in row 1, we write the formula ........' }, opts: [{ ar: '=A1+B2+C3', en: '=A1+B2+C3' }, { ar: '=A1+B1+C1', en: '=A1+B1+C1' }, { ar: '=A1+B2', en: '=A1+B2' }, { ar: '=A1+A2+A3', en: '=A1+A2+A3' }], ans: 1, exp: { ar: 'نفس الصف رقم 1: B1 و C1.', en: 'Same row 1: B1 and C1.' } },
    { type: 'mcq', q: { ar: 'لضرب القيم الموجودة في الخليتين A8 و B8 نستخدم الصيغة ........', en: 'To multiply A8 and B8 we use ........' }, opts: [{ ar: '=A8+B8', en: '=A8+B8' }, { ar: '=A8-B8', en: '=A8-B8' }, { ar: '=A8*B8', en: '=A8*B8' }, { ar: '=A8/B8', en: '=A8/B8' }], ans: 2, exp: { ar: 'الرمز * للضرب.', en: '* is multiplication.' } },
    { type: 'mcq', q: { ar: 'تُعتبر مشاركة المعلومات عبر شبكة الإنترنت ........', en: 'Sharing information over the internet is ........' }, opts: [{ ar: 'أكثر مصداقية', en: 'more credible' }, { ar: 'أكثر دقة', en: 'more accurate' }, { ar: 'أقل أمانًا', en: 'less safe' }, { ar: 'أكثر أمانًا', en: 'safer' }], ans: 2, exp: { ar: 'الإنترنت فيه الغرباء؛ فهو أقل أمانًا.', en: 'The internet has strangers, so it is less safe.' } },
    { type: 'mcq', q: { ar: 'لجمع القيم الموجودة في الأعمدة A, B, C بالصف رقم 3 نكتب الصيغة ........', en: 'To add A, B and C in row 3 we write ........' }, opts: [{ ar: '=A1+B2+C3', en: '=A1+B2+C3' }, { ar: '=A3+B3+C3', en: '=A3+B3+C3' }, { ar: '=A1+A2+A3', en: '=A1+A2+A3' }, { ar: '=A1+82', en: '=A1+82' }], ans: 1, exp: { ar: 'الصف 3: A3 و B3 و C3.', en: 'Row 3: A3, B3, C3.' } },
    { type: 'mcq', q: { ar: 'لجمع الخلية A8 والخلية B8 نكتب الصيغة ........', en: 'To add cell A8 and cell B8 we write ........' }, opts: [{ ar: '=A8+B9', en: '=A8+B9' }, { ar: '=C8+B8', en: '=C8+B8' }, { ar: '=A8+B8', en: '=A8+B8' }, { ar: '=A8-B8', en: '=A8-B8' }], ans: 2, exp: { ar: '=A8+B8.', en: '=A8+B8.' } },
    { type: 'mcq', q: { ar: 'يساعد ........ على إجراء العمليات الحسابية.', en: '........ helps carry out calculations.' }, opts: [{ ar: 'برنامج الرسام', en: 'Paint' }, { ar: 'برنامج إكسل', en: 'Excel' }, { ar: 'برنامج الفيروسات', en: 'an antivirus program' }, { ar: 'برنامج نظام التشغيل', en: 'the operating system' }], ans: 1, exp: { ar: 'إكسل برنامج جداول حسابية.', en: 'Excel is a spreadsheet program.' } },
    { type: 'mcq', q: { ar: 'لإنشاء صيغة بسيطة داخل برنامج إكسل يجب البدء بكتابة علامة ........ في الخلية.', en: 'To write a simple formula in Excel you must start with the ........ sign.' }, opts: [{ ar: '&', en: '&' }, { ar: '=', en: '=' }, { ar: '$', en: '$' }, { ar: '@', en: '@' }], ans: 1, exp: { ar: 'الصيغة تبدأ بعلامة (=).', en: 'A formula starts with (=).' } },
    { type: 'mcq', q: { ar: 'شبكة ........ تسمح بمشاركة المعلومات العامة للجميع.', en: 'The ........ network allows sharing public information with everyone.' }, opts: [{ ar: 'الإنترنت', en: 'internet' }, { ar: 'الإنترانت', en: 'intranet' }, { ar: 'مغلقة', en: 'closed' }, { ar: 'LAN', en: 'LAN' }], ans: 0, exp: { ar: 'الإنترنت شبكة عالمية للجميع.', en: 'The internet is worldwide and open.' } },
    { type: 'mcq', q: { ar: 'لعمل فرز أو ترتيب للخلايا نذهب إلى تبويب ........', en: 'To sort cells we go to the ........ tab.' }, opts: [{ ar: 'إدراج Insert', en: 'Insert' }, { ar: 'عرض View', en: 'View' }, { ar: 'تخطيط Layout', en: 'Layout' }, { ar: 'بيانات Data', en: 'Data' }], ans: 3, exp: { ar: 'تبويب بيانات ثم فرز.', en: 'Data tab, then Sort.' } },
    { type: 'mcq', q: { ar: 'شبكة ........ تشبه العائلة من حيث الأمان.', en: 'The ........ network is like a family in safety.' }, opts: [{ ar: 'الإنترنت', en: 'internet' }, { ar: 'الإنترانت', en: 'intranet' }, { ar: 'الهاتف', en: 'telephone' }, { ar: 'الحاسوب', en: 'computer' }], ans: 1, exp: { ar: 'الإنترانت آمنة مثل العائلة.', en: 'The intranet is safe like a family.' } },
    { type: 'mcq', q: { ar: 'يتم كتابة الصيغ الحسابية داخل ........ في برنامج إكسل.', en: 'Formulas are written inside the ........ in Excel.' }, opts: [{ ar: 'الرسائل النصية', en: 'text messages' }, { ar: 'الصور', en: 'pictures' }, { ar: 'الرسم البياني', en: 'chart' }, { ar: 'الخلية', en: 'cell' }], ans: 3, exp: { ar: 'الصيغة تُكتب في الخلية.', en: 'A formula goes in the cell.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'الإنترنت يحتوي على أشخاص نعرفهم فقط.', en: 'The internet contains only people we know.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: فيه كل أنواع الناس والغرباء.', en: 'False: it has all kinds of people and strangers.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' } },
    { type: 'tf', q: { ar: 'الاسم ورقم الهاتف من المعلومات التي يُفضّل مشاركتها عبر شبكة الإنترنت.', en: 'Name and phone number are information best shared on the internet.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: لا تشارك معلوماتك الشخصية على الإنترنت.', en: 'False: never share personal information online.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' } },
    { type: 'tf', q: { ar: 'يجب الحذر عند مشاركة المعلومات على الإنترنت.', en: 'We must be careful when sharing information on the internet.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: الإنترنت فيه الغرباء.', en: 'True: strangers are there.' }, frequency: 2, source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' } },
  ],
};

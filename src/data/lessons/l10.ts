import { Lesson } from '../../types/academy';

export const LESSON_10: Lesson = {
  id: 9,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 4,
  title: { ar: 'حقوق النشر', en: 'Copyright' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'هل تعرف كيف تستخدم المواد المحمية بحقوق الطبع والنشر من دون التعرّض للمساءلة القانونية؟',
    en: 'Do you know how to use copyright-protected material without facing legal action?',
  },
  objectives: [
    { ar: 'يشرح مفهوم حقوق النشر.', en: 'Explain what copyright means.' },
    { ar: 'يحترم القانون عند استخدام المعلومات والأجهزة والشبكات.', en: 'Respect the law when using information, devices and networks.' },
    { ar: 'يحدد متى يحتاج إلى إسناد العمل إلى صاحبه.', en: 'Decide when a work must be credited to its owner.' },
  ],
  summary: {
    ar: 'حقوق الطبع والنشر حقوق تحمي أعمال المبدعين والمؤلفين، وتغطي أنواعًا متعددة من الأعمال، وتمنع الناس من نسخ أو استخدام المحتوى من دون إذن، ورمزها الدولي هو حرف C وحوله دائرة ©. ومن الأعمال التي تشملها حقوق النشر: الألعاب، والبرامج والمواقع الإلكترونية، والأفلام، والموسيقى، والصور، والكتب؛ أما الأعمال التي لا تشملها فهي: أعمال مضى على وفاة صاحبها 50 عامًا في مصر، والمستندات الرسمية، والحقائق والاكتشافات، والمواد الموجودة في الملكية العامة. وإذا أردت استخدام عمل يخص شخصًا آخر فيجب طلب الإذن والإشارة إلى صاحب الحق. وقانون النشر يحمي المحتوى المطبوع والرقمي على حدٍّ سواء؛ ويمكنك استخدام جزء صغير فقط من المحتوى المكتوب عن طريق الاقتباس المباشر أو إعادة الصياغة، وأي جزء تستخدمه يجب أن تنسبه إلى المؤلف. وعند استخدام الصور يجب ذكر: العنوان، واسم المنشئ، والرابط، ونوع حقوق الطبع والنشر. وإذا لم ترغب في التعامل مع كل هذه الأمور يمكنك استخدام مصادر الملكية العامة أو المحتوى ضمن المشاع الإبداعي؛ ورخصة المشاع الإبداعي (Creative Commons) رخصة تسمح باستخدام بعض الأعمال مجانًا، ويعطيها صاحب العمل الإبداعي كإذن بإعادة استخدام أعماله.',
    en: 'Copyright protects the works of creators and authors, covers many kinds of works, and prevents people from copying or using content without permission; its international symbol is the letter C in a circle ©. Works covered include games, software and websites, films, music, pictures and books; works not covered include works whose owner died 50 years ago in Egypt, official documents, facts and discoveries, and material in the public domain. If you want to use someone else work you must ask permission and credit the rights holder. Copyright law protects printed and digital content alike: you may use only a small part of written content, by direct quotation or paraphrasing, and whatever you use must be attributed to the author. When using pictures you must state the title, the creator name, the link and the type of copyright. If you prefer to avoid all of that, use public-domain sources or Creative Commons content; a Creative Commons licence allows some works to be used free of charge and is given by the creator as permission to reuse the work.',
  },
  detailedSections: [
    {
      heading: { ar: 'ما هي حقوق الطبع والنشر؟', en: 'What copyright is' },
      layout: 'list',
      items: [
        { title: { ar: 'التعريف', en: 'Definition' }, description: { ar: 'حقوق تحمي أعمال المبدعين والمؤلفين، وتغطي أنواعًا متعددة من الأعمال.', en: 'Rights that protect creators and authors works, covering many kinds of works.' } },
        { title: { ar: 'ما تمنعه', en: 'What it prevents' }, description: { ar: 'تمنع الناس من نسخ أو استخدام المحتوى من دون إذن.', en: 'It stops people copying or using content without permission.' } },
        { title: { ar: 'الرمز الدولي', en: 'International symbol' }, description: { ar: 'الرمز الدولي لها هو حرف C وحوله دائرة ©.', en: 'The letter C in a circle ©.' } },
        { title: { ar: 'ملاحظة', en: 'Note' }, description: { ar: 'إذا أردت استخدام عمل يخص شخصًا آخر، فيجب طلب الإذن، والإشارة إلى صاحب الحق.', en: 'To use someone else work, ask permission and credit the rights holder.' } },
      ],
    },
    {
      heading: { ar: 'أعمال تشملها حقوق النشر وأعمال لا تشملها', en: 'Covered and uncovered works' },
      layout: 'compare',
      items: [
        { title: { ar: 'تشملها', en: 'Covered' }, description: { ar: 'الألعاب، البرامج والمواقع الإلكترونية، الأفلام، الموسيقى، الصور، الكتب.', en: 'Games, software and websites, films, music, pictures, books.' } },
        { title: { ar: 'لا تشملها', en: 'Not covered' }, description: { ar: 'أعمال مضى على وفاة صاحبها 50 عامًا في مصر، المستندات الرسمية، الحقائق والاكتشافات، المواد الموجودة في الملكية العامة.', en: 'Works whose owner died 50 years ago in Egypt, official documents, facts and discoveries, public-domain material.' } },
      ],
    },
    {
      heading: { ar: 'قواعد استخدام المحتوى المحمي بحقوق النشر', en: 'Rules for using protected content' },
      layout: 'steps',
      items: [
        { title: { ar: 'أولًا: المحتوى المكتوب', en: 'First: written content' }, description: { ar: 'قانون النشر يحمي المحتوى المطبوع والرقمي على حدٍّ سواء؛ يمكنك استخدام جزء صغير فقط، عن طريق الاقتباس المباشر أو إعادة الصياغة؛ وأي جزء تستخدمه يجب أن تنسبه إلى المؤلف.', en: 'The law protects printed and digital content alike; use only a small part, by direct quotation or paraphrasing, and attribute it to the author.' } },
        { title: { ar: 'ثانيًا: الصور', en: 'Second: pictures' }, description: { ar: 'يجب عند استخدام الصور ذكر: العنوان، اسم المنشئ، الرابط، نوع حقوق الطبع والنشر.', en: 'State the title, the creator, the link and the type of copyright.' } },
        { title: { ar: 'بدائل', en: 'Alternatives' }, description: { ar: 'إذا لم ترغب في التعامل مع كل هذه الأمور المتعلقة بحقوق النشر يمكنك استخدام: مصادر الملكية العامة، المحتوى ضمن المشاع الإبداعي.', en: 'You can use public-domain sources or Creative Commons content.' } },
        { title: { ar: 'رخصة المشاع الإبداعي (Creative Commons)', en: 'Creative Commons licence' }, description: { ar: 'رخصة تسمح باستخدام بعض الأعمال مجانًا؛ يعطيها صاحب العمل الإبداعي كإذن بإعادة استخدام أعماله.', en: 'A licence allowing some works to be used free, given by the creator as permission to reuse.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'حقوق النشر', en: 'Copyright' }, def: { ar: 'حقوق تحمي أعمال المبدعين وتمنع نسخها دون إذن، ورمزها ©.', en: 'Rights protecting creators works from copying without permission; symbol ©.' } },
    { term: { ar: 'الاقتباس المباشر', en: 'Direct quotation' }, def: { ar: 'استخدام جزء من النص كما هو مع نسبته للمؤلف.', en: 'Using part of the text as it is, credited to the author.' } },
    { term: { ar: 'إعادة الصياغة', en: 'Paraphrasing' }, def: { ar: 'استخدام جزء صغير من النص بأسلوبك مع نسبة الفكرة للمؤلف.', en: 'Using a small part in your own words, crediting the author.' } },
    { term: { ar: 'الملكية العامة', en: 'Public domain' }, def: { ar: 'أعمال لا تخضع لحقوق النشر ويمكن استخدامها.', en: 'Works not subject to copyright that may be used.' } },
    { term: { ar: 'المشاع الإبداعي (Creative Commons)', en: 'Creative Commons' }, def: { ar: 'رخصة تسمح باستخدام بعض الأعمال مجانًا.', en: 'A licence allowing some works to be used free.' } },
  ],
  examples: [
    { text: { ar: 'استخدام صورة عليها © مع ذكر اسمها وصاحبها ورابطها.', en: 'Using a picture marked © while stating its title, owner and link.' }, enriched: true },
    { text: { ar: 'استخدام صورة من المشاع الإبداعي مع ذكر الرخصة.', en: 'Using a Creative Commons picture and stating the licence.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'حقوق النشر', en: 'Copyright' },
    branches: [
      {
        title: { ar: 'ما تشمله', en: 'Covered' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'كتب وصور', en: 'Books and pictures' }, info: { ar: 'محمية.', en: 'Protected.' } },
          { label: { ar: 'أفلام وموسيقى', en: 'Films and music' }, info: { ar: 'محمية.', en: 'Protected.' } },
          { label: { ar: 'ألعاب وبرامج', en: 'Games and software' }, info: { ar: 'محمية.', en: 'Protected.' } },
        ],
      },
      {
        title: { ar: 'ما لا تشمله', en: 'Not covered' },
        color: '#22c55e',
        children: [
          { label: { ar: 'مضى 50 عامًا', en: '50 years passed' }, info: { ar: 'على وفاة المؤلف في مصر.', en: 'Since the author died in Egypt.' } },
          { label: { ar: 'مستندات رسمية', en: 'Official documents' }, info: { ar: 'غير محمية.', en: 'Not protected.' } },
          { label: { ar: 'حقائق واكتشافات', en: 'Facts and discoveries' }, info: { ar: 'غير محمية.', en: 'Not protected.' } },
        ],
      },
      {
        title: { ar: 'الاستخدام الصحيح', en: 'Correct use' },
        color: '#e3a018',
        children: [
          { label: { ar: 'طلب الإذن', en: 'Ask permission' }, info: { ar: 'من صاحب الحق.', en: 'From the owner.' } },
          { label: { ar: 'نسبة العمل', en: 'Credit the work' }, info: { ar: 'اسم المؤلف.', en: 'The author name.' } },
          { label: { ar: 'بيانات الصورة', en: 'Picture details' }, info: { ar: 'العنوان والمنشئ والرابط.', en: 'Title, creator, link.' } },
          { label: { ar: 'المشاع الإبداعي', en: 'Creative Commons' }, info: { ar: 'استخدام مجاني مرخّص.', en: 'Licensed free use.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'ethicsSorter',
  quiz: [
    { type: 'tf', q: { ar: 'يرمز لحقوق النشر بالرمز M وحوله دائرة.', en: 'Copyright is symbolised by the letter M in a circle.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الرمز هو ©.', en: 'False: the symbol is ©.' } },
    { type: 'tf', q: { ar: 'الحقائق والاكتشافات من العناصر التي تشملها حقوق النشر.', en: 'Facts and discoveries are covered by copyright.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الحقائق والاكتشافات لا تشملها.', en: 'False: they are not covered.' } },
    { type: 'tf', q: { ar: 'قانون النشر يحمي المحتوى المطبوع والرقمي على حدٍّ سواء.', en: 'Copyright law protects printed and digital content alike.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: الحماية تشمل الاثنين.', en: 'True: both are protected.' } },
    { type: 'tf', q: { ar: 'عند استخدام الصور المشمولة بحقوق النشر لا يجب ذكر رابط النسخة الأصلية من الصورة.', en: 'When using copyright-protected pictures you need not state the original link.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب ذكر الرابط.', en: 'False: the link must be stated.' } },
    { type: 'tf', q: { ar: 'المشاع الإبداعي هو أن يعطي صاحب العمل الإبداعي الإذن بإعادة استخدام عمله في أي وقت.', en: 'Creative Commons is the creator giving permission to reuse the work.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: إذن بإعادة الاستخدام.', en: 'True: permission to reuse.' } },
    { type: 'mcq', q: { ar: 'الملكية العامة والمشاع الإبداعي ........', en: 'Public domain and Creative Commons ........' }, opts: [{ ar: 'تحمل رمز حقوق النشر', en: 'carry the copyright symbol' }, { ar: 'لا تُستخدم دون إذن مالكها', en: 'cannot be used without permission' }, { ar: 'لا تخضع لحقوق النشر', en: 'are not subject to copyright' }, { ar: 'تخضع لحقوق النشر', en: 'are subject to copyright' }], ans: 2, exp: { ar: 'لا تخضع لحقوق النشر.', en: 'They are not subject to copyright.' } },
    { type: 'mcq', q: { ar: 'جميع الأعمال التالية لا تغطيها حقوق النشر ما عدا ........', en: 'All these are not covered by copyright except ........' }, opts: [{ ar: 'أعمال الملكية العامة', en: 'public-domain works' }, { ar: 'الأعمال الحاصلة على رمز حقوق النشر', en: 'works carrying the copyright symbol' }, { ar: 'أعمال مرّ على وفاة صاحبها 50 عامًا', en: 'works whose owner died 50 years ago' }, { ar: 'الوقائع والحقائق', en: 'facts and events' }], ans: 1, exp: { ar: 'الأعمال التي تحمل رمز الحقوق محمية.', en: 'Works with the symbol are protected.' } },
    { type: 'mcq', q: { ar: 'أي مما يلي يمثل الرمز الدولي لحقوق النشر؟', en: 'Which is the international copyright symbol?' }, opts: [{ ar: '©', en: '©' }, { ar: '#', en: '#' }, { ar: '&', en: '&' }, { ar: '$', en: '$' }], ans: 0, exp: { ar: 'الرمز هو ©.', en: 'The symbol is ©.' } },
    { type: 'mcq', q: { ar: 'تحمي حقوق الطبع والنشر ........', en: 'Copyright protects ........' }, opts: [{ ar: 'الأجهزة', en: 'devices' }, { ar: 'أعمال المبدعين', en: 'creators works' }, { ar: 'الإنترنت', en: 'the internet' }, { ar: 'الشبكات', en: 'networks' }], ans: 1, exp: { ar: 'تحمي أعمال المبدعين والمؤلفين.', en: 'It protects creators and authors works.' } },
    { type: 'mcq', q: { ar: 'عند استخدام عمل لشخص آخر يجب ........', en: 'When using someone else work you must ........' }, opts: [{ ar: 'نسخ العمل', en: 'copy the work' }, { ar: 'تجاهل المؤلف', en: 'ignore the author' }, { ar: 'طلب الإذن منه', en: 'ask their permission' }, { ar: 'حذف العمل', en: 'delete the work' }], ans: 2, exp: { ar: 'يجب طلب الإذن والإشارة لصاحب الحق.', en: 'Ask permission and credit the owner.' } },
    { type: 'mcq', q: { ar: 'الملكية العامة تعني أن المحتوى ........', en: 'Public domain means the content ........' }, opts: [{ ar: 'محمي', en: 'is protected' }, { ar: 'يمكن استخدامه', en: 'can be used' }, { ar: 'خاص', en: 'is private' }, { ar: 'مدفوع', en: 'is paid' }], ans: 1, exp: { ar: 'يمكن استخدامه لأنه غير محمي.', en: 'It can be used because it is unprotected.' } },
    { type: 'mcq', q: { ar: 'يمكن استخدام الأعمال التي مر عليها ........ سنة دون أخذ إذن المؤلف.', en: 'Works can be used without permission after ........ years.' }, opts: [{ ar: '20', en: '20' }, { ar: '30', en: '30' }, { ar: '40', en: '40' }, { ar: '50', en: '50' }], ans: 3, exp: { ar: '50 عامًا في مصر.', en: '50 years in Egypt.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'يمكن استخدام أي محتوى بدون إذن صاحبه.', en: 'Any content can be used without its owner permission.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب طلب الإذن.', en: 'False: permission is required.' }, frequency: 2, source: { ar: 'اختر نفسك — حقوق النشر', en: 'Test Yourself — Copyright' } },
    { type: 'tf', q: { ar: 'الحقائق تخضع لحقوق الطبع والنشر.', en: 'Facts are subject to copyright.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: الحقائق لا تخضع لها.', en: 'False: facts are not covered.' }, frequency: 2, source: { ar: 'اختر نفسك — حقوق النشر', en: 'Test Yourself — Copyright' } },
    { type: 'tf', q: { ar: 'الرمز © يدل على أن العمل الإبداعي له رخصة مشاع إبداعي.', en: 'The © symbol means the work has a Creative Commons licence.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: © يدل على حقوق النشر.', en: 'False: © means copyright.' }, frequency: 2, source: { ar: 'اختر نفسك — حقوق النشر', en: 'Test Yourself — Copyright' } },
  ],
};

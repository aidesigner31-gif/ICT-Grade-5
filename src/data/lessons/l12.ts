import { Lesson } from '../../types/academy';

export const LESSON_12: Lesson = {
  id: 11,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Security and Safety Precautions' },
  num: 6,
  title: { ar: 'توثيق المعلومات', en: 'Documenting Information' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'عندما تُجري بحثًا وقد عثرت على معلومات رائعة تريد استخدامها في ورقتك البحثية، كيف توثّقها بشكل صحيح؟',
    en: 'When you research and find great information you want to use in your paper, how do you document it correctly?',
  },
  objectives: [
    { ar: 'يشرح كيفية تدوين الملاحظات وإعادة صياغة المحتوى المتاح عبر الإنترنت.', en: 'Explain how to take notes and paraphrase online content.' },
    { ar: 'يحدد أسباب الاقتباس من المحتوى المتاح عبر الإنترنت وكيفية تنفيذ ذلك.', en: 'Identify why and how to quote online content.' },
    { ar: 'يوضح كيفية الاستشهاد بالمصادر المتاحة عبر الإنترنت.', en: 'Explain how to cite online sources.' },
  ],
  summary: {
    ar: 'توثيق المعلومات يعني تسجيل مصادرك بدقة عند استخدام محتوى من الإنترنت. وخطواته ثلاث: أولًا كتابة الملاحظات بكلماتك الخاصة، واجعلها تتضمن اسم المؤلف، وعنوان الموقع الإلكتروني (URL) الذي تستخدمه، وإذا نسخت أي كلمات حرفيًا فتأكد من وضعها بين علامتي «اقتباس». ثانيًا صياغة الأفكار: أعد صياغة أفكار المؤلف بكلماتك الخاصة، ويمكن تغيير المفردات وبنية الجملة وترتيب الجمل، لكن تأكد من أنك ما زلت تحترم العمل الأصلي، وإذا أردت استخدام اقتباس مباشر من النص فاستخدم علامات «الاقتباس»، واشرح دائمًا مصدر الاقتباسات وسبب تضمينها. ثالثًا اذكر مصادرك: يجب ذكر المصادر في نهاية التقرير، ووضع قائمة المراجع في صفحة «الأعمال المقتبس منها». وطريقة ذكر المصادر من موقع ما: ترتيب المصادر أبجديًا بحسب اسم عائلة المؤلف، أو العنوان إذا لم يكن هناك مؤلف ضمن المصدر؛ ثم ذكر التاريخ وعنوان الموقع الإلكتروني؛ وإذا كان هناك رابط دائم (Permalink) فاستخدمه بدلًا من عنوان الموقع. أما طريقة ذكر المصدر لمقاطع فيديو «يوتيوب»: ذكر اسم القائم بالتحميل (اسم من رفع الفيديو)، وذكر تاريخ النشر وعنوان الفيديو، وذكر اسم الموقع والرابط لتوثيق المصدر.',
    en: 'Documenting information means recording your sources accurately when you use content from the internet. It has three steps. First, take notes in your own words, including the author name and the website address (URL) you used, and put any words you copied exactly between quotation marks. Second, shape the ideas: paraphrase the author ideas in your own words, changing vocabulary, sentence structure and order, while still respecting the original work; use quotation marks for any direct quotation, and always explain where quotations come from and why you included them. Third, name your sources: sources must be listed at the end of the report, with the reference list on the "Works Cited" page. To cite a website: arrange sources alphabetically by the author family name, or by the title if the source has no author; give the date and the website address; and if there is a permanent link (Permalink), use it instead of the site address. To cite a YouTube video: give the uploader name (who uploaded the video), the publication date and the video title, and the site name and link.',
  },
  detailedSections: [
    {
      heading: { ar: 'خطوات توثيق المعلومات', en: 'Steps of documenting information' },
      layout: 'steps',
      items: [
        { title: { ar: 'أولًا: كتابة الملاحظات', en: 'First: taking notes' }, description: { ar: 'اكتب الملاحظات بكلماتك الخاصة، واجعلها تتضمن: اسم المؤلف، وعنوان الموقع الإلكتروني (URL) الذي تستخدمه؛ وإذا نسخت أي كلمات حرفيًا فتأكد من وضعها بين علامتي «اقتباس».', en: 'Write notes in your own words including the author name and the site URL; put any words copied exactly between quotation marks.' } },
        { title: { ar: 'ثانيًا: صياغة الأفكار', en: 'Second: shaping ideas' }, description: { ar: 'أعد صياغة أفكار المؤلف بكلماتك الخاصة؛ يمكن تغيير المفردات وبنية الجملة وترتيب الجمل، لكن تأكد من أنك ما زلت تحترم العمل الأصلي؛ وإذا أردت استخدام اقتباس مباشر من النص فاستخدم علامات «الاقتباس»؛ واشرح دائمًا مصدر الاقتباسات وسبب تضمينها.', en: 'Paraphrase in your own words, changing vocabulary, sentence structure and order while respecting the original; use quotation marks for direct quotations; always explain where quotations come from and why.' } },
        { title: { ar: 'ثالثًا: اذكر مصادرك', en: 'Third: name your sources' }, description: { ar: 'يجب ذكر المصادر في نهاية التقرير، ويجب وضع قائمة المراجع في صفحة «الأعمال المقتبس منها».', en: 'List sources at the end of the report, with the reference list on the "Works Cited" page.' } },
      ],
    },
    {
      heading: { ar: 'طريقة ذكر المصادر من موقع ما', en: 'Citing a website' },
      layout: 'list',
      items: [
        { title: { ar: 'الترتيب', en: 'Order' }, description: { ar: 'ترتيب المصادر أبجديًا بحسب: اسم عائلة المؤلف، أو العنوان إذا لم يكن هناك مؤلف ضمن المصدر.', en: 'Arrange alphabetically by the author family name, or by the title if there is no author.' } },
        { title: { ar: 'البيانات', en: 'Details' }, description: { ar: 'ذكر التاريخ، وعنوان الموقع الإلكتروني.', en: 'Give the date and the website address.' } },
        { title: { ar: 'ملاحظة', en: 'Note' }, description: { ar: 'إذا كان هناك رابط دائم (Permalink) فاستخدمه بدلًا من عنوان الموقع.', en: 'If there is a permanent link (Permalink), use it instead of the site address.' } },
      ],
    },
    {
      heading: { ar: 'طريقة ذكر المصدر لمقاطع فيديو «يوتيوب»', en: 'Citing a YouTube video' },
      layout: 'steps',
      items: [
        { title: { ar: 'أولًا', en: 'First' }, description: { ar: 'ذكر اسم القائم بالتحميل (اسم من رفع الفيديو).', en: 'Give the uploader name (who uploaded the video).' } },
        { title: { ar: 'ثانيًا', en: 'Second' }, description: { ar: 'ذكر تاريخ النشر، وعنوان الفيديو.', en: 'Give the publication date and the video title.' } },
        { title: { ar: 'ثالثًا', en: 'Third' }, description: { ar: 'ذكر اسم الموقع، والرابط لتوثيق المصدر.', en: 'Give the site name and the link.' } },
      ],
    },
    {
      heading: { ar: 'تطبيق عملي', en: 'Practical task' },
      layout: 'list',
      items: [
        { title: { ar: 'خطوات النشاط', en: 'Activity steps' }, description: { ar: 'إجراء بحث على شبكة الإنترنت؛ الاطلاع على الكتب في مكتبة المدرسة أو عبر شبكة الإنترنت ثم توثيق ما توصلت إليه؛ إعداد ألبوم صور من شبكة الإنترنت أو التقاط صور بالكاميرا من الكتب والمجلات بمساعدة المعلم أو أمين المكتبة.', en: 'Do a search online; read books in the school library or online and document what you find; build a picture album from the internet or photograph books and magazines with your teacher or librarian help.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'توثيق المعلومات', en: 'Documenting information' }, def: { ar: 'تسجيل مصادر المعلومات التي استخدمتها بدقة في بحثك.', en: 'Recording the sources you used accurately in your research.' } },
    { term: { ar: 'إعادة الصياغة', en: 'Paraphrasing' }, def: { ar: 'كتابة أفكار المؤلف بكلماتك الخاصة مع الحفاظ على المعنى واحترام العمل الأصلي.', en: 'Writing the author ideas in your own words while keeping the meaning and respecting the original.' } },
    { term: { ar: 'علامات الاقتباس', en: 'Quotation marks' }, def: { ar: 'علامتان تُستخدمان عند نسخ أي كلمات حرفيًا.', en: 'Marks used when copying any words exactly.' } },
    { term: { ar: 'قائمة الأعمال المقتبس منها', en: 'Works Cited list' }, def: { ar: 'صفحة تُوضع فيها قائمة المراجع في نهاية التقرير البحثي.', en: 'The page holding the reference list at the end of a research report.' } },
    { term: { ar: 'الرابط الدائم (Permalink)', en: 'Permalink' }, def: { ar: 'رابط ثابت يُستخدم بدلًا من عنوان الموقع.', en: 'A permanent link used instead of the site address.' } },
  ],
  examples: [
    { text: { ar: 'توثيق موقع: اسم عائلة المؤلف، التاريخ، عنوان الموقع.', en: 'Citing a website: author family name, date, site address.' }, enriched: true },
    { text: { ar: 'توثيق فيديو يوتيوب: اسم من رفع الفيديو بمثابة المؤلف.', en: 'Citing a YouTube video: the uploader counts as the author.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'توثيق المعلومات', en: 'Documenting Information' },
    branches: [
      {
        title: { ar: 'كتابة الملاحظات', en: 'Taking notes' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'اسم المؤلف', en: 'Author name' }, info: { ar: 'ضمن الملاحظات.', en: 'In the notes.' } },
          { label: { ar: 'عنوان الموقع (URL)', en: 'Site URL' }, info: { ar: 'المصدر الذي تستخدمه.', en: 'The source used.' } },
          { label: { ar: 'علامات الاقتباس', en: 'Quotation marks' }, info: { ar: 'للنسخ الحرفي.', en: 'For exact copying.' } },
        ],
      },
      {
        title: { ar: 'صياغة الأفكار', en: 'Shaping ideas' },
        color: '#22c55e',
        children: [
          { label: { ar: 'إعادة الصياغة', en: 'Paraphrase' }, info: { ar: 'بكلماتك الخاصة.', en: 'In your own words.' } },
          { label: { ar: 'احترام العمل', en: 'Respect the work' }, info: { ar: 'المعنى يبقى كما هو.', en: 'Keep the meaning.' } },
          { label: { ar: 'سبب الاقتباس', en: 'Why quoted' }, info: { ar: 'اشرح دائمًا.', en: 'Always explain.' } },
        ],
      },
      {
        title: { ar: 'ذكر المصادر', en: 'Naming sources' },
        color: '#e3a018',
        children: [
          { label: { ar: 'نهاية التقرير', en: 'End of report' }, info: { ar: 'تُذكر المصادر.', en: 'Sources are listed.' } },
          { label: { ar: 'ترتيب أبجدي', en: 'Alphabetical' }, info: { ar: 'حسب اسم العائلة.', en: 'By family name.' } },
          { label: { ar: 'الرابط الدائم', en: 'Permalink' }, info: { ar: 'بدل عنوان الموقع.', en: 'Instead of the address.' } },
        ],
      },
    ],
  },
  modelType: 'search',
  activityType: 'reportBuilder',
  quiz: [
    { type: 'tf', q: { ar: 'عندما تقتبس قولًا ما يجب تحديد مصدره وسبب استخدامه.', en: 'When you quote something you must state its source and why you used it.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: المصدر والسبب مطلوبان.', en: 'True: source and reason are required.' } },
    { type: 'tf', q: { ar: 'عندما يكون المصدر من اليوتيوب يكون من قام برفع الفيديو بمثابة المؤلف.', en: 'For a YouTube source, the uploader counts as the author.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: اسم من رفع الفيديو.', en: 'True: the uploader name.' } },
    { type: 'tf', q: { ar: 'إعادة صياغة النص هي استخدام أسلوبك الخاص لشرح فكرة الكاتب أو المؤلف.', en: 'Paraphrasing is explaining the author idea in your own style.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: تعريف إعادة الصياغة.', en: 'True: that is paraphrasing.' } },
    { type: 'tf', q: { ar: 'في بداية التقرير البحثي يتم إدراج المصادر في صفحة قائمة الأعمال المقتبس منها.', en: 'Sources are listed at the start of the report on the Works Cited page.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: في نهاية التقرير.', en: 'False: at the end.' } },
    { type: 'tf', q: { ar: 'تغيير بعض المفردات وترتيب الأفكار وبناء الجمل يعتبر إعادة صياغة للنص.', en: 'Changing some vocabulary, idea order and sentence building counts as paraphrasing.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: من خطوات إعادة الصياغة.', en: 'True: part of paraphrasing.' } },
    { type: 'tf', q: { ar: 'المصادر المتاحة عبر الإنترنت تستخدم رابطًا ثابتًا للموقع المقتبس منه.', en: 'Online sources use a permanent link to the site quoted from.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: الرابط الدائم (Permalink).', en: 'True: the Permalink.' } },
    { type: 'tf', q: { ar: 'تجاهل ذكر أسماء المؤلفين ضروري عند إعادة صياغة أعمالهم.', en: 'Ignoring author names is necessary when paraphrasing their work.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يجب ذكر المؤلف.', en: 'False: the author must be named.' } },
    { type: 'tf', q: { ar: 'يُستخدم عنوان الموقع إذا لم يكن هناك مؤلف عند ذكر المصادر.', en: 'The site title is used when a source has no author.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: العنوان بدل المؤلف.', en: 'True: the title replaces the author.' } },
    { type: 'tf', q: { ar: 'الاقتباس المباشر لا يحتاج علامات اقتباس.', en: 'A direct quotation needs no quotation marks.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يحتاج علامات الاقتباس.', en: 'False: it needs them.' } },
    { type: 'tf', q: { ar: 'لا يجوز استخدام أكثر من مصدر في البحث.', en: 'Using more than one source in research is not allowed.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: يُفضل استخدام مصادر متعددة.', en: 'False: multiple sources are better.' } },
    { type: 'tf', q: { ar: 'يُفضل ترتيب المراجع عشوائيًا وبدون نظام.', en: 'References are best arranged randomly.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: تُرتب أبجديًا.', en: 'False: alphabetically.' } },
    { type: 'tf', q: { ar: 'قائمة المراجع توضع في نهاية البحث.', en: 'The reference list goes at the end of the research.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: في نهاية التقرير.', en: 'True: at the end.' } },
    { type: 'mcq', q: { ar: 'تُدرج المصادر في صفحة «........» بنهاية التقرير البحثي.', en: 'Sources are listed on the "........" page at the end of the report.' }, opts: [{ ar: 'الغلاف الخارجي', en: 'outside cover' }, { ar: 'قائمة الأعمال المقتبس منها', en: 'Works Cited' }, { ar: 'الغلاف الداخلي', en: 'inside cover' }, { ar: 'الفهرس', en: 'index' }], ans: 1, exp: { ar: 'صفحة الأعمال المقتبس منها.', en: 'The Works Cited page.' } },
    { type: 'mcq', q: { ar: 'عند توثيق مصدر البحث المقتبس من اليوتيوب نستخدم ........ بمثابة المؤلف.', en: 'When citing a YouTube source we treat ........ as the author.' }, opts: [{ ar: 'اسم من رفع الفيديو', en: 'the uploader name' }, { ar: 'اسم مالك اليوتيوب', en: 'the YouTube owner' }, { ar: 'اسم من شاهد الفيديو', en: 'a viewer name' }, { ar: 'اسم من حذف الفيديو', en: 'the person who deleted it' }], ans: 0, exp: { ar: 'اسم من رفع الفيديو.', en: 'The uploader name.' } },
    { type: 'mcq', q: { ar: 'عند نسخ النص حرفيًا نستخدم ........', en: 'When copying text exactly we use ........' }, opts: [{ ar: 'الأقواس العادية', en: 'ordinary brackets' }, { ar: 'علامات الاقتباس', en: 'quotation marks' }, { ar: 'الفاصلة', en: 'a comma' }, { ar: 'الأقواس المربعة', en: 'square brackets' }], ans: 1, exp: { ar: 'علامات الاقتباس.', en: 'Quotation marks.' } },
    { type: 'mcq', q: { ar: 'يطلق على تغيير النص وجعله مكتوبًا بأسلوبك ........', en: 'Rewriting text in your own style is called ........' }, opts: [{ ar: 'نسخ النص', en: 'copying' }, { ar: 'ذكر المصادر', en: 'citing sources' }, { ar: 'حذف النص', en: 'deleting text' }, { ar: 'إعادة الصياغة', en: 'paraphrasing' }], ans: 3, exp: { ar: 'إعادة الصياغة.', en: 'Paraphrasing.' } },
    { type: 'mcq', q: { ar: 'يُستخدم ........ بدلًا من عنوان الموقع الذي تم الاقتباس منه.', en: '........ is used instead of the site address quoted from.' }, opts: [{ ar: 'الرابط الثابت', en: 'the permalink' }, { ar: 'محرك البحث', en: 'a search engine' }, { ar: 'الرابط الاحتيالي', en: 'a fraudulent link' }, { ar: 'الكلمات المفتاحية', en: 'keywords' }], ans: 0, exp: { ar: 'الرابط الثابت (Permalink).', en: 'The permalink.' } },
    { type: 'mcq', q: { ar: 'توضع المراجع في ........ التقرير.', en: 'References go at the ........ of the report.' }, opts: [{ ar: 'بداية', en: 'start' }, { ar: 'منتصف', en: 'middle' }, { ar: 'نهاية', en: 'end' }, { ar: 'غلاف', en: 'cover' }], ans: 2, exp: { ar: 'في نهاية التقرير.', en: 'At the end.' } },
    { type: 'mcq', q: { ar: 'ترتيب المراجع يكون ........', en: 'References are ordered ........' }, opts: [{ ar: 'عشوائيًا', en: 'randomly' }, { ar: 'بحسب الحجم', en: 'by size' }, { ar: 'أبجديًا', en: 'alphabetically' }, { ar: 'بتاريخ الإصدار', en: 'by issue date' }], ans: 2, exp: { ar: 'ترتيب أبجدي.', en: 'Alphabetically.' } },
    { type: 'mcq', q: { ar: 'أحد عناصر توثيق المصدر ........', en: 'One element of citing a source is ........' }, opts: [{ ar: 'تاريخ النشر', en: 'the publication date' }, { ar: 'لون الصفحة', en: 'the page colour' }, { ar: 'نوع الخط', en: 'the font type' }, { ar: 'حجم الورق', en: 'the paper size' }], ans: 0, exp: { ar: 'تاريخ النشر عنصر أساسي.', en: 'The publication date is essential.' } },
  ],
  frequentQuestions: [
    { type: 'tf', q: { ar: 'عند استخدام معلومات من الإنترنت يجب توثيق المصدر.', en: 'When using online information the source must be documented.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: التوثيق ضروري.', en: 'True: documenting is required.' }, frequency: 3, source: { ar: 'اختر نفسك — توثيق المعلومات', en: 'Test Yourself — Documenting Information' } },
    { type: 'tf', q: { ar: 'إعادة الصياغة تعني تغيير الكلمات مع الحفاظ على المعنى.', en: 'Paraphrasing means changing the words while keeping the meaning.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 0, exp: { ar: 'صح: مع احترام العمل الأصلي.', en: 'True: while respecting the original.' }, frequency: 2, source: { ar: 'اختر نفسك — توثيق المعلومات', en: 'Test Yourself — Documenting Information' } },
    { type: 'tf', q: { ar: 'لا حاجة لذكر تاريخ النشر في المراجع.', en: 'There is no need to give the publication date in references.' }, opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }], ans: 1, exp: { ar: 'خطأ: التاريخ يُذكر.', en: 'False: the date is given.' }, frequency: 2, source: { ar: 'اختر نفسك — توثيق المعلومات', en: 'Test Yourself — Documenting Information' } },
  ],
};

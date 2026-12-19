import { ExamPaper, GlossaryItem } from '../types/academy';
import { UNIT1_PAPERS } from './examPapersUnit1';
import { UNIT2_PAPERS } from './examPapersUnit2';
import { GOVERNORATE_PAPERS } from './examPapersGov';
import { NOVEMBER_PAPERS } from './examPapersNov';

// Glossary transcribed from «أهم المفاهيم والمصطلحات» — student book pp. 92-93
export const GLOSSARY_ITEMS: GlossaryItem[] = [
  { unit: 1, term: { ar: 'الموجّه (Router)', en: 'Router' }, def: { ar: 'يُستخدم لتوصيل عدة أجهزة بالإنترنت عبر الواي فاي أو الإيثرنت.', en: 'Used to connect several devices to the Internet over Wi-Fi or Ethernet.' } },
  { unit: 1, term: { ar: 'كابل ومنفذ الإيثرنت', en: 'Ethernet Cable and Port' }, def: { ar: 'يربطان الحاسب الآلي بالموجّه (Router).', en: 'They connect the computer to the router.' } },
  { unit: 1, term: { ar: 'كابل HDMI', en: 'HDMI Cable' }, def: { ar: 'يُستخدم لنقل الصوت والفيديو بين الأجهزة.', en: 'Used to carry sound and video between devices.' } },
  { unit: 1, term: { ar: 'بت (bit)', en: 'Bit' }, def: { ar: 'أصغر وحدة بيانات.', en: 'The smallest unit of data.' } },
  { unit: 1, term: { ar: 'بايت (byte)', en: 'Byte' }, def: { ar: 'يُمثل حرفًا واحدًا في نظام الكمبيوتر.', en: 'Represents one character in the computer system.' } },
  { unit: 1, term: { ar: 'ميجابت في الثانية (Mbps)', en: 'Megabits per Second (Mbps)' }, def: { ar: 'وحدة قياس تُستخدم لقياس سرعة الشبكة أو الاتصال بشبكة الإنترنت.', en: 'A unit used to measure network speed or the speed of an Internet connection.' } },
  { unit: 1, term: { ar: 'هرتز (Hz)', en: 'Hertz (Hz)' }, def: { ar: 'وحدة لقياس عدد الدورات التي يقوم بها المعالج في الثانية.', en: 'A unit that measures how many cycles the processor performs in one second.' } },
  { unit: 1, term: { ar: 'الشبكة', en: 'Network' }, def: { ar: 'هي مجموعة من الأشخاص أو الأجهزة المتصلة بهدف مشترك.', en: 'A group of people or devices connected for a shared purpose.' } },
  { unit: 1, term: { ar: 'الشبكة المحلية (LAN)', en: 'Local Area Network (LAN)' }, def: { ar: 'تربط أجهزة الحاسب الآلي داخل منزل أو مكتب صغير، ويمكنها ربط الطابعات وأجهزة التوجيه.', en: 'Connects computers inside a home or a small office, and can connect printers and routing devices.' } },
  { unit: 1, term: { ar: 'شبكة الإنترنت (Internet)', en: 'The Internet' }, def: { ar: 'شبكة عالمية تربط أجهزة الحاسب الآلي في مختلف أنحاء العالم، ويمكن الوصول إليها باستخدام بوابة (Gateway) مثل جهاز التوجيه.', en: 'A worldwide network that connects computers all over the world; it can be reached through a gateway such as a router.' } },
  { unit: 1, term: { ar: 'الشبكة العالمية (WWW)', en: 'World Wide Web (WWW)' }, def: { ar: 'إحدى الشبكات المفتوحة، وهي جزء من شبكة الإنترنت.', en: 'One of the open networks, and a part of the Internet.' } },
  { unit: 1, term: { ar: 'شبكة الإنترانت (Intranet)', en: 'Intranet' }, def: { ar: 'إحدى الشبكات المغلقة، وتُعتبر مكانًا آمنًا لمشاركة المعلومات مع أشخاص نعرفهم.', en: 'One of the closed networks; it is a safe place to share information with people we know.' } },
  { unit: 1, term: { ar: 'أنظمة التواصل الذكية', en: 'Smart Communication Systems' }, def: { ar: 'أنظمة تستخدم شبكات الحاسب الآلي في إرسال رسائل نصية والتسوق عبر الإنترنت ومشاركة الدروس ورفع أو تحميل مقاطع فيديو.', en: 'Systems that use computer networks to send text messages, shop online, share lessons and upload or download videos.' } },
  { unit: 1, term: { ar: 'إنترنت الأشياء (IoT)', en: 'Internet of Things (IoT)' }, def: { ar: 'تقنية تربط الأجهزة الرقمية بالإنترنت من خلال الواي فاي.', en: 'A technology that connects digital devices to the Internet through Wi-Fi.' } },
  { unit: 1, term: { ar: 'قارئات الشاشة', en: 'Screen Readers' }, def: { ar: 'تُساعد ضعاف البصر على القيام بكل ما يحتاجونه من أبحاث.', en: 'They help people with weak vision carry out any research they need.' } },
  { unit: 1, term: { ar: 'ملحقات الأجهزة الإلكترونية', en: 'Electronic Device Accessories' }, def: { ar: 'أجهزة يتم توصيلها بالحاسب الآلي لتساعدنا على إنجاز المهام، وتُستخدم لإدخال البيانات.', en: 'Devices connected to the computer to help us finish tasks; they are used to enter data.' } },
  { unit: 1, term: { ar: 'وحدات الإدخال', en: 'Input Devices' }, def: { ar: 'أحد أمثلة الأجهزة الملحقة، ومن أمثلتها: لوحة المفاتيح، والميكروفون، وكاميرا الويب، والماسح الضوئي.', en: 'One example of accessory devices: keyboard, microphone, webcam and scanner.' } },
  { unit: 1, term: { ar: 'القرص الصلب (Hard Disk Drive)', en: 'Hard Disk Drive' }, def: { ar: 'المكان الرئيسي لحفظ الملفات داخل الحاسب الآلي، ويتميز بمساحة تخزينية كبيرة جدًا.', en: 'The main place for storing files inside the computer; it has a very large storage capacity.' } },
  { unit: 1, term: { ar: 'وحدة تخزين الفلاش (Flash Memory)', en: 'Flash Memory' }, def: { ar: 'جهاز صغير متنقل يمكن توصيله بالحاسب الآلي، يُستخدم لوضع الملفات فيه ونقلها إلى أي جهاز آخر.', en: 'A small portable device that connects to the computer, used to hold files and move them to another device.' } },
  { unit: 1, term: { ar: 'إدارة الملفات', en: 'File Management' }, def: { ar: 'تعني تنظيم الملفات داخل الحاسب الآلي بطريقة يسهل علينا إيجادها، ويساعدنا على ذلك نظام التشغيل مثل ويندوز (Windows).', en: 'Means organising the files inside the computer so they are easy to find, helped by the operating system such as Windows.' } },
  { unit: 1, term: { ar: 'برامج الجداول الحسابية', en: 'Spreadsheet Programs' }, def: { ar: 'أدوات تُستخدم في تنظيم الأرقام والحسابات، وأشهر أمثلتها Excel.', en: 'Tools used to organise numbers and calculations; the most famous example is Excel.' } },
  { unit: 2, term: { ar: 'التصيّد الاحتيالي (Phishing)', en: 'Phishing' }, def: { ar: 'إرسال رسالة عبر البريد الإلكتروني أو رسائل مزيفة تبدو حقيقية، ولكنها ليست كذلك.', en: 'Sending an email or fake messages that look real but are not.' } },
  { unit: 2, term: { ar: 'التصيّد الاحتيالي (Smishing)', en: 'Smishing' }, def: { ar: 'نوع من أنواع التصيّد الاحتيالي يتم بواسطة الرسائل النصية بدلًا من البريد الإلكتروني.', en: 'A type of phishing carried out through text messages instead of email.' } },
  { unit: 2, term: { ar: 'برنامج إدارة كلمات المرور', en: 'Password Manager' }, def: { ar: 'برنامج ينشئ كلمات مرور قوية، وينبّه المستخدم إذا كانت كلمة المرور ضعيفة أو مستخدمة من قِبل شخص آخر أو سُرقت.', en: 'A program that creates strong passwords and warns the user if a password is weak, used by someone else, or stolen.' } },
  { unit: 2, term: { ar: 'المصادقة متعددة العوامل (MFA)', en: 'Multi-Factor Authentication (MFA)' }, def: { ar: 'تقديم طريقتين على الأقل لتعريف المستخدم عن نفسه، وغالبًا ما تجمع بين عامل يعرفه المستخدم وعامل آخر يملكه المستخدم.', en: 'Providing at least two ways for the user to identify themselves, usually combining something the user knows with something the user has.' } },
  { unit: 2, term: { ar: 'حقوق النشر', en: 'Copyright' }, def: { ar: 'حقوق تحمي أعمال المبدعين والمؤلفين وتغطي أنواعًا متعددة من الأعمال، وتمنع الناس من نسخ أو استخدام المحتوى من دون إذن، ورمزها الدولي هو حرف C مع دائرة حوله.', en: 'Rights that protect the work of creators and authors across many kinds of works, and stop people copying or using content without permission; its international symbol is the letter C in a circle.' } },
  { unit: 2, term: { ar: 'رخصة المشاع الإبداعي', en: 'Creative Commons Licence' }, def: { ar: 'رخصة تسمح باستخدام بعض الأعمال مجانًا.', en: 'A licence that allows some works to be used free of charge.' } },
  { unit: 2, term: { ar: 'الحقائق', en: 'Facts' }, def: { ar: 'عبارات يمكن إثبات صحتها أو خطئها، ويمكن للجميع أن يتفقوا عليها.', en: 'Statements whose truth or falsity can be proven, and that everyone can agree on.' } },
  { unit: 2, term: { ar: 'الآراء', en: 'Opinions' }, def: { ar: 'وجهات نظر ومعتقدات شخصية، ويمكن الجدال حولها.', en: 'Personal points of view and beliefs that can be argued about.' } },
  { unit: 2, term: { ar: 'إعادة الصياغة', en: 'Paraphrasing' }, def: { ar: 'تغيير المفردات، وبنية الجملة، وترتيب الجمل لنص كتبه شخص آخر.', en: 'Changing the vocabulary, sentence structure and order of sentences in a text written by someone else.' } },
  { unit: 2, term: { ar: 'الأمن الوقائي', en: 'Proactive Security' }, def: { ar: 'مجموعة من الإجراءات والتدابير الوقائية التي تم اتخاذها مسبقًا لحماية الأفراد والمؤسسات أو الأنظمة من المخاطر الرقمية.', en: 'A set of precautionary measures taken in advance to protect individuals, organisations or systems from digital risks.' } },
];

// Exam papers transcribed from the book's own exam pages:
// Unit 1 workbook exams (pp. 44-48), Unit 2 workbook exams (pp. 86-90),
// and the October / November governorate papers (pp. 94-97).
export const EXAM_PAPERS: ExamPaper[] = [
  ...UNIT1_PAPERS,
  ...UNIT2_PAPERS,
  ...GOVERNORATE_PAPERS,
  ...NOVEMBER_PAPERS,
];

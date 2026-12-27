# GitHub Pages

The curriculum, games, exams, and 3D screens are built for the existing GitHub Pages URL. Pages publishes the root of `main`. The root `index.html` and `pages-assets/` are generated. Edit `src/pages/app-shell.html` to change the HTML shell, or edit the React source under `src/` to change the app.

To update the Pages build, install with `bun install --frozen-lockfile`, run `npm run lint`, and run `node scripts/build-github-pages.mjs` from the project. Commit the updated source, `index.html`, and `pages-assets/` together. The script does not push. `npm run dev` continues to use the source shell and the Express development server rather than the generated Pages index.

The Pages build does not send chat requests. The separate AI tutor needs the Express app in `server.ts`, a server-side `GEMINI_API_KEY`, and access to the tutor model configured in that file. Do not add the key to a client build or commit it. To enable the tutor, host the normal production build and Express app together at a server's root, or explicitly wire the frontend to a separate secured API. Review privacy and abuse protections before offering live chat to students.

## Grade 5 build (this app)

- URL: `https://aidesigner31-gif.github.io/ICT-Grade-5/` (base path `/ICT-Grade-5/`, set in `vite.config.ts` and checked by `scripts/build-github-pages.mjs`). The repository does not exist yet; publishing needs a new `ICT-Grade-5` repo on the same account plus its own deploy key.
- Curriculum source: سلاح التلميذ — تكنولوجيا المعلومات والاتصالات — الصف الخامس الابتدائي (الفصل الدراسي الأول), 12 lessons in 2 units, exam papers from the book's own workbook exams (Unit 1 pp. 44–48, Unit 2 pp. 86–90) and the October governorate exams (pp. 94–95), glossary from pp. 92–93.
- Welcome landing screen (`src/components/WelcomeView.tsx`): full-screen cover with the HR logo, Arabic/English copy, and the «الدخول إلى المنهج» button that reveals the app. It shows on every page load.
- Branding: the app is unbranded. The HR monogram (`public/hr-logo.png`, `public/favicon.ico`) is the app icon and the header logo; it must not be recoloured, cropped or redrawn.
- The root `favicon.ico` and `hr-logo.png` must stay in the repo root for Pages, because the generated `index.html` references them with the `/ICT-Grade-5/` base path.
- No AI tutor: the GitHub Pages build shows the static bilingual note in the footer instead of the tutor widget.
- Footer carries one English line only: `© Hala Radwan. All rights reserved.`

### Repo name and base path

The base path must match the repository name exactly. Build with:

    PAGES_REPO='<repo-name>' node scripts/build-github-pages.mjs

`PAGES_REPO` defaults to `ICT-Grade-5`. If the repository is named with dashes such as `-ICT-Grade-5-`, the base becomes `/-ICT-Grade-5-/` and the bundle must be rebuilt before pushing, otherwise the page loads blank.

## الشرح الصوتي (اسمع الشرح) — الصف الخامس
- زرار «اسمع الشرح» في صفحة الدرس (تحت كارت الدرس): تشغيل/إيقاف، شريط تقدم مع السحب، «من الأول»، وبيكمّل من آخر نقطة وقف عندها الطالب (محفوظة في المتصفح).
- الملفات: `public/audio/lesson-XX.mp3` (mp3 مونو ٦٤ kbps، ٢٤ kHz) → البناء بينسخها لـ `audio/` في جذر النشر، والمسار في الصفحة `/<repo>/audio/...`. مفيش أي خدمة خارجية.
- تسجيل الدروس في `src/data/lessonAudio.ts` (معرّف الدرس → اسم الملف). الدرس اللي مش مسجّل مش بيظهر له زرار.
- الجاهز دلوقتي: الدروس ١–١٢ كلها.

## خلط الأسئلة والاختيارات (shuffle)
- في الاختبارات النهائية والمراجعة النهائية واختبار الدرس: ترتيب الأسئلة + ترتيب الاختيارات بيتغيّر كل محاولة (`src/utils/shuffle.ts`).
- التصحيح ما اتغيّرش: `q.ans` / `item.answer` فاضلين فهرس الاختيار الأصلي في الداتا، والاختيار المعروض بيرجع لفهرسه الأصلي قبل المقارنة.

## الشرح الصوتي بالإنجليزي
- كل درس له ملفين: عربي `audio/lesson-XX.mp3` وإنجليزي `audio/lesson-XX-en.mp3` (mp3 مونو ٦٤ kbps، ٢٤ kHz).
- `src/data/lessonAudio.ts` فيه `LESSON_AUDIO_AR` و`LESSON_AUDIO_EN`، والدالة `lessonAudioSrc(lang, id)` بتختار حسب لغة الواجهة.
- آخر نقطة وقف بتتحفظ منفصلة لكل لغة (`<lessonId>|<lang>` في localStorage).

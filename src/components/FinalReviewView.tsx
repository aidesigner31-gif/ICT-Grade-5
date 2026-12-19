import { useMemo, useState } from 'react';
import { CheckCircle2, FileDown, Printer, XCircle } from 'lucide-react';
import { Language } from '../types/academy';
import { REVIEW_MCQ, REVIEW_TF } from '../data/finalReview';

interface FinalReviewViewProps {
  lang: Language;
  onSfx?: (type: 'ok' | 'bad' | 'click') => void;
}

const LETTERS = ['أ', 'ب', 'ج', 'د'];

const COPY = {
  title: { ar: 'المراجعة النهائية', en: 'Final Review' },
  sub: {
    ar: 'مراجعة الترم الأول — الصف الخامس — تكنولوجيا المعلومات والاتصالات',
    en: 'First-term review — Grade 5 — Information & Communication Technology',
  },
  tabTf: { ar: 'صح / خطأ', en: 'True / False' },
  tabMcq: { ar: 'اختيار من متعدد', en: 'Multiple choice' },
  tfIntro: { ar: 'ضع علامة صح (✔) أمام العبارة الصحيحة وعلامة خطأ (✘) أمام العبارة الخطأ:', en: 'Mark ✔ for the correct statement and ✘ for the wrong one:' },
  mcqIntro: { ar: 'اختر الإجابة الصحيحة مما يلي:', en: 'Choose the correct answer:' },
  true: { ar: 'صح', en: 'True' },
  false: { ar: 'خطأ', en: 'False' },
  correctAnswer: { ar: 'الإجابة الصحيحة', en: 'Correct answer' },
  correct: { ar: 'إجابة صحيحة', en: 'Correct' },
  wrong: { ar: 'إجابة غير صحيحة', en: 'Not correct' },
  answered: { ar: 'تمت الإجابة', en: 'Answered' },
  right: { ar: 'صحيحة', en: 'correct' },
  reset: { ar: 'إعادة المحاولة', en: 'Try again' },
  showAll: { ar: 'إظهار كل الإجابات', en: 'Show all answers' },
  printWith: { ar: 'طباعة مع الإجابات', en: 'Print with answers' },
  printWithout: { ar: 'طباعة بدون إجابات', en: 'Print without answers' },
  printHint: { ar: 'نسختان جاهزتان للطباعة على ورق A4', en: 'Two versions ready for A4 printing' },
};

function t(x: { ar: string; en: string }, lang: Language) {
  return x[lang];
}

function buildPrintable(withAnswers: boolean) {
  const rows: string[] = [];
  rows.push('<h1>المراجعة النهائية</h1>');
  rows.push('<p class="sub">مراجعة الترم الأول — الصف الخامس — تكنولوجيا المعلومات والاتصالات</p>');
  rows.push('<h2>التدريبات ( صح / خطأ )</h2>');
  rows.push('<p class="sub">ضع علامة صح (✔) أمام العبارة الصحيحة وعلامة خطأ (✘) أمام العبارة الخطأ:</p>');
  rows.push('<ul class="tf">');
  for (const item of REVIEW_TF) {
    const mark = withAnswers ? `<span class="ans">${item.answer ? '✔' : '✘'}</span>` : '<span class="ans blank">(&nbsp;&nbsp;&nbsp;)</span>';
    rows.push(`<li><span class="num">${item.n}-</span><span class="body">${item.text} ${mark}</span></li>`);
  }
  rows.push('</ul>');
  rows.push('<h2>اختر الإجابة الصحيحة مما يلي:</h2>');
  rows.push('<ul class="mcq">');
  for (const item of REVIEW_MCQ) {
    const opts = item.opts
      .map((o, i) => `<div class="opt${withAnswers && i === item.answer ? ' right' : ''}">${LETTERS[i]} - ${o}</div>`)
      .join('');
    rows.push(`<li><span class="num">${item.n}-</span><span class="body"><div class="q">${item.q}</div>${opts}</span></li>`);
  }
  rows.push('</ul>');
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>المراجعة النهائية</title>
<style>
  @page { size: A4; margin: 14mm 12mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Segoe UI", Tahoma, sans-serif; color: #111; background: #fff; margin: 0; font-size: 12pt; line-height: 1.7; }
  h1 { font-size: 20pt; text-align: center; margin: 0 0 4px; }
  .sub { text-align: center; font-size: 10.5pt; color: #333; margin: 0 0 14px; }
  h2 { font-size: 14pt; margin: 16px 0 6px; border-bottom: 1.5px solid #111; padding-bottom: 3px; }
  ul { list-style: none; padding: 0; margin: 0 0 8px; }
  li { margin-bottom: 7px; page-break-inside: avoid; }
  .tf li { font-size: 11.5pt; }
  .tf li, .mcq li { display: flex; gap: 9px; align-items: flex-start; }
  .num { flex: 0 0 auto; direction: ltr; font-weight: 700; }
  .body { flex: 1 1 auto; }
  .ans { font-weight: 700; }
  .ans.blank { letter-spacing: 2px; }
  .q { font-weight: 700; margin-bottom: 3px; }
  .opt { padding-inline-start: 1.2em; }
  .opt.right { font-weight: 700; text-decoration: underline; }
  @media print { body { -webkit-print-color-adjust: exact; } }
</style></head><body>${rows.join('')}</body></html>`;
}

export function FinalReviewView({ lang, onSfx }: FinalReviewViewProps) {
  const [tab, setTab] = useState<'tf' | 'mcq'>('tf');
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [revealAll, setRevealAll] = useState(false);

  const stats = useMemo(() => {
    let answered = 0;
    let right = 0;
    for (const item of REVIEW_TF) {
      const v = picked[`tf-${item.n}`];
      if (v === undefined) continue;
      answered += 1;
      if ((v === 0) === item.answer) right += 1;
    }
    for (const item of REVIEW_MCQ) {
      const v = picked[`mcq-${item.n}`];
      if (v === undefined) continue;
      answered += 1;
      if (v === item.answer) right += 1;
    }
    return { answered, right };
  }, [picked]);

  const choose = (key: string, value: number) => {
    setPicked((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }));
    onSfx?.('click');
  };

  const printVersion = (withAnswers: boolean) => {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(buildPrintable(withAnswers));
    win.document.close();
    win.focus();
    window.setTimeout(() => win.print(), 400);
  };

  const btn = 'h-10 px-3 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all';

  return (
    <div className="space-y-4">
      <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl font-black text-[#2e1a28]">{t(COPY.title, lang)}</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6e527a] mt-1">{t(COPY.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => printVersion(true)} className={`${btn} bg-[#7c52aa] text-white border-[#7c52aa]`}>
              <Printer className="w-4 h-4" /> {t(COPY.printWith, lang)}
            </button>
            <button type="button" onClick={() => printVersion(false)} className={`${btn} bg-white text-[#2e1a28] border-[#2e1a28]/15`}>
              <FileDown className="w-4 h-4" /> {t(COPY.printWithout, lang)}
            </button>
          </div>
        </div>
        <p className="text-[11px] font-bold text-[#8c6b80] mt-2">{t(COPY.printHint, lang)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-[#f8eef8] border border-[#2e1a28]/10 text-[#5e4656]">
            {t(COPY.answered, lang)}: {stats.answered} / {REVIEW_TF.length + REVIEW_MCQ.length}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-[#e6f7f0] border border-[#0f8a5f]/30 text-[#0f8a5f]">
            {t(COPY.right, lang)}: {stats.right}
          </span>
          <button type="button" onClick={() => { setPicked({}); setRevealAll(false); }} className={`${btn} bg-white text-[#5e4656] border-[#2e1a28]/15`}>
            {t(COPY.reset, lang)}
          </button>
          <button type="button" onClick={() => setRevealAll((v) => !v)} className={`${btn} bg-[#fff6d6] text-[#6b4700] border-[#e3a018]/60`}>
            {t(COPY.showAll, lang)}
          </button>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('tf')}
          className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${tab === 'tf' ? 'bg-[#0096cc] text-white border-[#0096cc]' : 'bg-white text-[#2e1a28] border-[#2e1a28]/10'}`}
        >
          {t(COPY.tabTf, lang)} ({REVIEW_TF.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('mcq')}
          className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${tab === 'mcq' ? 'bg-[#c2207f] text-white border-[#c2207f]' : 'bg-white text-[#2e1a28] border-[#2e1a28]/10'}`}
        >
          {t(COPY.tabMcq, lang)} ({REVIEW_MCQ.length})
        </button>
      </div>

      {tab === 'tf' && (
        <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 space-y-3">
          <p className="text-sm font-black text-[#2e1a28]">{t(COPY.tfIntro, lang)}</p>
          <ol className="space-y-2.5">
            {REVIEW_TF.map((item) => {
              const key = `tf-${item.n}`;
              const pickedValue = picked[key];
              const answered = pickedValue !== undefined;
              const correctValue = item.answer ? 0 : 1;
              const isRight = answered && pickedValue === correctValue;
              const show = revealAll || answered;
              return (
                <li key={item.n} className="rounded-2xl border border-[#2e1a28]/10 p-3">
                  <div className="flex gap-2 items-start">
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-[#f8eef8] text-[#7c52aa] text-xs font-black flex items-center justify-center">{item.n}</span>
                    <p className="text-sm font-bold text-[#2e1a28] leading-relaxed flex-1">{item.text}</p>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {[0, 1].map((v) => {
                      const label = v === 0 ? t(COPY.true, lang) : t(COPY.false, lang);
                      const selected = pickedValue === v;
                      const correct = show && v === correctValue;
                      const wrong = selected && show && v !== correctValue;
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => choose(key, v)}
                          className={`h-8 px-3 rounded-lg text-xs font-extrabold border-2 cursor-pointer ${
                            correct
                              ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                              : wrong
                                ? 'bg-[#fde8ee] border-[#d92662] text-[#d92662]'
                                : selected
                                  ? 'bg-[#f8eef8] border-[#7c52aa] text-[#7c52aa]'
                                  : 'bg-white border-[#2e1a28]/15 text-[#5e4656]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                    {answered && (
                      <span className={`text-[11px] font-extrabold flex items-center gap-1 ${isRight ? 'text-[#0f8a5f]' : 'text-[#d92662]'}`}>
                        {isRight ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {isRight ? t(COPY.correct, lang) : `${t(COPY.correctAnswer, lang)}: ${item.answer ? t(COPY.true, lang) : t(COPY.false, lang)}`}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === 'mcq' && (
        <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 space-y-3">
          <p className="text-sm font-black text-[#2e1a28]">{t(COPY.mcqIntro, lang)}</p>
          <ol className="space-y-2.5">
            {REVIEW_MCQ.map((item) => {
              const key = `mcq-${item.n}`;
              const pickedValue = picked[key];
              const answered = pickedValue !== undefined;
              const isRight = answered && pickedValue === item.answer;
              const show = revealAll || answered;
              return (
                <li key={item.n} className="rounded-2xl border border-[#2e1a28]/10 p-3">
                  <div className="flex gap-2 items-start">
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-[#fdeaf3] text-[#c2207f] text-xs font-black flex items-center justify-center">{item.n}</span>
                    <p className="text-sm font-bold text-[#2e1a28] leading-relaxed flex-1">{item.q}</p>
                  </div>
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {item.opts.map((opt, i) => {
                      const selected = pickedValue === i;
                      const correct = show && i === item.answer;
                      const wrong = selected && show && i !== item.answer;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => choose(key, i)}
                          className={`text-start rounded-xl border-2 px-3 py-2 text-xs font-bold cursor-pointer ${
                            correct
                              ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f5f45]'
                              : wrong
                                ? 'bg-[#fde8ee] border-[#d92662] text-[#a51b4c]'
                                : selected
                                  ? 'bg-[#f8eef8] border-[#7c52aa] text-[#4c2f6b]'
                                  : 'bg-white border-[#2e1a28]/12 text-[#3f2a44]'
                          }`}
                        >
                          <span className="font-black">{LETTERS[i]} - </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className={`mt-2 text-[11px] font-extrabold flex items-center gap-1 ${isRight ? 'text-[#0f8a5f]' : 'text-[#d92662]'}`}>
                      {isRight ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {isRight
                        ? t(COPY.correct, lang)
                        : `${t(COPY.correctAnswer, lang)}: ${LETTERS[item.answer]} - ${item.opts[item.answer]}`}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}

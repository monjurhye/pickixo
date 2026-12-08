'use client';

import { useMemo, useState } from 'react';
import type { Exam, Question } from '@/lib/sohoj/content';
import { ColumnCalc } from './ColumnCalc';
import { Ledger } from './Ledger';
import { Speak } from './Speak';

const BN = '০১২৩৪৫৬৭৮৯';
const bn = (s: string | number) => String(s).replace(/[0-9]/g, (d) => BN.charAt(+d));
/** Compare answers digit-script-blind: Bangla and English digits, commas and spaces ignored. */
const norm = (s: string) =>
  String(s).replace(/[০-৯]/g, (d) => String(BN.indexOf(d))).replace(/[,\s]/g, '').toLowerCase();

function ExamCard({ exam }: { exam: Exam }) {
  return (
    <div className="sp-exam">
      <div className="sp-elbl">📝 পরীক্ষার খাতায় যেভাবে লিখবে</div>
      {exam.lines.map((l, i) => (
        <div key={i}>
          {l.text ? <div className="sp-eln">{l.text}</div> : null}
          <Ledger l={l.ledger} />
          <ColumnCalc c={l.column} />
        </div>
      ))}
    </div>
  );
}

type Result = { ok: boolean | null; extra?: React.ReactNode };

function Ask({ q, onDone }: { q: Question; onDone: (r: Result) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [sel, setSel] = useState<string[]>(() => (q.type === 'match' ? q.pairs.map(() => '') : []));
  const [checked, setChecked] = useState(false);
  const rights = useMemo(
    () => (q.type === 'match' ? q.pairs.map((p) => p.right).slice().reverse() : []),
    [q],
  );

  if (q.type === 'mcq' || q.type === 'trueFalse') {
    const opts = q.type === 'mcq' ? q.options : ['সত্য', 'মিথ্যা'];
    const correct = q.type === 'mcq' ? q.correct : q.correct ? 0 : 1;
    return (
      <div>
        {opts.map((o, i) => {
          const cls = picked === null ? '' : i === correct ? ' sp-ok' : i === picked ? ' sp-bad' : '';
          return (
            <button key={i} type="button" className={`sp-opt${cls}`} disabled={picked !== null}
                    onClick={() => { setPicked(i); onDone({ ok: i === correct }); }}>
              {o}
            </button>
          );
        })}
      </div>
    );
  }

  if (q.type === 'fill') {
    return (
      <div>
        <input className="sp-fill" value={text} disabled={checked} placeholder="উত্তর লেখো"
               onChange={(e) => setText(e.target.value)} inputMode="text" />
        {!checked && (
          <button type="button" className="sp-go" disabled={!text.trim()}
                  onClick={() => {
                    setChecked(true);
                    const ok = [q.answer, ...(q.accept ?? [])].some((a) => norm(a) === norm(text));
                    onDone({ ok, extra: ok ? null : <> (উত্তর: {q.answer})</> });
                  }}>
            যাচাই করি
          </button>
        )}
      </div>
    );
  }

  if (q.type === 'match') {
    return (
      <div>
        {q.pairs.map((p, i) => {
          const good = checked ? sel[i] === p.right : null;
          return (
            <div key={i} className="sp-pair">
              <span><b>{p.left}</b></span>
              <select value={sel[i]} disabled={checked}
                      style={good === null ? undefined : { borderColor: good ? '#16A34A' : '#EF4444' }}
                      onChange={(e) => setSel((s) => s.map((v, k) => (k === i ? e.target.value : v)))}>
                <option value="">— বেছে নাও —</option>
                {rights.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          );
        })}
        {!checked && (
          <button type="button" className="sp-go"
                  onClick={() => {
                    setChecked(true);
                    onDone({ ok: q.pairs.every((p, i) => sel[i] === p.right) });
                  }}>
            যাচাই করি
          </button>
        )}
      </div>
    );
  }

  // short: open answer, compared with the model answer by the child
  return (
    <div>
      <textarea className="sp-fill" rows={3} value={text} disabled={checked} placeholder="এখানে লেখো"
                onChange={(e) => setText(e.target.value)} />
      {!checked && (
        <button type="button" className="sp-go"
                onClick={() => {
                  setChecked(true);
                  onDone({ ok: null, extra: q.exam?.lines ? <ExamCard exam={q.exam} /> : <><br />{q.answer}</> });
                }}>
          উত্তর দেখি
        </button>
      )}
    </div>
  );
}

export function Quiz({ questions, title }: { questions: Question[]; title: string }) {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [res, setRes] = useState<Result | null>(null);
  const n = questions.length;

  if (n === 0) return null;

  if (qi >= n) {
    const p = score / n;
    const stars = p >= 0.9 ? 3 : p >= 0.6 ? 2 : 1;
    return (
      <div className="sp-quiz sp-done">
        <div className="sp-stars">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</div>
        <p className="sp-qtext">তুমি {bn(n)}টির মধ্যে {bn(score)}টি ঠিক করেছ!</p>
        <button type="button" className="sp-go" onClick={() => { setQi(0); setScore(0); setRes(null); }}>
          আবার খেলি
        </button>
      </div>
    );
  }

  const q = questions[qi];
  if (!q) return null;
  return (
    <div className="sp-quiz" aria-label={`${title} — কুইজ`}>
      <div className="sp-qhead">
        <span>প্রশ্ন {bn(qi + 1)}/{bn(n)}</span>
        <span aria-label={`কঠিনতা ${bn(q.difficulty)}`}>
          {'●'.repeat(q.difficulty)}{'○'.repeat(Math.max(0, 3 - q.difficulty))}
        </span>
      </div>
      <div className="sp-bar"><i style={{ width: `${(qi / n) * 100}%` }} /></div>
      <div className="sp-qtext">
        {q.text} <Speak text={q.speech ?? ''} className="sp-spk sp-inline" />
      </div>
      <Ask key={q.id} q={q} onDone={(r) => { if (r.ok === true) setScore((s) => s + 1); setRes(r); }} />
      {res && (
        <>
          <div className={`sp-fb ${res.ok === false ? 'sp-bad' : 'sp-ok'}`} role="status">
            <b>{res.ok === null ? '📝 নমুনা উত্তর' : res.ok ? '✅ দারুণ! ঠিক হয়েছে' : '❌ আবার ভাবো — সঠিক উত্তর দেখো'}</b>
            {res.extra}
            <br />
            {q.explanation} <Speak text={q.explanationSpeech ?? ''} className="sp-spk sp-inline" />
            <ColumnCalc c={q.column} />
          </div>
          <button type="button" className="sp-go" onClick={() => { setRes(null); setQi((i) => i + 1); }}>
            পরের প্রশ্ন →
          </button>
        </>
      )}
    </div>
  );
}

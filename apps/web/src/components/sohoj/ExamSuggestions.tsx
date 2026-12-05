import type { ExamKey, Suggestions } from '@/lib/sohoj/content';

const EXAM_LABEL: Record<ExamKey, string> = {
  primaryTeacher: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ',
  bcs: 'বিসিএস প্রিলিমিনারি',
  bank: 'ব্যাংক নিয়োগ',
  govtJob: 'অন্যান্য সরকারি চাকরি',
  admission: 'বিশ্ববিদ্যালয় ভর্তি',
};

/**
 * "পরীক্ষার সাজেশন" under each chapter: likely school-exam question types,
 * then the job/admission exams that test the same skill (only where true),
 * with practice questions whose answers open on tap. Format: schema.md.
 */
export function ExamSuggestions({ s }: { s: Suggestions }) {
  return (
    <section id="suggestion" aria-label="পরীক্ষার সাজেশন" className="sp-sg">
      <h2 className="sp-h2">📌 পরীক্ষার সাজেশন</h2>

      <div className="sp-card sp-sg-school">
        <div className="sp-sg-h">🏫 বিদ্যালয়ের পরীক্ষা <small>(সাময়িক ও বার্ষিক)</small></div>
        <ol className="sp-sg-list">
          {s.school.map((it, i) => (
            <li key={i}>
              <span>{it.text}</span>
              {it.marks ? <em className="sp-sg-marks">{it.marks} নম্বর</em> : null}
            </li>
          ))}
        </ol>
      </div>

      {s.beyond.length ? (
        <>
          <div className="sp-sg-h sp-sg-sub">💼 চাকরি ও ভর্তি পরীক্ষায় এই অধ্যায়</div>
          {s.beyond.map((b) => (
            <div key={b.exam} className="sp-card sp-sg-exam">
              <div className="sp-sg-top">
                <b>{EXAM_LABEL[b.exam]}</b>
                <span className={b.chance === 'high' ? 'sp-sg-chip sp-sg-high' : 'sp-sg-chip'}>
                  {b.chance === 'high' ? 'আসার সম্ভাবনা বেশি' : 'আসতে পারে'}
                </span>
              </div>
              <p className="sp-sg-why">{b.why}</p>
              <ul className="sp-sg-topics">{b.topics.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="sp-sg-qh">অনুশীলন করো <small>(প্রশ্নে চাপলে সমাধান দেখবে)</small></div>
              {b.questions.map((q, i) => (
                <details key={i} className="sp-sg-q">
                  <summary>{q.text}</summary>
                  {q.solution?.length ? (
                    <div className="sp-sg-sol">
                      {q.solution.map((l, j) => (
                        <div key={j} className={j === q.solution!.length - 1 ? 'sp-sg-a' : l === 'সমাধান:' ? 'sp-sg-solh' : undefined}>
                          {l}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="sp-sg-a">উত্তর: {q.answer}</div>
                  )}
                </details>
              ))}
            </div>
          ))}
        </>
      ) : (
        <p className="sp-sg-none">
          এই অধ্যায়টি ভিত তৈরির জন্য। চাকরি বা ভর্তি পরীক্ষায় সরাসরি প্রশ্ন আসে না, তবে পরের অধ্যায়গুলো বুঝতে এটি দরকার।
        </p>
      )}

      <p className="sp-sg-note">
        চাকরি ও ভর্তি পরীক্ষার প্রশ্নগুলো অনুশীলনের জন্য আমাদের বানানো নমুনা, কোনো বছরের আসল প্রশ্ন নয়।
        মেডিকেল ভর্তি পরীক্ষায় গণিত থাকে না, তাই এই বই থেকে সেখানে প্রশ্ন আসে না।
      </p>
    </section>
  );
}

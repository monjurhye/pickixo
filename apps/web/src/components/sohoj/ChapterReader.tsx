import type { Block, Chapter } from '@/lib/sohoj/content';
import { ColumnCalc } from './ColumnCalc';
import { Ledger } from './Ledger';
import { ListenAll, Speak } from './Speak';

/** What 🔊 reads for a block: an example reads problem, exam lines, then steps. */
function blockSpeech(b: Block): string {
  if (b.type === 'example') {
    return [b.problemSpeech, ...(b.exam?.lines ?? []).map((l) => l.speech),
      ...b.steps.map((s) => s.speech), b.exam ? '' : `উত্তর: ${b.answerSpeech ?? ''}`]
      .filter(Boolean).join(' । ');
  }
  if (b.type === 'wordMeaning') return b.items.map((i) => i.speech).filter(Boolean).join(', ');
  return b.speech ?? '';
}

function BlockView({ b, print }: { b: Block; print?: boolean }) {
  const id = `sp-${b.id}`;
  const spk = !print && b.audio !== false ? <Speak text={blockSpeech(b)} target={id} /> : null;
  switch (b.type) {
    case 'heading':
      return <h2 className="sp-h2" id={id}>{b.text}</h2>;
    case 'text':
      return <div className="sp-card" id={id}>{spk}<p className="sp-pad">{b.text}</p></div>;
    case 'tip':
      return (
        <div className="sp-card sp-tip" id={id}>
          {spk}<b>💡 মনে রাখো</b>
          <p className="sp-pad">{b.text.replace(/^মনে রাখো:\s*/, '')}</p>
        </div>
      );
    case 'wordMeaning':
      return (
        <div className="sp-card" id={id}>
          {spk}
          <div className="sp-wmh">{b.text || 'শব্দার্থ'}</div>
          <table className="sp-wm">
            <tbody>
              {b.items.map((it) => <tr key={it.word}><td>{it.word}</td><td>{it.meaning}</td></tr>)}
            </tbody>
          </table>
        </div>
      );
    case 'example':
      return (
        <div className="sp-card sp-ex" id={id}>
          {spk}
          <div className="sp-lbl">উদাহরণ</div>
          <p className="sp-pad sp-prob">{b.problem}</p>
          {b.exam?.lines ? (
            <>
              <div className="sp-exam">
                <div className="sp-elbl">📝 পরীক্ষার খাতায় যেভাবে লিখবে</div>
                {b.exam.lines.map((l, i) => (
                  <div key={i}>
                    {l.text ? <div className="sp-eln">{l.text}</div> : null}
                    <Ledger l={l.ledger} />
                    <ColumnCalc c={l.column} />
                  </div>
                ))}
              </div>
              <div className="sp-lbl sp-mt">👩‍🏫 কীভাবে হলো, বুঝে নিই</div>
            </>
          ) : null}
          <ol className="sp-steps">
            {b.steps.map((s, i) => <li key={i}>{s.text}<ColumnCalc c={s.column} /></li>)}
          </ol>
          {b.exam ? null : <div className="sp-ans">উত্তর: {b.answer}</div>}
        </div>
      );
    case 'image':
      if (!b.file) return null;
      return (
        <figure className="sp-card sp-img" id={id}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, SVG */}
          <img src={b.file} alt={b.alt} loading={print ? 'eager' : 'lazy'} draggable={false} />
          {b.text ? <figcaption>{b.text}</figcaption> : null}
        </figure>
      );
    default:
      return null;
  }
}

/** `print`: the paid print copy (no 🔊 buttons, images loaded at once). */
export function ChapterReader({ chapter, print }: { chapter: Chapter; print?: boolean }) {
  const all = chapter.blocks.filter((b) => b.audio !== false).map(blockSpeech).filter(Boolean).join(' । ');
  return (
    <div className="sp-reader">
      {print ? null : <ListenAll text={all} />}
      {chapter.blocks.map((b) => <BlockView key={b.id} b={b} print={print} />)}
    </div>
  );
}

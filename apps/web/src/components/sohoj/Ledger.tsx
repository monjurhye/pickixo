import type { Column, Ledger as LedgerT, Line } from '@/lib/sohoj/content';
import { ColumnCalc } from './ColumnCalc';

/**
 * Exam-copy statement layout for + / − word problems (schema.md `ledger`):
 * each row "বিবরণ = [work =] value unit", numbers stacked right-aligned in
 * fixed digit cells, (+)/(−) on the left of the last row, a rule, the total.
 * A word that repeats the word in the same place in the row above, or a repeated
 * unit, is drawn as a ditto mark (the word kept invisible so the mark sits under it).
 * Port of content-work/preview/template.html (ledgerHTML). Carry digits only; no borrow marks.
 */
const tight = (u?: string) => !u || u === 'টি' || u === 'টা';
const unitText = (u?: string) => (u ? (tight(u) ? u : ' ' + u) : '');

function Digits({ v, w }: { v: string; w: number }) {
  const a = [...v];
  const cells = Array<string>(Math.max(0, w - a.length)).fill('').concat(a);
  return <>{cells.map((d, k) => <span key={k} className="sp-d">{d.trim() ? d : ' '}</span>)}</>;
}

export function Ledger({ g }: { g: LedgerT }) {
  const w = Math.max(...[...g.rows.map((r) => r.value), g.total.value, g.carry ?? ''].map((v) => [...v].length));
  let prev: string[] | null = null;
  let prevUnit: string | undefined;
  return (
    <div className="sp-ldgwrap">
      <table className="sp-ldg">
        <tbody>
          {g.carry && g.carry.trim() ? (
            <tr className="sp-cr"><td /><td /><td /><td className="sp-v"><Digits v={g.carry} w={w} /></td><td /></tr>
          ) : null}
          {g.rows.map((r, i) => {
            const words = r.label.split(/\s+/);
            const before = prev;
            const sameUnit = i > 0 && !!r.unit && r.unit === prevUnit;
            prev = words; prevUnit = r.unit;
            return (
              <tr key={i}>
                <td className="sp-sg">{i === g.rows.length - 1 ? (g.op === '-' ? '(−)' : '(+)') : ''}</td>
                <td>
                  {words.map((wd, k) => (
                    <span key={k}>{k ? ' ' : ''}<span className={before && before[k] === wd ? 'sp-w sp-dt' : 'sp-w'}>{wd}</span></span>
                  ))}
                </td>
                <td>= {r.work ? `${r.work} =` : ''}</td>
                <td className="sp-v"><Digits v={r.value} w={w} /></td>
                <td className="sp-u">{sameUnit ? <span className="sp-w sp-dt">{unitText(r.unit)}</span> : unitText(r.unit)}</td>
              </tr>
            );
          })}
          <tr className="sp-tot">
            <td /><td>{g.total.label}</td><td>=</td>
            <td className="sp-v"><Digits v={g.total.value} w={w} /></td>
            <td className="sp-u">{unitText(g.total.unit)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** One exam-copy line: the ledger when there is one, otherwise the text and its column. */
export function ExamLine({ l }: { l: Line }) {
  if (l.ledger) return <Ledger g={l.ledger} />;
  return <div><div className="sp-eln">{l.text}</div><ColumnCalc c={l.column as Column | undefined} /></div>;
}

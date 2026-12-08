import { Fragment } from 'react';
import type { Ledger as LedgerData, LedgerRow } from '@/lib/sohoj/examFormat';
import { FitWidth } from './FitWidth';

/**
 * A word problem the way it is written in the exam copy (see lib/sohoj/examFormat.ts):
 * "label = value" lines with the "=" signs lined up, the numbers right-aligned
 * digit under digit, the sign of a sum in front of its last row, a rule, then
 * the result.
 *
 * As children are taught, a word repeated from the same place in the row
 * above, and a repeated unit, are written as a ditto mark ("). Only the ink is
 * replaced: the word stays in the page, so the row still reads in full.
 */

const words = (s: string) => s.split(/\s+/).filter(Boolean);

function Label({ text, above }: { text: string; above?: string }) {
  const a = above ? words(above) : [];
  return (
    <>
      {words(text).map((w, i) => (
        <Fragment key={i}>
          {i ? ' ' : null}
          {a[i] === w ? <span className="sp-dt">{w}</span> : w}
        </Fragment>
      ))}
    </>
  );
}

/** One cell per digit, so ones sit under ones whatever the font's digit widths. */
function Digits({ n }: { n: string }) {
  return <>{[...n].map((ch, i) => <span key={i} className="sp-lg-d">{ch}</span>)}</>;
}

export function Ledger({ l }: { l?: LedgerData }) {
  if (!l || !Array.isArray(l.rows) || !l.rows.length) return null;
  const sum = !!l.op && !!l.result;
  const all = sum && l.result ? [...l.rows, l.result] : l.rows;
  const mids = Math.max(0, ...all.map((r) => r.mids.length));
  const parts = sum ? Math.max(1, ...all.map((r) => r.parts?.length ?? 1)) : 0;

  const row = (r: LedgerRow, above: LedgerRow | undefined, key: string, res = false) => (
    <tr key={key} className={res ? 'sp-lg-res' : undefined}>
      <td className="sp-lg-pre">{r.pre ?? ''}</td>
      <td className="sp-lg-lab">
        <Label text={r.label} above={above?.label || undefined} />
      </td>
      {Array.from({ length: mids }, (_, k) => (
        <Fragment key={`m${k}`}>
          <td className="sp-lg-eq">{r.mids[k] ? '=' : ''}</td>
          <td className="sp-lg-mid">{r.mids[k] ?? ''}</td>
        </Fragment>
      ))}
      <td className="sp-lg-eq">=</td>
      {sum ? (
        Array.from({ length: parts }, (_, k) => {
          const p = r.parts?.[k];
          const ditto = !!p?.u && !!above && above.parts?.[k]?.u === p.u;
          return (
            <Fragment key={`p${k}`}>
              <td className="sp-lg-n">{p ? <Digits n={p.n} /> : null}</td>
              <td className="sp-lg-u">{p?.u ? (ditto ? <span className="sp-dt">{p.u}</span> : p.u) : null}</td>
            </Fragment>
          );
        })
      ) : (
        <td className="sp-lg-v">{r.value}</td>
      )}
    </tr>
  );

  return (
    <FitWidth>
      <table className="sp-lg">
        <tbody>
          {l.rows.map((r, i) => row(r, i > 0 && r.label ? l.rows[i - 1] : undefined, `r${i}`))}
          {sum && l.result ? row(l.result, undefined, 'res', true) : null}
        </tbody>
      </table>
    </FitWidth>
  );
}

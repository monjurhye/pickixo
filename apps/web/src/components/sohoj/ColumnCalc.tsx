import type { Column } from '@/lib/sohoj/content';

/**
 * A calculation drawn the way a child writes it in the exercise book:
 * digits right-aligned in fixed cells (so Bangla digits line up), the sign on
 * the left of the last row, a rule, the result; carry digits small above,
 * borrowed digits crossed out with the new value above. Long division uses the
 * book layout `ভাজক ) ভাজ্য ( ভাগফল` with each product, rule and remainder.
 * Port of content-work/preview/template.html (colHTML / divHTML).
 */
const BN = '০১২৩৪৫৬৭৮৯';
const toBn = (n: number | string) => String(n).replace(/\d/g, (x) => BN.charAt(+x));
const toInt = (s: string) => Number([...s].map((ch) => (BN.includes(ch) ? BN.indexOf(ch) : ch)).join(''));
const chars = (s?: string) => [...(s ?? '')];

function padLeft(a: string[], w: number) {
  return Array<string>(Math.max(0, w - a.length)).fill('').concat(a);
}

function Division({ c }: { c: Column }) {
  const s = String(toInt(c.rows[0] ?? '০'));
  const d = toInt(c.rows[1] ?? '১');
  const n = s.length;
  const steps: { cur: number; prod: number; end: number }[] = [];
  let i = 0;
  let cur = 0;
  while (i < n) { cur = cur * 10 + Number(s[i]); if (cur >= d) break; i += 1; }
  if (i >= n) i = n - 1;
  let rem = 0;
  for (;;) {
    const prod = Math.floor(cur / d) * d;
    steps.push({ cur, prod, end: i });
    rem = cur - prod;
    i += 1;
    if (i >= n) break;
    cur = rem * 10 + Number(s[i]);
  }
  const W = n + 4;
  type R = { a: string[]; ul: boolean[]; rm: boolean };
  const row = (v: number, end: number, rm = false): R => {
    const a = Array<string>(W).fill('');
    const t = chars(toBn(v));
    t.forEach((ch, k) => { a[2 + end - t.length + 1 + k] = ch; });
    return { a, ul: Array<boolean>(W).fill(false), rm };
  };
  const rows: R[] = [];
  steps.forEach((st, k) => {
    const r = row(st.prod, st.end);
    const w = Math.max(String(st.cur).length, String(st.prod).length);
    for (let j = 2 + st.end - w + 1; j <= 2 + st.end; j += 1) r.ul[j] = true;
    rows.push(r);
    rows.push(k < steps.length - 1 ? row(steps[k + 1]!.cur, steps[k + 1]!.end) : row(rem, st.end, true));
  });
  return (
    <div className="sp-colwrap">
      <table className="sp-col sp-dv">
        <tbody>
          <tr>
            <td>{c.rows[1]}</td>
            <td className="sp-br">)</td>
            {chars(c.rows[0]).map((x, k) => <td key={k}>{x}</td>)}
            <td className="sp-br">(</td>
            <td className="sp-q">{c.result}</td>
          </tr>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.a.map((x, j) => (
                <td key={j} className={[r.ul[j] ? 'sp-ul' : '', x && r.rm ? 'sp-rm' : ''].join(' ').trim() || undefined}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ColumnCalc({ c }: { c?: Column }) {
  if (!c || !Array.isArray(c.rows)) return null;
  if (c.op === '÷') return <Division c={c} />;
  const W = Math.max(...c.rows.map((r) => chars(r).length), chars(c.result).length, chars(c.carry).length);
  const cells = (s: string) => padLeft(chars(s), W).map((d, k) => <td key={k}>{d.trim() ? d : ''}</td>);
  const bw = Array.isArray(c.borrow) && c.borrow.some(Boolean) ? padLeft(c.borrow, W) : null;
  return (
    <div className="sp-colwrap">
      <table className="sp-col">
        <tbody>
          {c.carry && c.carry.trim() ? <tr className="sp-cr"><td />{cells(c.carry)}</tr> : null}
          {bw ? <tr className="sp-cr"><td />{bw.map((x, k) => <td key={k}>{x}</td>)}</tr> : null}
          {c.rows.map((r, i) => (
            <tr key={i}>
              <td className="sp-op">{i === c.rows.length - 1 ? (c.op === '-' ? '−' : c.op) : ''}</td>
              {i === 0 && bw
                ? padLeft(chars(r), W).map((d, k) => <td key={k} className={bw[k] ? 'sp-x' : undefined}>{d}</td>)
                : cells(r)}
            </tr>
          ))}
          <tr className="sp-res"><td />{cells(c.result)}</tr>
        </tbody>
      </table>
    </div>
  );
}

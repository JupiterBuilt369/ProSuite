import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';
import ToolHeader from '../components/ToolHeader';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [reset, setReset] = useState(false);
  const [history, setHistory] = useLocalStorage('calc_history', []);

  const input = (val) => {
    if (reset) { setDisplay(val); setReset(false); return; }
    setDisplay(display === '0' ? val : display + val);
  };

  const decimal = () => {
    if (reset) { setDisplay('0.'); setReset(false); return; }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const operation = (nextOp) => {
    const curr = parseFloat(display);
    if (prev !== null && op) {
      const result = calculate(prev, curr, op);
      setDisplay(String(result));
      setPrev(result);
    } else {
      setPrev(curr);
    }
    setOp(nextOp);
    setReset(true);
  };

  const calculate = (a, b, operator) => {
    switch (operator) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  };

  const equals = () => {
    if (prev === null || !op) return;
    const curr = parseFloat(display);
    const result = calculate(prev, curr, op);
    const expr = `${prev} ${op} ${curr} = ${result}`;
    setHistory([expr, ...history.slice(0, 19)]);
    setDisplay(String(result));
    setPrev(null);
    setOp(null);
    setReset(true);
  };

  const clear = () => { setDisplay('0'); setPrev(null); setOp(null); };
  const backspace = () => setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  const percent = () => setDisplay(String(parseFloat(display) / 100));
  const negate = () => setDisplay(String(-parseFloat(display)));

  const buttons = [
    { label: 'C', action: clear, type: 'func' },
    { label: '±', action: negate, type: 'func' },
    { label: '%', action: percent, type: 'func' },
    { label: '÷', action: () => operation('÷'), type: 'op' },
    { label: '7', action: () => input('7') },
    { label: '8', action: () => input('8') },
    { label: '9', action: () => input('9') },
    { label: '×', action: () => operation('×'), type: 'op' },
    { label: '4', action: () => input('4') },
    { label: '5', action: () => input('5') },
    { label: '6', action: () => input('6') },
    { label: '-', action: () => operation('-'), type: 'op' },
    { label: '1', action: () => input('1') },
    { label: '2', action: () => input('2') },
    { label: '3', action: () => input('3') },
    { label: '+', action: () => operation('+'), type: 'op' },
    { label: '0', action: () => input('0'), span: true },
    { label: '.', action: decimal },
    { label: '=', action: equals, type: 'op' },
  ];

  const btnStyle = (btn) => ({
    padding: 20, fontSize: 18, fontWeight: 500, border: 'none', cursor: 'pointer',
    transition: 'all 0.1s ease',
    gridColumn: btn.span ? 'span 2' : undefined,
    background: btn.type === 'op' ? '#fff' : btn.type === 'func' ? 'var(--bg-elevated)' : 'var(--bg-tertiary)',
    color: btn.type === 'op' ? '#000' : btn.type === 'func' ? 'var(--text-secondary)' : 'var(--text-primary)',
  });

  return (
    <div className="tool-page">
      <ToolHeader icon={CalcIcon} title="Calculator" />

      <div style={{ maxWidth: 340, margin: '0 auto' }}>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 18, overflow: 'hidden' }}>
          <div style={{ padding: 24, textAlign: 'right' }}>
            {prev !== null && op && (
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>{prev} {op}</p>
            )}
            <p style={{ fontSize: 36, fontWeight: 300, letterSpacing: 2, fontVariantNumeric: 'tabular-nums', overflow: 'hidden', textOverflow: 'ellipsis' }}>{display}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--border-primary)', padding: 1 }}>
            {buttons.map((btn, i) => (
              <button key={i} onClick={btn.action} style={btnStyle(btn)}>
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {history.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <h3 style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>History</h3>
              <button onClick={() => setHistory([])} style={{ fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>Clear</button>
            </div>
            <div style={{ maxHeight: 180, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {history.map((h, i) => (
                <p key={i} style={{ fontSize: 13, color: 'var(--text-muted)', fontFamily: 'ui-monospace, monospace', padding: '4px 0' }}>{h}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

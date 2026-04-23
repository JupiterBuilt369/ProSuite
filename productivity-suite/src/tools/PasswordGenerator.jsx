import { useState } from 'react';
import { Lock, Copy, Check, RefreshCw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ToolHeader from '../components/ToolHeader';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({ upper: true, lower: true, numbers: true, symbols: true });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useLocalStorage('password_history', []);

  const generate = () => {
    let chars = '';
    if (options.upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) chars += '0123456789';
    if (options.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) return;
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    const pw = Array.from(array, v => chars[v % chars.length]).join('');
    setPassword(pw);
    setHistory([pw, ...history.slice(0, 19)]);
  };

  const copy = (text) => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const strength = () => {
    const charTypes = Object.values(options).filter(Boolean).length;
    if (length >= 20 && charTypes >= 3) return { label: 'Very Strong', color: '#22c55e', pct: 100 };
    if (length >= 12 && charTypes >= 2) return { label: 'Strong', color: '#22c55e', pct: 75 };
    if (length >= 8) return { label: 'Medium', color: '#eab308', pct: 50 };
    return { label: 'Weak', color: '#ef4444', pct: 25 };
  };
  const s = strength();

  return (
    <div className="tool-page">
      <ToolHeader icon={Lock} title="Password Generator" />
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 18, padding: 24, marginBottom: 20 }}>
          {password && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 16, background: 'var(--bg-tertiary)', borderRadius: 12 }}>
                <code style={{ flex: 1, fontSize: 15, fontFamily: 'ui-monospace, monospace', wordBreak: 'break-all' }}>{password}</code>
                <button onClick={() => copy(password)} className="btn-secondary btn-sm" style={{ flexShrink: 0 }}>
                  {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                <div style={{ flex: 1, height: 5, background: 'var(--bg-tertiary)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: s.pct + '%', background: '#fff', borderRadius: 99, transition: 'width 0.3s' }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 500, color: s.color }}>{s.label}</span>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Length</label>
                <span style={{ fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>{length}</span>
              </div>
              <input type="range" min="4" max="64" value={length} onChange={e => setLength(+e.target.value)} style={{ width: '100%', accentColor: '#fff' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { key: 'upper', label: 'Uppercase (A-Z)' },
                { key: 'lower', label: 'Lowercase (a-z)' },
                { key: 'numbers', label: 'Numbers (0-9)' },
                { key: 'symbols', label: 'Symbols (!@#$)' },
              ].map(({ key, label }) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, background: 'var(--bg-tertiary)', borderRadius: 10, cursor: 'pointer' }}>
                  <input type="checkbox" checked={options[key]} onChange={e => setOptions({...options, [key]: e.target.checked})} style={{ accentColor: '#fff', width: 16, height: 16 }} />
                  <span style={{ fontSize: 13 }}>{label}</span>
                </label>
              ))}
            </div>

            <button onClick={generate} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 0', fontSize: 14 }}>
              <RefreshCw size={16} /> Generate Password
            </button>
          </div>
        </div>

        {history.length > 0 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <h3 style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Recent</h3>
              <button onClick={() => setHistory([])} style={{ fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>Clear</button>
            </div>
            <div style={{ maxHeight: 180, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {history.map((pw, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, borderRadius: 8 }}>
                  <code style={{ flex: 1, fontSize: 11, fontFamily: 'ui-monospace, monospace', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pw}</code>
                  <button onClick={() => copy(pw)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4 }}>
                    <Copy size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

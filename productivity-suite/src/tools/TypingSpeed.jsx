import { useState, useEffect, useCallback, useRef } from 'react';
import { Type, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ToolHeader from '../components/ToolHeader';

const TEXTS = [
  "The quick brown fox jumps over the lazy dog near the riverbank.",
  "Programming is the art of telling another human what one wants the computer to do.",
  "In the middle of difficulty lies opportunity, said a wise person long ago.",
  "Every great developer you know got there by solving problems they were unqualified to solve.",
  "The best way to predict the future is to invent it with your own hands and mind.",
  "Code is like humor. When you have to explain it, it is probably not that good.",
  "First solve the problem, then write the code to implement the solution effectively.",
  "Simplicity is the soul of efficiency and the hallmark of great engineering.",
  "Any fool can write code that a computer can understand. Good programmers write code humans understand.",
  "Talk is cheap. Show me the code and let the results speak for themselves.",
];

export default function TypingSpeed() {
  const [text, setText] = useState('');
  const [input, setInput] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [stats, setStats] = useLocalStorage('typing_stats', { bestWpm: 0, avgWpm: 0, tests: 0 });
  const inputRef = useRef(null);

  const newTest = useCallback(() => {
    setText(TEXTS[Math.floor(Math.random() * TEXTS.length)]);
    setInput(''); setStarted(false); setFinished(false); setWpm(0); setAccuracy(100); setStartTime(null);
    inputRef.current?.focus();
  }, []);

  useEffect(() => { newTest(); }, []);

  const handleInput = (e) => {
    const val = e.target.value;
    if (!started) { setStarted(true); setStartTime(Date.now()); }
    setInput(val);

    let correct = 0;
    for (let i = 0; i < val.length; i++) { if (val[i] === text[i]) correct++; }
    setAccuracy(val.length > 0 ? Math.round((correct / val.length) * 100) : 100);

    const elapsed = (Date.now() - (startTime || Date.now())) / 60000;
    const words = val.trim().split(/\s+/).length;
    if (elapsed > 0) setWpm(Math.round(words / elapsed));

    if (val.length >= text.length) {
      setFinished(true);
      const finalWpm = Math.round(words / elapsed);
      setStats(s => ({
        bestWpm: Math.max(s.bestWpm, finalWpm),
        avgWpm: Math.round((s.avgWpm * s.tests + finalWpm) / (s.tests + 1)),
        tests: s.tests + 1,
      }));
    }
  };

  return (
    <div className="tool-page">
      <ToolHeader icon={Type} title="Typing Speed Test" />

      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 32 }}>
          {[
            { value: wpm, label: 'WPM' },
            { value: accuracy + '%', label: 'Accuracy' },
            { value: stats.bestWpm, label: 'Best WPM' },
          ].map(({ value, label }) => (
            <div key={label} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, padding: 20, textAlign: 'center' }}>
              <p style={{ fontSize: 34, fontWeight: 700, fontVariantNumeric: 'tabular-nums', margin: 0 }}>{value}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{label}</p>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 18, padding: 32, marginBottom: 20 }}>
          <div style={{ fontSize: 17, lineHeight: 1.8, marginBottom: 24, fontFamily: 'ui-monospace, monospace' }}>
            {text.split('').map((char, i) => {
              let style = { color: 'var(--text-muted)' };
              if (i < input.length) {
                style = input[i] === char
                  ? { color: '#fff' }
                  : { color: '#ef4444', background: 'rgba(239,68,68,0.1)' };
              }
              if (i === input.length) style = { ...style, borderLeft: '2px solid #fff' };
              return <span key={i} style={style}>{char}</span>;
            })}
          </div>

          {!finished ? (
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleInput}
              disabled={finished}
              placeholder={started ? '' : 'Start typing...'}
              rows={3}
              autoFocus
              style={{
                width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)',
                borderRadius: 12, padding: 16, fontSize: 14, fontFamily: 'ui-monospace, monospace',
                resize: 'none', outline: 'none', color: 'var(--text-primary)',
              }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Test Complete!</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{wpm} WPM with {accuracy}% accuracy</p>
              <button onClick={newTest} className="btn-primary"><RotateCcw size={16} /> Try Again</button>
            </div>
          )}
        </div>

        {!finished && (
          <div style={{ textAlign: 'center' }}>
            <button onClick={newTest} className="btn-secondary"><RotateCcw size={16} /> New Text</button>
          </div>
        )}

        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)', marginTop: 32 }}>
          Tests: {stats.tests} · Average: {stats.avgWpm} WPM · Best: {stats.bestWpm} WPM
        </p>
      </div>
    </div>
  );
}

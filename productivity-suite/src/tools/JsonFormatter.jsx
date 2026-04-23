import { useState } from 'react';
import { Hash, Copy, Check } from 'lucide-react';
import ToolHeader from '../components/ToolHeader';

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const format = () => { try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); setError(''); } catch (e) { setError(e.message); setOutput(''); } };
  const minify = () => { try { setOutput(JSON.stringify(JSON.parse(input))); setError(''); } catch (e) { setError(e.message); setOutput(''); } };
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const sample = () => setInput(JSON.stringify({ name: "Productivity Suite", version: "1.0.0", tools: ["notes", "todo", "calendar"], config: { theme: "dark", storage: "localStorage" } }));

  return (
    <div className="tool-page">
      <ToolHeader icon={Hash} title="JSON Formatter" />

      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <button onClick={format} className="btn-primary btn-sm">Format</button>
        <button onClick={minify} className="btn-secondary btn-sm">Minify</button>
        <button onClick={sample} className="btn-secondary btn-sm">Sample</button>
        {output && (
          <button onClick={copy} className="btn-secondary btn-sm" style={{ marginLeft: 'auto' }}>
            {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
          </button>
        )}
      </div>

      {error && (
        <div style={{ marginBottom: 14, padding: 12, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, color: '#ef4444', fontSize: 13 }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, height: 'calc(100vh - 220px)' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Input</label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Paste JSON here..."
            className="input-field"
            style={{ flex: 1, fontFamily: 'ui-monospace, monospace', fontSize: 13, minHeight: 0 }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Output</label>
          <pre style={{ flex: 1, background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)', borderRadius: 10, padding: 16, overflow: 'auto', fontSize: 13, fontFamily: 'ui-monospace, monospace', margin: 0 }}>
            <code>{output || 'Formatted JSON will appear here'}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Code2, Plus, Trash2, Copy, Check, Search } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

const LANGUAGES = ['JavaScript', 'Python', 'TypeScript', 'Java', 'C++', 'Go', 'Rust', 'HTML', 'CSS', 'SQL', 'Bash', 'Other'];

export default function CodeSnippets() {
  const [snippets, setSnippets] = useLocalStorage('snippets', []);
  const [activeSnippet, setActiveSnippet] = useState(null);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', language: 'JavaScript', code: '', description: '' });

  const addSnippet = () => {
    if (!form.title.trim() || !form.code.trim()) return;
    const snippet = { id: generateId(), ...form, createdAt: Date.now() };
    setSnippets([snippet, ...snippets]);
    setForm({ title: '', language: 'JavaScript', code: '', description: '' });
    setShowForm(false);
    setActiveSnippet(snippet.id);
  };

  const deleteSnippet = id => {
    setSnippets(snippets.filter(s => s.id !== id));
    if (activeSnippet === id) setActiveSnippet(null);
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filtered = snippets.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.language.toLowerCase().includes(search.toLowerCase())
  );

  const active = snippets.find(s => s.id === activeSnippet);

  return (
    <div className="tool-page">
      <ToolHeader icon={Code2} title="Code Snippets">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> New</button>
      </ToolHeader>

      {showForm && (
        <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Snippet title" className="input-field" />
            <select value={form.language} onChange={e => setForm({...form, language: e.target.value})} className="input-field">
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description (optional)" className="input-field" />
          <textarea value={form.code} onChange={e => setForm({...form, code: e.target.value})} placeholder="Paste your code here..." className="input-field" style={{ fontFamily: 'ui-monospace, monospace', minHeight: 140 }} />
          <button onClick={addSnippet} className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Snippet</button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 20, height: 'calc(100vh - 220px)' }}>
        <div style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="input-field" style={{ paddingLeft: 34, fontSize: 13 }} />
          </div>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {filtered.map(s => (
              <div
                key={s.id}
                onClick={() => setActiveSnippet(s.id)}
                style={{
                  padding: 12, borderRadius: 10, cursor: 'pointer', transition: 'all 0.15s',
                  background: activeSnippet === s.id ? '#fff' : 'var(--bg-tertiary)',
                  color: activeSnippet === s.id ? '#000' : 'inherit',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</span>
                  <button onClick={e => { e.stopPropagation(); deleteSnippet(s.id); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: activeSnippet === s.id ? 'rgba(0,0,0,0.3)' : 'var(--text-muted)', opacity: 0.5 }}>
                    <Trash2 size={12} />
                  </button>
                </div>
                <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 99, marginTop: 6, display: 'inline-block', background: activeSnippet === s.id ? 'rgba(0,0,0,0.08)' : 'var(--bg-elevated)', color: activeSnippet === s.id ? 'rgba(0,0,0,0.5)' : 'var(--text-muted)' }}>
                  {s.language}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {active ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <h2 style={{ fontSize: 17, fontWeight: 600 }}>{active.title}</h2>
                  {active.description && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{active.description}</p>}
                </div>
                <button onClick={() => copyCode(active.code)} className="btn-secondary btn-sm">
                  {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                </button>
              </div>
              <pre style={{ flex: 1, background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)', borderRadius: 12, padding: 20, overflow: 'auto', fontSize: 13, fontFamily: 'ui-monospace, monospace', lineHeight: 1.6 }}>
                <code>{active.code}</code>
              </pre>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              <div style={{ textAlign: 'center' }}>
                <Code2 size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                <p style={{ fontSize: 13 }}>Select or create a snippet</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

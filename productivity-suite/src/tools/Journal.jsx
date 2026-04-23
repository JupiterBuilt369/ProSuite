import { useState } from 'react';
import { BookOpen, Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatDate } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

export default function Journal() {
  const [entries, setEntries] = useLocalStorage('journal', []);
  const [expanded, setExpanded] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', mood: '😊' });
  const moods = ['😊', '😐', '😢', '😤', '🤩', '😴', '🤔', '💪'];

  const addEntry = () => {
    if (!form.content.trim()) return;
    setEntries([{ id: generateId(), ...form, date: Date.now() }, ...entries]);
    setForm({ title: '', content: '', mood: '😊' });
    setShowForm(false);
  };

  const deleteEntry = id => { setEntries(entries.filter(e => e.id !== id)); if (expanded === id) setExpanded(null); };

  return (
    <div className="tool-page">
      <ToolHeader icon={BookOpen} title="Journal">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> New Entry</button>
      </ToolHeader>

      {showForm && (
        <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Title (optional)" className="input-field" />
          <textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} placeholder="What's on your mind?" className="input-field" style={{ minHeight: 140 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Mood:</span>
            {moods.map(m => (
              <button key={m} onClick={() => setForm({...form, mood: m})} style={{ fontSize: 20, padding: 4, borderRadius: 8, border: 'none', cursor: 'pointer', background: form.mood === m ? 'var(--bg-elevated)' : 'transparent', opacity: form.mood === m ? 1 : 0.5, transition: 'all 0.15s' }}>
                {m}
              </button>
            ))}
          </div>
          <button onClick={addEntry} className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Entry</button>
        </div>
      )}

      <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {entries.map(entry => (
          <div key={entry.id} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, overflow: 'hidden' }}>
            <div onClick={() => setExpanded(expanded === entry.id ? null : entry.id)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, cursor: 'pointer' }}>
              <span style={{ fontSize: 20 }}>{entry.mood}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{entry.title || 'Untitled'}</h3>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0 }}>{formatDate(entry.date)}</p>
              </div>
              {expanded === entry.id ? <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} /> : <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />}
            </div>
            {expanded === entry.id && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid var(--border-primary)' }}>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)', paddingTop: 16, whiteSpace: 'pre-wrap', margin: 0 }}>{entry.content}</p>
                <button onClick={() => deleteEntry(entry.id)} style={{ marginTop: 14, fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Trash2 size={12} /> Delete entry
                </button>
              </div>
            )}
          </div>
        ))}
        {entries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '56px 0', color: 'var(--text-muted)' }}>
            <BookOpen size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p style={{ fontSize: 13 }}>Start journaling your thoughts</p>
          </div>
        )}
      </div>
    </div>
  );
}

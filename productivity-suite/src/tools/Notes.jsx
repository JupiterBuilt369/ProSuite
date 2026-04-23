import { useState, useRef, useEffect } from 'react';
import { StickyNote, Plus, Search, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatDate } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';
import gsap from 'gsap';

export default function Notes() {
  const [notes, setNotes] = useLocalStorage('notes', []);
  const [activeNote, setActiveNote] = useState(null);
  const [search, setSearch] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      gsap.fromTo(listRef.current.children,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' }
      );
    }
  }, []);

  const addNote = () => {
    const note = { id: generateId(), title: 'Untitled Note', content: '', createdAt: Date.now(), updatedAt: Date.now() };
    setNotes([note, ...notes]);
    setActiveNote(note.id);
  };

  const updateNote = (id, field, value) => {
    setNotes(notes.map(n => n.id === id ? { ...n, [field]: value, updatedAt: Date.now() } : n));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNote === id) setActiveNote(null);
  };

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const active = notes.find(n => n.id === activeNote);

  return (
    <div className="tool-page">
      <ToolHeader icon={StickyNote} title="Notes">
        <button onClick={addNote} className="btn-primary btn-sm"><Plus size={14} /> New</button>
      </ToolHeader>

      <div style={{ display: 'flex', gap: 20, height: 'calc(100vh - 160px)' }}>
        {/* Sidebar list */}
        <div style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field"
              style={{ paddingLeft: 34, fontSize: 13 }}
            />
          </div>
          <div ref={listRef} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {filtered.map(note => (
              <div
                key={note.id}
                onClick={() => setActiveNote(note.id)}
                style={{
                  padding: 12, borderRadius: 10, cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  background: activeNote === note.id ? '#fff' : 'var(--bg-tertiary)',
                  color: activeNote === note.id ? '#000' : 'var(--text-primary)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{note.title || 'Untitled'}</span>
                  <button
                    onClick={e => { e.stopPropagation(); deleteNote(note.id); }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: activeNote === note.id ? 'rgba(0,0,0,0.4)' : 'var(--text-muted)', opacity: 0.5 }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <p style={{ fontSize: 11, marginTop: 4, color: activeNote === note.id ? 'rgba(0,0,0,0.5)' : 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {note.content.slice(0, 60) || 'Empty note'}
                </p>
                <span style={{ fontSize: 10, marginTop: 3, display: 'block', color: activeNote === note.id ? 'rgba(0,0,0,0.35)' : 'var(--text-muted)' }}>
                  {formatDate(note.updatedAt)}
                </span>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: 13 }}>
                {notes.length === 0 ? 'No notes yet' : 'No matches found'}
              </div>
            )}
          </div>
        </div>

        {/* Editor */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {active ? (
            <>
              <input
                type="text"
                value={active.title}
                onChange={e => updateNote(active.id, 'title', e.target.value)}
                style={{ background: 'transparent', fontSize: 22, fontWeight: 700, border: 'none', outline: 'none', color: 'var(--text-primary)', marginBottom: 14 }}
                placeholder="Note title..."
              />
              <textarea
                value={active.content}
                onChange={e => updateNote(active.id, 'content', e.target.value)}
                style={{
                  flex: 1, background: 'var(--bg-tertiary)', borderRadius: 12,
                  padding: 20, fontSize: 14, lineHeight: 1.7, outline: 'none', resize: 'none',
                  border: '1px solid var(--border-primary)', color: 'var(--text-primary)',
                }}
                placeholder="Start writing..."
              />
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              <div style={{ textAlign: 'center' }}>
                <StickyNote size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                <p style={{ fontSize: 13 }}>Select or create a note</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

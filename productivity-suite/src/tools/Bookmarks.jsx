import { useState } from 'react';
import { Bookmark, Plus, Trash2, ExternalLink, Search, Folder } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage('bookmarks', []);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', url: '', category: 'General', description: '' });
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(bookmarks.map(b => b.category))];

  const addBookmark = () => {
    if (!form.title.trim() || !form.url.trim()) return;
    let url = form.url;
    if (!url.startsWith('http')) url = 'https://' + url;
    setBookmarks([{ id: generateId(), ...form, url, createdAt: Date.now() }, ...bookmarks]);
    setForm({ title: '', url: '', category: 'General', description: '' });
    setShowForm(false);
  };

  const deleteBookmark = id => setBookmarks(bookmarks.filter(b => b.id !== id));

  const filtered = bookmarks.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.url.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || b.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="tool-page">
      <ToolHeader icon={Bookmark} title="Bookmarks">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> Add</button>
      </ToolHeader>

      {showForm && (
        <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Title" className="input-field" />
            <input value={form.url} onChange={e => setForm({...form, url: e.target.value})} placeholder="URL" className="input-field" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="Category" className="input-field" />
            <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description (optional)" className="input-field" />
          </div>
          <button onClick={addBookmark} className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save</button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ width: 180, flexShrink: 0 }}>
          <div style={{ position: 'relative', marginBottom: 14 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="input-field" style={{ paddingLeft: 34, fontSize: 13 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8,
                  fontSize: 13, border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: activeCategory === cat ? '#fff' : 'transparent',
                  color: activeCategory === cat ? '#000' : 'var(--text-secondary)',
                  fontWeight: activeCategory === cat ? 600 : 400,
                }}
              >
                <Folder size={14} /> {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map(bm => (
            <div key={bm.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: 14,
              background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
              borderRadius: 12, transition: 'border-color 0.15s',
            }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>{bm.title.charAt(0).toUpperCase()}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 13, fontWeight: 500, margin: 0 }}>{bm.title}</h3>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{bm.url}</p>
              </div>
              <span style={{ fontSize: 10, color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '3px 8px', borderRadius: 99, flexShrink: 0 }}>{bm.category}</span>
              <a href={bm.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                <ExternalLink size={14} />
              </a>
              <button onClick={() => deleteBookmark(bm.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4, flexShrink: 0 }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '56px 0', color: 'var(--text-muted)' }}>
              <Bookmark size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontSize: 13 }}>No bookmarks yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

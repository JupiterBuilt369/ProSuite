import { useState, useRef, useEffect } from 'react';
import { ListTodo, Plus, X, Move } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';
import gsap from 'gsap';

const COLORS = ['#1a1a2e', '#1a2e1a', '#2e1a1a', '#2e2e1a', '#1a2e2e', '#2e1a2e'];

export default function StickyWall() {
  const [stickies, setStickies] = useLocalStorage('stickies', []);
  const wallRef = useRef(null);

  useEffect(() => {
    if (wallRef.current) {
      const notes = wallRef.current.querySelectorAll('.sticky-note');
      gsap.fromTo(notes,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.35, stagger: 0.05, ease: 'back.out(1.4)' }
      );
    }
  }, []);

  const addSticky = () => {
    const color = COLORS[stickies.length % COLORS.length];
    setStickies([...stickies, {
      id: generateId(), text: 'New note...', color,
      x: 40 + Math.random() * 300, y: 40 + Math.random() * 200,
    }]);
  };

  const updateText = (id, text) => setStickies(stickies.map(s => s.id === id ? { ...s, text } : s));
  const deleteSticky = id => setStickies(stickies.filter(s => s.id !== id));

  const handleDrag = (id, e) => {
    const el = e.target.closest('.sticky-note');
    if (!el || !wallRef.current) return;
    const rect = wallRef.current.getBoundingClientRect();
    const offsetX = e.clientX - el.getBoundingClientRect().left;
    const offsetY = e.clientY - el.getBoundingClientRect().top;

    const onMove = (ev) => {
      el.style.left = Math.max(0, ev.clientX - rect.left - offsetX) + 'px';
      el.style.top = Math.max(0, ev.clientY - rect.top - offsetY) + 'px';
    };
    const onUp = (ev) => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      setStickies(stickies.map(s => s.id === id ? { ...s, x: Math.max(0, ev.clientX - rect.left - offsetX), y: Math.max(0, ev.clientY - rect.top - offsetY) } : s));
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  return (
    <div className="tool-page-wide">
      <ToolHeader icon={ListTodo} title="Sticky Wall">
        <button onClick={addSticky} className="btn-primary btn-sm"><Plus size={14} /> Add Sticky</button>
      </ToolHeader>

      <div
        ref={wallRef}
        style={{
          position: 'relative', height: 'calc(100vh - 140px)',
          background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
          borderRadius: 14, overflow: 'hidden',
        }}
      >
        {stickies.length === 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <div style={{ textAlign: 'center' }}>
              <ListTodo size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontSize: 13 }}>Add sticky notes to your wall</p>
            </div>
          </div>
        )}
        {stickies.map(sticky => (
          <div
            key={sticky.id}
            className="sticky-note"
            style={{
              position: 'absolute', width: 200, borderRadius: 12,
              left: sticky.x, top: sticky.y,
              background: sticky.color, border: '1px solid var(--border-secondary)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <div
              onMouseDown={(e) => handleDrag(sticky.id, e)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 10px', cursor: 'grab', borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <Move size={12} style={{ color: 'rgba(255,255,255,0.25)' }} />
              <button
                onClick={() => deleteSticky(sticky.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.25)' }}
              >
                <X size={13} />
              </button>
            </div>
            <textarea
              value={sticky.text}
              onChange={e => updateText(sticky.id, e.target.value)}
              style={{
                width: '100%', padding: 12, background: 'transparent',
                border: 'none', outline: 'none', resize: 'none',
                minHeight: 110, fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

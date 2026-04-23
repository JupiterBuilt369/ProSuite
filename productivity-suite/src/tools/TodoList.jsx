import { useState, useRef } from 'react';
import { CheckSquare, Plus, Trash2, Check, Circle } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';
import gsap from 'gsap';

export default function TodoList() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');
  const listRef = useRef(null);

  const addTodo = () => {
    if (!input.trim()) return;
    const todo = { id: generateId(), text: input.trim(), done: false, createdAt: Date.now() };
    setTodos([todo, ...todos]);
    setInput('');
    setTimeout(() => {
      const first = listRef.current?.firstChild;
      if (first) gsap.fromTo(first, { opacity: 0, x: -15 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' });
    }, 10);
  };

  const toggle = id => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = id => setTodos(todos.filter(t => t.id !== id));
  const clearDone = () => setTodos(todos.filter(t => !t.done));

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const doneCount = todos.filter(t => t.done).length;

  return (
    <div className="tool-page">
      <ToolHeader icon={CheckSquare} title="Todo List">
        {doneCount > 0 && (
          <button onClick={clearDone} className="btn-secondary btn-sm">Clear done ({doneCount})</button>
        )}
      </ToolHeader>

      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <form onSubmit={e => { e.preventDefault(); addTodo(); }} style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="What needs to be done?" className="input-field" />
          <button type="submit" className="btn-primary"><Plus size={16} /></button>
        </form>

        <div style={{ display: 'flex', gap: 6, marginBottom: 20, alignItems: 'center' }}>
          {['all', 'active', 'done'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
                border: 'none', cursor: 'pointer', transition: 'all 0.15s ease',
                background: filter === f ? '#fff' : 'transparent',
                color: filter === f ? '#000' : 'var(--text-muted)',
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-muted)' }}>
            {todos.filter(t => !t.done).length} remaining
          </span>
        </div>

        <div ref={listRef} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map(todo => (
            <div
              key={todo.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: 14,
                background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
                borderRadius: 12, transition: 'all 0.15s ease',
              }}
            >
              <button onClick={() => toggle(todo.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
                {todo.done ? (
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={12} style={{ color: '#000' }} />
                  </div>
                ) : (
                  <Circle size={20} style={{ color: 'var(--text-muted)' }} />
                )}
              </button>
              <span style={{ flex: 1, fontSize: 14, textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                {todo.text}
              </span>
              <button
                onClick={() => remove(todo.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4, transition: 'opacity 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.4}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '56px 0', color: 'var(--text-muted)', fontSize: 13 }}>
              {todos.length === 0 ? 'Add your first task' : 'No tasks match this filter'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
